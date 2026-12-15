"""Light sprites for the Jubo AI page's beams and the bubble's rim glow (Blender Cycles, transparent film).

  <blender python> light_sprites.py <outdir> [--only comet,thread,corona] [--samples 96] [--threads 3]   render *-raw.png
  python3 light_sprites.py <outdir> --post [--only …] [--webp <dir>]                               diffusion, bloom, grade → *.png (+ WebP)

The page animates these with transform and opacity only, so the light keeps the orb's rendered look
without costing a frame sequence:

  comet.png    light travelling into the bubble: a bright head, a tapering tail that falls back out of focus,
               two hairline filaments that gather into the head (they echo the fine lines inside the orb)
  thread.png   light leaving the bubble: one clean thread with a soft head
  corona.png   the bubble's rim catching the light: brightest at 9 o'clock, fading around the rim.
               Framed so the bubble spans 1 / 1.75 of the image: on the pinned film the bubble fills its slot exactly
               (motion.js place()), and the page lays this image over the slot at 175 %.

Colours use the orb's source palette (orb_scene.py) and are re-coloured with the same grade as the orb frames
(../../jubo-ai-hub/grade.py teal), so the light and the bubble always match. Output is straight-alpha RGBA PNG at
the render size; --post --webp <dir> also scales and encodes jubo-ai-light-<name>.webp, the files uploaded to Webflow Assets.
"""
import argparse, json, math, os, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parents[2] / 'jubo-ai-hub'))
import numpy as np

if '--post' not in sys.argv:             # rendering runs in Blender's Python; the post step runs in any Python with Pillow
    import bpy
    from mathutils import Euler
    import orb_scene as O                # palette, node helper, mesh helpers

CAM_D = 10.5                             # = orb_scene.CAM_D
LENS = 85.0
# bubble (r = 1) projected radius on the sensor, in mm: f · tan(asin(1 / D))
BUBBLE_MM = LENS / math.sqrt(CAM_D * CAM_D - 1.0)
BUBBLE_IN_SLOT = 1.0          # pinned film: motion.js place() scales the orb so the bubble's diameter equals the slot's width
CORONA_SCALE = 1.75


def setup(w, h, samples, threads, sensor, fstop=None, focus=0.0):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    cy = sc.cycles
    cy.device = 'CPU'
    cy.samples = samples
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = 0.01
    cy.use_denoising = False                # emission only: clean enough, and the denoiser would smear the alpha
    cy.max_bounces = 0
    cy.transparent_max_bounces = 64
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'Standard'
    sc.render.threads_mode = 'FIXED'
    sc.render.threads = threads
    world = bpy.data.worlds.new('world')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.0
    sc.world = world
    cam = bpy.data.cameras.new('cam')
    cam.lens = LENS
    cam.sensor_fit = 'HORIZONTAL'
    cam.sensor_width = sensor
    if fstop:
        cam.dof.use_dof = True
        cam.dof.focus_distance = CAM_D - focus
        cam.dof.aperture_fstop = fstop
        cam.dof.aperture_blades = 0
    co = bpy.data.objects.new('cam', cam)
    co.location = (0, -CAM_D, 0)
    co.rotation_euler = Euler((math.pi / 2, 0, 0))
    sc.collection.objects.link(co)
    sc.camera = co
    return sc


def tube(name, pts, radius, attrs, seg=20, mat=None):
    """A tube along a polyline. pts (n, 3), radius (n,), attrs: {name: (n,)} copied to every ring vertex."""
    pts = np.asarray(pts, float)
    n = len(pts)
    tan = np.gradient(pts, axis=0)
    tan /= np.linalg.norm(tan, axis=1, keepdims=True)
    ref = np.array([0.0, 1.0, 0.0])
    side = np.cross(tan, ref)
    side /= np.linalg.norm(side, axis=1, keepdims=True)
    up = np.cross(side, tan)
    a = np.linspace(0, 2 * math.pi, seg, endpoint=False)
    ring = (np.cos(a)[None, :, None] * side[:, None, :] + np.sin(a)[None, :, None] * up[:, None, :])
    verts = (pts[:, None, :] + ring * np.asarray(radius, float)[:, None, None]).reshape(-1, 3)
    faces = O.grid_faces(n, seg, wrap_v=True)
    rep = {k: np.repeat(np.asarray(v, float), seg) for k, v in attrs.items()}
    return O.add_mesh(name, verts, faces, rep, mat=mat)


def ball(name, r, loc, mat):
    ob = O.uv_sphere(name, r, 48, 24, mat)
    ob.location = loc
    return ob


def veil_mat(name, color_fn, alpha_fn, strength=1.0):
    m, g = O.new_mat(name)
    g.out(g.veil(color_fn(g), strength, alpha_fn(g)))
    return m


# ---------------------------------------------------------------- comet: light travelling into the bubble
def build_comet():
    """Head at x = +1.55, tail toward -X and back into depth (out of focus). Frame 4:1."""
    u = np.linspace(0, 1, 220) ** 0.8                         # 0 = tail end, 1 = head; denser toward the head
    x = -2.05 + 3.60 * u
    y = 1.6 * (1 - u) ** 1.7                                   # the tail falls back, so depth of field softens it
    z = 0.0 * u
    tail_col = lambda g: g.ramp(g.attr('u'), [(0.0, O.LILAC), (0.30, O.SKY), (0.60, O.TEAL), (0.84, O.AIR), (1.0, O.LTEAL)], 'B_SPLINE')
    tail_a = lambda g: g.math('POWER', g.attr('u'), 1.5)
    core = veil_mat('comet', tail_col, tail_a)
    tube('tail', np.stack([x, y, z], 1), 0.022 + 0.055 * u ** 3, {'u': u}, mat=core)
    haze = veil_mat('haze', lambda g: O.AIR, lambda g: g.math('MULTIPLY', g.math('POWER', g.attr('u'), 2.2), 0.20))
    tube('haze', np.stack([x, y, z], 1), 0.04 + 0.11 * u ** 2, {'u': u}, mat=haze)          # a soft glow around the tail, so it reads as light, not a needle
    # two hairline filaments that gather into the head
    for k, s in enumerate((1.0, -1.0)):
        off = s * 0.15 * (1 - u) ** 1.25
        fil = veil_mat('fil%d' % k, tail_col, lambda g: g.math('MULTIPLY', g.math('POWER', g.attr('u'), 1.2), 0.55))
        tube('fil%d' % k, np.stack([x, y + 0.05, z + off], 1), 0.011 + 0.006 * u, {'u': u}, seg=12, mat=fil)
    head = veil_mat('head', lambda g: O.WHITE, lambda g: 1.0)
    ball('head', 0.09, (1.55, 0, 0), head)
    halo = veil_mat('halo', lambda g: g.mixc(g.facing(), O.TEAL, O.LTEAL),
                    lambda g: g.math('MULTIPLY', g.math('POWER', g.facing(), 4.0), 0.9))
    ob = ball('halo', 0.34, (1.44, 0.02, 0), halo)
    ob.scale = (2.3, 1.0, 1.0)                                 # stretched along the travel; the high power keeps the falloff gaussian


def build_thread():
    """One clean thread, head at x = +1.55. Frame 4:1."""
    u = np.linspace(0, 1, 200)
    x = -2.05 + 3.60 * u
    col = lambda g: g.ramp(g.attr('u'), [(0.0, O.TEAL), (0.45, O.AIR), (0.85, O.LTEAL), (1.0, O.WHITE)], 'B_SPLINE')
    a = lambda g: g.math('POWER', g.attr('u'), 1.3)
    tube('thread', np.stack([x, 0 * u, 0 * u], 1), 0.016 + 0.020 * u ** 4, {'u': u}, mat=veil_mat('thread', col, a))
    glow = veil_mat('tglow', lambda g: O.AIR, lambda g: g.math('MULTIPLY', g.math('POWER', g.attr('u'), 2.0), 0.22))
    tube('tglow', np.stack([x, 0 * u, 0 * u], 1), 0.035 + 0.075 * u ** 2, {'u': u}, mat=glow)
    ball('head', 0.08, (1.55, 0, 0), veil_mat('head', lambda g: O.WHITE, lambda g: 1.0))
    halo = veil_mat('halo', lambda g: g.mixc(g.facing(), O.TEAL, O.LTEAL),
                    lambda g: g.math('MULTIPLY', g.math('POWER', g.facing(), 4.0), 0.85))
    ob = ball('halo', 0.31, (1.46, 0.02, 0), halo)
    ob.scale = (2.2, 1.0, 1.0)


# ---------------------------------------------------------------- corona: the rim catching the light
def build_corona(peak_deg=180.0, spread_deg=34.0, floor=0.10):
    """The silhouette of the r = 1 bubble, seen from the orb camera, as a thin ring of light.
    Brightness peaks at peak_deg (180 = 9 o'clock, measured counter-clockwise from 3 o'clock) and falls to `floor`."""
    rs = 0.958 * math.sqrt(1 - 1 / CAM_D ** 2)                 # the visible rim line sits just inside the silhouette
    yc = -1 / CAM_D                                            # …in the silhouette's plane, toward the camera
    zc = 0.0                                                   # place() centres the bubble on the slot
    th = np.linspace(0, 2 * math.pi, 721)
    d = np.angle(np.exp(1j * (th - math.radians(peak_deg))))   # signed distance to the peak, -π..π
    env = floor + (1 - floor) * np.exp(-(d / math.radians(spread_deg)) ** 2)
    hue = np.abs(d) / math.pi                                  # 0 at the peak → 1 opposite
    pts = np.stack([rs * np.cos(th), np.full_like(th, yc), zc + rs * np.sin(th)], 1)
    film = lambda g: g.ramp(g.attr('hue'), [(0.0, O.WHITE), (0.10, O.LTEAL), (0.24, O.AIR), (0.42, O.SKY), (0.62, O.LILAC), (0.85, '#D2C2FF'), (1.0, O.SKY)], 'B_SPLINE')
    rim = veil_mat('rim', film, lambda g: g.math('MULTIPLY', g.attr('env'), 1.0))
    tube('rim', pts, 0.008 + 0.012 * env, {'env': env, 'hue': hue}, seg=16, mat=rim)
    band = veil_mat('band', film, lambda g: g.math('MULTIPLY', g.math('MULTIPLY', g.attr('env'), g.math('POWER', g.facing(), 2.0)), 0.55))
    tube('band', pts, 0.05 + 0.05 * env, {'env': env, 'hue': hue}, seg=24, mat=band)
    spill = veil_mat('spill', film, lambda g: g.math('MULTIPLY', g.math('MULTIPLY', g.attr('env'), g.math('POWER', g.facing(), 4.0)), 0.30))
    tube('spill', pts * np.array([1.05, 1, 1.05]) + np.array([0, 0, 0.05 * zc]), 0.10 + 0.16 * env, {'env': env, 'hue': hue}, seg=24, mat=spill)
    # the light inside the glass, just past the rim where it enters
    px, pz = 0.80 * math.cos(math.radians(peak_deg)), 0.80 * math.sin(math.radians(peak_deg))
    inner = veil_mat('inner', lambda g: g.mixc(g.facing(), O.LTEAL, O.WHITE),
                     lambda g: g.math('MULTIPLY', g.math('POWER', g.facing(), 5.0), 0.70))
    ob = ball('inner', 0.42, (px, 0.15, zc + pz), inner)
    ob.scale = (0.50, 0.4, 1.0)
    ob.rotation_euler = Euler((0, -math.radians(peak_deg), 0))


# ---------------------------------------------------------------- post: diffusion + bloom on premultiplied light
def _blur(x, sigma):
    """Gaussian blur by FFT (same as orb_scene._blur)."""
    h, w = x.shape[:2]
    pad = int(min(3 * sigma + 1, min(h, w) - 1))
    xp = np.pad(x, ((pad, pad), (pad, pad), (0, 0)), mode='reflect')
    H, W = xp.shape[:2]
    fy = np.fft.fftfreq(H)[:, None]
    fx = np.fft.rfftfreq(W)[None, :]
    k = np.exp(-2 * (np.pi * sigma) ** 2 * (fx * fx + fy * fy))
    out = np.fft.irfft2(np.fft.rfft2(xp, axes=(0, 1)) * k[..., None], s=(H, W), axes=(0, 1))
    return out[pad:pad + h, pad:pad + w]


def post_rgba(path, out, mist, bloom, pal='teal'):
    from PIL import Image
    from grade import PALETTES, grade    # the orb's re-colour
    a = np.asarray(Image.open(path).convert('RGBA'), dtype=np.float64) / 255     # straight alpha, sRGB
    h = a.shape[0]
    s, al = a[..., :3], a[..., 3:4]
    lin_ = np.where(s <= 0.04045, s / 12.92, ((s + 0.055) / 1.055) ** 2.4)
    P = np.concatenate([lin_ * al, al], 2)                     # premultiplied colour + alpha, blurred together
    soft, wide = _blur(P, 0.006 * h), _blur(P, 0.030 * h)
    hi = np.clip(P - 0.55, 0, None)
    hi[..., 3] = hi[..., :3].max(2)
    glow = _blur(hi, 0.05 * h)
    o = P * (1 - mist) + (0.6 * soft + 0.4 * wide) * mist + bloom * glow
    A = np.clip(o[..., 3:4], 0, 1)
    rgb = np.clip(o[..., :3] / np.maximum(A, 1e-5), 0, 1)
    rgb = np.where(rgb <= 0.0031308, rgb * 12.92, 1.055 * rgb ** (1 / 2.4) - 0.055)
    rgb = grade(rgb, PALETTES[pal])
    px = np.concatenate([np.clip(rgb, 0, 1), A], 2)
    im = Image.fromarray((px * 255 + 0.5).astype(np.uint8), 'RGBA')
    im.save(out)
    return im


def webp(im, path, size):
    """Scale on premultiplied pixels (no dark fringe at the glow's edge) and encode with alpha."""
    from PIL import Image
    im = im.convert('RGBa').resize(size, Image.LANCZOS).convert('RGBA')
    im.save(path, 'WEBP', quality=90, alpha_quality=100, method=6)
    return os.path.getsize(path)


WEBP_SIZE = {'comet': (512, 128), 'thread': (512, 128), 'corona': (960, 960)}   # comet/thread show ~100–140 px wide; corona at 175 % of the orb
SPRITES = {
    # name: (builder, size, sensor mm, fstop, focus, mist, bloom). The builders need bpy (render step only).
    'comet': (build_comet, (1024, 256), 36.0 * 4.6 / 4.235, 0.3, 0.0, 0.25, 0.9),
    'thread': (build_thread, (1024, 256), 36.0 * 4.6 / 4.235, None, 0.0, 0.20, 0.9),
    'corona': (build_corona, (960, 960), 2 * BUBBLE_MM / (BUBBLE_IN_SLOT / CORONA_SCALE), 0.18, 0.55, 0.35, 0.8),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('outdir')
    ap.add_argument('--only', default=','.join(SPRITES))
    ap.add_argument('--samples', type=int, default=96)
    ap.add_argument('--threads', type=int, default=3)
    ap.add_argument('--post', action='store_true')
    ap.add_argument('--webp', help='with --post: also write jubo-ai-light-<name>.webp here (the files that go to Webflow Assets)')
    args = ap.parse_args()
    os.makedirs(args.outdir, exist_ok=True)
    for name in args.only.split(','):
        fn, (w, h), sensor, fstop, focus, mist, bloom = SPRITES[name]
        t0 = time.time()
        raw = os.path.join(args.outdir, name + '-raw.png')
        if args.post:
            im = post_rgba(raw, os.path.join(args.outdir, name + '.png'), mist, bloom)
            if args.webp:
                os.makedirs(args.webp, exist_ok=True)
                print(json.dumps({'webp': 'jubo-ai-light-%s.webp' % name, 'bytes': webp(im, os.path.join(args.webp, 'jubo-ai-light-%s.webp' % name), WEBP_SIZE[name])}))
        else:
            sc = setup(w, h, args.samples, args.threads, sensor, fstop, focus)
            fn()
            sc.render.filepath = raw
            bpy.ops.render.render(write_still=True)
        print(json.dumps({'sprite': name, 'step': 'post' if args.post else 'render', 'size': [w, h], 'secs': round(time.time() - t0, 1)}), flush=True)


if __name__ == '__main__':
    main()
