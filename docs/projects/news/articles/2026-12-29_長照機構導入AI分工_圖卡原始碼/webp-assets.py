from PIL import Image
import os
o='out/'
for f,n in (('search','step-search'),('team','step-team'),('data','step-data'),('set','step-adjust')):
    i=Image.open(f+'.png').convert('RGBA').resize((288,288),Image.LANCZOS); i.save(f'{o}ai-care-work-{n}.webp',quality=88,method=6)
for f,n in (('context','context'),('facet-data','data'),('workflow','workflow'),('review','review')):
    i=Image.open(f+'.png').convert('RGBA').resize((288,288),Image.LANCZOS); i.save(f'{o}ai-care-work-facet-{n}.webp',quality=88,method=6)
# 圖一 AI 卡：G34 漸層卡左側（無黃綠光）；人員卡：G09 深色柔光左側
g=Image.open('g34.png').convert('RGB'); w,h=g.size
g.crop((0,0,int(w*.80),int(h*.74))).resize((720,int(720*(h*.74)/(w*.80))),Image.LANCZOS).save(o+'ai-care-work-card-teal.webp',quality=80,method=6)
b=Image.open('bg-g09.png').convert('RGB')
b.crop((0,60,1000,1080)).resize((720,734),Image.LANCZOS).save(o+'ai-care-work-card-forest.webp',quality=80,method=6)
for f in sorted(os.listdir(o)): print(f,os.path.getsize(o+f)//1024,'KB',Image.open(o+f).size)
