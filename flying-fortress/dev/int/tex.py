# tekstur 1942: B-17E (19th/7th BG Jawa), Zero 3rd/Tainan Ku kelabu, Ki-43 tentera darat hijau
import cv2,numpy as np
K='/home/claude/kubu/'
a=cv2.imread(K+'b17_tex.png');S=1024/1100
B=lambda x0,y0,x1,y1:(slice(int(y0*S),int(y1*S)),slice(int(x0*S),int(x1*S)))
f=a.astype(np.float32);b,g,r=f[...,0],f[...,1],f[...,2]
yy,xx=np.mgrid[0:1024,0:1024]
# lebihan merah -> logam, kekalkan bayang panel
red=np.clip((r-np.maximum(g,b)-25)/70,0,1);red[int(960*S):]*=(xx[int(960*S):]>560*S)
lum=np.clip(r/190,0,1.25);met=np.stack([lum*188,lum*172,lum*168],-1)
f=f*(1-red[...,None])+met*red[...,None];a=np.clip(f,0,255).astype(np.uint8)
m=np.zeros((1024,1024),np.uint8)
def box(x0,y0,x1,y1): m[B(x0,y0,x1,y1)]=255
for q in [(230,740,325,787),(788,868,884,912),(826,566,894,626),(120,814,196,926),(918,944,994,1062),(712,718,822,780)]:box(*q)
stars=[(140,381),(141,586),(402,758),(711,888)]
for x,y in stars: box(x-48,y-9,x-21,y+9);box(x+21,y-9,x+48,y+9)
a=cv2.inpaint(a,m,4,cv2.INPAINT_TELEA)
rng=np.random.default_rng(3);n=cv2.GaussianBlur(rng.normal(0,1,(1024,1024)).astype(np.float32),(0,0),1.2)*7
mf=cv2.GaussianBlur(m,(0,0),2)/255.;a=np.clip(a+(n*mf)[...,None],0,255).astype(np.uint8)
for x,y in stars: cv2.circle(a,(int(x*S*8),int(y*S*8)),int(5.6*S*8),(32,26,178),-1,cv2.LINE_AA,3)
# nombor siri kuning di sirip (tekstur asal terbalik menegak)
def txt(s,cx,cy,sc):
    t=np.zeros((60,200),np.uint8);cv2.putText(t,s,(8,44),cv2.FONT_HERSHEY_SIMPLEX,sc,255,4,cv2.LINE_AA);w=np.where(t.max(0)>0)[0];t=t[:,w[0]:w[-1]+1];t=cv2.resize(t,(int(62*S),int(26*S)),interpolation=cv2.INTER_AREA);t=t[::-1]
    h,W=t.shape;x=int(cx*S-W/2);y=int(cy*S-h/2);k=(t/255.)[...,None];R=a[y:y+h,x:x+W];a[y:y+h,x:x+W]=(R*(1-k)+np.array([40,190,225])*k).astype(np.uint8)
txt('12461',157,850,1.3);txt('12461',957,985,1.3)
cv2.imwrite(K+'b17e_tex.png',a)
# ---- Zero
z=cv2.imread('/home/claude/kubu/zero_Zero.png',cv2.IMREAD_UNCHANGED)[...,:3]
from PIL import Image
gr=cv2.cvtColor(np.array(Image.open('/home/claude/fg/A6M2/Models/Zero-green.rgb').convert('RGB')),cv2.COLOR_RGB2BGR)
def age(t,army):
    f=t.astype(np.float32);base=np.array([192,196,198.]) ;l=f.mean(-1)
    # garis panel: gelapkan titik yang sedikit lebih gelap daripada jiran
    bl=cv2.GaussianBlur(f,(0,0),5);d=bl.mean(-1)-l;d=np.where((d>0)&(d<20),d,0);f-=(d*2.6)[...,None]
    big=cv2.GaussianBlur(rng.normal(0,1,(1024,1024)).astype(np.float32),(0,0),26);big/=big.std();sm=cv2.GaussianBlur(rng.normal(0,1,(1024,1024)).astype(np.float32),(0,0),1.6);sm/=sm.std()
    st=cv2.GaussianBlur(rng.normal(0,1,(1024,1024)).astype(np.float32),(0,0),sigmaX=22,sigmaY=1.4);st/=st.std()
    pl=(yy<680)|(xx>430);k=(big*4.5+sm*2.6+st*3.0)*pl
    f+=k[...,None]
    # cat pudar dan kelabu kehijauan ame-iro
    grey=pl&(np.abs(f[...,0]-f[...,2])<22)&(l>120)
    f[grey]*=np.array([.86,.95,.95])
    if army:
        chip=(cv2.GaussianBlur(rng.normal(0,1,(1024,1024)).astype(np.float32),(0,0),1.5)*8+big*.5);gm=(t[...,1].astype(int)-t[...,2]>14)&(t[...,1]<140)&(yy<860)&((yy<680)|(xx>280))
        f[gm]*=np.array([.80,.80,.78]);c=gm&(chip>3.9);f[c]=f[c]*.35+np.array([150,156,158.])*.65
        # tentera darat 1942: tiada bulatan di badan; jalur putih tempur di belakang badan
        cy,cx,r0=165,395,50;H=f[cy-r0-6:cy+r0+6,cx-r0-6:cx+r0+6];ref=f[cy-r0-6:cy+r0+6,cx-170-r0:cx-170+r0+12];H[:]=ref[:H.shape[0],:H.shape[1]]
        f[120:232,462:490]=np.array([205,212,214.])+k[120:232,462:490,None]*1.2
    return np.clip(f,0,255).astype(np.uint8)
cv2.imwrite(K+'zero_Zero.png',age(z,0));cv2.imwrite(K+'zero_army.png',age(gr,1))
c=np.hstack([cv2.resize(cv2.imread(K+x),(620,620)) for x in('b17e_tex.png','zero_Zero.png','zero_army.png')]);cv2.imwrite('/tmp/jt.png',c)
