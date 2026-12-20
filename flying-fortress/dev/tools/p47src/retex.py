# Buang jalur invasion (Jun 1944) — P-47 dalam game ialah escort sebelum Dis 1943. Lencana bintang + kod huruf kekal.
import numpy as np,cv2
from scipy import ndimage
T='/home/claude/p47src/raw/textures/'
def fix(name,out,minpx,rect=None):
    im=cv2.imread(T+name);b,g,r=[im[...,i].astype(int) for i in range(3)]
    lum=(r+g+b)/3;sat=np.max(im,2).astype(int)-np.min(im,2)
    cand=((lum>170)|(lum<40))&(sat<45)
    blue=(b>r+35)&(b>60)
    ins=ndimage.binary_fill_holes(ndimage.binary_dilation(blue,iterations=4))   # bintang + palang berbingkai biru
    cand&=~ndimage.binary_dilation(ins,iterations=2)
    lab,n=ndimage.label(ndimage.binary_closing(cand,iterations=6))
    mask=np.zeros(lum.shape,bool)
    for i,s in enumerate(ndimage.find_objects(lab)):
        reg=lab[s]==i+1;h=s[0].stop-s[0].start;w=s[1].stop-s[1].start
        if reg.sum()>minpx and h>40 and w>20:mask[s]|=reg
    mask&=~ins
    if rect:x0,y0,x1,y1=rect;sub=np.zeros(lum.shape,bool);sub[y0:y1,x0:x1]=lum[y0:y1,x0:x1]>85;mask|=sub&~ins
    m=cv2.dilate(mask.astype(np.uint8)*255,np.ones((11,11),np.uint8));m[ndimage.binary_dilation(ins,iterations=1)]=0
    # isi dengan purata cat sekeliling (normalized convolution), tak ambil warna lencana/jalur
    valid=((m==0)&~ndimage.binary_dilation(ins,iterations=3)&~cand).astype(np.float32)
    acc=np.zeros_like(im,dtype=np.float32);res=im.copy()
    for K in (31,61,121):
        num=cv2.blur(im.astype(np.float32)*valid[...,None],(K,K));den=cv2.blur(valid,(K,K))[...,None]
        fill=np.where(den>.05,num/np.maximum(den,1e-3),0)
        sel=(m>0)&(den[...,0]>.05)&(acc[...,0]==0)
        acc[sel]=fill[sel]
    res[m>0]=np.clip(acc[m>0],0,255).astype(np.uint8)
    res=cv2.inpaint(res,((m>0)&(acc[...,0]==0)).astype(np.uint8)*255,5,cv2.INPAINT_TELEA)
    cv2.imwrite(out,res);return m.sum()//255
print(fix('Kridla_diffuse.png','/tmp/p47_wing.png',1500,(370,610,740,880)),fix('Trup_diffuse.png','/tmp/p47_fus.png',3500))
