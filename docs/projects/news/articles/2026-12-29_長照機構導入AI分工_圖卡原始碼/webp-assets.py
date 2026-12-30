from PIL import Image
import os
o='out/'
for f,n in (('search','step-search'),('team','step-team'),('data','step-data'),('set','step-adjust')):
    i=Image.open(f+'.png').convert('RGBA').resize((288,288),Image.LANCZOS); i.save(f'{o}ai-care-work-{n}.webp',quality=88,method=6)
for f,n in (('context','context'),('facet-data','data'),('app','system'),('review','review')):
    i=Image.open(f+'.png').convert('RGBA').resize((288,288),Image.LANCZOS); i.save(f'{o}ai-care-work-facet-{n}.webp',quality=88,method=6)
for f in sorted(os.listdir(o)): print(f,os.path.getsize(o+f)//1024,'KB',Image.open(o+f).size)
