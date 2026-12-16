#!/usr/bin/env python3
"""Build the Jubo AI page (immersive film version) from this folder.

Page order is FLOW below: 'new:<name>' comes from sections.html, 'keep:<n>' is the n-th section of the published /ai/jubo-ai page.
PARKED sections stay in sections.html and in webflow.json but are not on the page for now.

Outputs (default dist/ under this folder, not committed):
  preview.html  local preview: the published page shell with the new flow; the two Collection Lists are rendered from features.json
  media/        with --media: the orb loops and stills (output of frames.py) and the star-flare mark, copied next to the preview
  head.html     page custom code, Inside <head>
  webflow.json  the new sections, the list item templates and the style rules, as they go into the Designer
  footer.html   page custom code, Before </body>: inline frame list + motion.js, or with --cdn two jsDelivr script tags pinned to a commit
  ix3.json      IX3 interaction payloads (the three page-scoped interactions already on the Draft use the same hooks)
  cms.json      Collection「AI 功能」field values per item, from features.json

Checks it runs: page.css only uses selectors and breakpoints Webflow styles can hold; every class in sections.html is either
defined in page.css or present in the site stylesheet; no element stacks more than 4 classes.
The copy is a summary of the published page (Terris 2026-12-15), so published sentences that are no longer on the page are
only listed in the output (`dropped_copy`), not treated as an error.

Usage: python3 build.py --shell published-jubo-ai.html --site-css site.css [--media <frames.py output>] [--media-url <base url>] [--manifest <webflow assets json> [--frames-js]] [--cdn <pushed commit>] [--out dir]
"""
import argparse, html as htmllib, json, re, shutil
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
PAGE_ID = '6a8e58aec01bc6cda7004324'  # /ai/jubo-ai-v2 Draft
P = 'jubo-ai-hub_'
# Published /ai/jubo-ai sections, in their order there: 0 hero, 1 N-Copilot, 2 「同樣是 AI」, 3 30 億筆資料, 4 Jubo AI Suite, 5 CTA.
# 0, 2 and 3 are rebuilt as scenes of new:film (summarised); 1, 4 and 5 move as they are.
# Terris 2026-12-15 (round 2): N-Copilot comes right after the film, then Jubo AI Suite.
FLOW = ['new:film', 'keep:1', 'keep:4', 'keep:5']
KEPT = {4: 'ai-suite', 1: 'ai-copilot'}  # id added to kept sections
PARKED = ['products', 'updates']  # Terris 2026-12-15: off the page until the CMS has enough content; the source stays here
TEMPLATES = ['product', 'update']

ap = argparse.ArgumentParser()
ap.add_argument('--shell', required=True, help='HTML of the published /ai/jubo-ai page')
ap.add_argument('--site-css', help='published site stylesheet; checks that reused site classes exist')
ap.add_argument('--media', help='output folder of frames.py (frames/, orb-*.webp, frames.json); copied to <out>/media')
ap.add_argument('--media-url', default='media/', help='base URL of the orb media in the markup (default: media/, next to the preview)')
ap.add_argument('--cdn', help='pushed commit SHA; footer.html loads orb-frames.js (with --manifest) and motion.js from jsDelivr at that commit with SRI')
ap.add_argument('--frames-js', action='store_true', help='with --manifest: (re)write orb-frames.js, the frame list motion.js reads; commit and push it before building with --cdn')
ap.add_argument('--manifest', help='JSON written after the media went to Webflow Assets: {base, name, clips{clip: ids[]}, files{clip: [prefix, first]} (optional), stills{file: url}, mark}. The markup then uses the hosted stills and mark, and the frame list (window.JUBO_AI_ORB) goes into orb-frames.js / footer.html so motion.js finds each frame')
ap.add_argument('--out', default=str(HERE / 'dist'))
args = ap.parse_args()
OUT = Path(args.out); OUT.mkdir(parents=True, exist_ok=True)
feat = json.loads((HERE / 'features.json').read_text())
shell = Path(args.shell).read_text()

# ---- published page: split the sections wrapper into its direct children ----
VOID = {'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'area', 'col', 'embed', 'track'}
def children(doc, start):
    """Spans (a, b) of the element children of the tag that opens at `start`, plus the index of its closing tag."""
    tag = re.compile(r'<!--.*?-->|<(script|style)\b.*?</\1>|<(/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>', re.S)
    depth, out, child = 0, [], None
    for m in tag.finditer(doc, start):
        if m.group(3) is None: continue
        name, closing, selfclosed = m.group(3).lower(), bool(m.group(2)), m.group(4).rstrip().endswith('/')
        if closing:
            depth -= 1
            if depth == 1 and child is not None: out.append((child, m.end())); child = None
            if depth == 0: return out, m.start()
        else:
            if depth == 1 and child is None:
                child = m.start()
                if name in VOID or selfclosed: out.append((child, m.end())); child = None
            if name not in VOID and not selfclosed: depth += 1
    raise ValueError('unbalanced markup')
wrap_at = shell.index('<div class="all-sections-wrapper">')
spans, wrap_end = children(shell, wrap_at)
old = [shell[a:b] for a, b in spans]
assert len(old) == 7 and 'section_jubo-ai_cards' in old[3] and 'section_tab' in old[4] and 'section_cta' in old[5] and 'section_footer' in old[6], 'the published page changed; review FLOW'
FOOTER = old[6]  # the Footer component sits inside the sections wrapper on this site; it stays last

# ---- vectors ----
icons = re.findall(r'<div class="icon-embed-large w-embed">.*?</svg></div>', old[3], re.S)
assert len(icons) == 10, len(icons)

# ---- new sections ----
src = (HERE / 'sections.html').read_text()
src = src[src.index('<!-- section:film -->'):]
media = json.loads((Path(args.media) / 'frames.json').read_text()) if args.media else {'clips': {}}
man = json.loads(Path(args.manifest).read_text()) if args.manifest else None
MARK = REPO / 'custom-code/brand/n-copilot/n-copilot-mark.svg'   # the star-flare mark, as supplied: not redrawn, not recoloured
mark_url = args.media_url + 'jubo-ai-mark.svg'
if man:
    # Webflow gives every asset its own id, so the frames cannot share one base URL: the page carries the id lists instead.
    assert man['base'].startswith('https://') and re.fullmatch(r'[\w-]+', man['name']) and all(re.fullmatch(r'[0-9a-f]{24}', i) for ids in man['clips'].values() for i in ids), 'manifest: unexpected base, name or id'
    media = {'clips': {k: len(v) for k, v in man['clips'].items()}}
    # Webflow de-duplicates uploads by content: a clip whose frames already existed keeps the earlier file names, noted as files{clip: [prefix, first number]}.
    man_files = man.get('files', {})
    assert all(k in man['clips'] and re.fullmatch(r'[\w-]+', p) and isinstance(o, int) and o >= 0 for k, (p, o) in man_files.items()), 'manifest: unexpected files entry'
    mark_url = man['mark']
    for name, url in man['stills'].items():
        assert '{{MEDIA}}' + name in src, f'manifest still {name} is not used in the markup'
        src = src.replace('{{MEDIA}}' + name, url)
    src = src.replace('data-hub-frames="{{MEDIA}}"', 'data-hub-frames=""')
    assert '{{MEDIA}}' not in src, 'a still in the markup has no hosted URL in the manifest'
CLIPS = ','.join(f'{k}:{v}' for k, v in media['clips'].items())
src = src.replace('{{MARK}}', mark_url).replace('{{MEDIA}}', args.media_url).replace('{{CLIPS}}', CLIPS)
src = re.sub(r'\{\{ICON:(\d)\}\}', lambda m: icons[int(m.group(1))], src)
sections = re.findall(r'<!-- section:([a-z]+) -->\s*(.*?)\s*<!-- /section -->', src, re.S)
sections = {n: re.sub(r'>\s+<', '><', re.sub(r'\n\s*', '\n', h)).replace('\n', '') for n, h in sections}
assert set(sections) == {f[4:] for f in FLOW if f.startswith('new:')} | set(PARKED) | set(TEMPLATES), set(sections)

# ---- CSS rules Webflow styles can hold ----
css_src = (HERE / 'page.css').read_text()
css = re.sub(r'/\*.*?\*/', '', css_src, flags=re.S)
SEL = re.compile(r'\.((?:jubo-ai-hub_|section_ai-hub-)[a-z0-9-]+)(\.is-[a-z0-9-]+)?(:hover)?')
defined, combos = set(), set()
for m in re.finditer(r'@media([^{]+)\{((?:[^{}]*\{[^}]*\})*)\s*\}|([^{}@]+)\{([^}]*)\}', css):
    if m.group(1):
        assert re.fullmatch(r'\s*screen and \(max-width:(991|767|479)px\)\s*', m.group(1)), f'non-Webflow breakpoint: {m.group(1)}'
        sels = [r.group(1).strip() for r in re.finditer(r'([^{}]+)\{([^}]*)\}', m.group(2))]
    else: sels = [m.group(3).strip()]
    for s in sels:
        f = SEL.fullmatch(s); assert f, f'selector Webflow styles cannot hold: {s}'
        defined.add(f.group(1))
        if f.group(2): combos.add((f.group(1), f.group(2)[1:]))
site_css = Path(args.site_css).read_text() if args.site_css else None
JS_CLASSES = {P + 'products', P + 'product', P + 'updates-list'}  # on the Collection Lists
used_all, site_used = set(JS_CLASSES), set()
for name, h in sections.items():
    for attr in re.findall(r'class="([^"]+)"', h):
        cl = attr.split(); assert len(cl) <= 4, f'{name}: more than 4 classes: {attr}'
        for c in cl:
            if c.startswith('is-') or c.startswith('w-'): continue
            if c.startswith(P) or c.startswith('section_ai-hub-'):
                assert c in defined, f'{name}: no CSS for {c}'; used_all.add(c)
            else: site_used.add(c)
        own = [c for c in cl if c.startswith(P)]
        for c in cl:
            if c.startswith('is-') and own: assert (own[0], c) in combos, f'{name}: combo {own[0]}.{c} has no CSS'
assert defined == used_all, f'CSS without markup: {sorted(defined - used_all)}'
if site_css:
    for c in sorted(site_used): assert re.search(r'\.' + re.escape(c) + r'[{,.:\s]', site_css), f'{c} is not in the site stylesheet'

# ---- CMS seed ----
cms = [{'slug': it['slug'], 'name': it['name'], '卡片標題': it['title'], '介紹': it['summary'], '能力類型': it['type'], '狀態': it['status'], '上線日期': it['date'] or None,
        '讀取的資料': it['reads'], '人員確認': it['check'], '旗艦': it['flagship'], '外部連結': it['link'] or None, '排序': it['order'],
        **{l['field']: l['key'] in it['lines'] for l in feat['lines']}} for it in feat['items']]
(OUT / 'cms.json').write_text(json.dumps(cms, ensure_ascii=False, indent=1))

# ---- head / footer ----
head = (HERE / 'head.html').read_text()
# The beams' light (Blender sprites, custom-code/brand/jubo-ai/blender/light_sprites.py): {{LIGHT:name}} in the head's CSS.
LIGHTS = ('comet', 'thread', 'corona')
if man:
    assert set(man.get('light', {})) == set(LIGHTS) and all(u.startswith(man['base']) for u in man['light'].values()), 'manifest: light sprites missing or not on Webflow Assets'
light_url = {n: man['light'][n] if man else f'{args.media_url}jubo-ai-light-{n}.webp' for n in LIGHTS}
assert set(re.findall(r'\{\{LIGHT:(\w+)\}\}', head)) == set(LIGHTS), 'head.html: every light sprite is used once or more, and no other'
head = re.sub(r'\{\{LIGHT:(\w+)\}\}', lambda m: light_url[m.group(1)], head)
# Webflow keeps var() on plain properties but, on import, replaces var() inside a gradient with the colour it has that day.
# So every gradient in page.css that uses a variable is repeated here, in the head, where var() survives; the published page follows the variables.
media_re = r'@media[^{]+\{(?:[^{}]+\{[^{}]*\})+\}'
assert not any('gradient(' in m and 'var(' in m for m in re.findall(media_re, css)), 'a variable gradient inside @media: extend the head override'
bound = [f'{sel.strip()}{{{d.strip()}}}' for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', re.sub(media_re, '', css))
         for d in body.split(';') if 'gradient(' in d and 'var(' in d]
assert bound and '</style>' in head
head = head.replace('</style>', '\n/* 帶變數的漸層（由 build.py 從 page.css 產生）：Webflow 匯入樣式時會把漸層裡的 var() 換成色碼，這裡用變數再寫一次。 */\n'
                    + '\n'.join(bound) + '\n</style>', 1)
# Webflow caps page custom code at 50,000 characters. The CSS comments in head.html are the documentation and stay in the repo;
# the page gets the rules only (the first comment, inside <style>, points back to the repo source).
lead, sep, rest = head.partition('<style id="jubo-ai-hub-head">')
assert sep, 'head.html: <style id="jubo-ai-hub-head"> missing'
style, sep2, tail = rest.partition('</style>')
style = '\n/* 來源與說明：repo custom-code/jubo-ai-hub/head.html（含每條規則的註解）。修改時先改 repo。 */\n' + re.sub(r'[ \t]+\n', '\n', re.sub(r'\n\s*\n+', '\n', re.sub(r'/\*.*?\*/', '', style, flags=re.S))).strip() + '\n'
head = lead + sep + style + sep2 + tail
assert len(head) < 46000, f'head is {len(head)} characters; Webflow allows 50,000 per page custom code field'
motion = (HERE / 'motion.js').read_text()
footer = f'<script>\n{motion}</script>'
# The frame list as its own small script (orb-frames.js). It is generated here from the manifest, committed, and served from jsDelivr next to motion.js,
# so the page footer stays two short script tags instead of several hundred asset ids pasted into Webflow by hand.
frames_js = None
if man:
    frames_js = ('/* Jubo AI 球體的循環影格：Webflow Assets 的檔案 id，每段依影格順序。由 build.py --manifest --frames-js 從 webflow-assets.json 產生，勿手改。 */\n'
                 'window.JUBO_AI_ORB=' + json.dumps({'base': man['base'], 'name': man['name'], 'clips': {k: ','.join(v) for k, v in man['clips'].items()}, **({'files': man_files} if man_files else {})}, separators=(',', ':')) + ';\n')
    if args.frames_js: (HERE / 'orb-frames.js').write_text(frames_js)
if args.cdn:
    import base64, hashlib, subprocess
    sha = subprocess.run(['git', 'rev-parse', args.cdn], cwd=REPO, capture_output=True, text=True, check=True).stdout.strip()
    def pinned(name):
        blob = subprocess.run(['git', 'show', f'{sha}:custom-code/jubo-ai-hub/{name}'], cwd=REPO, capture_output=True, check=True).stdout
        return blob, f'<script src="https://cdn.jsdelivr.net/gh/TerrisLiao/jubo-webflow@{sha}/custom-code/jubo-ai-hub/{name}" integrity="sha384-{base64.b64encode(hashlib.sha384(blob).digest()).decode()}" crossorigin="anonymous"></script>\n'
    footer = ('<!-- Jubo AI 頁動態。來源：repo custom-code/jubo-ai-hub/ 的 orb-frames.js（影格清單）與 motion.js，固定在 commit ' + sha[:7] + '；修改時先改 repo，再更新此處 commit 與 integrity。 -->\n')
    if man:
        blob, tag = pinned('orb-frames.js')
        assert blob.decode() == frames_js, 'orb-frames.js at that commit does not match the manifest: run with --frames-js, commit and push first'
        footer += tag
    footer += pinned('motion.js')[1]
elif man:
    footer = '<script>' + frames_js.split('\n', 1)[1].strip() + '</script>\n' + footer
(OUT / 'head.html').write_text(head); (OUT / 'footer.html').write_text(footer)
# What goes into the Designer by hand or through the Webflow tools: the new sections (Collection Lists still as {{LIST:…}}), the two list item templates, and the rules for Webflow styles.
(OUT / 'webflow.json').write_text(json.dumps({'sections': sections, 'css': css.strip()}, ensure_ascii=False, indent=1))

# ---- IX3 interactions: intro on load, headline lines and soft rises on scroll (same hooks as the ones on the Draft) ----
A = lambda sel: {'extensionKey': 'wf:attribute', 'value': sel}
SELF = [{'extensionKey': 'wf:trigger-only', 'value': ''}]
def act(i, name, targets, timing, props, **extra):
    return {'id': i, 'name': name, 'tt': 2, 'targets': targets, 'timing': timing, 'properties': {'wf:transform': props}, **extra}
def on_scroll(attr, start):
    return {'extensionKey': 'wf:scroll', 'target': A(attr), 'config': {'scrollTriggerConfig': {'start': start, 'end': 'bottom top', 'enter': 'play', 'leave': 'none', 'enterBack': 'none', 'leaveBack': 'none'}}}
RM = [{'type': 'prefers-reduced-motion', 'behavior': 'skip-to-end'}]
SCOPE = {'type': 'pages', 'value': [PAGE_ID]}
LINES = {'type': 'lines', 'mask': 'lines'}
ix3 = [
 {'name': 'Jubo AI Hub · 首屏進場', 'scope': SCOPE, 'triggers': [{'extensionKey': 'wf:load', 'config': {'control': 'play'}}],
  'timelines': [{'actions': [
   act('logo', 'Logo rise', [A('[data-ix-intro="logo"]')], {'duration': 1.1, 'ease': 8, 'position': 0.15}, {'opacity': ['0%', '100%'], 'y': [16, 0]}),
   act('title', 'Headline lines', [A('[data-ix-intro="title"]')], {'duration': 1.25, 'ease': 11, 'position': 0.45, 'stagger': {'each': 0.12}}, {'yPercent': [110, 0]}, splitText=LINES),
  ]}], 'conditionalPlayback': RM},
 {'name': 'Jubo AI Hub · 標題逐行', 'scope': SCOPE, 'triggers': [on_scroll('[data-ix-split]', 'top 85%')],
  'timelines': [{'actions': [act('split', 'Lines through masks', SELF, {'duration': 1.1, 'ease': 11, 'stagger': {'each': 0.1}}, {'yPercent': [110, 0]}, splitText=LINES)]}], 'conditionalPlayback': RM},
 {'name': 'Jubo AI Hub · 柔和浮現', 'scope': SCOPE, 'triggers': [on_scroll('[data-ix-rise]', 'top 88%')],
  'timelines': [{'actions': [act('rise', 'Rise', SELF, {'duration': 0.9, 'ease': 8}, {'opacity': ['0%', '100%'], 'y': [24, 0]})]}], 'conditionalPlayback': RM},
]
(OUT / 'ix3.json').write_text(json.dumps(ix3, ensure_ascii=False, indent=1))

# ---- Collection Lists, rendered the way Webflow does ----
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
def wf_date(iso):
    y, m, d = (int(x) for x in iso[:10].split('-'))
    return f'{MONTHS[m - 1]} {d}, {y}'
def fill(tpl, it):
    """One Collection List item as Webflow renders it: bound text, w-dyn-bind-empty on empty fields, href="#" for an
    empty link field, and w-condition-invisible on a product-line tag whose Switch is off."""
    vals = {'type': it['type'], 'status': it['status'], 'name': it['name'], 'title': it['title'], 'summary': it['summary'], 'reads': it['reads'], 'check': it['check'],
            'date': wf_date(it['date']) if it['date'] else ''}
    def bind(m):
        tag, key = m.group(1), m.group(2)
        if key not in vals: return m.group(0)
        if not vals[key]:
            tag = re.sub(r'class="([^"]+)"', r'class="\1 w-dyn-bind-empty"', tag, count=1) if 'class="' in tag else tag[:-1] + ' class="w-dyn-bind-empty">'
        return tag + htmllib.escape(vals[key])
    h = re.sub(r'(<[^>]*data-hub-bind="([a-z]+)"[^>]*>)[^<]*', bind, tpl)
    h = re.sub(r'<a href="#"([^>]*data-hub-bind="link")', lambda m: f'<a href="{it["link"] or "#"}"' + m.group(1), h)
    shown = set(it['lines'])
    return re.sub(r'class="([^"]+)"([^>]*data-hub-show="([a-z]+)")', lambda m: m.group(0) if m.group(3) in shown else f'class="{m.group(1)} w-condition-invisible"{m.group(2)}', h)
def dyn(list_cls, item_cls, tpl, items):
    rows = ''.join(f'<div role="listitem" class="{(item_cls + " w-dyn-item").strip()}">{fill(tpl, it)}</div>' for it in items)
    return f'<div class="w-dyn-list"><div role="list" class="{list_cls} w-dyn-items">{rows}</div></div>'
by_order = sorted(feat['items'], key=lambda i: i['order'])
# The updates list is only sorted by date in Webflow (its filter cannot be set by the tool), so every item is in the markup.
# Undated items go first here, the worst case, to prove head.html alone decides which rows show.
by_date = [i for i in feat['items'] if not i['date']] + sorted([i for i in feat['items'] if i['date']], key=lambda i: (i['date'], -i['order']), reverse=True)
LISTS = {'products': dyn(P + 'products', P + 'product', sections['product'], by_order), 'updates': dyn(P + 'updates-list', '', sections['update'], by_date)}

# ---- the new page ----
def kept(n):
    h = old[n]
    if n in KEPT:
        first = h[:h.index('>')]
        assert ' id="' not in first, f'kept section {n} already has an id'
        h = first + f' id="{KEPT[n]}"' + h[len(first):]
    return h
body = ''.join(kept(int(f[5:])) if f.startswith('keep:') else re.sub(r'\{\{LIST:([a-z]+)\}\}', lambda m: LISTS[m.group(1)], sections[f[4:]]) for f in FLOW)

# ---- published copy that is no longer on the page (the page is a summary now; listed, not an error) ----
class Text(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.skip = 0; s.out = []
    def handle_starttag(s, t, a):
        if t in ('script', 'style', 'svg'): s.skip += 1
    def handle_endtag(s, t):
        if t in ('script', 'style', 'svg') and s.skip: s.skip -= 1
    def handle_data(s, d):
        if not s.skip and d.strip(): s.out.append(d)
def texts(h): p = Text(); p.feed(h); return p.out
squash = lambda s: re.sub(r'[\s‍​]+', '', s)
new_text = squash(''.join(texts(body)))
lost = []
for node in texts(''.join(old[:6])):
    for clause in re.split(r'[。，；：？！/]', node):
        c = squash(clause)
        if len(c) >= 2 and c not in new_text: lost.append(clause.strip())

EMU = r'''<script>/* Preview only: plays the IX3 payloads with GSAP the way the Webflow runtime does. */
document.addEventListener('DOMContentLoaded',()=>{if(!window.gsap||!window.ScrollTrigger||!window.SplitText)return;const P=__IX3__;const E=['none','power1.in','power1.out','power1.inOut','power2.in','power2.out','power2.inOut','power3.in','power3.out','power3.inOut','power4.in','power4.out','power4.inOut','back.in','back.out','back.inOut','bounce.in','bounce.out','bounce.inOut','circ.in','circ.out','circ.inOut','elastic.in','elastic.out','elastic.inOut','expo.in','expo.out','expo.inOut','sine.in','sine.out','sine.inOut'];
const g=gsap;g.registerPlugin(ScrollTrigger,SplitText);const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sel=t=>t.extensionKey==='wf:attribute'?(t.value[0]==='['?t.value:'['+t.value+']'):'.'+t.value;
const val=(k,x)=>k==='opacity'&&typeof x==='string'?parseFloat(x)/100:x;
function build(it,el){const tl=g.timeline({paused:true});for(const T of it.timelines)for(const a of T.actions){let ts=a.targets.flatMap(t=>t.extensionKey==='wf:trigger-only'?[el]:[...document.querySelectorAll(sel(t))]);
 if(a.splitText)ts=ts.flatMap(x=>new SplitText(x,{type:a.splitText.type,mask:a.splitText.mask})[a.splitText.type]);
 const f={},to={};for(const[k,v]of Object.entries(a.properties['wf:transform'])){f[k]=val(k,v[0]);to[k]=val(k,v[1]);}
 const tm=a.timing;tl.fromTo(ts,f,{...to,duration:tm.duration,ease:E[tm.ease],stagger:tm.stagger?{each:tm.stagger.each,from:tm.stagger.from||'start'}:0,immediateRender:true},tm.position||0);}return tl;}
window.__ix3=[];for(const it of P){const skip=red&&(it.conditionalPlayback||[]).length;for(const tr of it.triggers){
 if(tr.extensionKey==='wf:load'){const tl=build(it);window.__ix3.push(tl);skip?tl.progress(1):tl.play();}
 else document.querySelectorAll(sel(tr.target)).forEach(el=>{const tl=build(it,el);window.__ix3.push(tl);if(skip)return tl.progress(1);const c=tr.config.scrollTriggerConfig;ScrollTrigger.create({trigger:el,start:c.start,end:c.end,once:true,onEnter:()=>tl.play()});});}}});
</script>'''
page = shell[:wrap_at] + '<div class="all-sections-wrapper">' + body + FOOTER + '</div>' + shell[wrap_end + len('</div>'):]
page = page.replace('</head>', f'<style>{css_src}</style>{head}</head>', 1)
tail = ('<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/SplitText.min.js"></script>' + footer + EMU.replace('__IX3__', json.dumps(ix3, ensure_ascii=False)))
i = page.rindex('</body>'); page = page[:i] + tail + page[i:]
(OUT / 'preview.html').write_text(page)
if args.media:
    shutil.copytree(args.media, OUT / 'media', dirs_exist_ok=True)
    shutil.copy(MARK, OUT / 'media' / 'jubo-ai-mark.svg')
print(json.dumps({'flow': FLOW, 'parked': PARKED, 'new': {n: len(h) for n, h in sections.items()}, 'site_classes': sorted(site_used), 'own_classes': len(defined), 'head': len(head), 'footer': len(footer),
                  'cms': len(cms), 'clips': media['clips'], 'dropped_copy': len(lost)}, ensure_ascii=False))
