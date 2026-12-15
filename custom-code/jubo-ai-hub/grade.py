#!/usr/bin/env python3
"""Re-colour the rendered orb film by remapping hue in OKLab, before frames.py encodes it.

  python3 grade.py <palette> <film png dir> <out png dir> [first last]      ('list' prints the palette names)

The Blender film is rendered once in lavender. A palette is a list of anchors (source hue°, target hue°, chroma gain);
between anchors the target is interpolated as a vector in the a/b plane, so a jump between far-apart hues passes
through neutral instead of through green. Lightness is kept (optional lift), so the glass shading survives.
The page tint that goes with each palette is listed in README.md. Needs numpy and Pillow.
"""
import os, sys
import numpy as np
from PIL import Image

# ---- sRGB <-> OKLab (float arrays, 0..1) ----
M1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]])
M2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468], [1.9779984951, -2.4285922050, 0.4505937099], [0.0259040371, 0.7827717662, -0.8086757660]])
M1i, M2i = np.linalg.inv(M1), np.linalg.inv(M2)
def lin(c): return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def gam(c): c = np.clip(c, 0, 1); return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)
def to_lab(rgb): return np.cbrt(lin(rgb) @ M1.T) @ M2.T
def to_rgb(lab): return gam(((lab @ M2i.T) ** 3) @ M1i.T)

PALETTES = {
    # Jubo 青：品牌 teal 為主，天藍為輔，最深的粉紫轉成藍
    'teal': [(100, 100, 1.0), (180, 190, 1.0), (215, 200, 1.0), (250, 205, 1.1), (277, 210, 1.2), (294, 222, 1.15), (316, 245, 1.0), (335, 268, 0.9), (20, 285, 0.8)],
    # 官網青藍：青、天藍、靛（官網背景與漸層標題的色系），保留一點紫
    'azure': [(100, 100, 1.0), (180, 195, 1.0), (215, 205, 1.0), (250, 225, 1.0), (277, 240, 1.0), (294, 262, 1.0), (316, 285, 1.0), (335, 300, 0.95), (20, 320, 0.9)],
    # 青＋粉：青色的玻璃，保留泡泡的粉色虹彩
    'prism': [(100, 100, 1.0), (180, 192, 1.0), (215, 200, 1.0), (250, 204, 1.1), (277, 208, 1.2), (294, 216, 1.0), (308, 300, 0.35), (320, 338, 1.0), (340, 350, 1.0), (20, 20, 1.0)],
    # 晨光：青＋暖橘
    'dawn': [(120, 110, 1.0), (180, 195, 1.0), (215, 200, 1.0), (250, 205, 1.0), (277, 208, 1.0), (294, 70, 0.10), (316, 62, 0.88), (335, 50, 0.85), (20, 40, 0.8)],
    # 珍珠白：幾乎無色的玻璃，只留青色的光
    'pearl': [(100, 100, 0.5), (180, 195, 1.0), (215, 202, 1.0), (250, 206, 0.7), (277, 212, 0.5), (294, 222, 0.42), (316, 236, 0.5), (335, 255, 0.55), (20, 275, 0.5)],
}

LIFT = {'pearl': 0.34, 'dawn': 0.08}      # optional lightness lift: L' = 1 - (1 - L) * (1 - lift)

def grade(rgb, pal, lift=0.0):
    """rgb: float array (..., 3) in 0..1."""
    shape = rgb.shape; lab = to_lab(rgb.reshape(-1, 3))
    a, b = lab[:, 1], lab[:, 2]; c = np.hypot(a, b); h = np.degrees(np.arctan2(b, a)) % 360
    an = sorted(pal); hs = np.array([x[0] for x in an], float)
    vx = np.array([g * np.cos(np.radians(t)) for _, t, g in an]); vy = np.array([g * np.sin(np.radians(t)) for _, t, g in an])
    # cyclic piecewise-linear interpolation of the target vector over source hue
    hs2 = np.concatenate([[hs[-1] - 360], hs, [hs[0] + 360]]); vx2 = np.concatenate([[vx[-1]], vx, [vx[0]]]); vy2 = np.concatenate([[vy[-1]], vy, [vy[0]]])
    ux, uy = np.interp(h, hs2, vx2), np.interp(h, hs2, vy2)
    out = np.stack([1 - (1 - lab[:, 0]) * (1 - lift), c * ux, c * uy], axis=1)
    return to_rgb(out).reshape(shape)

if __name__ == '__main__':
    if sys.argv[1] == 'list': print(' '.join(PALETTES)); sys.exit()
    name = sys.argv[1]; pal, src, dst = PALETTES[name], sys.argv[2], sys.argv[3]
    first, last = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (0, 226)
    os.makedirs(dst, exist_ok=True)
    for i in range(first, last + 1):
        im = np.asarray(Image.open(f'{src}/{i:04d}.png').convert('RGB'), dtype=np.float64) / 255
        Image.fromarray((grade(im, pal, LIFT.get(name, 0.0)) * 255 + 0.5).astype(np.uint8)).save(f'{dst}/{i:04d}.png', compress_level=1)
    print('graded', first, last, '->', dst)
