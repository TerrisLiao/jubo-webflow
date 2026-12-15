"""Jubo AI glass-bubble orb, rendered with Blender Cycles (headless, CPU).

One script renders any frame from (state weights, time):

  orb_scene.py <out.png> --state idle|read|think|answer [--time s]          a pure state
  orb_scene.py <out.png> --mix a,b,t [--time s]                             cross-dissolve a → b at t (0–1)
  orb_scene.py <out.png> --film-time s                                      a frame of the 12 s master film
  orb_scene.py <dir> --film-range a,b                                       film frames a..b-1 → dir/%04d.png (skips existing)
  orb_scene.py <out.png> --sting-time s  /  <dir> --sting-range a,b         the 4 s logo sting
  orb_scene.py <dir> --loop idle|read|think|answer [--loop-range a,b]       one state as a seamless 4 s loop (what the page plays)

Common: --samples N --size WxH --threads N --fstop f --nopost

The look is built from layered transparent/emissive surfaces (cheap and nearly noise-free on CPU) plus one glossy
layer on the shell that reflects a soft procedural studio; softness comes from depth of field and a small diffusion
("pro-mist") pass done in numpy after the render.
"""
import argparse, base64, json, math, os, random, re, struct, sys, time
from pathlib import Path
from types import SimpleNamespace as NS

import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

REPO = Path(__file__).resolve().parents[4]   # this file lives in custom-code/brand/jubo-ai/blender/
STATES = ['idle', 'read', 'think', 'answer']
FILM_T = 12.0
FPS = 24
CAM_D = 10.5          # camera distance: the bubble (r = 1) spans ~0.6 of the frame height with the 85 mm lens
BUBBLE_R = 0.300      # bubble radius in units of frame height (for the backdrop halo)

# Palette: brand cyan/teal at the cool end, lilac/violet at the warm end, pink and pale yellow only as accents.
AIR, TEAL, LTEAL = '#20EDF1', '#00B2C0', '#9DF8FF'
LILAC, VIOLET, PURPLE = '#C9B6FF', '#9D7BFF', '#B15DFF'
PINK, ROSE, BUTTER, SKY, WHITE = '#FFB3E0', '#F78FD2', '#FFF4C2', '#A9CCFF', '#FFFFFF'


def lin(hexstr, a=1.0):
    """sRGB hex → linear RGBA."""
    if not isinstance(hexstr, str):
        return tuple(hexstr)
    h = hexstr.lstrip('#')
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, a)


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def smooth(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


def win(t, a, b):
    return smooth((t - a) / (b - a))


def out_back(x, s=1.7):
    x = clamp(x) - 1
    return 1 + x * x * ((s + 1) * x + s)


def lerp(a, b, t):
    return a + (b - a) * t


# ---------------------------------------------------------------- node helper
class G:
    """Tiny node-graph helper; every method returns an output socket."""

    def __init__(self, nt):
        self.nt = nt
        for n in list(nt.nodes):
            nt.nodes.remove(n)

    def node(self, typ, **kw):
        n = self.nt.nodes.new(typ)
        for k, v in kw.items():
            setattr(n, k, v)
        return n

    def put(self, sock, v):
        if v is None:
            return
        if isinstance(v, bpy.types.NodeSocket):
            self.nt.links.new(v, sock)
        elif isinstance(v, str):
            sock.default_value = lin(v)
        else:
            sock.default_value = v

    def math(self, op, a=None, b=None, c=None, clamp=False):
        n = self.node('ShaderNodeMath', operation=op, use_clamp=clamp)
        for i, v in enumerate((a, b, c)):
            self.put(n.inputs[i], v)
        return n.outputs[0]

    def vmath(self, op, a=None, b=None):
        n = self.node('ShaderNodeVectorMath', operation=op)
        self.put(n.inputs[0], a)
        self.put(n.inputs[1], b)
        return n.outputs['Value'] if op in ('DOT_PRODUCT', 'LENGTH', 'DISTANCE') else n.outputs[0]

    def sep(self, v):
        n = self.node('ShaderNodeSeparateXYZ')
        self.put(n.inputs[0], v)
        return n.outputs[0], n.outputs[1], n.outputs[2]

    def comb(self, x=0.0, y=0.0, z=0.0):
        n = self.node('ShaderNodeCombineXYZ')
        for i, v in enumerate((x, y, z)):
            self.put(n.inputs[i], v)
        return n.outputs[0]

    def mixc(self, f, a, b):
        n = self.node('ShaderNodeMix', data_type='RGBA')
        self.put(n.inputs[0], f)
        self.put(n.inputs[6], a)
        self.put(n.inputs[7], b)
        return n.outputs[2]

    def ramp(self, f, stops, interp='LINEAR'):
        n = self.node('ShaderNodeValToRGB')
        n.color_ramp.interpolation = interp
        els = n.color_ramp.elements
        while len(els) < len(stops):
            els.new(0.5)
        for el, (pos, col) in zip(els, stops):
            el.position = pos
            el.color = lin(col)
        self.put(n.inputs[0], f)
        return n.outputs[0]

    def sstep(self, x, e0, e1, to0=0.0, to1=1.0, kind='SMOOTHSTEP'):
        n = self.node('ShaderNodeMapRange', interpolation_type=kind)
        self.put(n.inputs[0], x)
        n.inputs[1].default_value, n.inputs[2].default_value = e0, e1
        n.inputs[3].default_value, n.inputs[4].default_value = to0, to1
        return n.outputs[0]

    def noise(self, vec, scale, detail=0.0, rough=0.5, offset=(0, 0, 0)):
        mp = self.node('ShaderNodeMapping')
        mp.inputs['Location'].default_value = offset
        self.put(mp.inputs['Vector'], vec)
        n = self.node('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value = scale
        n.inputs['Detail'].default_value = detail
        n.inputs['Roughness'].default_value = rough
        self.nt.links.new(mp.outputs[0], n.inputs['Vector'])
        return n.outputs[0]

    def attr(self, name):
        return self.node('ShaderNodeAttribute', attribute_name=name).outputs['Fac']

    def geo(self):
        return self.node('ShaderNodeNewGeometry').outputs

    def facing(self):
        """|N·V|: 1 where the surface faces the camera, 0 on the silhouette."""
        g = self.geo()
        return self.math('ABSOLUTE', self.vmath('DOT_PRODUCT', g['Normal'], g['Incoming']))

    def emission(self, col, strength=1.0):
        n = self.node('ShaderNodeEmission')
        self.put(n.inputs['Color'], col)
        self.put(n.inputs['Strength'], strength)
        return n.outputs[0]

    def transparent(self):
        return self.node('ShaderNodeBsdfTransparent').outputs[0]

    def mixs(self, f, a, b):
        n = self.node('ShaderNodeMixShader')
        self.put(n.inputs[0], f)
        self.nt.links.new(a, n.inputs[1])
        self.nt.links.new(b, n.inputs[2])
        return n.outputs[0]

    def adds(self, a, b):
        n = self.node('ShaderNodeAddShader')
        self.nt.links.new(a, n.inputs[0])
        self.nt.links.new(b, n.inputs[1])
        return n.outputs[0]

    def veil(self, col, strength, alpha):
        """Emission laid over whatever is behind with the given alpha (no lighting, no noise)."""
        return self.mixs(alpha, self.transparent(), self.emission(col, strength))

    def out(self, shader, world=False):
        o = self.node('ShaderNodeOutputWorld' if world else 'ShaderNodeOutputMaterial')
        self.nt.links.new(shader, o.inputs['Surface'])


def new_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m, G(m.node_tree)


def add_mesh(name, verts, faces, attrs=None, smooth_shade=True, mat=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.update()
    if smooth_shade:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    for k, vals in (attrs or {}).items():
        a = me.attributes.new(name=k, type='FLOAT', domain='POINT')
        a.data.foreach_set('value', np.asarray(vals, dtype=np.float32))
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    if mat:
        ob.active_material = mat
    return ob


def grid_faces(nu, nv, wrap_u=False, wrap_v=False):
    """Quad indices for a (nu × nv) vertex grid stored row-major by u."""
    faces = []
    for i in range(nu if wrap_u else nu - 1):
        i1 = (i + 1) % nu
        for j in range(nv if wrap_v else nv - 1):
            j1 = (j + 1) % nv
            faces.append((i * nv + j, i1 * nv + j, i1 * nv + j1, i * nv + j1))
    return faces


def uv_sphere(name, r, seg=96, rings=48, mat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=r)
    ob = bpy.context.object
    ob.name = name
    bpy.ops.object.shade_smooth()
    if mat:
        ob.active_material = mat
    return ob


# ---------------------------------------------------------------- world
def build_world(p, aspect):
    w = bpy.data.worlds.new('world')
    w.use_nodes = True
    g = G(w.node_tree)
    tc = g.node('ShaderNodeTexCoord')

    # --- what the camera sees: a light pastel wash with slow soft colour fields, a halo and a contact glow
    wx, wy, _ = g.sep(tc.outputs['Window'])
    drift = tuple(p.drift_k * v for v in (0.35 * math.cos(p.ph), 0.35 * math.sin(p.ph), 0.25 * math.sin(p.ph + 1.0)))
    n1 = g.noise(tc.outputs['Window'], 1.15, 0.0, offset=drift)
    diag = g.math('ADD', g.math('MULTIPLY_ADD', wx, 0.82, g.math('MULTIPLY', wy, 0.16)), g.math('MULTIPLY_ADD', n1, 0.30, -0.14))
    k = p.w.think                               # the think beat warms the left and cools the right, like the reference
    r, a = p.w.read, p.w.answer
    left = lerp(lerp(np.array(lin('#E8CDEF')), np.array(lin('#EEC2E6')), k), np.array(lin('#EBD0EE')), 0.6 * (r + a))
    mid = lerp(np.array(lin('#E9E3F7')), np.array(lin('#DED6F4')), k)
    right = lerp(lerp(np.array(lin('#D9E1F9')), np.array(lin('#C9DFF8')), k), np.array(lin('#CFDAF8')), 0.7 * (r + a))
    far = lerp(np.array(lin('#EDF0FC')), np.array(lin('#D6E7FA')), k)
    back = g.ramp(diag, [(0.0, tuple(left)), (0.42, tuple(mid)), (0.78, tuple(right)), (1.0, tuple(far))], 'B_SPLINE')
    back = g.mixc(g.sstep(wy, 0.40, 1.05, 0.0, 0.62), back, '#F6F5FD')          # lighter toward the top
    back = g.mixc(g.sstep(wy, 0.5, -0.1, 0.0, 0.38), back, g.ramp(wx, [(0.0, '#DDBCEC'), (1.0, '#D2DAF8')]))
    ax = g.math('MULTIPLY', g.math('SUBTRACT', wx, 0.5), aspect)
    ay = g.math('SUBTRACT', wy, 0.5)
    rr = g.math('SQRT', g.math('ADD', g.math('MULTIPLY', ax, ax), g.math('MULTIPLY', ay, ay)))
    rb = BUBBLE_R * (p.shell_s if p.halo_r is None else p.halo_r)
    halo = g.sstep(rr, rb + 0.19, rb - 0.03, 0.0, p.halo)
    back = g.mixc(halo, back, '#FFFFFF')
    sx = g.math('DIVIDE', ax, 0.27)
    sy = g.math('DIVIDE', g.math('ADD', ay, rb + 0.035), 0.060)
    sd = g.math('ADD', g.math('MULTIPLY', sx, sx), g.math('MULTIPLY', sy, sy))
    shadow = g.math('MULTIPLY', g.math('EXPONENT', g.math('MULTIPLY', sd, -1.0)), p.shadow)
    back = g.mixc(shadow, back, g.ramp(wx, [(0.3, '#D5B6EC'), (0.7, '#B9C6F4')]))

    # --- what reflects and lights: a soft studio. Bright broad key up-left-front, lilac left, cyan right.
    d = g.vmath('NORMALIZE', tc.outputs['Generated'])
    dx, dy, dz = g.sep(d)
    side = g.ramp(g.math('MULTIPLY_ADD', dx, 0.5, 0.5), [(0.0, '#DDB8FF'), (0.5, '#FFFFFF'), (1.0, '#A6EEFA')], 'B_SPLINE')
    env_v = g.ramp(g.math('MULTIPLY_ADD', dz, 0.5, 0.5), [(0.0, '#A99AE0'), (0.45, '#D6D0F2'), (0.75, '#F1EEFB'), (1.0, '#FFFFFF')], 'B_SPLINE')
    mul = g.node('ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
    mul.inputs[0].default_value = 0.8
    g.nt.links.new(env_v, mul.inputs[6])
    g.nt.links.new(side, mul.inputs[7])
    env = mul.outputs[2]

    def blob(direction, tight, strength, col):
        v = Vector(direction).normalized()
        dot = g.vmath('DOT_PRODUCT', d, tuple(v))
        return g.math('MULTIPLY', g.sstep(dot, tight, 1.0), strength), col

    lights = [blob((-0.20, -0.40, 0.89), 0.70, 3.0, '#FFFFFF'),       # key: a broad soft cap, high and slightly left
              blob((0.70, -0.45, 0.05), 0.80, 1.0, '#C4F6FF'),         # cyan kicker from the right
              blob((-0.75, -0.35, -0.40), 0.78, 1.0, '#F6BFF2'),       # pink-lilac from lower left
              blob((0.1, 0.9, 0.5), 0.6, 1.0, '#FFFFFF')]              # back light for the rim
    sh = g.node('ShaderNodeBackground')
    g.put(sh.inputs['Color'], env)
    sh.inputs['Strength'].default_value = 0.75
    env_sh = sh.outputs[0]
    for strength, col in lights:
        b = g.node('ShaderNodeBackground')
        g.put(b.inputs['Color'], col)
        g.put(b.inputs['Strength'], strength)
        env_sh = g.adds(env_sh, b.outputs[0])
    cam_sh = g.node('ShaderNodeBackground')
    g.put(cam_sh.inputs['Color'], back)
    lp = g.node('ShaderNodeLightPath')
    g.out(g.mixs(lp.outputs['Is Camera Ray'], env_sh, cam_sh.outputs[0]), world=True)
    bpy.context.scene.world = w


# ---------------------------------------------------------------- materials
IRID = [(0.00, LILAC), (0.13, PINK), (0.25, BUTTER), (0.35, WHITE), (0.47, '#B4F6FC'), (0.58, SKY), (0.70, '#D2C2FF'), (0.82, '#FFC2E6'), (0.91, '#E6D8FF'), (1.00, LILAC)]


def mat_shell(p):
    """Soap-bubble shell: mostly clear, a pearly thin-film layer that strengthens toward the rim, soft reflections."""
    m, g = new_mat('shell')
    tc = g.node('ShaderNodeTexCoord')
    geo = g.geo()
    c = g.facing()
    edge = g.math('SUBTRACT', 1.0, c)
    drift = tuple(p.drift_k * v for v in (0.45 * math.cos(p.ph), 0.45 * math.sin(p.ph), 0.3 * math.sin(2 * p.ph)))
    n1 = g.noise(tc.outputs['Object'], 0.70, 0.8, 0.45, offset=drift)
    q = g.math('ADD', g.math('MULTIPLY_ADD', n1, 2.4, p.film_phase), g.math('MULTIPLY', edge, 0.55))
    col = g.ramp(g.math('FRACT', q), IRID, 'B_SPLINE')
    # patches of visible film in the body + fresnel-like rim
    n2 = g.noise(tc.outputs['Object'], 0.9, 0.0, offset=(drift[1] + 3.1, drift[2] - 1.7, drift[0] + 5.3))
    patch = g.sstep(n2, 0.42, 0.72, 0.0, p.film_body)
    rim = g.math('ADD', g.math('MULTIPLY', g.math('POWER', edge, 3.0), 1.0), g.math('MULTIPLY', g.math('POWER', edge, 1.3), 0.18))
    alpha = g.math('ADD', g.math('ADD', rim, patch), 0.03, clamp=True)
    soft_edge = g.sstep(c, 0.0, 0.09)                                 # dissolve the very silhouette
    alpha = g.math('MULTIPLY', g.math('MULTIPLY', alpha, soft_edge), p.shell_op)
    lit = g.sstep(g.vmath('DOT_PRODUCT', geo['Normal'], tuple(Vector((-0.30, -0.30, 0.90)).normalized())), -0.25, 0.85)
    kick = g.sstep(g.vmath('DOT_PRODUCT', geo['Normal'], tuple(Vector((0.55, -0.25, -0.80)).normalized())), 0.70, 1.0)
    lit = g.math('MAXIMUM', lit, kick)
    rim_col = g.mixc(lit, '#8F97F0', '#FFFFFF')
    film_col = g.mixc(g.math('MULTIPLY', g.math('POWER', edge, 2.0), 0.62), col, rim_col)
    film = g.mixs(alpha, g.transparent(), g.emission(film_col, 1.0))
    # reflections of the studio: weak in the middle, strong at grazing angles, slightly rough so highlights stay broad
    spec = g.math('ADD', g.math('MULTIPLY', g.math('POWER', edge, 4.0), 0.55), p.shell_spec)
    spec = g.math('MULTIPLY', g.math('MULTIPLY', spec, soft_edge), p.shell_op)
    gl = g.node('ShaderNodeBsdfGlossy')
    g.put(gl.inputs['Color'], g.mixc(0.25, '#FFFFFF', col))
    gl.inputs['Roughness'].default_value = 0.20
    surf = g.mixs(spec, film, gl.outputs[0])
    lp = g.node('ShaderNodeLightPath')
    g.out(g.mixs(lp.outputs['Is Shadow Ray'], surf, g.transparent()))
    return m


def mat_inner(p):
    """A faint second rim just inside the shell: the cue that the wall has thickness."""
    m, g = new_mat('inner')
    geo = g.geo()
    c = g.facing()
    edge = g.math('SUBTRACT', 1.0, c)
    lit = g.sstep(g.vmath('DOT_PRODUCT', geo['Normal'], tuple(Vector((-0.55, -0.25, 0.80)).normalized())), -0.8, 0.9)
    a = g.math('MULTIPLY', g.math('POWER', edge, 7.0), g.math('MULTIPLY_ADD', lit, 0.50, 0.12))
    a = g.math('MULTIPLY', g.math('MULTIPLY', a, g.sstep(c, 0.0, 0.10)), p.shell_op)
    a = g.math('MULTIPLY', a, g.math('SUBTRACT', 1.0, geo['Backfacing']))
    g.out(g.veil(g.mixc(lit, '#C9CCFA', '#FFFFFF'), 1.0, a))
    return m


def mat_glow(p):
    """Soft luminous body: iridescent in the rest state, a quiet milky fill otherwise."""
    m, g = new_mat('glow')
    tc = g.node('ShaderNodeTexCoord')
    geo = g.geo()
    c = g.facing()
    drift = tuple(p.drift_k * v for v in (0.3 * math.cos(p.ph + 0.7), 0.3 * math.sin(p.ph + 0.7), 0.2 * math.cos(2 * p.ph)))
    n = g.noise(tc.outputs['Object'], 0.85, 0.0, offset=drift)
    px, py, pz = g.sep(geo['Position'])
    f = g.math('ADD', g.math('MULTIPLY_ADD', n, 0.95, 0.02), g.math('ADD', g.math('MULTIPLY', px, 0.13), g.math('MULTIPLY', pz, 0.13)))
    irid = g.ramp(f, [(0.14, '#F28AD8'), (0.30, PINK), (0.43, '#FFF2F9'), (0.52, '#FFFAE0'), (0.62, WHITE), (0.78, '#C2F8FC'), (0.92, SKY)], 'B_SPLINE')
    milk = g.ramp(g.math('MULTIPLY_ADD', pz, 0.5, 0.5), [(0.0, '#D6DEFF'), (0.6, '#EEEAFF'), (1.0, '#FBFAFF')])
    col = g.mixc(p.glow_color, milk, irid)
    alpha = g.math('MULTIPLY', g.math('POWER', c, 1.6), p.glow_op)
    alpha = g.math('MULTIPLY', alpha, geo['Backfacing'])              # far hemisphere only: the forms sit in front of it
    g.out(g.veil(col, 1.0, alpha))
    return m


def mat_contours(p):
    """Rest state: a ribbed translucent sheet lying on the inner wall (light ridges, deeper grooves, a bright fold on top)."""
    m, g = new_mat('contours')
    col = g.ramp(g.attr('uu'), [(0.0, '#EE8FE0'), (0.3, '#D39CF6'), (0.55, '#A9A6FF'), (0.8, '#86D2FA'), (1.0, '#8FF0FA')], 'B_SPLINE')
    deep = g.ramp(g.attr('uu'), [(0.0, '#C95CC4'), (0.3, '#A070E6'), (0.55, '#7C80F0'), (0.8, '#5FA8E8'), (1.0, '#5FC8E8')], 'B_SPLINE')
    v = g.math('MULTIPLY', g.attr('vv'), 58.0)
    d = g.math('ABSOLUTE', g.math('SUBTRACT', g.math('FRACT', v), 0.5))
    line = g.sstep(d, 0.17, 0.05)                                   # soft-edged ridge
    d2 = g.math('ABSOLUTE', g.math('SUBTRACT', g.math('FRACT', g.math('ADD', v, 0.30)), 0.5))
    groove = g.sstep(d2, 0.20, 0.06)
    c = g.facing()
    veil = g.math('MULTIPLY_ADD', g.math('SUBTRACT', 1.0, c), 0.30, 0.52)
    fold = g.attr('fold')
    a = g.math('ADD', g.math('ADD', veil, g.math('MULTIPLY', line, 0.55)), g.math('ADD', g.math('MULTIPLY', groove, 0.25), g.math('MULTIPLY', fold, 0.5)), clamp=True)
    a = g.math('MULTIPLY', a, g.attr('fade'))
    a = g.math('MULTIPLY', a, p.cont_op)
    colr = g.mixc(g.math('MULTIPLY', groove, 0.75), col, deep)
    colr = g.mixc(g.math('MAXIMUM', g.math('MULTIPLY', line, 0.82), g.math('MULTIPLY', fold, 0.9)), colr, '#FFFFFF')
    g.out(g.veil(colr, 1.0, a))
    return m


def mat_wave(p):
    """Reading: a satin sheet of fine lines. The top face is saturated with light lines, the underside pale with deep lines."""
    m, g = new_mat('wave')
    geo = g.geo()
    u = g.attr('uu')
    sat = g.ramp(u, [(0.0, '#FF62BE'), (0.20, '#E070E8'), (0.42, '#8676FF'), (0.64, '#5C90FF'), (0.86, '#48C4F8'), (1.0, '#7FE9FA')], 'B_SPLINE')
    pale = g.mixc(0.36, sat, '#FFFFFF')
    deep = g.ramp(u, [(0.0, '#E0409F'), (0.3, '#7C4CE6'), (0.6, '#3A58DE'), (1.0, '#1F9AD6')], 'B_SPLINE')
    v = g.math('MULTIPLY', g.attr('vv'), 18.0)
    d = g.math('ABSOLUTE', g.math('SUBTRACT', g.math('FRACT', v), 0.5))
    line = g.sstep(d, 0.26, 0.10)
    c = g.facing()
    nz = g.math('ABSOLUTE', g.sep(geo['Normal'])[2])
    sheen = g.sstep(nz, 0.35, 1.0, 0.0, 0.30)                        # faces turned to the sky go pearly
    back = geo['Backfacing']
    col_f = g.mixc(g.math('MULTIPLY', line, 0.30), g.mixc(sheen, sat, '#FFFFFF'), '#FFFFFF')
    col_b = g.mixc(line, pale, deep)
    col = g.mixc(back, col_f, col_b)
    graze = g.sstep(c, 0.30, 0.0, 0.0, 0.45)                         # grazing views get denser, like stacked threads
    a_f = g.math('ADD', g.math('MULTIPLY_ADD', line, 0.10, 0.84), graze, clamp=True)
    a_b = g.math('ADD', g.math('MULTIPLY_ADD', line, 0.50, 0.40), graze, clamp=True)
    a = g.math('ADD', g.math('MULTIPLY', a_f, g.math('SUBTRACT', 1.0, back)), g.math('MULTIPLY', a_b, back))
    a = g.math('MULTIPLY', g.math('MULTIPLY', a, g.attr('fade')), p.wave_op)
    g.out(g.veil(col, 1.0, a))
    return m


def mat_loop(p):
    """Thinking: a satin band. Colour comes from where it sits (pink left, cyan right, pearl on top) so it stays put as the loop turns."""
    m, g = new_mat('loop')
    geo = g.geo()
    px, py, pz = g.sep(geo['Position'])
    nx, ny, nz = g.sep(geo['Normal'])
    f = g.math('ADD', g.math('MULTIPLY_ADD', px, 0.66, 0.5), g.math('ADD', g.math('MULTIPLY', pz, -0.08), g.math('MULTIPLY', nx, 0.14)))
    col = g.ramp(f, [(0.0, '#F062C6'), (0.22, '#EA7FE2'), (0.44, '#BE9CFF'), (0.62, '#86B4FF'), (0.82, '#4FD9F4'), (1.0, '#7FF2FA')], 'B_SPLINE')
    top = g.sstep(g.math('ADD', nz, g.math('MULTIPLY', ny, -0.30)), 0.25, 1.10, 0.0, 0.60)
    pearl = g.mixc(top, col, '#FDF3FF')
    under = g.sstep(nz, 0.15, -0.9, 0.0, 0.30)                        # faces turned down sit a little deeper
    fake = g.mixc(under, pearl, g.ramp(f, [(0.0, '#D94FB6'), (0.5, '#8E7CF0'), (1.0, '#2FB6DC')]))
    c = g.facing()
    fake = g.mixc(g.sstep(c, 0.40, 0.0, 0.0, 0.30), fake, '#FFFFFF')   # soft translucent edge
    pr = g.node('ShaderNodeBsdfPrincipled')
    g.put(pr.inputs['Base Color'], pearl)
    pr.inputs['Roughness'].default_value = 0.65
    pr.inputs['Specular IOR Level'].default_value = 0.2
    pr.inputs['Sheen Weight'].default_value = 0.4
    pr.inputs['Sheen Roughness'].default_value = 0.5
    body = g.mixs(0.58, pr.outputs[0], g.emission(fake, 0.98))
    g.out(g.mixs(p.loop_op * 0.97, g.transparent(), body))
    return m


def mat_rays(p):
    m, g = new_mat('rays')
    geo = g.geo()
    px, py, pz = g.sep(geo['Position'])
    f = g.math('ADD', g.math('MULTIPLY_ADD', px, 0.55, 0.5), g.math('MULTIPLY', pz, 0.12))
    tint = g.ramp(f, [(0.0, '#FF7ACB'), (0.3, '#DD8CF6'), (0.5, '#A9A2FF'), (0.72, '#6FB8FF'), (1.0, '#4FE0F4')], 'B_SPLINE')
    crown = g.attr('kind')
    tint = g.mixc(crown, tint, g.ramp(f, [(0.2, '#8C7CF2'), (0.5, '#5C8CF0'), (0.8, '#2FC2E6')]))
    t = g.attr('uu')
    col = g.mixc(g.sstep(t, 0.0, 0.42), '#FFFFFF', tint)
    a = g.math('POWER', g.math('SUBTRACT', 1.0, t), 0.8)
    a = g.math('MULTIPLY', a, g.math('MULTIPLY_ADD', crown, 0.05, 0.9))
    keep = g.math('SUBTRACT', 1.0, g.math('MULTIPLY', g.math('SUBTRACT', 1.0, g.attr('tip')), p.ray_focus))
    keep = g.math('MULTIPLY', keep, g.math('SUBTRACT', 1.0, g.math('MULTIPLY', crown, p.ray_focus)))   # the crown leaves before the star arrives
    a = g.math('MULTIPLY', g.math('MULTIPLY', a, keep), p.ray_op)
    g.out(g.veil(col, 1.25, a))
    return m


def mat_core(p):
    m, g = new_mat('core')
    geo = g.geo()
    c = g.facing()
    a = g.math('MULTIPLY', g.math('POWER', c, 3.0), p.core)
    a = g.math('MULTIPLY', a, g.math('SUBTRACT', 1.0, geo['Backfacing']))
    g.out(g.veil('#FFFFFF', 1.35, a))
    return m


def mat_spark(p):
    m, g = new_mat('spark')
    g.out(g.veil('#FFFFFF', 2.2, g.math('MULTIPLY', g.attr('tw'), p.spark_op)))
    return m


def mat_star(p, glow=False):
    m, g = new_mat('star')
    t = g.attr('uu')
    col = g.ramp(t, [(0.0, '#FFFFFF'), (0.40, '#EAFEFF'), (0.72, LTEAL), (1.0, '#3FEEF3')], 'B_SPLINE')
    col = g.mixc(p.star_white, col, '#FFFFFF')
    if glow:
        a = g.math('MULTIPLY', g.math('POWER', g.math('SUBTRACT', 1.0, t), 1.5), 0.55 * p.star_op * p.star_glow)
        g.out(g.veil('#E9FCFF', 1.1, a))
    else:
        g.out(g.veil(col, 1.25, p.star_op))
    return m


# ---------------------------------------------------------------- geometry
def contour_sheet(r=0.945, nu=200, nv=140):
    """Inner wall carrying the rest-state ribs: a veil over the lower left and a thinner one on the upper-right rim."""
    j, i = np.meshgrid(np.arange(nv + 1), np.arange(nu), indexing='ij')
    th, ph = np.pi * j / nv, 2 * np.pi * i / nu
    x, y, z = np.sin(th) * np.cos(ph), np.sin(th) * np.sin(ph), np.cos(th)
    verts = np.stack([r * x, r * y, r * z], -1).reshape(-1, 3)
    # lower-left veil: bounded above by a lazy S curve, ribs run parallel to that edge
    s1 = -0.52 * x - 0.85 * z - 0.36 + 0.13 * np.sin(2.6 * x + 0.9) - 0.10 * y
    m1 = np.clip(s1 / 0.16, 0, 1)
    m1 = m1 * m1 * (3 - 2 * m1)
    # upper-right rim veil
    s2 = 0.80 * x + 0.42 * z - 0.60 + 0.06 * np.sin(5 * z)
    m2 = np.clip(s2 / 0.14, 0, 1)
    m2 = m2 * m2 * (3 - 2 * m2) * 0.95
    fold = np.exp(-((s1 - 0.075) / 0.045) ** 2) * (m1 > m2)
    use2 = m2 > m1
    vv = np.where(use2, s2 * 1.25 + 0.3, s1 * 0.80)
    uu = np.where(use2, 0.62 + 0.3 * (z + 0.3), np.clip(0.42 + 0.55 * x - 0.15 * z, 0, 1))
    front = np.clip((0.25 - y) / 0.35, 0, 1)
    fade = np.maximum(m1, m2) * front * front * (3 - 2 * front)
    faces = [(a * nu + b, a * nu + (b + 1) % nu, (a + 1) * nu + (b + 1) % nu, (a + 1) * nu + b) for a in range(nv) for b in range(nu)]
    return verts, faces, {'uu': uu.ravel(), 'vv': vv.ravel(), 'fade': fade.ravel(), 'fold': fold.ravel()}


def wave_ribbon(t=0.0, amp=1.0, nx=280, ny=44, cyc=None):
    """Reading: a sheet across the equator that twists as it undulates: edge-on at the nodes, underside then top in between.
    The cross-section is slightly bowed so the edge-on stretches still read as a thin bright streak."""
    u = np.linspace(0, 1, nx + 1)[:, None]
    v = np.linspace(0, 1, ny + 1)[None, :]
    x = -0.955 + 1.91 * u
    env = np.sqrt(np.clip(1 - (x / 0.96) ** 2, 0, 1))
    # cyc (a phase, 0..2π over one loop) replaces the free-running time: every term then turns a whole number of times per loop
    a1, a2, a3, a4 = (0.9 * t, 1.4 * t, 1.2 * t, 0.9 * t) if cyc is None else (cyc, 2 * cyc, 2 * cyc, cyc)
    twist = math.radians(56) * np.sin(2.33 * x - 1.045 - a1) + math.radians(10) * np.sin(4.4 * x + a2)
    lift = amp * (0.10 * np.sin(2.5 * x - a3 + 0.4) + 0.03 * np.sin(5.3 * x + a4)) * env
    half = 0.42 * (0.08 + 0.92 * env ** 0.85)
    s_ = (v - 0.5) * 2                                # -1..1 across the width
    w = s_ * half
    bow = -0.11 * half * (1 - s_ * s_)                # sag of the cross-section, along the sheet normal
    ct, st = np.cos(twist), np.sin(twist)
    X = x + 0 * v
    Y = w * ct + bow * (-st)
    Z = lift + w * st + bow * ct
    fade = np.clip(env * 3.5, 0, 1) * (0.80 + 0.20 * np.sin(np.pi * v))
    verts = np.stack([X, Y, Z], -1).reshape(-1, 3)
    return verts, grid_faces(nx + 1, ny + 1), {'uu': (u + 0 * v).ravel(), 'vv': (v + 0 * u).ravel(), 'fade': fade.ravel()}


def twisted_loop(nu=288, nv=56, R=0.54, a=0.34, b=0.10, twists=0.5, phase=0.0):
    """Thinking: a generous band closed into a ring with a twist (0.5 = Möbius), rounded cross-section, clear hole."""
    u = (2 * np.pi * np.arange(nu) / nu)[:, None]
    v = (2 * np.pi * np.arange(nv) / nv)[None, :]
    ph = twists * u + phase
    cx, cy = np.cos(v), np.sin(v)
    px = a * np.sign(cx) * np.abs(cx) ** 0.70
    py = b * np.sign(cy) * np.abs(cy) ** 0.70
    rad = px * np.cos(ph) - py * np.sin(ph)          # along the ring radius
    up = px * np.sin(ph) + py * np.cos(ph)           # along the ring axis
    X = (R + rad) * np.cos(u)
    Y = (R + rad) * np.sin(u)
    Z = up + 0 * u
    verts = np.stack([X, Y, Z], -1).reshape(-1, 3)
    shift = int(round(twists * nv)) % nv              # where vertex j of the last ring lands on the first ring
    faces = []
    for i in range(nu):
        i1, sh = (i + 1) % nu, (shift if i == nu - 1 else 0)
        for j in range(nv):
            j1 = (j + 1) % nv
            faces.append((i * nv + j, i1 * nv + (j + sh) % nv, i1 * nv + (j1 + sh) % nv, i * nv + j1))
    return verts, faces, {}


STAR_TIPS = [math.radians(a) for a in (-110, -20, 70, 160)]      # tip directions of the brand star (SVG angles, y down)


def ray_burst(n=940, crown=46, seed=7):
    """Answer: fine blades radiating from the centre; a crown of broader blue blades; longest toward the star's four tips."""
    rnd = random.Random(seed)
    verts, faces, uu, kind, tip = [], [], [], [], []

    def blade(d, L, w, k, tp, flat=1.0):
        side = d.cross(Vector((0, 1, 0)))
        if side.length < 1e-4:
            side = Vector((1, 0, 0))
        side.normalize()
        up = d.cross(side).normalized() * flat
        base = len(verts)
        for s, wf in ((0.04, 0.55), (0.35, 1.0), (1.0, 0.04)):
            ww = w * wf
            for off in (side * ww, up * ww, -side * ww, -up * ww):
                verts.append(tuple(d * (L * s) + off))
                uu.append(s)
                kind.append(k)
                tip.append(tp)
        for seg in range(2):
            for q in range(4):
                a0, a1 = base + seg * 4 + q, base + seg * 4 + (q + 1) % 4
                faces.append((a0, a1, a1 + 4, a0 + 4))

    for _ in range(n):
        ang = rnd.uniform(-math.pi, math.pi)
        near = min(abs(math.atan2(math.sin(ang - t), math.cos(ang - t))) for t in STAR_TIPS)
        boost = math.exp(-(near / 0.20) ** 2)
        depth = rnd.uniform(-0.75, 0.75) * (1 - 0.7 * boost)
        d = Vector((math.cos(ang), depth, -math.sin(ang))).normalized()
        L = rnd.uniform(0.60, 1.0)
        blade(d, L, rnd.uniform(0.0035, 0.0085) * (1 + 0.9 * boost), 0.0, boost * max(0.0, 1 - 3.0 * abs(d.y)))   # only in-plane rays feed the star
    for _ in range(crown):
        ang = math.radians(rnd.uniform(-168, -12))                 # upper half (SVG y down → negative angles point up)
        depth = rnd.uniform(-0.9, -0.15)
        d = Vector((math.cos(ang), depth, -math.sin(ang))).normalized()
        near = min(abs(math.atan2(math.sin(ang - t), math.cos(ang - t))) for t in STAR_TIPS)
        blade(d, rnd.uniform(0.40, 0.70), rnd.uniform(0.022, 0.04), 1.0, math.exp(-(near / 0.25) ** 2), flat=0.35)
    return verts, faces, {'uu': uu, 'kind': kind, 'tip': tip}


def sparkles(t, n=80, seed=3, period=None):
    """Tiny four-point glints scattered through the burst, twinkling."""
    rnd = random.Random(seed)
    verts, faces, tw = [], [], []
    for k in range(n):
        ang = rnd.uniform(0, 2 * math.pi)
        rad = 0.12 + 0.66 * rnd.random() ** 0.8
        y = rnd.uniform(-0.5, 0.1)
        s_ = rnd.uniform(0.010, 0.024)
        phase, speed = rnd.uniform(0, 6.28), rnd.uniform(5.0, 9.0)
        if period:                                    # a loop: each glint twinkles a whole number of times per period
            speed = max(1, round(speed * period / (2 * math.pi))) * 2 * math.pi / period
        twk = (0.5 + 0.5 * math.sin(phase + speed * t)) ** 2
        c = Vector((rad * math.cos(ang), y, rad * math.sin(ang) - 0.05))
        base = len(verts)
        verts.append(tuple(c))
        tw.append(twk)
        for q in range(8):
            a_ = q * math.pi / 4 + 0.35
            r_ = s_ * (1.0 if q % 2 == 0 else 0.22)
            verts.append(tuple(c + Vector((r_ * math.cos(a_), 0, r_ * math.sin(a_)))))
            tw.append(twk * (0.15 if q % 2 == 0 else 0.8))
        for q in range(8):
            faces.append((base, base + 1 + q, base + 1 + (q + 1) % 8))
    return verts, faces, {'tw': tw}


def star_rho():
    sf = json.loads((REPO / 'custom-code/brand/jubo-ai/star-flare.json').read_text())
    raw = base64.b64decode(sf['star']['rho16'])
    return [v / 65535 for v in struct.unpack('<%dH' % (len(raw) // 2), raw)], sf


def brand_star(radius, rings=6):
    """The four-point star of the Jubo AI star flare (boundary from star-flare.json), as a flat fan facing the camera."""
    rho, _ = star_rho()
    n = len(rho)
    verts, faces, uu = [(0, 0, 0)], [], [0.0]
    for ring in range(1, rings + 1):
        f = ring / rings
        for k, r in enumerate(rho):
            th = -math.pi + 2 * math.pi * (k + 0.5) / n
            verts.append((radius * r * f * math.cos(th), 0, -radius * r * f * math.sin(th)))    # SVG y down → Blender z up
            uu.append(f * min(1.0, r / 0.55))
    for k in range(n):
        faces.append((0, 1 + k, 1 + (k + 1) % n))
    for ring in range(1, rings):
        a0, b0 = 1 + (ring - 1) * n, 1 + ring * n
        for k in range(n):
            k1 = (k + 1) % n
            faces.append((a0 + k, b0 + k, b0 + k1, a0 + k1))
    return verts, faces, {'uu': uu}


# ---------------------------------------------------------------- logo mark (exact outlines from the SVG)
LOGO_SVG = REPO / 'custom-code/brand/n-copilot/n-copilot-mark.svg'
LOGO_C = (123.92, 59.845)                 # centre of the mark in its viewBox
LOGO_K = 2.70 / 247.84                    # world units per SVG unit: the mark ends ~60 % of the frame wide
LOGO_AXIS = math.radians(17.9)            # long axis of the mark (−17.9° in SVG, y down → +17.9° with z up)
STAR_NOTCH = 24.94                        # tip radius of the four-point star that fits the gap between the blades


def svg_paths():
    """Each path of the mark as a list of cubic segments [(p0, c1, c2, p1), ...] in SVG units (absolute M/L/C only)."""
    txt = LOGO_SVG.read_text()
    out = []
    for d in re.findall(r'<path[^>]*\sd="([^"]+)"', txt):
        toks = re.findall(r'[MLCZ]|-?\d*\.?\d+(?:e-?\d+)?', d)
        i, cur, segs, cmd = 0, None, [], None
        while i < len(toks):
            if toks[i] in 'MLCZ':
                cmd = toks[i]
                i += 1
                if cmd == 'Z':
                    continue
            if cmd == 'M':
                cur = (float(toks[i]), float(toks[i + 1]))
                i += 2
                cmd = 'L'
            elif cmd == 'L':
                nxt = (float(toks[i]), float(toks[i + 1]))
                i += 2
                c1 = (cur[0] + (nxt[0] - cur[0]) / 3, cur[1] + (nxt[1] - cur[1]) / 3)
                c2 = (cur[0] + (nxt[0] - cur[0]) * 2 / 3, cur[1] + (nxt[1] - cur[1]) * 2 / 3)
                segs.append((cur, c1, c2, nxt))
                cur = nxt
            elif cmd == 'C':
                v = [float(x) for x in toks[i:i + 6]]
                i += 6
                segs.append((cur, (v[0], v[1]), (v[2], v[3]), (v[4], v[5])))
                cur = (v[4], v[5])
            else:
                raise ValueError('unsupported path command ' + str(cmd))
        out.append(segs)
    assert len(out) == 2, 'the mark must be exactly two blades'
    return out


def logo_blade(name, segs, depth, mat):
    """One blade as a filled 2D Bézier curve (the SVG cubics are carried over exactly), extruded by `depth`."""
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '2D'
    cu.fill_mode = 'BOTH'
    cu.resolution_u = 32
    cu.extrude = depth / 2

    def loc(pt):
        return ((pt[0] - LOGO_C[0]) * LOGO_K, -(pt[1] - LOGO_C[1]) * LOGO_K, 0.0)

    closed = math.dist(segs[-1][3], segs[0][0]) < 1e-6
    n = len(segs) if closed else len(segs) + 1
    sp = cu.splines.new('BEZIER')
    sp.bezier_points.add(n - 1)
    sp.use_cyclic_u = True
    for k in range(n):
        bp = sp.bezier_points[k]
        bp.handle_left_type = bp.handle_right_type = 'FREE'
        if k < len(segs):
            bp.co = loc(segs[k][0])
            bp.handle_right = loc(segs[k][1])
        else:                                            # open path: last anchor, straight back to the start
            bp.co = loc(segs[-1][3])
            a, b = segs[-1][3], segs[0][0]
            bp.handle_right = loc((a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3))
        if k > 0:
            bp.handle_left = loc(segs[k - 1][2])
        elif closed:
            bp.handle_left = loc(segs[-1][2])
        else:
            a, b = segs[-1][3], segs[0][0]
            bp.handle_left = loc((a[0] + (b[0] - a[0]) * 2 / 3, a[1] + (b[1] - a[1]) * 2 / 3))
    ob = bpy.data.objects.new(name, cu)
    bpy.context.scene.collection.objects.link(ob)
    ob.active_material = mat
    return ob


def mat_blade(L):
    """Teal Air, self-lit so the front face is exactly #20EDF1 when it faces the camera; a soft pearly gloss while it moves."""
    m, g = new_mat('blade')
    geo = g.geo()
    c = g.facing()
    edge = g.math('SUBTRACT', 1.0, c)
    body = g.mixc(g.sstep(c, 0.15, 0.85), TEAL, AIR)                   # walls and tilted faces fall toward Jubo Teal
    px, py, pz = g.sep(geo['Position'])
    along = g.math('ADD', g.math('MULTIPLY', px, math.cos(LOGO_AXIS)), g.math('MULTIPLY', pz, math.sin(LOGO_AXIS)))
    band = g.math('EXPONENT', g.math('MULTIPLY', g.math('POWER', g.math('DIVIDE', g.math('SUBTRACT', along, L.sweep_x), 0.22), 2.0), -1.0))
    body = g.mixc(g.math('MULTIPLY', band, L.sweep), body, '#EFFFFF')   # one highlight passing along the long axis
    em = g.emission(body, 1.0)
    gl = g.node('ShaderNodeBsdfGlossy')
    g.put(gl.inputs['Color'], '#F2FFFF')
    gl.inputs['Roughness'].default_value = 0.22
    w = g.math('MULTIPLY', g.math('MULTIPLY_ADD', g.math('POWER', edge, 2.0), 0.6, 0.22), L.sheen)
    surf = g.mixs(w, em, gl.outputs[0])
    g.out(g.mixs(L.op, g.transparent(), surf))
    return m


# ---------------------------------------------------------------- frame description
def base_params(t=0.0):
    p = NS()
    p.t = t
    p.ph = 2 * math.pi * t / FILM_T                 # everything that must loop runs on this phase
    p.film_phase = t / FILM_T                       # one full turn of the cyclic film ramp per loop
    p.w = NS(idle=0.0, read=0.0, think=0.0, answer=0.0)
    p.shell_s, p.shell_op, p.film_body, p.shell_spec = 1.0, 1.0, 0.30, 0.07
    p.halo, p.shadow = 0.42, 0.42
    p.glow_op, p.glow_color, p.glow_s = 0.0, 0.0, 1.0
    p.cont_op, p.cont_rot = 0.0, 0.0
    p.wave_op, p.wave_s, p.wave_t, p.wave_amp, p.wave_roll = 0.0, 1.0, t, 1.0, 0.0
    p.loop_op, p.loop_s, p.loop_spin, p.loop_tilt = 0.0, 1.0, 0.0, 0.0
    p.ray_op, p.ray_len, p.ray_focus, p.ray_rot = 0.0, 1.0, 0.0, 0.0
    p.core, p.spark_op, p.core_s = 0.0, 0.0, 1.0
    p.star_op, p.star_s, p.star_rot, p.star_white = 0.0, 1.0, 0.0, 0.0
    p.mist, p.bloom = 0.30, 0.5
    p.logo = None
    p.halo_r, p.star_y, p.star_glow = None, -0.30, 1.0
    p.focus, p.fstop = 0.55, 0.15
    p.drift_k, p.breathe_n, p.wave_cyc, p.spark_period = 1.0, 2, None, None      # loops override these (see loop_params)
    return p


STAR_IN_STILL = [0.95]


def args_star():
    return STAR_IN_STILL[0]


def params_from_weights(weights, t):
    """Stills and simple cross-dissolves: everything follows directly from the four state weights."""
    p = base_params(t)
    g, r, k, a = (weights[s] for s in STATES)
    p.w = NS(idle=g, read=r, think=k, answer=a)
    p.glow_op = 0.80 * g + 0.34 * r + 0.30 * k + 0.36 * a
    p.glow_color = g / max(1e-6, g + r + k + a)
    p.film_body = 0.30 * g + 0.16 * (r + k + a)
    p.cont_op = g
    p.wave_op, p.wave_s = r, 0.8 + 0.2 * r
    p.loop_op, p.loop_s, p.loop_spin = k, 0.7 + 0.3 * k, 0.9 * t
    p.ray_op, p.ray_len = a, 0.4 + 0.6 * a
    p.core, p.spark_op, p.core_s = 0.55 * a, a, 0.9
    p.star_op, p.star_s = a * args_star(), 0.50
    p.focus = 0.80 * g + 0.25 * r + 0.50 * k + 0.30 * a
    p.fstop = 0.15 + 0.07 * g
    return p


def film_params(t):
    """The 12 s master film: idle → read → think → answer (burst → brand star) → idle, loopable."""
    t = t % FILM_T
    p = base_params(t)
    in_read, out_read = win(t, 1.55, 2.45), win(t, 4.05, 4.85)
    in_think, out_think = win(t, 4.15, 5.0), win(t, 6.95, 7.50)
    in_ans, out_ans = win(t, 7.05, 7.55), win(t, 9.50, 10.45)
    r = in_read * (1 - out_read)
    k = in_think * (1 - out_think)
    a = in_ans * (1 - out_ans)
    g = clamp(1 - in_read + out_ans)                     # rest: out by 2.45, back from 9.5
    wsum = max(1e-6, g + r + k + a)
    p.w = NS(idle=g / wsum, read=r / wsum, think=k / wsum, answer=a / wsum)

    # rest glow and ribs
    p.glow_op = 0.80 * g + (1 - g) * (0.34 * r + 0.30 * k + 0.36 * a) / max(1e-6, r + k + a) if g < 1 else 0.80
    p.glow_color = g
    p.glow_s = 0.94 + 0.06 * g
    p.film_body = 0.30 * g + 0.16 * (1 - g)
    p.cont_op = g
    p.cont_rot = 0.10 * math.sin(p.ph) + (0.55 * in_read if t < 6 else -0.55 * (1 - out_ans))

    # wave: unrolls out of the ribs, undulates, then rolls up and shrinks as the loop takes over
    p.wave_op = r
    p.wave_s = lerp(0.72, 1.0, out_back(in_read, 1.4)) * lerp(1.0, 0.62, out_read)
    p.wave_t = 2.1 * (t - 2.0)
    p.wave_amp = lerp(0.3, 1.0, in_read) * lerp(1.0, 1.5, out_read)
    p.wave_roll = lerp(-0.6, 0.0, smooth(in_read)) + 1.2 * out_read ** 2

    # loop: becomes solid quickly while still small, grows with a little overshoot, spins, collapses into the core
    p.loop_op = win(t, 4.10, 4.70) * (1 - win(t, 7.15, 7.50))
    p.loop_s = lerp(0.22, 1.0, out_back((t - 4.10) / 1.6, 1.4)) * lerp(1.0, 0.22, win(t, 6.90, 7.50) ** 1.3)
    spin_t = t - 4.0
    p.loop_spin = 1.15 * spin_t + 2.4 * win(t, 6.7, 7.5) ** 2 - 1.2 * (1 - win(t, 4.15, 5.2))
    p.loop_tilt = 0.12 * math.sin(1.1 * spin_t)

    # burst: anticipation (a held, tight core), overshoot, settle, then resolve into the star
    b = (t - 7.10)
    if b < 0.40:
        length = lerp(0.10, 0.24, smooth(b / 0.25)) * lerp(1.0, 0.80, win(b, 0.25, 0.40))       # gather, then dip
    elif b < 0.90:
        length = lerp(0.19, 1.13, 1 - (1 - (b - 0.40) / 0.50) ** 3)                             # snap out past the mark
    else:
        length = lerp(1.13, 1.0, smooth((b - 0.90) / 0.45))                                     # settle
    resolve = win(t, 8.35, 8.95)
    melt = out_ans
    p.ray_len = length * lerp(1.0, 0.90, resolve)
    p.ray_op = in_ans * lerp(1.0, 0.60, resolve) * (1 - win(t, 9.45, 9.95))
    p.ray_focus = resolve
    p.core = win(t, 7.0, 7.3) * lerp(lerp(1.0, 0.8, win(t, 7.5, 8.2)), 0.0, resolve) * (1 - melt)
    p.core_s = lerp(0.45, 1.05, win(t, 7.0, 7.45)) * (1 + 0.06 * math.sin(2 * math.pi * (t - 7.0) / 0.25) * (1 - win(t, 7.4, 7.6))) * lerp(1.0, 1.25, win(t, 7.5, 7.75)) * lerp(1.0, 0.8, win(t, 7.75, 8.3))
    p.spark_op = in_ans * (1 - 0.6 * resolve) * win(t, 7.45, 7.8) * (1 - melt)
    p.star_op = resolve * (1 - win(t, 9.55, 10.25))
    pulse = 1 + 0.03 * math.sin(2 * math.pi * (t - 8.95) / 0.9) * win(t, 8.9, 9.1) * (1 - melt)
    p.star_s = lerp(0.40, 1.0, out_back((t - 8.35) / 0.65, 2.0)) * pulse * lerp(1.0, 1.7, melt ** 1.2)
    p.star_rot = lerp(-0.6, 0.0, out_back((t - 8.35) / 0.7, 1.2))
    p.star_white = win(t, 9.5, 10.0)
    p.halo = 0.42 + 0.10 * a * (1 - resolve * 0.5) + 0.04 * k
    p.focus = 0.80 * p.w.idle + 0.25 * p.w.read + 0.50 * p.w.think + 0.30 * p.w.answer
    p.fstop = 0.15 + 0.07 * p.w.idle
    return p


LOOP_T = 4.0
LOOP_FILM = {'idle': 0.04, 'read': 0.27, 'think': 0.46, 'answer': 0.75}     # where each state's still sat on the shell's colour ramp in the film


def loop_params(state, t):
    """One state held as a seamless LOOP_T loop. Every moving thing runs on the same phase, so all four loops breathe together
    and the page can cross-dissolve from one to another at any moment."""
    t = t % LOOP_T
    cyc = 2 * math.pi * t / LOOP_T
    p = params_from_weights({s: float(s == state) for s in STATES}, t)
    p.ph = cyc
    p.drift_k = 0.4                                   # smaller circles at the film's speed: a 4 s loop instead of a 12 s one
    p.breathe_n = 1
    p.film_phase = LOOP_FILM[state] + 0.07 * math.sin(cyc)
    p.cont_rot = 0.10 * math.sin(cyc)
    p.wave_cyc = cyc
    p.wave_amp = 1.0
    p.loop_spin = cyc                                 # one full turn: the band is back where it started
    p.loop_tilt = 0.10 * math.sin(cyc)
    p.spark_period = LOOP_T
    if state == 'answer':                             # the resolved brand star of the film (t ≈ 9 s), held with a slow pulse
        p.ray_op, p.ray_len, p.ray_focus = 0.60, 0.90 * (1 + 0.02 * math.sin(cyc + 1.0)), 1.0
        p.core, p.spark_op = 0.0, 0.40
        p.star_op, p.star_s = 1.0, 1 + 0.025 * math.sin(2 * cyc)
        p.glow_s, p.halo = 0.94, 0.47
    return p


STING_T = 4.0


def sting_params(s):
    """The 4 s logo sting: the star held in the bubble → the bubble lets go → the two blades unfold around the star →
    the star gives way to the gap between them → the mark rests front-on, flat and exactly Teal Air."""
    s = clamp(s, 0.0, STING_T)
    p = film_params(9.25)
    tt = 9.25 + 0.6 * s
    p.t, p.ph, p.film_phase = tt, 2 * math.pi * tt / FILM_T, tt / FILM_T
    go = win(s, 0.45, 1.75)
    p.shell_s = 1 + 1.9 * go ** 1.6
    p.shell_op = 1 - win(s, 0.55, 1.55)
    p.glow_op *= p.shell_op
    p.film_body *= p.shell_op
    p.halo_r = lerp(1.0, 1.25, go)
    p.halo = lerp(0.40, 0.30, go)
    p.shadow = 0.42 * (1 - win(s, 0.4, 1.2))
    p.ray_op = 0.6 * (1 - win(s, 0.0, 0.7))
    p.ray_len = 0.9 + 0.15 * win(s, 0.0, 0.7)
    p.ray_focus = 1.0
    p.core = p.spark_op = 0.0
    fit = STAR_NOTCH * LOGO_K / 0.50                                    # star scale at which it fits the gap exactly
    p.star_s = lerp(1.0 + 0.03 * math.sin(2 * math.pi * s / 0.9), fit, smooth((s - 0.45) / 1.0))
    p.star_y = lerp(-0.30, 0.0, win(s, 0.45, 1.45))
    p.star_rot = 0.0
    p.star_op = 1 - win(s, 2.15, 2.85)
    p.star_glow = 1 - win(s, 1.6, 2.4)
    p.star_white = 0.0
    L = NS()
    o = (s - 0.95) / 1.35
    L.op = win(s, 0.95, 1.35)
    L.fold = math.radians(86) * (1 - out_back(o, 1.25))                 # wings unfolding about the long axis, slight overshoot
    L.scale = lerp(0.55, 1.0, out_back(o, 1.1))
    L.roll = math.radians(-24) * (1 - smooth(o))
    settle = win(s, 2.3, 3.1)
    L.depth = lerp(0.07, 0.004, settle)
    L.sheen = 0.55 * (1 - win(s, 2.5, 3.3))
    sw = (s - 2.25) / 0.9
    L.sweep = 0.75 * math.sin(math.pi * clamp(sw)) ** 2
    L.sweep_x = lerp(-1.7, 1.7, clamp(sw))
    p.logo = L
    p.focus = lerp(0.30, 0.0, win(s, 0.45, 1.5))
    p.fstop = lerp(0.15, 1.2, win(s, 1.8, 3.0))
    p.mist = lerp(0.30, 0.0, win(s, 2.4, 3.3))
    p.bloom = lerp(0.5, 0.0, win(s, 2.4, 3.3))
    return p


# ---------------------------------------------------------------- scene
def build(p, args):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    cy = sc.cycles
    cy.device = 'CPU'
    cy.samples = args.samples
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = args.noise
    cy.adaptive_min_samples = max(8, args.samples // 3)
    cy.use_denoising = True
    cy.max_bounces = 6
    cy.diffuse_bounces = 2
    cy.glossy_bounces = 3
    cy.transmission_bounces = 2
    cy.transparent_max_bounces = 256
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    cy.sample_clamp_indirect = 4.0
    w, h = (int(v) for v in args.size.split('x'))
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.render.film_transparent = False
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGB'
    sc.view_settings.view_transform = 'Standard'
    sc.render.threads_mode = 'FIXED'
    sc.render.threads = args.threads
    build_world(p, w / h)

    cam = bpy.data.cameras.new('cam')
    cam.lens = 85
    cam.dof.use_dof = True
    cam.dof.focus_distance = CAM_D - (p.focus if args.focus is None else args.focus)
    cam.dof.aperture_fstop = p.fstop if args.fstop is None else args.fstop
    cam.dof.aperture_blades = 0
    co = bpy.data.objects.new('cam', cam)
    co.location = (0, -CAM_D, 0)
    co.rotation_euler = Euler((math.pi / 2, 0, 0))
    sc.collection.objects.link(co)
    sc.camera = co

    breathe = 1 + 0.012 * math.sin(p.breathe_n * p.ph)
    if p.shell_op > 0.002:
        shell = uv_sphere('shell', 1.0, 128, 64, mat_shell(p))
        shell.scale = (breathe * p.shell_s,) * 3
        shell.rotation_euler = Euler((0.2, 0.3, 0.0))
        inner = uv_sphere('inner', 0.957, 128, 64, mat_inner(p))
        inner.scale = (breathe * p.shell_s,) * 3

    if p.glow_op > 0.002:
        glow = uv_sphere('glow', 0.90, 64, 32, mat_glow(p))
        glow.scale = (p.glow_s,) * 3
        glow.location = (0.03 * math.sin(p.ph), 0, 0.03 * math.cos(p.ph))

    if p.cont_op > 0.002:
        ob = add_mesh('contours', *contour_sheet(), mat=mat_contours(p))
        ob.rotation_euler = Euler((0.05 * math.sin(p.ph + 1.0), 0.0, 0.0))
        ob.rotation_euler.rotate_axis('Y', p.cont_rot)

    if p.wave_op > 0.002:
        ob = add_mesh('wave', *wave_ribbon(p.wave_t, p.wave_amp, cyc=p.wave_cyc), mat=mat_wave(p))
        ob.scale = (lerp(0.85, 1.0, p.wave_s), p.wave_s, p.wave_s)
        ob.rotation_euler = Euler((math.radians(-14) + p.wave_roll, 0, math.radians(-5)))

    if p.loop_op > 0.002:
        ob = add_mesh('loop', *twisted_loop(twists=args.twists), mat=mat_loop(p))
        ob.scale = (p.loop_s,) * 3
        # ring axis leans toward the camera so the hole reads; the loop spins about its own axis
        ob.rotation_euler = (Euler((math.radians(52) + p.loop_tilt, math.radians(-16), math.radians(8))).to_matrix()
                             @ Matrix.Rotation(p.loop_spin, 3, 'Z')).to_euler()

    if p.ray_op > 0.002:
        ob = add_mesh('rays', *ray_burst(), smooth_shade=False, mat=mat_rays(p))
        ob.scale = (p.ray_len,) * 3
        ob.rotation_euler = Euler((0, p.ray_rot * 0.0, 0))
    if p.core > 0.002:
        core = uv_sphere('core', 0.21, 48, 24, mat_core(p))
        core.scale = (p.core_s,) * 3
    if p.spark_op > 0.002:
        ob = add_mesh('spark', *sparkles(p.t, period=p.spark_period), smooth_shade=False, mat=mat_spark(p))
        ob.scale = (lerp(0.5, 1.0, clamp(p.ray_len)),) * 3
    if p.star_op > 0.002:
        ob = add_mesh('star', *brand_star(0.50), smooth_shade=False, mat=mat_star(p))
        ob.location = (0, p.star_y, 0)
        ob.scale = (p.star_s,) * 3
        ob.rotation_euler = Euler((0, p.star_rot, 0))
        gl = add_mesh('starglow', *brand_star(0.50), smooth_shade=False, mat=mat_star(p, glow=True))
        gl.location = (0, p.star_y + 0.05, 0)
        gl.scale = (p.star_s * 1.45,) * 3
        gl.rotation_euler = Euler((0, p.star_rot, 0))
    if p.logo is not None and p.logo.op > 0.002:
        L = p.logo
        mat = mat_blade(L)
        axis = Vector((math.cos(LOGO_AXIS), 0.0, math.sin(LOGO_AXIS)))
        base = Matrix.Rotation(math.pi / 2, 4, 'X')                    # curve plane XY → world XZ, facing the camera
        for k, segs in enumerate(svg_paths()):
            ob = logo_blade('blade%d' % k, segs, L.depth, mat)
            cy_svg = sum(sg[0][1] for sg in segs) / len(segs)
            sign = 1.0 if cy_svg < LOGO_C[1] else -1.0                 # upper blade folds one way, lower the other
            ob.matrix_world = (Matrix.Rotation(sign * L.fold, 4, axis) @ Matrix.Rotation(L.roll, 4, 'Y')
                               @ Matrix.Scale(L.scale, 4) @ base)
    return sc


# ---------------------------------------------------------------- post (diffusion + bloom, numpy)
def _blur(x, sigma):
    h, w = x.shape[:2]
    pad = int(min(3 * sigma + 1, min(h, w) - 1))
    xp = np.pad(x, ((pad, pad), (pad, pad), (0, 0)), mode='reflect')
    H, W = xp.shape[:2]
    fy = np.fft.fftfreq(H)[:, None]
    fx = np.fft.rfftfreq(W)[None, :]
    k = np.exp(-2 * (np.pi * sigma) ** 2 * (fx * fx + fy * fy))
    out = np.fft.irfft2(np.fft.rfft2(xp, axes=(0, 1)) * k[..., None], s=(H, W), axes=(0, 1))
    return out[pad:pad + h, pad:pad + w]


def post(path, mist, bloom, seed=0):
    img = bpy.data.images.load(path)
    w, h = img.size
    a = np.empty(w * h * 4, np.float32)
    img.pixels.foreach_get(a)
    a = a.reshape(h, w, 4)
    s = a[..., :3].astype(np.float64)
    lin_ = np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4)
    soft = _blur(lin_, 0.006 * h)
    wide = _blur(lin_, 0.030 * h)
    hi = np.clip(lin_ - 0.90, 0, None)
    glow = _blur(hi, 0.022 * h)
    o = lin_ * (1 - mist) + (0.6 * soft + 0.4 * wide) * mist + bloom * glow
    o = np.clip(o, 0, 1)
    o = np.where(o <= 0.0031308, o * 12.92, 1.055 * o ** (1 / 2.4) - 0.055)
    rng = np.random.default_rng(seed)
    o += (rng.random(o.shape) - 0.5) / 255.0                           # dither: keeps the pastel gradients from banding
    a[..., :3] = np.clip(o, 0, 1)
    a[..., 3] = 1.0
    img.pixels.foreach_set(a.ravel())
    img.save()
    bpy.data.images.remove(img)


def render(p, out, args, seed=0):
    t0 = time.time()
    sc = build(p, args)
    sc.cycles.seed = seed
    sc.render.filepath = out
    bpy.ops.render.render(write_still=True)
    t1 = time.time()
    if not args.nopost:
        post(out, p.mist, p.bloom, seed)
    return round(t1 - t0, 1), round(time.time() - t1, 1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('out')
    ap.add_argument('--state', default='idle', choices=STATES)
    ap.add_argument('--mix', help='a,b,t → cross-dissolve from state a to state b at t (0–1)')
    ap.add_argument('--time', type=float, default=0.0)
    ap.add_argument('--film-time', type=float)
    ap.add_argument('--film-range', help='a,b[,step] → frames a..b-1 of the film into the directory <out>')
    ap.add_argument('--sting-time', type=float)
    ap.add_argument('--sting-range', help='a,b[,step] → frames a..b-1 of the logo sting into the directory <out>')
    ap.add_argument('--loop', choices=STATES, help='render this state as a seamless loop into the directory <out>')
    ap.add_argument('--loop-range', help='a,b[,step] → only these frames of the loop (default: all LOOP_T × FPS)')
    ap.add_argument('--samples', type=int, default=48)
    ap.add_argument('--noise', type=float, default=0.03)
    ap.add_argument('--size', default='960x720')
    ap.add_argument('--threads', type=int, default=3)
    ap.add_argument('--fstop', type=float)
    ap.add_argument('--focus', type=float, help='focus plane, units in front of the bubble centre')
    ap.add_argument('--nopost', action='store_true')
    ap.add_argument('--set', action='append', help='override a frame parameter, key=value')
    ap.add_argument('--twists', type=float, default=0.5)
    args = ap.parse_args()

    if args.loop:
        n = round(LOOP_T * FPS)
        parts = [int(v) for v in args.loop_range.split(',')] if args.loop_range else [0, n]
        os.makedirs(args.out, exist_ok=True)
        for f in range(parts[0], parts[1], parts[2] if len(parts) > 2 else 1):
            path = os.path.join(args.out, '%04d.png' % f)
            if os.path.exists(path):
                continue
            tmp = os.path.join(args.out, 'tmp-%04d.png' % f)
            secs = render(loop_params(args.loop, f / FPS), tmp, args, seed=0)      # one seed for the whole loop: the grain stays put instead of boiling
            os.replace(tmp, path)
            print(json.dumps({'loop': args.loop, 'frame': f, 'render_s': secs[0], 'post_s': secs[1]}), flush=True)
        return

    if args.film_range or args.sting_range:
        fn = film_params if args.film_range else sting_params
        parts = [int(v) for v in (args.film_range or args.sting_range).split(',')]
        a, b, step = parts[0], parts[1], (parts[2] if len(parts) > 2 else 1)
        os.makedirs(args.out, exist_ok=True)
        for f in range(a, b, step):
            path = os.path.join(args.out, '%04d.png' % f)
            if os.path.exists(path):
                continue
            tmp = os.path.join(args.out, 'tmp-%04d.png' % f)
            secs = render(fn(f / FPS), tmp, args, seed=f)
            os.replace(tmp, path)
            print(json.dumps({'frame': f, 'render_s': secs[0], 'post_s': secs[1]}), flush=True)
        return

    if args.sting_time is not None:
        p = sting_params(args.sting_time)
    elif args.film_time is not None:
        p = film_params(args.film_time)
    else:
        weights = {s: 0.0 for s in STATES}
        if args.mix:
            a, b, tt = args.mix.split(',')
            tt = smooth(float(tt))
            weights[a] += 1 - tt
            weights[b] += tt
        else:
            weights[args.state] = 1.0
        p = params_from_weights(weights, args.time)
    for kv in args.set or []:                      # look-dev overrides, e.g. --set ray_op=0
        k, v = kv.split('=')
        setattr(p, k, float(v))
    secs = render(p, args.out, args)
    print(json.dumps({'out': args.out, 'render_s': secs[0], 'post_s': secs[1], 'samples': args.samples, 'size': args.size}))


if __name__ == '__main__':
    main()
