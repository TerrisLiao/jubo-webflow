import numpy as np, sys
from PIL import Image, ImageFilter
W,H=1200,675
u,v=np.meshgrid(np.linspace(0,1.778,W),np.linspace(0,1,H))
hx=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],float)/255
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def ramp(t,stops):
    out=np.zeros(t.shape+(3,)); ks=[s[0] for s in stops]; cs=np.array([hx(s[1])**2.2 for s in stops])
    for c in range(3): out[...,c]=np.interp(t,ks,cs[:,c])
    return out
# 底：上方柔綠到右側淡藍
img=ramp(np.clip(u/1.778*.75+(1-v)*.25,0,1),[(0,'#2f8f7c'),(.35,'#6fbf9f'),(.62,'#a9d9cf'),(.82,'#cfe3f3'),(1,'#d9e4fa')])
def fold(img,f,soft,stops,width,alpha=1.0):
    d=(v-f(u)); s=soft(u)
    m=ss(-s,s,d)[...,None]*alpha
    return img*(1-m)+ramp(np.clip(d/width,0,1),stops)*m
# 由後往前疊的葉片狀光面
img=fold(img,lambda x:-.02+.30*x+.16*x**2-.05*np.sin(2.2*x),lambda x:.10+.05*x,
 [(0,'#d4ecd6'),(.18,'#9fd3b4'),(.5,'#5fb79a'),(1,'#2b9a93')],.62)
img=fold(img,lambda x:.02+.40*x+.10*x**2+.05*np.sin(1.7*x+.6),lambda x:.03+.05*np.abs(x-.8),
 [(0,'#e3e9a8'),(.07,'#b9dba4'),(.24,'#5fb48c'),(.55,'#1d8a80'),(1,'#0b5a60')],.55)
img=fold(img,lambda x:.21+.44*x+.08*x**2+.04*np.sin(2.6*x),lambda x:.05+.05*x,
 [(0,'#0a5a5f'),(.3,'#0c6a6c'),(.62,'#0f9aa3'),(1,'#5fc6cf')],.75)
img=fold(img,lambda x:.86-.34*x+.55*x**2,lambda x:.12+.04*x,
 [(0,'#0f8790'),(.4,'#0b6670'),(1,'#08484E')],.5,.9)
# 柔焦光
def glow(img,cx,cy,r,h,a):
    g=np.exp(-(((u-cx)/r)**2+((v-cy)/(r*.8))**2))[...,None]*a
    return img*(1-g)+(hx(h)**2.2)*g
img=glow(img,1.62,.12,.55,'#e6ecff',.75); img=glow(img,1.05,.02,.40,'#c9ecd4',.35)
img=glow(img,.06,-.02,.36,'#1f8577',.62); img=glow(img,.02,.98,.50,'#2f6fae',.38); img=glow(img,1.60,1.02,.42,'#00B2C0',.45)
im=Image.fromarray((np.clip(img,0,1)**(1/2.2)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(9)).resize((2400,1350),Image.BICUBIC)
a=np.asarray(im).astype(float); rng=np.random.default_rng(3)
g=rng.normal(0,1,(1350,2400)); b=np.asarray(Image.fromarray(np.clip(g*40+128,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))).astype(float); b=(b-b.mean())/b.std(); g=.45*g+.75*b
Image.fromarray(np.clip(a+g[...,None]*4.5,0,255).astype('uint8')).save('cover-bg.png')
