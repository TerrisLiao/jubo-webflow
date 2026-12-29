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
# 底：深色在中間，文字和 Logo 都落在深色區；亮光從左下掃向右側
img=ramp(np.clip(u/1.778*.45+v*.55,0,1),[(0,'#0f7d80'),(.3,'#0a6268'),(.6,'#08505a'),(1,'#0b6a72')])
def fold(img,f,soft,stops,width,alpha=1.0):
    d=(v-f(u)); s=soft(u)
    m=ss(-s,s,d)[...,None]*alpha
    return img*(1-m)+ramp(np.clip(d/width,0,1),stops)*m
# 由後往前疊的葉片狀光面
img=fold(img,lambda x:.98-.05*x-.17*x**2+.03*np.sin(2.4*x),lambda x:.13+.03*x,
 [(0,'#0f8a86'),(.35,'#3fa98c'),(.7,'#7cc49a'),(1,'#a9d9b4')],.40)
img=fold(img,lambda x:1.10-.04*x-.185*x**2+.03*np.sin(2.1*x+.4),lambda x:.035+.045*np.abs(x-.7),
 [(0,'#e3e9a8'),(.10,'#cfe3a6'),(.32,'#8fcfa6'),(.65,'#8fd0c8'),(1,'#cfe3f3')],.42)
# 柔焦光
def glow(img,cx,cy,r,h,a):
    g=np.exp(-(((u-cx)/r)**2+((v-cy)/(r*.8))**2))[...,None]*a
    return img*(1-g)+(hx(h)**2.2)*g
img=glow(img,1.78,.00,.60,'#3fb3ad',.85); img=glow(img,1.86,-.04,.36,'#d9e6fb',.85)
img=glow(img,-.02,.02,.46,'#5fb79a',.70); img=glow(img,-.02,.72,.40,'#2f6fae',.50)
im=Image.fromarray((np.clip(img,0,1)**(1/2.2)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(9)).resize((2400,1350),Image.BICUBIC)
a=np.asarray(im).astype(float); rng=np.random.default_rng(3)
g=rng.normal(0,1,(1350,2400)); b=np.asarray(Image.fromarray(np.clip(g*40+128,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))).astype(float); b=(b-b.mean())/b.std(); g=.45*g+.75*b
Image.fromarray(np.clip(a+g[...,None]*4.5,0,255).astype('uint8')).save('cover-bg.png')
