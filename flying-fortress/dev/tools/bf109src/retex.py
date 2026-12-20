# Tukar tanda Croatian Legion -> Balkenkreuz Luftwaffe biasa; buang perisai catur
import numpy as np
from PIL import Image, ImageDraw
src='/home/claude/bf109src/raw/textures/Paint_baseColor.jpeg'
im=np.array(Image.open(src).convert('RGB')).astype(np.int32)
def fill(x,y,w,h,mark):
    sub=im[y:y+h,x:x+w];m=mark(sub)
    ring=np.concatenate([im[y-8:y-2,x:x+w].reshape(-1,3),im[y+h+2:y+h+8,x:x+w].reshape(-1,3),im[y:y+h,x-8:x-2].reshape(-1,3),im[y:y+h,x+w+2:x+w+8].reshape(-1,3)])
    sub[m]=np.median(ring,axis=0).astype(np.int32)
lum=lambda s:s.mean(axis=2)
CROSS=[(306,360,191,187),(1583,360,192,187),(373,704,191,187),(1507,704,192,187),(1026,1137,210,205),(829,1616,211,205)]
CHK=[(357,1386,117,139),(1591,1866,117,126)]
import cv2
mask=np.zeros(im.shape[:2],np.uint8)
for (x,y,w,h) in CROSS:
    s=im[y:y+h,x:x+w];mk=(lum(s)>185)|(lum(s)<70);mask[y:y+h,x:x+w][mk]=255
for (x,y,w,h) in CHK: mask[y-2:y+h+2,x-2:x+w+2]=255
mask=cv2.dilate(mask,np.ones((5,5),np.uint8))
out=cv2.inpaint(im.clip(0,255).astype(np.uint8)[...,::-1].copy(),mask,9,cv2.INPAINT_TELEA)[...,::-1]
img=Image.fromarray(out.copy());d=ImageDraw.Draw(img)
for (x,y,w,h) in CROSS:
    cx,cy=x+w/2,y+h/2;S=min(w,h)-14;a=S/2;t=S*.11;o=S*.07   # lengan hitam lebar 2t, tepi putih o
    for (ext,col) in [(t+o,(236,236,232)),(t,(18,18,18))]:
        L=a-(0 if col[0]>100 else o*.9)
        d.rectangle([cx-L,cy-ext,cx+L,cy+ext],fill=col);d.rectangle([cx-ext,cy-L,cx+ext,cy+L],fill=col)
img.save('/home/claude/kubu/bf_tex.jpg',quality=88)
img.resize((768,768)).save('/tmp/bftex2.png')
