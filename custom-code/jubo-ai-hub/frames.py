#!/usr/bin/env python3
"""Turn the rendered orb loops (PNG frames from brand/jubo-ai/blender/orb_scene.py --loop, graded with grade.py) into what the page loads:

  <out>/<clip>/0000.webp …                  one folder per clip: idle, read, think, answer (4 s seamless loops) and burst (plays once)
  <out>/orb-{idle,read,think,answer}.webp   square stills for reduced motion, no-JS and before the loops have loaded (frame 0 of each loop)
  <out>/orb-{read,think,answer}-s.webp      small stills for the product panel
  <out>/frames.json                         frames per clip, size and the bubble's place in the frame

Usage: python3 frames.py <src> <out> [--quality 84] [--width 960]
  <src>/idle|read|think|answer/0000.png …   the loops
  <src>/burst/0172.png … 0215.png           the burst of the 12 s film (orb_scene.py --film-range 172,216): think collapses, rays snap out, the brand star resolves
A clip whose folder is missing is left out; the page then keeps showing the stills for that state.
Needs ffmpeg and Pillow. The output is a build product (about 5 MB) and is not committed.
"""
import argparse, json, subprocess
from pathlib import Path
from PIL import Image

CLIPS = {'idle': 0, 'read': 0, 'think': 0, 'answer': 0, 'burst': 172}      # clip → number of its first PNG
BUBBLE = {'cx': 0.5, 'cy': 0.5056, 'r': 0.296}        # bubble centre and radius as fractions of the frame HEIGHT (measured on the render)

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--quality', type=int, default=84)
ap.add_argument('--width', type=int, default=960)
a = ap.parse_args()
src, out = Path(a.src), Path(a.out)
out.mkdir(parents=True, exist_ok=True)

meta = {'clips': {}, 'bubble': BUBBLE, 'bytes': 0, 'stills': {}}
def still(png, size, name, q):
    im = Image.open(png).convert('RGB'); w0, h0 = im.size
    side = round(h0 * 0.94)                              # a square around the bubble that keeps its halo
    box = ((w0 - side) // 2, (h0 - side) // 2, (w0 + side) // 2, (h0 + side) // 2)
    im.crop(box).resize((size, size), Image.LANCZOS).save(out / name, 'WEBP', quality=q, method=6)
for clip, first in CLIPS.items():
    d = src / clip
    n = 0
    while (d / f'{first + n:04d}.png').exists(): n += 1
    if not n: continue
    w0, h0 = Image.open(d / f'{first:04d}.png').size
    w = a.width; h = round(h0 * w / w0 / 2) * 2
    (out / clip).mkdir(exist_ok=True)
    for old in (out / clip).glob('*.webp'): old.unlink()
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-start_number', str(first), '-i', str(d / '%04d.png'), '-frames:v', str(n),
                    '-vf', f'scale={w}:{h}:flags=lanczos', '-c:v', 'libwebp', '-quality', str(a.quality), '-compression_level', '6', '-preset', 'picture',
                    '-f', 'image2', '-start_number', '0', str(out / clip / '%04d.webp')], check=True)
    sizes = [p.stat().st_size for p in (out / clip).glob('*.webp')]
    assert len(sizes) == n, (clip, len(sizes), n)
    meta['clips'][clip] = n; meta['bytes'] += sum(sizes); meta['width'], meta['height'] = w, h
    if clip != 'burst':
        still(d / f'{first:04d}.png', 720, f'orb-{clip}.webp', 82); meta['stills'][clip] = f'orb-{clip}.webp'
        if clip != 'idle': still(d / f'{first:04d}.png', 192, f'orb-{clip}-s.webp', 80)
(out / 'frames.json').write_text(json.dumps(meta, indent=1))
print(json.dumps(meta))
