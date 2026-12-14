# 產生 whtml 插入用的整段 HTML：product-scroll-card_list > 兩張 item（左欄文案＋image-wrapper 內的舞台）
import json
d=json.load(open('wf_payload.json'))
COPY={
 1:dict(combo='is-fl-2',tag='Jubo 居服系統',h3='選好個案，按一下就生成訪前重點',
        li=[('選擇個案','在 Amy 面板下拉選好這次要訪視的個案'),
            ('AI 生成訪前重點報告','Amy 取得個案的服務紀錄與評估，分析後整理成報告'),
            ('五段重點報告','最後一段是 AI 建議的訪視追蹤重點，附資料來源')]),
 2:dict(combo='is-amy-icare',tag='i照護 居服系統',h3='個案頁按 AI特助，右側直接看報告',
        li=[('按「AI特助」','在個案頁右上角，不用切換頁面'),
            ('Amy 從右側開啟','產生這位個案的完整脈絡報告'),
            ('分三段整理','個案輪廓與能力現況、照顧計畫與給付使用、近三個月服務落實動態')]),
}
def item(c):
    k=COPY[c]
    lis=''.join(f'<li><p class="text-size-medium">{a}</p><p class="text-size-regular">{b}</p></li>' for a,b in k['li'])
    return (f'<div class="product-scroll-card_item {k["combo"]}"><div class="product-scroll-card_content-left">'
            f'<div class="section_tag"><div class="text-size-tiny">{k["tag"]}</div></div><h3 class="amy-mg_title">{k["h3"]}</h3>'
            f'<ul class="List">{lis}</ul></div><div class="image-wrapper is-layered">{d["html"][str(c)]}</div></div>')
html='<div class="product-scroll-card_list">'+item(1)+item(2)+'</div>'
# h3 加 amy-mg_title（text-wrap: balance），避免中文標題最後一字單獨一行
css=d['css']+'.amy-mg_title{text-wrap:balance}'
# i照護 卡片背景：頁面專用 combo is-amy-icare（結構照抄共用 is-fl-3，只換成 i照護 綠；不改 is-fl-3 本身）
G=('#a9e5c0','#b8efd8','#b3dec5')
css+=('.product-scroll-card_item.is-amy-icare{background-image:radial-gradient(50%% 90%% at 100%% 0%%, %s, transparent 75%%), '
      'radial-gradient(45%% 85%% at 62%% 100%%, %s, transparent 75%%), linear-gradient(90deg, transparent 34%%, %s 78%%)}' % G)
css+=('@media screen and (max-width:767px){.product-scroll-card_item.is-amy-icare{background-image:radial-gradient(90%% 45%% at 100%% 100%%, %s, transparent 75%%), '
      'radial-gradient(80%% 40%% at 0%% 100%%, %s, transparent 75%%), linear-gradient(180deg, transparent 40%%, %s 85%%)}}' % G)
open('wf_build.html','w').write(html); open('wf_build.css','w').write(css)
print(len(html),len(css))
