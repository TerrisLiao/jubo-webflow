#!/usr/bin/env python3
"""把 Jubo AI 星芒標誌拆成可以各自動的零件，並產出動畫示範頁。

  python3 custom-code/brand/jubo-ai/build_logo_motion.py

讀取（全部是原稿轉出的幾何，這支腳本不畫任何新形狀）：
  ../n-copilot/n-copilot-mark.svg        兩片翼（上翼 blade-a、下翼 blade-b，互為 180° 對稱）
  ../n-copilot/n-copilot-horizontal.svg  字標 N.Copilot 的字形與相對位置
  star-flare.json                        負形星芒 flare、四角星 star（Brand Style Guide 的 Design elements）
產出：
  logo-parts.svg     拆解後的標誌：零件以 data-part 標記，遮罩以 data-clip 標記，給 logo-motion.js 用
  logo-motion.html   示範頁：拆解圖＋進場／待機／思考／回答四個狀態（內嵌 SVG 與 logo-motion.js）
"""
import json, pathlib, re

HERE = pathlib.Path(__file__).resolve().parent
NC = HERE.parent / 'n-copilot'
CX, CY, AXIS = 123.92, 59.845, -17.9          # 中心；長軸方向（下翼右端在 -17.9°，上翼左端在 162.1°）
STAR_R = 24.94                                # 缺口四角星短臂的長度；star.path 以尖端半徑 1 正規化、方向已與缺口一致
LOCKUP_DX = 30.19                             # 橫式組合裡，標誌相對字標往左多出的量（上翼左端）
TEAL_AIR, TEAL, GREY = '#20EDF1', '#00B2C0', '#373A36'
num = re.compile(r'-?\d*\.?\d+')

def paths(svg):
    return re.findall(r'<path fill="([^"]+)" d="([^"]+)"', svg)

def bbox(d):
    v = [float(x) for x in num.findall(d)]
    return min(v[0::2]), min(v[1::2]), max(v[0::2]), max(v[1::2])

mark = paths((NC / 'n-copilot-mark.svg').read_text())
assert len(mark) == 2 and all(f.upper() == TEAL_AIR for f, _ in mark), 'the mark should be two Teal Air blades'
blade_a, blade_b = mark[0][1], mark[1][1]
assert bbox(blade_a)[1] < 1 and bbox(blade_b)[3] > 119, 'blade order changed'

lock = paths((NC / 'n-copilot-horizontal.svg').read_text())
glyphs = sorted((bbox(d)[0], d) for f, d in lock if f.upper() != TEAL_AIR)
# 依 x 排序後：N、句點、C、o、p、i 的點、i 的豎、l、o、t。i 的點與豎合成一個字。
assert len(glyphs) == 10, f'expected 10 wordmark paths, got {len(glyphs)}'
names = ['N', 'dot', 'C', 'o', 'p', 'i', 'i', 'l', 'o', 't']
letters = []
for name, (_, d) in zip(names, glyphs):
    if letters and letters[-1][0] == name == 'i': letters[-1][1].append(d)
    else: letters.append((name, [d]))
assert [n for n, _ in letters] == ['N', 'dot', 'C', 'o', 'p', 'i', 'l', 'o', 't']

geo = json.loads((HERE / 'star-flare.json').read_text())
flare, star = geo['flare']['path'], geo['star']['path']
assert geo['flare']['centre'] == [CX, CY]

ROT = f'rotate({AXIS} {CX} {CY})'
wing_x, wing_w, wing_h = CX - 170, 340, 72

def parts_svg(view, wordmark=True, ident='jl'):
    word = ''
    if wordmark:
        word = f'<g data-part="wordmark" transform="translate({LOCKUP_DX} 0)" fill="{GREY}">' + ''.join(
            f'<g data-part="letter" data-letter="{n}">' + ''.join(f'<path d="{d}"/>' for d in ds) + '</g>' for n, ds in letters) + '</g>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" role="img" aria-label="Jubo AI" data-logo="jubo-ai">
<defs>
<clipPath id="{ident}-clip-a"><rect data-clip="blade-a" transform="{ROT}" x="{wing_x}" y="{CY + 2 - wing_h}" width="{wing_w}" height="{wing_h}"/></clipPath>
<clipPath id="{ident}-clip-b"><rect data-clip="blade-b" transform="{ROT}" x="{wing_x}" y="{CY - 2}" width="{wing_w}" height="{wing_h}"/></clipPath>
<clipPath id="{ident}-clip-f"><rect data-clip="flare" transform="{ROT}" x="{wing_x}" y="{CY - 45}" width="{wing_w}" height="90"/></clipPath>
<clipPath id="{ident}-clip-blades"><path d="{blade_a}"/><path d="{blade_b}"/></clipPath>
<linearGradient id="{ident}-sweep" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="{ident}-halo"><stop offset="0" stop-color="{TEAL_AIR}" stop-opacity=".5"/><stop offset=".45" stop-color="{TEAL_AIR}" stop-opacity=".16"/><stop offset="1" stop-color="{TEAL_AIR}" stop-opacity="0"/></radialGradient>
</defs>
<circle data-part="halo" cx="{CX}" cy="{CY}" r="78" fill="url(#{ident}-halo)" opacity="0"/>
<circle data-part="ring" cx="{CX}" cy="{CY}" r="26" fill="none" stroke="{TEAL}" stroke-width="1" opacity="0"/>
<g clip-path="url(#{ident}-clip-f)"><path data-part="flare" d="{flare}" fill="{TEAL_AIR}" opacity="0"/></g>
<g data-part="blades">
<g clip-path="url(#{ident}-clip-a)"><path data-part="blade-a" d="{blade_a}" fill="{TEAL_AIR}"/></g>
<g clip-path="url(#{ident}-clip-b)"><path data-part="blade-b" d="{blade_b}" fill="{TEAL_AIR}"/></g>
<g clip-path="url(#{ident}-clip-blades)"><g transform="{ROT}"><rect data-part="sweep" x="{CX - 35}" y="{CY - 90}" width="70" height="180" fill="url(#{ident}-sweep)" opacity="0"/></g></g>
</g>
<g data-part="star" opacity="0"><path transform="translate({CX} {CY}) scale({STAR_R})" d="{star}" fill="{TEAL}"/></g>
{word}
</svg>'''

def exploded_svg():
    """拆解圖：把零件攤開並標上名稱（靜態）。"""
    label = lambda x, y, t: f'<text x="{x}" y="{y}">{t}</text>'
    word = ''.join(f'<g transform="translate({i * 9} 0)">' + ''.join(f'<path d="{d}"/>' for d in ds) + '</g>' for i, (n, ds) in enumerate(letters))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-84 -58 484 326" role="img" aria-label="Jubo AI 標誌拆解">
<clipPath id="ex-clip"><rect x="-20" y="-20" width="290" height="160"/></clipPath>
<path d="{blade_a}" fill="{TEAL_AIR}" transform="translate(0 -34)"/>
<path d="{blade_b}" fill="{TEAL_AIR}" transform="translate(0 34)"/>
<g clip-path="url(#ex-clip)"><path d="{flare}" fill="none" stroke="{TEAL}" stroke-width=".9" stroke-dasharray="3 2.5"/></g>
<line x1="{CX - 150}" y1="{CY + 48.4}" x2="{CX + 150}" y2="{CY - 48.4}" stroke="#9aa5ad" stroke-width=".6" stroke-dasharray="1.5 3"/>
<path transform="translate({CX} {CY}) scale({STAR_R})" d="{star}" fill="{TEAL}"/>
<g transform="translate(-144 167) scale(.62)" fill="{GREY}">{word}</g>
<g font-family="Poppins, 'Noto Sans TC', sans-serif" font-size="10.5" fill="#4a555d" paint-order="stroke" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round">
{label(256, -24, '上翼 blade-a')}
{label(280, 15, '長軸 −17.9°')}
{label(-82, 124, '負形星芒 flare')}
{label(160, 62, '四角星 star')}
{label(228, 150, '下翼 blade-b（上翼轉 180°）')}
{label(0, 256, '字標逐字 N · C o p i l o t（之後換成 Jubo AI 字標）')}
</g>
</svg>'''

(HERE / 'logo-parts.svg').write_text(parts_svg('-44 -44 704 208') + '\n')
js = (HERE / 'logo-motion.js').read_text()
html = (HERE / 'logo-motion.template.html').read_text()
html = html.replace('{{LOCKUP}}', parts_svg('-44 -44 704 208', True, 'jl')).replace('{{MARK}}', parts_svg('-44 -44 336 208', False, 'jm'))
html = html.replace('{{EXPLODED}}', exploded_svg()).replace('{{MOTION_JS}}', js)
assert '{{' not in html
(HERE / 'logo-motion.html').write_text(html)
print(json.dumps({'letters': [n for n, _ in letters], 'parts_svg': (HERE / 'logo-parts.svg').stat().st_size, 'html': len(html)}, ensure_ascii=False))
