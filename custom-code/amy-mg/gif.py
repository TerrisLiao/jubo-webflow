# 合成預覽 GIF：python3 gif.py <frames_dir> <out_dir>
import sys,glob
from PIL import Image
src,out=sys.argv[1],sys.argv[2]
for c in (1,2):
    fs=sorted(glob.glob(f'{src}/f{c}_*.png'))
    ims=[Image.open(f).convert('RGB').resize((540,420),Image.LANCZOS) for f in fs]
    pal=[im.quantize(colors=128,method=Image.MEDIANCUT,dither=Image.Dither.NONE) for im in ims]
    pal[0].save(f'{out}/amy-mg-{c}.gif',save_all=True,append_images=pal[1:],duration=100,loop=0,optimize=True)
    print(c,len(ims))
