# askar Jepun (Chernov-Egor, CC BY 4.0) dan badan juruterbang daripadanya: pasang pada rangka 13 tulang kita. Keluaran: rakyat.json (b_jp, b_jp2, b_us) + rk_jp.png, rk_us.png
import json,base64,sys,numpy as np
from PIL import Image,ImageFilter,ImageEnhance
from rd import load
A=np.array
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
J=dict(sh=(.185,1.35,0),el=(.305,1.09,0),ha=(.375,.84,-.05),hi=(.095,.90,.02),kn=(.115,.50,0),an=(.12,.105,.03))
SJ=dict(sh=(.170,1.378,.012),el=(.440,1.350,.024),ha=(.712,1.342,.012),hi=(.098,.90,-.030),kn=(.118,.50,-.020),an=(.122,.105,.003))   # sudah dipusing: hadapan -z
CX=-1.79
def rot(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b;K=A([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def bone(s,a0,a1,t0=None):   # bingkai ruas: titik askar -> titik kita, regang sepanjang ruas
    m=A([s,1,1]);p0,p1=A(SJ[a0])*m,A(SJ[a1])*m;q0,q1=A(J[a0])*m,A(J[a1])*m;u=(p1-p0);L=np.linalg.norm(u);u/=L;k=np.linalg.norm(q1-q0)/L;R=rot(p1-p0,q1-q0);S=np.eye(3)+(k-1)*np.outer(u,u);return R@S,q0-R@S@p0,R
def xf():
    B={0:(np.eye(3),A([0,0,.035]),np.eye(3)),1:(np.eye(3),A([0,-.022,.033]),np.eye(3)),2:(np.eye(3),A([0,-.026,.012]),np.eye(3))}
    for i,s in enumerate((-1,1)):
        B[3+2*i]=bone(s,'sh','el');B[4+2*i]=bone(s,'el','ha');B[7+2*i]=bone(s,'hi','kn');B[8+2*i]=bone(s,'kn','an');B[11+i]=(np.eye(3),(A(J['an'])-A(SJ['an']))*A([s,1,1]),np.eye(3))
    return B
BX=xf()
def curl(P,N):
    P=P.copy();N=N.copy();x=np.abs(P[:,0]);s=np.sign(P[:,0]);m=x>.785;k=1.35/.09;t=(x[m]-.785)*k;dy=P[m,1]-1.345
    P[m,0]=s[m]*(.785+np.sin(t)/k+dy*np.sin(t));P[m,1]=1.345-(1-np.cos(t))/k+dy*np.cos(t);n=N[m].copy();a=n[:,0]*s[m];N[m,0]=s[m]*(a*np.cos(t)+n[:,1]*np.sin(t));N[m,1]=-a*np.sin(t)+n[:,1]*np.cos(t);return P,N
def wbody(P):
    w=np.zeros((len(P),13));x=np.abs(P[:,0]);y=P[:,1];r=(P[:,0]>0)
    ar=ss(x,.135,.215)*(y>1.18)
    # kelepet ketiak: bahagian bawah kurang ikut lengan
    ar=ar*(.35+.65*ss(y,1.22,1.34));ar=np.where(x>.24,1,ar)
    fo=ss(x,SJ['el'][0]-.05,SJ['el'][0]+.05);ch=ss(y,1.00,1.17)
    lg=1-ss(y,.80,.965);tun=(y>.735)&(y<.99);kn=1-ss(y,.44,.56);an=1-ss(y,.085,.145);side=ss(P[:,0],-.02,.02)
    leg=(y<1.0)&(x<.24)
    w[:,0]=(1-ar)*(1-ch);w[:,1]=(1-ar)*ch
    for i,q in enumerate((~r,r)):
        w[:,3+2*i]=ar*q*(1-fo);w[:,4+2*i]=ar*q*fo;f=(side if i else 1-side)*lg*leg;w[:,0]-=0
        w[:,7+2*i]=f*(1-kn);w[:,8+2*i]=f*kn*(1-an);w[:,11+i]=f*kn*an
    w[:,0]=np.where(leg,1-lg,w[:,0]);w/=w.sum(1)[:,None];return w
def lbs(P,N,w):
    Q=np.zeros_like(P);M=np.zeros_like(N)
    for k,(S,t,R) in BX.items():Q+=w[:,k:k+1]*(P@S.T+t);M+=w[:,k:k+1]*(N@R.T)
    return Q,M/(np.linalg.norm(M,axis=1)[:,None]+1e-9)
def atlas(img,d,O):   # 1024: badan 640, lain-lain di tepi
    S=Image.new('RGB',(1024,1024),(90,78,56));slot={};names=[]
    for o in O:
        if o['m'] not in names:names.append(o['m'])
    names.sort(key=lambda m:-img(m).size[0]);x=y=0;main=names[0];im=img(main).convert('RGB').resize((640,640),Image.LANCZOS)
    r=np.random.default_rng(3);a=np.asarray(im).astype(float);g=r.normal(0,1,(640,640));g=(g+np.roll(g,1,0)+np.roll(g,1,1))/1.7;a*=1+g[...,None]*.030;im=Image.fromarray(a.clip(0,255).astype('u1'));S.paste(im,(0,0));slot[main]=(0,0,640)
    px,py,row=644,0,0
    for m in names[1:]:
        s=250 if img(m).size[0]>=128 else 124
        if py<640 and px+s>1024:px=644;py+=row+4;row=0
        if py+s>1022 and py<640:py=644;px=0;row=0
        if py>=640 and px+s>1024:px=0;py+=row+4;row=0
        S.paste(img(m).convert('RGB').resize((s,s),Image.LANCZOS),(px,py));slot[m]=(px,py,s);px+=s+4;row=max(row,s)
    return S,slot
def bn(x):return base64.b64encode(x.tobytes()).decode()
def rec(P,N,U,I,w):
    o=np.argsort(-w,1)[:,:3];v=np.take_along_axis(w,o,1);v/=v.sum(1)[:,None]
    return dict(p=bn(np.round(P*8000).astype('<i2')),n=bn(np.round(N*127).astype('i1')),i=bn(I.astype('<u2')),s=bn(np.hstack([o,np.round(v[:,1:]*255)]).astype('u1')),t=bn(np.round(U.clip(0,1)*65535).astype('<u2')))
def build(f,keep):
    d,O,img=load(f);nm=lambda o:d['materials'][o['m']]['name'];seen=[];L=[]
    for o in O:
        k=(nm(o),len(o['P']),tuple(o['P'].mean(0).round(1)))
        if k in seen:continue
        seen.append(k);L.append(o)
    S,slot=atlas(img,d,L);out=[];n=0
    for o in L:
        if not keep(nm(o),o):continue
        P=(o['P']-[CX,0,0])/100*A([-1,1,-1]);N=o['N']*A([-1,1,-1]);c=P.mean(0);m=nm(o)
        if m=='Material.021':P,N=curl(P,N);w=wbody(P)
        else:
            w=np.zeros((len(P),13))
            if m in('Material.028','Default_OBJ','Material.031'):b=ss(P[:,1],1.44,1.52) if m=='Material.028' else np.ones(len(P));w[:,2]=b;w[:,1]=1-b
            elif m=='Material.016':q=ss(P[:,1],1.0,1.17);w[:,0]=1-q;w[:,1]=q
            elif c[1]<1.06:w[:,0]=1
            else:w[:,1]=1
        P,N=lbs(P,N,w);x,y,s=slot[o['m']];U=o['U'];U=np.c_[(x+.5+U[:,0].clip(0,1)*(s-1))/1024,(y+.5+U[:,1].clip(0,1)*(s-1))/1024];out.append((P,N,U,o['I']+n,w));n+=len(P)
    R=rec(*[np.concatenate([q[k] for q in out]) for k in range(5)]);print(f,'bucu',n,'tri',sum(len(q[3]) for q in out),'y',min(q[0][:,1].min() for q in out).round(3),max(q[0][:,1].max() for q in out).round(3));return R,S
R1,S1=build('js1.glb',lambda m,o:1);R2,S2=build('js2.glb',lambda m,o:1)
U1,SU=build('js1.glb',lambda m,o:m=='Material.021')
# juruterbang: khaki USAAF, tanpa tanda pangkat merah, tanpa lilitan betis
a=np.asarray(SU).astype(float).copy();b=a[:640,:640];k=640/256
hsv=np.asarray(Image.fromarray(b.astype('u1')).convert('HSV')).astype(float);lum=b@A([.3,.59,.11])
yy,xx=np.mgrid[0:640,0:640]/k;hand=(yy>84)&(yy<130)&(xx<134)&(b[...,0]>b[...,2]*1.35)&(lum>95)&~((xx>68)&(yy<84))
boot=((yy>68)&(yy<128)&(xx>124)&(hsv[...,1]>120)&(xx<220)&~((xx>120)&(xx<162)&(yy<106)))|((yy<50)&(xx>68)&(xx<102))
L0=lum/ (np.asarray(Image.fromarray(lum.clip(0,255).astype('u1')).filter(ImageFilter.GaussianBlur(60))).astype(float)+18)
kh=A([158,138,98.])*np.clip(.30+.70*L0,.25,1.35)[...,None]
tr=A([140,122,86.])*np.clip(.30+.70*L0,.25,1.3)[...,None]
c=np.where((yy<78)[...,None]&(xx>102)[...,None],tr,kh);belt=((np.abs(xx-46)<6)|(np.abs(xx-213)<6))&(yy>128);c=np.where(belt[...,None],b*.9,c)
# betis: kain seluar yang sama
for x0,x1 in((122,162),(219,256)):
    m=(yy>66)&(yy<124)&(xx>=x0)&(xx<x1)&~boot;c=np.where(m[...,None],A([132,114,80.])*np.clip(.86+.10*np.sin(yy*.55+np.sin(xx*.3)),.6,1.1)[...,None],c)
for x0,x1,y0,y1 in((122,162,66,106),):
    m=(yy>=y0)&(yy<y1)&(xx>=x0)&(xx<x1);c=np.where(m[...,None],A([132,114,80.])*np.clip(.86+.10*np.sin(yy*.55+np.sin(xx*.3)),.6,1.1)[...,None],c)
hand&=~((xx>120)&(yy>98));kol=((xx>122)&(xx<172)&(yy>=105)&(yy<128))|((xx>68)&(xx<104)&(yy>49)&(yy<84));c=np.where((kol&(lum>45))[...,None],kh*np.clip(.55+lum/260,.5,1.1)[...,None],c)
red=(b[...,0]>1.9*b[...,1])&(lum<120)&(yy>30)&(xx>68)&(xx<118)&(yy<84)&~belt;c=np.where(red[...,None],kh*.9,c)
c=np.where(hand[...,None],(b*.72+lum[...,None]*.28)*A([1.04,1.0,.95]),c);c=np.where(boot[...,None],b*A([.75,.70,.66]),c);zb=((xx>=162)&(xx<220)&(yy>66)&(yy<128))|((xx>=220)&(xx<238)&(yy>66)&(yy<89))|((xx>68)&(xx<102)&(yy<49));c=np.where(zb[...,None],b*A([.72,.68,.64]),c)
for x0,x1,y0,y1 in((130,162,104,129),(70,103,49,86)):
    m=(xx>=x0)&(xx<x1)&(yy>=y0)&(yy<y1);bl=np.asarray(Image.fromarray(lum.clip(0,255).astype('u1')).filter(ImageFilter.GaussianBlur(9))).astype(float);c=np.where(m[...,None],kh*0+A([150,131,93.])*np.clip(.62+bl/330,.6,1.05)[...,None],c)
a[:640,:640]=c.clip(0,255);SU=Image.fromarray(a.astype('u1')).crop((0,0,640,640))
u=np.frombuffer(base64.b64decode(U1['t']),'<u2').reshape(-1,2)/65535*1024/640;U1['t']=bn(np.round(u.clip(0,1)*65535).astype('<u2'))
S1.save('rk_jp.png');S2.save('rk_jp2.png');SU.save('rk_us.png');SU.save('/tmp/us.png')
J0=json.load(open('/home/claude/int/rakyat.json'));J0.update(b_jp=R1,b_jp2=R2,b_us=U1);[J0.pop(k,None) for k in('h_jp','h_jp2')];json.dump(J0,open('rakyat.json','w'),separators=(',',':'))
