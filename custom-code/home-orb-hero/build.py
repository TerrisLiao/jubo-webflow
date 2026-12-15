#!/usr/bin/env python3
"""Build the page code for the homepage orb-hero test page (Webflow Draft home-orb-hero-draft).

    python3 custom-code/home-orb-hero/build.py --out <dir> [--cdn <pushed commit sha>]

Writes <dir>/head.html and <dir>/footer.html, to paste into that page's custom code (head / before </body>).
- head.html = homepage-head.html (the live homepage's own head code, copied 2026-12-15: arrow gradient + FAQ schema)
              + head.html here, with {{LIGHT:name}} / {{STILL:file}} replaced by the Webflow Assets URLs in
              ../jubo-ai-hub/webflow-assets.json (the same orb still and light sprites as the Jubo AI page).
- footer.html loads ../jubo-ai-hub/orb-frames.js (frame list) and home-orb.js from jsDelivr at --cdn with SRI.
  Without --cdn it points at /__local/… for a local test that serves the repo files.
"""
import argparse, base64, hashlib, json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('--out', required=True)
ap.add_argument('--cdn', help='pushed commit SHA (full); footer loads the scripts from jsDelivr at that commit with SRI')
args = ap.parse_args()

man = json.loads((HERE.parent / 'jubo-ai-hub' / 'webflow-assets.json').read_text())
orb = (HERE / 'head.html').read_text()
used = set(re.findall(r'\{\{(LIGHT|STILL):([\w.-]+)\}\}', orb))
for kind, name in used:
    table = man['light'] if kind == 'LIGHT' else man['stills']
    assert name in table, f'{kind}:{name} is not in webflow-assets.json'
orb = re.sub(r'\{\{LIGHT:([\w.-]+)\}\}', lambda m: man['light'][m.group(1)], orb)
orb = re.sub(r'\{\{STILL:([\w.-]+)\}\}', lambda m: man['stills'][m.group(1)], orb)
assert '{{' not in orb
head = (HERE / 'homepage-head.html').read_text().rstrip('\n') + '\n\n' + orb

FILES = [('custom-code/jubo-ai-hub/orb-frames.js', ''), ('custom-code/home-orb-hero/home-orb.js', ' onerror="document.documentElement.removeAttribute(\'data-home-orb\')"')]
footer = ''
if args.cdn:
    sha = args.cdn
    assert re.fullmatch(r'[0-9a-f]{40}', sha), '--cdn needs the full 40-character commit SHA'
    footer += ('<!-- 首頁 hero 的球（測試）。來源：repo custom-code/jubo-ai-hub/orb-frames.js（影格清單）與 custom-code/home-orb-hero/home-orb.js，'
               '固定在 commit ' + sha[:7] + '；修改時先改 repo，再更新此處 commit 與 integrity。 -->\n')
    for path, extra in FILES:
        blob = subprocess.run(['git', '-C', str(REPO), 'show', f'{sha}:{path}'], capture_output=True, check=True).stdout
        if blob != (REPO / path).read_bytes():
            sys.exit(f'{path} differs from commit {sha[:7]}: commit and push first')
        sri = base64.b64encode(hashlib.sha384(blob).digest()).decode()
        footer += (f'<script src="https://cdn.jsdelivr.net/gh/TerrisLiao/jubo-webflow@{sha}/{path}" integrity="sha384-{sri}" '
                   f'crossorigin="anonymous"{extra}></script>\n')
else:
    for path, extra in FILES:
        footer += f'<script src="/__local/{Path(path).name}"{extra}></script>\n'

out = Path(args.out); out.mkdir(parents=True, exist_ok=True)
(out / 'head.html').write_text(head)
(out / 'footer.html').write_text(footer)
print('head', len(head), 'chars; footer', len(footer), 'chars ->', out)
