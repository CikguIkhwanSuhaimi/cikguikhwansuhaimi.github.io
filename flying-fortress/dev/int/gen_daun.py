# tumbuhan daun lebar (LOLIPOP, CC BY 4.0): LOD0 untuk tepi lorong, LOD2 untuk jauh. Masuk ke rakyat.json sebagai d_<n>a / d_<n>c + rk_daun.png
import json,base64,numpy as np
from PIL import Image,ImageFilter
from rd import load
bn=lambda x:base64.b64encode(x.tobytes()).decode()
d,O,img=load('bl.glb');J=json.load(open('rakyat.json'))
for o in O:
    for L,k in(('LOD0','a'),('LOD2','c')):
        if L in o['name']:
            i=o['name'].split('_00')[1][0];P=o['P'].copy();c=(int(i)-1)*2.0
            # pusat di pangkal batang
            b=P[P[:,1]<.03];P[:,0]-=b[:,0].mean();P[:,2]-=b[:,2].mean();N=o['N']*.45+np.array([0,.75,0]);N/=np.linalg.norm(N,axis=1)[:,None];h=np.clip(P[:,1]/.3,0,1);r=np.hypot(P[:,0],P[:,2]);ao=np.clip(.42+.45*h+.35*r/.45,.4,1.05)/1.05
            J['d_'+i+k]=dict(p=bn(np.round(P*8000).astype('<i2')),n=bn(np.round(N*127).astype('i1')),c=bn(np.round(np.repeat(ao[:,None],3,1)*255).astype('u1')),i=bn(o['I'].astype('<u2')),t=bn(np.round(o['U'].clip(0,1)*65535).astype('<u2')));print(i,k,len(P),len(o['I']),P.min(0).round(2),P.max(0).round(2))
json.dump(J,open('rakyat.json','w'),separators=(',',':'))
im=img(1).convert('RGBA').resize((512,512),Image.LANCZOS);a=np.asarray(im).astype(float).copy();al=a[...,3]
rgb=Image.fromarray(np.where(al[...,None]>128,a[...,:3],0).astype('u1'));m=Image.fromarray(np.where(al>128,255,0).astype('u1'))
for _ in range(5):   # warna dilebarkan supaya tepi tidak gelap
    R=np.asarray(rgb.filter(ImageFilter.GaussianBlur(3))).astype(float);M=np.asarray(m.filter(ImageFilter.GaussianBlur(3))).astype(float)/255;f=R/np.maximum(M,.01)[...,None];k=np.asarray(m)>128;rgb=Image.fromarray(np.where(k[...,None],np.asarray(rgb),f.clip(0,255)*(M>.02)[...,None]).astype('u1'));m=Image.fromarray(np.where(k|(M>.02),255,0).astype('u1'))
c=np.asarray(rgb).astype(float)*np.array([1.18,1.15,1.0]);Image.fromarray(np.dstack([c.clip(0,255),al]).astype('u1')).save('rk_daun.png')
