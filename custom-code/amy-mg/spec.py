# /ai/amy S4 —「Jubo 居服系統」「i照護 居服系統」兩張操作步驟 motion graphic（取代報告爆炸圖 HtmlEmbed）。
# 做法沿用 custom-code/familyline-mg（安心寶住宿型）：唯一來源 → Webflow 原生元素 + IX3 迴圈 + 本地預覽。
# 畫面依頁面現有示意圖（amy-step1-icare-ai-button-v3／amy-step2-jubo-analyzing-v3／amy-step3-icare-report-v3、
# step_02_generate_button、case dropdown 圖）重建；個案與內容皆為虛構，畫面標「示意畫面」。
import json, re
OFF=100  # 每段實際動畫往後推 100ms，讓 t=0 的 reset 不與第一段相撞
EASE={'eo':26,'io':9,'bk':14,'lin':0,'in':4,'po':5}
V={'acc':'var(--primary--accent)','ink':'var(--neutral--black)','mute':'var(--neutral--black-60)','white':'var(--neutral--white)',
   'tint':'var(--gradient--teal)','grey':'var(--neutral--bg-grey)','purple':'var(--gradient--announce-bar-purple)','tag':'var(--primary--tag-text)'}
ICON={
'check':'<path d="M20 6 9 17l-5-5"/>',
'x':'<path d="M18 6 6 18M6 6l12 12"/>',
'back':'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
'caret':'<path d="m7 10 5 5 5-5"/>',
'spark':'<path d="M12 3.5 13.9 10.1 20.5 12 13.9 13.9 12 20.5 10.1 13.9 3.5 12 10.1 10.1Z" fill="currentColor" stroke="none"/>',
}
def svg(name,cls,sw=2,mg=None):
    m=f' data-mg="{mg}"' if mg else ''
    return f'<svg class="{cls}"{m} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICON[name]}</svg>'
CURSOR=('<svg class="{cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="#151717" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round" '
        'd="M4.5 2.8 19 13.4l-6.6.9 3.9 7.1-2.6 1.4-3.9-7.2-4.9 4.6Z"/></svg>')

CSS={}   # class -> props；px 會換成 em（以舞台 16px 為基準，葉節點以自身字級為基準）
def C(name,**p): CSS[name]=p
def em(v,base=16):
    def f(m):
        n=float(m.group(1))
        if abs(n)<=2: return m.group(0)
        return ('%.4f'%(n/base)).rstrip('0').rstrip('.')+'em'
    return re.sub(r'(-?\d+(?:\.\d+)?)px',f,v)
def css_text():
    out=[]
    for k,p in CSS.items():
        base=float(p['font_size'][:-2]) if 'font_size' in p and p['font_size'].endswith('px') else 16
        decl=[]
        for a,b in p.items():
            a=a.replace('_','-')
            if a=='font-size' and b.endswith('px'): b=('%.4f'%(float(b[:-2])/16)).rstrip('0').rstrip('.')+'em'
            else: b=em(b,base)
            decl.append(f'{a}:{b}')
        out.append(f'.{k}{{{";".join(decl)}}}')
    return '\n'.join(out)
def at(name,x,y,**more):
    C(name,position='absolute',left=f'{x}px',top=f'{y}px',**more); return name

SEG=[]   # (card, key, t0, dur, ease, props)
INIT={}  # (card,key) -> 迴圈起點狀態
def tl(card,key,frames):
    """frames: [(t,{props},ease)]；第一格是迴圈起點狀態，之後每格從上一格補間過去"""
    t0,p0=frames[0][0],frames[0][1]
    INIT[(card,key)]={**INIT.get((card,key),{}),**p0}
    prev=t0
    for t,p,*e in frames[1:]:
        ez=EASE[e[0]] if e else 26
        SEG.append((card,key,prev+OFF,t-prev,ez,p)); prev=t
HERO={}; CARDS={}; DUR={}

# ---------- 共用：舞台、右側步驟、放大卡、游標 ----------
P='amy-mg'
C(f'{P}_stage',position='relative',width='720px',height='560px',overflow='hidden',color=V['ink'],flex='none',line_height='1.35',text_align='left')
C(f'{P}_kicker',position='absolute',left='492px',top='74px',font_size='13px',font_weight='600',letter_spacing='0.06em',color=V['acc'],white_space='nowrap')
C(f'{P}_bar',position='absolute',left='478px',top='312px',width='4px',height='30px',border_radius='2px',background_color=V['acc'])
for i in range(4): C(f'{P}_step-{i}',position='absolute',left='492px',top=f'{108+i*68}px',width='214px',height='30px',display='flex',align_items='center',column_gap='10px')
C(f'{P}_num',width='28px',height='28px',border_radius='50%',border='2px solid #c9d3d6',display='grid',place_items='center',flex='none')
C(f'{P}_num-text',font_size='13px',font_weight='700',color='#9aa6aa')
C(f'{P}_num-on',width='28px',height='28px',border_radius='50%',background_color=V['acc'],display='grid',place_items='center',flex='none')
C(f'{P}_num-on-text',font_size='13px',font_weight='700',color=V['white'])
C(f'{P}_step-text',font_size='18px',font_weight='400',color='#9aa6aa',white_space='nowrap')
C(f'{P}_step-on-text',font_size='18px',font_weight='400',color=V['ink'],white_space='nowrap')
C(f'{P}_zoom',position='absolute',left='440px',top='398px',width='264px',padding='14px 16px',border_radius='16px',background_color=V['white'],
  box_shadow='0 1.25em 2.5em -1em rgba(11,53,88,0.28),0 0.125em 0.375em rgba(11,53,88,0.06)')
C(f'{P}_z-k',font_size='12px',font_weight='600',color=V['purple'],white_space='nowrap',margin_bottom='6px')
C(f'{P}_z-t',font_size='14px',line_height='1.5',color=V['ink'])
C(f'{P}_z-src',display='inline-block',margin_top='8px',padding='2px 8px',border_radius='999px',background_color=V['grey'])
C(f'{P}_z-src-text',font_size='11px',color=V['mute'],white_space='nowrap')
C(f'{P}_win',position='absolute',left='22px',top='40px',width='444px',height='560px',border_radius='16px',overflow='hidden',background_color='#ffffff',
  box_shadow='0 1.625em 3.125em -1.125em rgba(11,53,88,0.42),0 0.125em 0.375em rgba(11,53,88,0.06)')
C(f'{P}_demo',position='absolute',left='360px',top='488px',padding='2px 9px',border_radius='999px',background_color='rgba(255,255,255,0.92)',border='1px solid #e3e6e8')
C(f'{P}_demo-text',font_size='10px',color='#6b7479',white_space='nowrap')
C(f'{P}_cur',position='absolute',width='22px',height='22px')
C(f'{P}_cur-svg',width='100%',height='100%')
C(f'{P}_ring',position='absolute',width='34px',height='34px',border_radius='50%',border='3px solid #00b2c0',border_color=V['acc'])
C(f'{P}_ico',width='100%',height='100%')
def steps(pre,kicker,labels):
    h=f'<div class="{P}_kicker">{kicker}</div><div class="{P}_bar" data-mg="{pre}_bar"></div>'
    for i,t in enumerate(labels):
        h+=(f'<div class="{P}_step-{i}"><div class="{P}_num"><div class="{P}_num-text">{i+1}</div></div><div class="{P}_step-text">{t}</div></div>'
            f'<div class="{P}_step-{i}" data-mg="{pre}_s{i}"><div class="{P}_num-on"><div class="{P}_num-on-text">{i+1}</div></div><div class="{P}_step-on-text">{t}</div></div>')
    return h
def step_anim(card,pre,times,end):
    for i,t in enumerate(times): tl(card,f'{pre}_s{i}',[(t,{'o':0,'x':-3}),(t+350,{'o':1,'x':0},'eo'),(end,{'o':1}),(end+350,{'o':0},'io')])
    fr=[(times[0],{'o':0,'y':-680}),(times[0]+300,{'o':1},'po')]
    for i,t in enumerate(times[1:],1): fr+=[(t,{'y':round((i-1)*680/3-680,2)}),(t+400,{'y':round(i*680/3-680,2)},'eo')]
    fr+=[(end,{'o':1}),(end+350,{'o':0},'io')]
    tl(card,f'{pre}_bar',fr)
def zoom(pre,k,t,src):
    return (f'<div class="{P}_zoom" data-mg="{pre}_zoom"><div class="{P}_z-k">{k}</div><div class="{P}_z-t">{t}</div>'
            f'<div class="{P}_z-src"><div class="{P}_z-src-text">{src}</div></div></div>')
def demo(): return f'<div class="{P}_demo"><div class="{P}_demo-text">示意畫面</div></div>'
def press(card,key,t): tl(card,key,[(t,{'s':1}),(t+120,{'s':.95},'io'),(t+300,{'s':1},'eo')])
def ring(card,key,t): tl(card,key,[(t,{'o':0,'s':.3}),(t+60,{'o':1},'lin'),(t+520,{'o':0,'s':1.7},'eo')])
def pc(d): return round(d/22*100,2)   # 游標位移：px → 游標盒（22px）的 %

# ================= CARD 1 · Jubo 居服系統 =================
Q='amy-mg1'
C(f'{Q}_head',position='absolute',left='0px',top='0px',width='444px',height='48px',background_color='#7fbec4',display='flex',align_items='center',column_gap='8px',padding='0px 14px',color='#ffffff')
C(f'{Q}_head-ico',width='18px',height='18px',flex='none')
C(f'{Q}_head-text',font_size='15px',font_weight='500',color='#ffffff',white_space='nowrap')
C(f'{Q}_list',position='absolute',left='0px',top='48px',width='444px',background_color='#f7f8f8')
C(f'{Q}_rec',display='flex',column_gap='10px',padding='10px 14px',border_bottom='1px solid #e3e6e8',height='64px')
C(f'{Q}_date',font_size='11px',color='#8a9499',white_space='nowrap',flex='none',width='36px')
C(f'{Q}_type',font_size='11px',color='#5f6a6f',white_space='nowrap',flex='none',width='48px')
C(f'{Q}_txt',font_size='11.5px',line_height='1.5',color='#4b5458',width='300px')
C(f'{Q}_panel',position='absolute',left='196px',top='0px',width='248px',height='560px',background_color='#f1f1f1',box_shadow='-0.5em 0 1.5em -0.75em rgba(11,53,88,0.25)')
at(f'{Q}_av',14,14,width='28px',height='28px',border_radius='50%',background_image='url("https://cdn.prod.website-files.com/69ec2b02daa2e79f1da8772a/6a7dfdffc0c76d1680c72ec3_amy-ai-avatar.svg")',background_size='cover')
at(f'{Q}_title',50,19,font_size='13px',font_weight='600',color='#222222',white_space='nowrap')
at(f'{Q}_tcaret',172,19,width='16px',height='16px',color='#777777')
at(f'{Q}_close',220,18,width='16px',height='16px',color='#555555')
at(f'{Q}_field',14,58,width='220px',height='34px',border_bottom='1px solid #bdbdbd')
at(f'{Q}_ph',0,8,font_size='13px',color='#9e9e9e',white_space='nowrap')
at(f'{Q}_sel',0,7,font_size='14px',color='#222222',white_space='nowrap')
at(f'{Q}_fcaret',202,9,width='16px',height='16px',color='#888888')
at(f'{Q}_tab1',14,104,width='110px',text_align='center',font_size='13px',font_weight='500',color='#1c9aa6',white_space='nowrap')
at(f'{Q}_tab2',124,104,width='110px',text_align='center',font_size='13px',color='#9e9e9e',white_space='nowrap')
at(f'{Q}_uline',14,128,width='110px',height='2px',background_color='#1c9aa6')
at(f'{Q}_div',0,130,width='248px',height='1px',background_color='#e0e0e0')
at(f'{Q}_prompt',14,146,width='220px',padding='11px 12px',border_radius='12px',background_color='#ffffff')
C(f'{Q}_prompt-text',font_size='11.5px',line_height='1.55',color='#333333')
at(f'{Q}_gen',14,226,width='220px',height='38px',border_radius='19px',background_image='linear-gradient(90deg,#7a55f5,#13bcd0)',
   display='flex',align_items='center',justify_content='center',column_gap='6px',box_shadow='0 0.5em 1em -0.5em rgba(90,80,220,0.55)',color='#ffffff')
C(f'{Q}_gen-ico',width='14px',height='14px',flex='none')
C(f'{Q}_gen-text',font_size='12.5px',font_weight='500',color='#ffffff',white_space='nowrap')
at(f'{Q}_dd',14,94,width='220px',padding='4px 0px',border_radius='8px',background_color='#ffffff',box_shadow='0 0.5em 1.25em -0.25em rgba(0,0,0,0.18)')
C(f'{Q}_opt',height='32px',display='flex',align_items='center',padding='0px 12px')
C(f'{Q}_opt-text',font_size='13px',color='#333333',white_space='nowrap')
at(f'{Q}_hl',14,98,width='220px',height='32px',background_color='rgba(0,178,192,0.12)')
at(f'{Q}_ana',14,146,width='220px',padding='14px 14px 16px',border_radius='14px',background_color='#ffffff',border='2px solid #8fd6ea')
C(f'{Q}_ana-t',font_size='13px',font_weight='600',color='#6a4cf5',white_space='nowrap',margin_bottom='10px')
C(f'{Q}_row',position='relative',display='flex',align_items='center',column_gap='9px',height='30px')
C(f'{Q}_dot',width='18px',height='18px',border_radius='50%',border='2px solid #d3d7d9',flex='none')
C(f'{Q}_row-t',font_size='12px',color='#333333',white_space='nowrap')
C(f'{Q}_ok',position='absolute',left='0px',top='6px',width='18px',height='18px',border_radius='50%',background_color='#1aa6a6',display='grid',place_items='center',color='#ffffff')
C(f'{Q}_ok-svg',width='11px',height='11px')
C(f'{Q}_spin',position='absolute',left='0px',top='6px',width='18px',height='18px',border_radius='50%',border='2px solid transparent',border_top_color='#6a4cf5',border_left_color='#13bcd0')
C(f'{Q}_track',margin_top='12px',height='6px',border_radius='3px',background_color='#eeeeee',overflow='hidden')
C(f'{Q}_fill',width='100%',height='100%',background_image='linear-gradient(90deg,#7a55f5,#13bcd0)',transform_origin='0% 50%')
at(f'{Q}_rep',14,146,width='220px',padding='12px 12px 6px',border_radius='14px',background_color='#ffffff')
C(f'{Q}_rep-h',display='flex',align_items='baseline',justify_content='space-between',margin_bottom='6px')
C(f'{Q}_rep-t',font_size='13px',font_weight='700',color='#222222',white_space='nowrap')
C(f'{Q}_rep-d',font_size='10px',color='#9e9e9e',white_space='nowrap')
C(f'{Q}_sec',display='flex',align_items='center',column_gap='8px',height='34px',border_top='1px solid #eeeeee',border_radius='6px',padding='0px 4px')
C(f'{Q}_n',width='18px',height='18px',border_radius='50%',background_color='rgba(0,178,192,0.14)',display='grid',place_items='center',flex='none')
C(f'{Q}_n-text',font_size='10px',font_weight='700',color='#0b8f9a')
C(f'{Q}_n5',width='18px',height='18px',border_radius='50%',background_image='linear-gradient(135deg,#7a55f5,#13bcd0)',display='grid',place_items='center',flex='none')
C(f'{Q}_n5-text',font_size='10px',font_weight='700',color='#ffffff')
C(f'{Q}_sec-t',font_size='11.5px',color='#333333',white_space='nowrap')
C(f'{Q}_sec5-t',font_size='11.5px',font_weight='600',color='#6a4cf5',white_space='nowrap')
at(f'{Q}_cur',300,300); at(f'{Q}_r1',388,61); at(f'{Q}_r2',224,98); at(f'{Q}_r3',318,227)

recs=[('12-18','家訪紀錄','確認居家環境與服務項目，個案近日下床次數增加…'),('12-12','居服回報','居服員回報個案午後精神較差，食量約平日七成。'),
      ('12-05','電訪紀錄','女兒詢問洗澡椅與扶手申請流程…'),('11-27','評估表','巴氏量表 65 分，移位與上下樓梯需協助。'),
      ('11-20','居服回報','協助購買日用品，物品放置於客廳櫃上。'),('11-13','家訪紀錄','個案血壓穩定，女兒每週探視兩次。'),
      ('11-06','電訪紀錄','確認下次回診時間與交通安排…')]
rec_html=''.join(f'<div class="{Q}_rec"><div class="{Q}_date">{d}</div><div class="{Q}_type">{t}</div><div class="{Q}_txt">{x}</div></div>' for d,t,x in recs)
secs=['個案基本輪廓與能力狀態','照顧計畫與服務目標','最近訪視與紀錄追蹤','異常與居服回報重點']
sec_html=''.join(f'<div class="{Q}_sec" data-mg="j_sec{i}"><div class="{Q}_n"><div class="{Q}_n-text">{i+1}</div></div><div class="{Q}_sec-t">{t}</div></div>' for i,t in enumerate(secs))
sec_html+=f'<div class="{Q}_sec" data-mg="j_sec4"><div class="{Q}_n5"><div class="{Q}_n5-text">5</div></div><div class="{Q}_sec5-t">AI 建議訪視追蹤重點</div></div>'
rows=['取得個案資訊','AI 分析個案資訊','AI 生成個案重點報告']
row_html=''.join(f'<div class="{Q}_row"><div class="{Q}_dot"></div><div class="{Q}_row-t">{t}</div>'
                 +(f'<div class="{Q}_spin" data-mg="j_sp{i}"></div>' if i else '')
                 +f'<div class="{Q}_ok" data-mg="j_ok{i}">{svg("check",Q+"_ok-svg",3.2)}</div></div>' for i,t in enumerate(rows))
panel=(f'<div class="{Q}_panel" data-mg="j_panel"><div class="{Q}_av"></div><div class="{Q}_title">AMY 全人脈絡透鏡</div>{svg("caret",Q+"_tcaret",2.4)}{svg("x",Q+"_close",2.4)}'
  f'<div class="{Q}_field"><div class="{Q}_ph" data-mg="j_ph">請選擇個案</div><div class="{Q}_sel" data-mg="j_sel">01 王天助</div>{svg("caret",Q+"_fcaret",2.4)}</div>'
  f'<div class="{Q}_tab1">今日報告</div><div class="{Q}_tab2">歷史紀錄</div><div class="{Q}_uline"></div><div class="{Q}_div"></div>'
  f'<div class="{Q}_prompt" data-mg="j_prompt"><div class="{Q}_prompt-text">點擊「AI 生成訪前重點報告」快速了解王天助近期的重點資訊吧！</div></div>'
  f'<div class="{Q}_gen" data-mg="j_gen">{svg("spark",Q+"_gen-ico")}<div class="{Q}_gen-text">AI 生成訪前重點報告</div></div>'
  f'<div class="{Q}_ana" data-mg="j_ana"><div class="{Q}_ana-t">AI 分析個案資訊…</div>{row_html}<div class="{Q}_track"><div class="{Q}_fill" data-mg="j_fill"></div></div></div>'
  f'<div class="{Q}_rep" data-mg="j_rep"><div class="{Q}_rep-h"><div class="{Q}_rep-t">訪前重點報告</div><div class="{Q}_rep-d">2026-12-22</div></div>{sec_html}</div>'
  f'<div class="{Q}_dd" data-mg="j_dd">'+''.join(f'<div class="{Q}_opt"><div class="{Q}_opt-text">{t}</div></div>' for t in ['01 王天助','02 張天助','03 陳天助'])+'</div>'
  f'<div class="{Q}_hl" data-mg="j_hl"></div></div>')
CARDS[1]=(f'<div class="{P}_stage" data-mg="stage1" aria-hidden="true">'
  f'<div class="{P}_win" data-mg="j_win"><div class="{Q}_head">{svg("back",Q+"_head-ico",2.4)}<div class="{Q}_head-text">個案紀錄 › 01 王天助</div></div>'
  f'<div class="{Q}_list">{rec_html}</div>{panel}{demo()}'
  f'<div class="{P}_ring {Q}_r1" data-mg="j_r1"></div><div class="{P}_ring {Q}_r2" data-mg="j_r2"></div><div class="{P}_ring {Q}_r3" data-mg="j_r3"></div>'
  f'<div class="{P}_cur {Q}_cur" data-mg="j_cur">{CURSOR.format(cls=P+"_cur-svg")}</div></div>'
  +steps('j','督導操作示範・Jubo 居服系統',['下拉選好個案','按 AI 生成報告','Amy 取得並分析','五段重點報告'])
  +zoom('j','AI 建議訪視追蹤重點','午後精神較差、食量約平日七成，訪視時留意作息與進食。','資料來源：居服回報 12-12')+'</div>')
D=12000; DUR[1]=D+OFF; HERO[1]=10000; E=11200
step_anim(1,'j',[300,2700,3900,6900],E)
# 面板由右側滑入（盒寬 248px → 100%）
tl(1,'j_panel',[(300,{'x':100,'o':1}),(900,{'x':0},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])
# 游標：基準點 (300,300)；欄位 (402,72)、選項 01 (240,110)、按鈕 (334,240)（皆為游標尖端位置，視窗內 px）
cx=lambda x:pc(x-300); cy=lambda y:pc(y-300)
tl(1,'j_cur',[(1000,{'o':0,'x':cx(380),'y':cy(330)}),(1200,{'o':1},'po'),(1600,{'x':cx(404),'y':cy(76)},'io'),
              (1700,{'s':1}),(1760,{'s':.86},'io'),(1900,{'s':1},'eo'),
              (2250,{'x':cx(236),'y':cy(112)},'io'),(2310,{'s':.86},'io'),(2450,{'s':1},'eo'),
              (3150,{'x':cx(336),'y':cy(244)},'io'),(3210,{'s':.86},'io'),(3350,{'s':1},'eo'),(3700,{'o':0},'po')])
ring(1,'j_r1',1760); ring(1,'j_r2',2310); ring(1,'j_r3',3210)
tl(1,'j_dd',[(1800,{'o':0,'y':-6}),(2000,{'o':1,'y':0},'eo'),(2420,{'o':1}),(2600,{'o':0},'po')])
tl(1,'j_hl',[(2150,{'o':0}),(2250,{'o':1},'po'),(2420,{'o':1}),(2600,{'o':0},'po')])
tl(1,'j_ph',[(2450,{'o':1}),(2600,{'o':0},'po'),(E,{'o':0}),(E+350,{'o':1},'io')])
tl(1,'j_sel',[(2450,{'o':0}),(2650,{'o':1},'po'),(E,{'o':1}),(E+350,{'o':0},'io')])
tl(1,'j_prompt',[(2550,{'o':0,'y':12}),(2950,{'o':1,'y':0},'eo'),(3700,{'o':1}),(3950,{'o':0},'po')])
tl(1,'j_gen',[(2650,{'o':0,'y':12}),(3050,{'o':1,'y':0},'eo'),(3210,{'s':1}),(3330,{'s':.95},'io'),(3500,{'s':1},'eo'),(3700,{'o':1}),(3950,{'o':0},'po')])
tl(1,'j_ana',[(3850,{'o':0,'y':10}),(4250,{'o':1,'y':0},'eo'),(6700,{'o':1}),(6950,{'o':0},'po')])
tl(1,'j_fill',[(4200,{'sx':0}),(4500,{'sx':.34},'io'),(5500,{'sx':.68},'io'),(6500,{'sx':1},'io')])
tl(1,'j_ok0',[(4450,{'o':0,'s':.4}),(4750,{'o':1,'s':1},'bk')])
tl(1,'j_sp1',[(4500,{'o':0,'r':0}),(4650,{'o':1},'po'),(5500,{'r':720},'lin'),(5600,{'o':0},'po')])
tl(1,'j_ok1',[(5500,{'o':0,'s':.4}),(5800,{'o':1,'s':1},'bk')])
tl(1,'j_sp2',[(5600,{'o':0,'r':0}),(5750,{'o':1},'po'),(6450,{'r':540},'lin'),(6550,{'o':0},'po')])
tl(1,'j_ok2',[(6450,{'o':0,'s':.4}),(6750,{'o':1,'s':1},'bk')])
tl(1,'j_rep',[(6900,{'o':0,'y':10}),(7300,{'o':1,'y':0},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])
for i in range(5): tl(1,f'j_sec{i}',[(7150+i*170,{'o':0,'x':-4}),(7500+i*170,{'o':1,'x':0},'eo')])
tl(1,'j_sec4',[(8300,{'bg':'rgba(122,85,245,0)'}),(8500,{'bg':'rgba(122,85,245,0.08)'},'po'),(E,{'bg':'rgba(122,85,245,0.08)'})])
tl(1,'j_zoom',[(8400,{'o':0,'y':12,'s':.94}),(8950,{'o':1,'y':0,'s':1},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])

# ================= CARD 2 · i照護 居服系統 =================
Q='amy-mg2'
at(f'{Q}_topline',0,0,width='444px',height='4px',background_color='#2e8b57')
at(f'{Q}_h1',18,24,font_size='22px',font_weight='700',color='#222222',white_space='nowrap')
at(f'{Q}_who',190,32,font_size='14px',color='#666666',white_space='nowrap')
at(f'{Q}_ai',256,22,width='108px',height='34px',border_radius='17px',background_image='linear-gradient(90deg,#6a4cf5,#2f80ff)',
   display='flex',align_items='center',justify_content='center',column_gap='5px',box_shadow='0 0 0 6px rgba(122,92,255,0.16),0 0.5em 1em -0.375em rgba(80,70,240,0.6)',color='#ffffff')
C(f'{Q}_ai-ico',width='13px',height='13px',flex='none')
C(f'{Q}_ai-text',font_size='13px',font_weight='600',color='#ffffff',white_space='nowrap')
for i,(t,x) in enumerate([('基本資料',18),('照顧計畫 ▾',84),('定期評估表單',166),('服務紀錄',258),('暫停 / 結案',328)]): at(f'{Q}_nav-{i}',x,80,font_size='12.5px',color='#3a74c4',white_space='nowrap')
at(f'{Q}_nav-5',18,106,font_size='12.5px',color='#3a74c4',white_space='nowrap')
at(f'{Q}_div',18,134,width='426px',height='1px',background_color='#e3e6e8')
at(f'{Q}_month',18,152,font_size='20px',color='#555555',white_space='nowrap')
for i,(t,x,w,c) in enumerate([('＋新增週期排班',18,104,'#45b3e6'),('＋批次補登',128,78,'#f0a43a'),('＋區間請假/銷假',212,112,'#4caf50'),('＋多週請假',330,84,'#4caf50')]):
    at(f'{Q}_btn-{i}',x,192,width=f'{w}px',height='28px',border_radius='6px',background_color=c,display='grid',place_items='center')
C(f'{Q}_btn-text',font_size='11px',color='#ffffff',white_space='nowrap')
at(f'{Q}_wk',18,236,width='408px',display='flex',justify_content='space-around')
C(f'{Q}_wk-t',font_size='11px',color='#8a9499')
at(f'{Q}_grid',18,256,width='408px',height='290px',border_top='1px solid #e6e8ea',border_left='1px solid #e6e8ea',
   background_image='linear-gradient(90deg,transparent calc(100% - 1px),#e6e8ea calc(100% - 1px)),linear-gradient(transparent calc(100% - 1px),#e6e8ea calc(100% - 1px))',
   background_size='58.2857px 58px')
for i,(x,y) in enumerate([(78,266),(194,324),(310,266),(136,382)]): at(f'{Q}_chip-{i}',x,y,width='52px',padding='2px 4px',border_radius='4px',background_color='#e3f1fb')
C(f'{Q}_chip-text',font_size='9px',color='#2d6ea3',white_space='nowrap')
C(f'{Q}_panel',position='absolute',left='150px',top='0px',width='294px',height='560px',background_color='#ffffff',box_shadow='-0.75em 0 2em -0.75em rgba(11,53,88,0.3)')
at(f'{Q}_av',16,16,width='30px',height='30px',border_radius='50%',background_color='#2e8b57',display='grid',place_items='center',color='#ffffff')
C(f'{Q}_av-ico',width='16px',height='16px')
at(f'{Q}_title',54,20,font_size='15px',font_weight='700',color='#222222',white_space='nowrap')
at(f'{Q}_pwho',190,24,font_size='12px',color='#8a8a8a',white_space='nowrap')
at(f'{Q}_close',264,20,width='16px',height='16px',color='#555555')
at(f'{Q}_t1',16,64,font_size='12px',color='#222222',white_space='nowrap')
at(f'{Q}_t2',84,64,font_size='12px',color='#3a74c4',white_space='nowrap')
at(f'{Q}_t3',176,64,font_size='12px',color='#3a74c4',white_space='nowrap')
at(f'{Q}_ul',14,86,width='52px',height='2px',background_color='#2e8b57')
at(f'{Q}_pdiv',0,88,width='294px',height='1px',background_color='#e6e8ea')
for i,(y,w) in enumerate([(110,150),(136,240),(160,210),(196,180),(222,250),(246,200)]): at(f'{Q}_sk-{i}',16,y,width=f'{w}px',height='12px',border_radius='6px',background_color='#eef1f3')
at(f'{Q}_rt',16,104,font_size='14px',font_weight='700',color='#222222',white_space='nowrap')
at(f'{Q}_rtime',16,126,font_size='10px',color='#9e9e9e',white_space='nowrap')
C(f'{Q}_sh',font_size='12.5px',font_weight='700',color='#222222',white_space='nowrap')
C(f'{Q}_li',font_size='10.5px',line_height='1.55',color='#444444',white_space='nowrap',margin_top='4px')
for i,y in enumerate([150,226,302]): at(f'{Q}_sec-{i}',12,y,width='270px',padding='6px 6px 8px',border_radius='8px')
at(f'{Q}_cur',300,300); at(f'{Q}_r1',332,28)

days=''.join(f'<div class="{Q}_wk-t">{d}</div>' for d in '日一二三四五六')
chips=''.join(f'<div class="{Q}_chip-{i}"><div class="{Q}_chip-text">{t}</div></div>' for i,t in enumerate(['BA07 08:30','BA15 14:00','BA07 08:30','GA09 10:00']))
nav=''.join(f'<div class="{Q}_nav-{i}">{t}</div>' for i,t in enumerate(['基本資料','照顧計畫 ▾','定期評估表單','服務紀錄','暫停 / 結案','異動紀錄']))
btns=''.join(f'<div class="{Q}_btn-{i}"><div class="{Q}_btn-text">{t}</div></div>' for i,t in enumerate(['＋新增週期排班','＋批次補登','＋區間請假/銷假','＋多週請假']))
sections=[('個案輪廓與能力現況',['• 基本資訊：84 歲女性，主要照顧者為女兒','• 最新需求評估：沐浴與外出需協助']),
          ('照顧計畫與給付使用',['• 核定 BA07 協助沐浴、BA15 家務協助','• 本月給付額度已使用約六成']),
          ('近三個月服務落實動態',['• 服務 36 次，請假 2 次皆已補登','• 女兒反映 12 月起夜間較常起身'])]
sec2=''.join(f'<div class="{Q}_sec-{i}" data-mg="i_sec{i}"><div class="{Q}_sh" data-mg="i_sh{i}">{h}</div>'
             +''.join(f'<div class="{Q}_li" data-mg="i_li{i}{j}">{l}</div>' for j,l in enumerate(ls))+'</div>' for i,(h,ls) in enumerate(sections))
skel=''.join(f'<div class="{Q}_sk-{i}" data-mg="i_sk{i}"></div>' for i in range(6))
panel2=(f'<div class="{Q}_panel" data-mg="i_panel"><div class="{Q}_av">{svg("spark",Q+"_av-ico")}</div><div class="{Q}_title">Amy 全人脈絡透鏡</div><div class="{Q}_pwho">李春花</div>{svg("x",Q+"_close",2.4)}'
  f'<div class="{Q}_t1">今日報告</div><div class="{Q}_t2">歷史報告紀錄</div><div class="{Q}_t3">額度使用明細</div><div class="{Q}_ul"></div><div class="{Q}_pdiv"></div>'
  f'{skel}<div class="{Q}_rt" data-mg="i_rt">完整脈絡報告</div><div class="{Q}_rtime" data-mg="i_rtime">產生時間：2026-12-22 08:41</div>{sec2}</div>')
CARDS[2]=(f'<div class="{P}_stage" data-mg="stage2" aria-hidden="true">'
  f'<div class="{P}_win" data-mg="i_win"><div class="{Q}_topline"></div><div class="{Q}_h1">居家服務 - 個案</div><div class="{Q}_who">李春花</div>'
  f'<div class="{Q}_ai" data-mg="i_ai">{svg("spark",Q+"_ai-ico")}<div class="{Q}_ai-text">AI特助</div></div>'
  f'{nav}<div class="{Q}_div"></div><div class="{Q}_month">十二月, 2026</div>{btns}<div class="{Q}_wk">{days}</div><div class="{Q}_grid"></div>{chips}'
  f'{panel2}{demo()}<div class="{P}_ring {Q}_r1" data-mg="i_r1"></div>'
  f'<div class="{P}_cur {Q}_cur" data-mg="i_cur">{CURSOR.format(cls=P+"_cur-svg")}</div></div>'
  +steps('i','督導操作示範・i照護 居服系統',['個案頁按 AI特助','右側開啟 Amy','三段整理脈絡','出發前一頁看完'])
  +zoom('i','近三個月服務落實動態','服務 36 次、請假 2 次皆已補登；女兒反映夜間較常起身，訪視時追蹤。','整理自服務紀錄與家屬電訪')+'</div>')
D=12000; DUR[2]=D+OFF; HERO[2]=10000; E=11200
step_anim(2,'i',[300,2000,3300,6900],E)
cx=lambda x:pc(x-300); cy=lambda y:pc(y-300)
# 游標尖端落在 AI特助 (348,42)
tl(2,'i_cur',[(500,{'o':0,'x':cx(330),'y':cy(330)}),(700,{'o':1},'po'),(1400,{'x':cx(346),'y':cy(44)},'io'),
              (1500,{'s':1}),(1560,{'s':.86},'io'),(1700,{'s':1},'eo'),(2000,{'o':0},'po')])
ring(2,'i_r1',1560); press(2,'i_ai',1560)
tl(2,'i_panel',[(1800,{'x':100,'o':1}),(2400,{'x':0},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])
for i in range(6): tl(2,f'i_sk{i}',[(2700+i*60,{'o':0}),(3000+i*60,{'o':1},'po'),(3500,{'o':.45},'io'),(3900,{'o':1},'io'),(4100,{'o':1}),(4300,{'o':0},'po')])
tl(2,'i_rt',[(4250,{'o':0,'y':10}),(4600,{'o':1,'y':0},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])
tl(2,'i_rtime',[(4350,{'o':0}),(4700,{'o':1},'po'),(E,{'o':1}),(E+350,{'o':0},'io')])
for i in range(3):
    b=4600+i*700
    tl(2,f'i_sh{i}',[(b,{'o':0,'x':-4}),(b+350,{'o':1,'x':0},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])
    for j in range(2): tl(2,f'i_li{i}{j}',[(b+200+j*180,{'o':0,'x':-3}),(b+550+j*180,{'o':1,'x':0},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])
tl(2,'i_sec2',[(7000,{'bg':'rgba(46,139,87,0)'}),(7250,{'bg':'rgba(46,139,87,0.08)'},'po'),(E,{'bg':'rgba(46,139,87,0.08)'}),(E+350,{'bg':'rgba(46,139,87,0)'},'io')])
tl(2,'i_zoom',[(7300,{'o':0,'y':12,'s':.94}),(7850,{'o':1,'y':0,'s':1},'eo'),(E,{'o':1}),(E+350,{'o':0},'io')])

# ================= derived data（同 familyline-mg） =================
DEF={'x':0,'y':0,'s':1,'sx':1,'sy':1,'r':0,'o':1}
def used_props(card,key):
    u=set(INIT.get((card,key),{}).keys())
    for c,k,t,d,e,p in SEG:
        if c==card and k==key: u|=set(p.keys())
    return u
def full_init(card,key):
    init=dict(INIT.get((card,key),{}))
    for p in used_props(card,key):
        if p not in init: init[p]=DEF.get(p)
    return init
def state_at(card,key,t):
    st=full_init(card,key)
    for c,k,t0,d,e,p in sorted([s for s in SEG if s[0]==card and s[1]==key],key=lambda s:s[2]):
        if t0+d<=t: st.update(p)
    return st
def hero_hidden(card):
    """代表畫面（無 JS／reduced-motion）中應隱藏的元素 + transform 檢查"""
    hid=[];warn=[]
    keys={k for (c,k) in INIT if c==card}
    for k in sorted(keys):
        st=state_at(card,k,HERO[card]+OFF)
        if st.get('o',1)<0.5 or st.get('sx',1)==0 or st.get('sy',1)==0: hid.append(k); continue
        for p,idv in (('x',0),('y',0),('s',1),('sx',1),('sy',1),('r',0)):
            if p in st and abs(st[p]-idv)>1e-6: warn.append((k,p,st[p]))
    return hid,warn
if __name__=='__main__':
    for c in (1,2):
        h,w=hero_hidden(c); print('card',c,'hidden at rest:',len(h),h,'transform warnings:',w)
