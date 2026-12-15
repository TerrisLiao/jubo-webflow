#!/usr/bin/env python3
"""Turn the rendered orb film (PNG frames from brand/jubo-ai/blender/orb_scene.py --film-range) into what the page loads:

  <out>/frames/0000.webp …   the scroll-scrubbed sequence (only the frames the page uses: 0 … LAST)
  <out>/orb-{idle,read,think,answer}.webp   square stills for phones, reduced motion and no-JS
  <out>/orb-{read,think,answer}-s.webp      small stills for the product panel
  <out>/frames.json          count, size and the bubble's place in the frame (motion.js reads the same numbers from data-* attributes)

Usage: python3 frames.py <film png dir> <out dir> [--quality 84] [--width 960]
Needs ffmpeg and Pillow. The output is a build product (about 2 MB) and is not committed.
"""
import argparse, json, subprocess
from pathlib import Path
from PIL import Image

LAST = 226                                              # the film is 288 frames; the page stops on the brand star, before the melt back to idle
STILLS = {'idle': 12, 'read': 78, 'think': 132, 'answer': 216}   # frame of each state's still
BUBBLE = {'cx': 0.5, 'cy': 0.5056, 'r': 0.296}             # bubble centre and radius as fractions of the frame HEIGHT (measured on the render)

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out')
ap.add_argument('--quality', type=int, default=84)
ap.add_argument('--width', type=int, default=960)
a = ap.parse_args()
src, out = Path(a.src), Path(a.out)
(out / 'frames').mkdir(parents=True, exist_ok=True)

w0, h0 = Image.open(src / '0000.png').size
w = a.width; h = round(h0 * w / w0 / 2) * 2
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-start_number', '0', '-i', str(src / '%04d.png'), '-frames:v', str(LAST + 1),
                '-vf', f'scale={w}:{h}:flags=lanczos', '-c:v', 'libwebp', '-quality', str(a.quality), '-compression_level', '6', '-preset', 'picture',
                '-f', 'image2', '-start_number', '0', str(out / 'frames' / '%04d.webp')], check=True)

def still(frame, size, name, q):
    im = Image.open(src / f'{frame:04d}.png').convert('RGB')
    side = round(h0 * 0.94)                              # a square around the bubble that keeps its halo
    box = ((w0 - side) // 2, (h0 - side) // 2, (w0 + side) // 2, (h0 + side) // 2)
    im.crop(box).resize((size, size), Image.LANCZOS).save(out / name, 'WEBP', quality=q, method=6)
for state, f in STILLS.items():
    still(f, 720, f'orb-{state}.webp', 82)
    if state != 'idle': still(f, 192, f'orb-{state}-s.webp', 80)

sizes = [p.stat().st_size for p in sorted((out / 'frames').glob('*.webp'))]
meta = {'count': len(sizes), 'width': w, 'height': h, 'bubble': BUBBLE, 'bytes': sum(sizes), 'max': max(sizes), 'stills': {s: f'orb-{s}.webp' for s in STILLS}}
(out / 'frames.json').write_text(json.dumps(meta, indent=1))
print(json.dumps(meta))
