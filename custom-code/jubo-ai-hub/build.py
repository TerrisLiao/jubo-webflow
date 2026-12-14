#!/usr/bin/env python3
"""Build the Jubo AI Hub page payloads from this folder.

Outputs (default dist/ under this folder, not committed):
  whtml.json    root + one fragment per section for data_whtml_builder (each class's CSS is sent once)
  head.html     page custom code, Inside <head>
  footer.html   page custom code, Before </body>: inline motion.js, or with --cdn the jsDelivr loader pinned to a commit (what Webflow uses)
  ix3.json      IX3 interaction payloads for data_interactions_tool
  cms.json      Collection「AI 功能」field values per item, from features.json
  preview.html  local preview: published page shell + this page + IX3 emulator; the two Collection Lists are rendered from features.json (needs --shell)

Also keeps the star-flare profiles inside motion.js in sync with custom-code/brand/jubo-ai/star-flare.json.

Usage: python3 build.py [--shell published-page.html] [--cta glass-button.html] [--site-css site.css] [--cdn <pushed commit>] [--out dir]
"""
import argparse, json, math, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
PAGE_ID = '6a8e58aec01bc6cda7004324'  # /ai/jubo-ai-v2 Draft
P = 'jubo-ai-hub_'
UTILITIES = {'padding-global', 'padding-section-large', 'container-large', 'section_tag', 'text-size-tiny', 'button'}  # existing site classes this page reuses
ap = argparse.ArgumentParser()
ap.add_argument('--shell'); ap.add_argument('--cta'); ap.add_argument('--site-css', help='published site stylesheet; checks that the reused utility classes exist')
ap.add_argument('--cdn', help='pushed commit SHA; footer.html loads motion.js from jsDelivr at that commit with SRI'); ap.add_argument('--out', default=str(HERE / 'dist'))
args = ap.parse_args()
OUT = Path(args.out); OUT.mkdir(parents=True, exist_ok=True)

geo = json.loads((REPO / 'custom-code/brand/jubo-ai/star-flare.json').read_text())
feat = json.loads((HERE / 'features.json').read_text())

# ---- brand vectors ----
def brand(name, cls, fill=None):
    svg = (REPO / f'custom-code/brand/n-copilot/{name}.svg').read_text()
    svg = re.sub(r'\s*xmlns="[^"]*"', '', svg).replace(' role="img"', f' class="{cls}" aria-hidden="true" focusable="false"')
    if fill: svg = re.sub(r'fill="#[0-9A-Fa-f]{6}"', f'fill="{fill}"', svg)
    return re.sub(r'>\s+<', '><', svg.strip())

def smooth(a, b, x):
    t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def ramp(s):  # same colour ramp as the shader in motion.js
    stops = [(.2, .5, (.737, .980, .984)), (.5, .9, (.533, .965, .973)), (.9, 1.4, (.227, .937, .953)), (1.4, 2., (.125, .929, .945)), (2., 4.6, (0., .698, .753))]
    c = (.875, .992, .992)
    for a, b, col in stops:
        t = smooth(a, b, s); c = tuple(c[i] + (col[i] - c[i]) * t for i in range(3))
    return '#' + ''.join(f'{round(v * 255):02x}' for v in c)
def portal_svg():
    """Static star-flare depth composition: the no-WebGL / no-JS fallback of the canvas in motion.js (same ratio 1.32, same ramp)."""
    out = []
    for k in range(3, -5, -1):
        s = 1.32 ** k; a = 1 - smooth(.86, 2.4, s)
        out.append(f'<path d="{geo["frame"]["path"]}" transform="scale({s:.4f})" fill="{ramp(s)}"' + (f' fill-opacity="{a:.2f}"' if a < .995 else '') + '></path>')
    out.append(f'<path d="{geo["star"]["path"]}" transform="scale(0.11)" fill="#ffffff"></path>')
    return (f'<div class="{P}portal-origin"><svg class="{P}portal-art" viewBox="-2.4 -1.5 4.8 3" aria-hidden="true" focusable="false">' + ''.join(out) + '</svg></div>')
def star_svg(cls):
    """Star flare dynamic form: the white negative space of the mark, 0.2rem per mark unit at the desktop size in page.css."""
    cx, cy = geo['flare']['centre']
    return f'<svg class="{cls}" viewBox="{cx - 450:.2f} {cy - 180:.2f} 900 360" aria-hidden="true" focusable="false"><path fill="#ffffff" d="{geo["flare"]["path"]}"></path></svg>'

# ---- sections ----
src = (HERE / 'sections.html').read_text()
src = src[src.index('<!-- section:stage -->'):]  # skip the explanatory header comment
src = re.sub(r'\{\{MARK:([a-z0-9_-]+)(?::([a-zA-Z#0-9]+))?\}\}', lambda m: brand('n-copilot-mark', m.group(1), m.group(2)), src)
src = re.sub(r'\{\{WORDMARK:([a-z0-9_-]+)\}\}', lambda m: brand('n-copilot-wordmark', m.group(1)), src)
src = re.sub(r'\{\{STAR:([a-z0-9_-]+)\}\}', lambda m: star_svg(m.group(1)), src)
src = src.replace('{{PORTAL}}', portal_svg())
sections = re.findall(r'<!-- section:([a-z]+) -->\s*(.*?)\s*<!-- /section -->', src, re.S)
sections = {n: re.sub(r'>\s+<', '><', re.sub(r'\n\s*', '\n', h)).replace('\n', '') for n, h in sections}
ROOT = f'<div class="{P}component" data-hub-root="" lang="zh-Hant-TW"></div>'
# In Webflow the lists are native Collection Lists; these placeholders only create the styles the list wrappers use and are removed afterwards.
LIST_STUB = {'catalog': f'<div class="{P}catalog-list"><div class="{P}catalog-item"></div></div>', 'updates': f'<div class="{P}updates-list"></div>'}
PAGE_ORDER = ['stage', 'demo', 'why', 'catalog', 'flagship', 'updates', 'trust', 'close']
TEMPLATES = ['card', 'update']
assert set(sections) == set(PAGE_ORDER + TEMPLATES), set(sections)

# ---- CSS: split rules per base class ----
css = re.sub(r'/\*.*?\*/', '', (HERE / 'page.css').read_text(), flags=re.S)
rules = []  # (media or '', selector, body)
for m in re.finditer(r'@media([^{]+)\{((?:[^{}]*\{[^}]*\})*)\s*\}|([^{}@]+)\{([^}]*)\}', css):
    if m.group(1):
        assert re.fullmatch(r'\s*screen and \(max-width:(991|767|479)px\)\s*', m.group(1)), f'non-Webflow breakpoint: {m.group(1)}'
        for r in re.finditer(r'([^{}]+)\{([^}]*)\}', m.group(2)): rules.append(('@media' + m.group(1).rstrip(), r.group(1).strip(), r.group(2).strip()))
    else: rules.append(('', m.group(3).strip(), m.group(4).strip()))
SEL = re.compile(r'\.((?:jubo-ai-hub_|section_ai-hub-)[a-z0-9-]+)(\.is-[a-z0-9-]+)?(:hover)?')
for _, sel, _ in rules: assert SEL.fullmatch(sel), f'non-Webflow selector: {sel}'
base_of = lambda sel: SEL.fullmatch(sel).group(1)
defined = {base_of(s) for _, s, _ in rules}
combos = {(base_of(s), SEL.fullmatch(s).group(2)[1:]) for _, s, _ in rules if SEL.fullmatch(s).group(2)}
def css_for(classes):
    out, media = [], {}
    for mq, sel, body in rules:
        if base_of(sel) not in classes: continue
        if mq: media.setdefault(mq, []).append(f'{sel}{{{body}}}')
        else: out.append(f'{sel}{{{body}}}')
    return '\n'.join(out + [f'{mq}{{{"".join(v)}}}' for mq, v in media.items()])
site_css = Path(args.site_css).read_text() if args.site_css else None
seen, frags, used_all = set(), [], set()
for name in ['root'] + PAGE_ORDER + TEMPLATES:
    html = ROOT if name == 'root' else re.sub(r'\{\{LIST:([a-z]+)\}\}', lambda m: LIST_STUB[m.group(1)], sections[name])
    used = set()
    for attr in re.findall(r'class="([^"]+)"', html):
        cl = attr.split(); assert len(cl) <= 4, f'{name}: more than 4 classes: {attr}'
        if len(cl) > 1:
            assert cl == ['padding-global', 'padding-section-large'] or (len(cl) == 2 and (cl[0], cl[1]) in combos), f'{name}: unexpected class stack: {attr}'
        used |= {c for c in cl if not c.startswith('is-')}
    own = {c for c in used if c.startswith(P) or c.startswith('section_ai-hub-')}
    assert not own - defined, f'{name}: no CSS for {own - defined}'
    assert used - own <= UTILITIES, f'{name}: unknown site class {used - own - UTILITIES}'
    if site_css:
        for c in used - own: assert re.search(r'\.' + re.escape(c) + r'[{,.:\s]', site_css), f'{name}: {c} is not in the site stylesheet'
    used_all |= own; new = own - seen; seen |= own
    frags.append({'name': name, 'html': html, 'css': css_for(new)})
assert defined == used_all, f'CSS without markup: {defined - used_all}'
(OUT / 'whtml.json').write_text(json.dumps(frags, ensure_ascii=False, indent=1))

# ---- CMS seed: field values per item (slugs of fields are resolved against the live collection when writing) ----
cms = [{'slug': it['slug'], 'name': it['name'], '一句話': it['summary'], '能力類型': it['type'], '狀態': it['status'], '上線日期': it['date'] or None,
        '讀取的資料': it['reads'], '人員確認': it['check'], '旗艦': it['flagship'], '外部連結': it['link'] or None, '排序': it['order'],
        **{l['field']: l['key'] in it['lines'] for l in feat['lines']}} for it in feat['items']]
(OUT / 'cms.json').write_text(json.dumps(cms, ensure_ascii=False, indent=1))

# ---- head / footer; keep the shader profiles in motion.js in sync with the brand geometry ----
head = (HERE / 'head.html').read_text()
mpath = HERE / 'motion.js'; motion = mpath.read_text()
prof = "var RHO = { frame: '%s', star: '%s' };" % (geo['frame']['rho16'], geo['star']['rho16'])
synced = re.sub(r'(/\* profiles:start[^\n]*\*/\n\s*).*?(\n\s*/\* profiles:end \*/)', lambda m: m.group(1) + prof + m.group(2), motion, flags=re.S)
assert prof in synced, 'profiles markers not found in motion.js'
if synced != motion: mpath.write_text(synced); motion = synced; print('motion.js: star-flare profiles synced')
footer = f'<script>\n{motion}</script>'
if args.cdn:
    import base64, hashlib, subprocess
    sha = subprocess.run(['git', 'rev-parse', args.cdn], cwd=REPO, capture_output=True, text=True, check=True).stdout.strip()
    blob = subprocess.run(['git', 'show', f'{sha}:custom-code/jubo-ai-hub/motion.js'], cwd=REPO, capture_output=True, check=True).stdout
    sri = 'sha384-' + base64.b64encode(hashlib.sha384(blob).digest()).decode()
    footer = ('<!-- Jubo AI Hub 動態。來源：repo custom-code/jubo-ai-hub/motion.js，固定在 commit ' + sha[:7]
              + '；修改時先改 repo，再更新此處 commit 與 integrity。使用站上已載入的 GSAP 3.15＋ScrollTrigger。 -->\n'
              + f'<script src="https://cdn.jsdelivr.net/gh/TerrisLiao/jubo-webflow@{sha}/custom-code/jubo-ai-hub/motion.js" integrity="{sri}" crossorigin="anonymous"></script>\n')
(OUT / 'head.html').write_text(head); (OUT / 'footer.html').write_text(footer)

# ---- IX3 interactions (Designer-visible): intro on load, headline lines and soft rises on scroll ----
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
   act('lockup', 'Lockup rise', [A('[data-ix-intro="lockup"]')], {'duration': 0.9, 'ease': 8, 'position': 0.1}, {'opacity': ['0%', '100%'], 'y': [16, 0]}),
   act('title', 'Headline lines', [A('[data-ix-intro="title"]')], {'duration': 1.25, 'ease': 11, 'position': 0.25, 'stagger': {'each': 0.12}}, {'yPercent': [110, 0]}, splitText=LINES),
   act('lead', 'Lead rise', [A('[data-ix-intro="lead"]')], {'duration': 1, 'ease': 8, 'position': 0.7}, {'opacity': ['0%', '100%'], 'y': [18, 0]}),
   act('actions', 'Actions rise', [A('[data-ix-intro="actions"]')], {'duration': 1, 'ease': 8, 'position': 0.9}, {'opacity': ['0%', '100%'], 'y': [18, 0]}),
   act('hint', 'Scroll hint', [A('[data-ix-intro="hint"]')], {'duration': 0.8, 'ease': 5, 'position': 1.7}, {'opacity': ['0%', '100%']}),
  ]}], 'conditionalPlayback': RM},
 {'name': 'Jubo AI Hub · 標題逐行', 'scope': SCOPE, 'triggers': [on_scroll('[data-ix-split]', 'top 85%')],
  'timelines': [{'actions': [act('split', 'Lines through masks', SELF, {'duration': 1.1, 'ease': 11, 'stagger': {'each': 0.1}}, {'yPercent': [110, 0]}, splitText=LINES)]}], 'conditionalPlayback': RM},
 {'name': 'Jubo AI Hub · 柔和浮現', 'scope': SCOPE, 'triggers': [on_scroll('[data-ix-rise]', 'top 88%')],
  'timelines': [{'actions': [act('rise', 'Rise', SELF, {'duration': 0.9, 'ease': 8}, {'opacity': ['0%', '100%'], 'y': [24, 0]})]}], 'conditionalPlayback': RM},
]
(OUT / 'ix3.json').write_text(json.dumps(ix3, ensure_ascii=False, indent=1))

# ---- local preview ----
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
def wf_date(iso):
    """A bound date prints as text in Webflow's own format; motion.js turns it into 2026.08."""
    y, m, d = (int(x) for x in iso[:10].split('-'))
    return f'{MONTHS[m - 1]} {d}, {y}'
def fill(tpl, it):
    """Emulate what Webflow renders for one Collection List item: bound text, the class it adds to empty fields,
    href="#" for an empty link field, and w-condition-invisible for a product-line tag whose Switch is off."""
    vals = {'type': it['type'], 'status': it['status'], 'name': it['name'], 'summary': it['summary'], 'reads': it['reads'], 'check': it['check'],
            'date': wf_date(it['date']) if it['date'] else ''}
    def bind(m):
        tag, key = m.group(1), m.group(2)
        if key not in vals: return m.group(0)
        if not vals[key]: tag = re.sub(r'class="([^"]+)"', r'class="\1 w-dyn-bind-empty"', tag, count=1)
        return tag + vals[key]
    h = re.sub(r'(<[^>]*data-hub-bind="([a-z]+)"[^>]*>)[^<]*', bind, tpl)
    h = re.sub(r'<a href="#"([^>]*data-hub-bind="link")', lambda m: f'<a href="{it["link"] or "#"}"' + m.group(1), h)
    shown = set(it['lines']) | {'link'}
    return re.sub(r'class="([^"]+)"([^>]*data-hub-show="([a-z]+)")', lambda m: m.group(0) if m.group(3) in shown else f'class="{m.group(1)} w-condition-invisible"{m.group(2)}', h)
def dyn(list_cls, item_cls, tpl, items):
    rows = ''.join(f'<div role="listitem" class="{item_cls} w-dyn-item">{fill(tpl, it)}</div>'.replace('class=" w-dyn-item"', 'class="w-dyn-item"') for it in items)
    return f'<div class="w-dyn-list"><div role="list" class="{list_cls} w-dyn-items">{rows}</div></div>'
by_order = sorted(feat['items'], key=lambda i: i['order'])
# The updates list is only sorted by date in Webflow (the tool cannot set its filter), so every item is in the markup.
# Undated items go first here, the worst case, to prove that head.html alone decides which rows show.
by_date = [i for i in feat['items'] if not i['date']] + sorted([i for i in feat['items'] if i['date']], key=lambda i: (i['date'], -i['order']), reverse=True)
LISTS = {'catalog': dyn(P + 'catalog-list', P + 'catalog-item', sections['card'], by_order), 'updates': dyn(P + 'updates-list', '', sections['update'], by_date)}

EMU = r'''<script>/* Preview only: plays the IX3 payloads with GSAP the way the Webflow runtime does. */
document.addEventListener('DOMContentLoaded',()=>{const P=__IX3__;const E=['none','power1.in','power1.out','power1.inOut','power2.in','power2.out','power2.inOut','power3.in','power3.out','power3.inOut','power4.in','power4.out','power4.inOut','back.in','back.out','back.inOut','bounce.in','bounce.out','bounce.inOut','circ.in','circ.out','circ.inOut','elastic.in','elastic.out','elastic.inOut','expo.in','expo.out','expo.inOut','sine.in','sine.out','sine.inOut'];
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
if args.shell:
    shell = Path(args.shell).read_text()
    a = shell.index('</nav>') + len('</nav>'); b = shell.index('<div class="all-sections-wrapper">')
    shell = shell[:a] + shell[b:]
    s0 = shell.index('<div class="all-sections-wrapper">'); f0 = shell.index('<footer')
    body = ROOT[:-len('</div>')] + ''.join(re.sub(r'\{\{LIST:([a-z]+)\}\}', lambda m: LISTS[m.group(1)], sections[n]) for n in PAGE_ORDER) + '</div>'
    if args.cta:
        hook = 'data-hub-close-actions="" data-ix-rise="">'; assert hook in body
        body = body.replace(hook, hook + Path(args.cta).read_text())
    shell = shell[:s0] + body + shell[f0:]  # the hub root sits directly in main-wrapper, as on the Draft page
    shell = shell.replace('</head>', f'<style>{(HERE / "page.css").read_text()}</style>{head}</head>', 1)
    tail = ('<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/SplitText.min.js"></script>' + footer
            + EMU.replace('__IX3__', json.dumps(ix3, ensure_ascii=False)))
    i = shell.rindex('</body>'); shell = shell[:i] + tail + shell[i:]
    (OUT / 'preview.html').write_text(shell)
print(json.dumps({'fragments': [(f['name'], len(f['html']), len(f['css'])) for f in frags], 'head': len(head), 'footer': len(footer), 'ix3': len(json.dumps(ix3)), 'cms': len(cms)}, ensure_ascii=False))
