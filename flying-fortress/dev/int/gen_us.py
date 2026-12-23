import json,numpy as np,trimesh,sys
from PIL import Image,ImageDraw,ImageFilter
rng=np.random.default_rng(7)
d=json.load(open('hull_us.json'));HP=np.array(d['p']).reshape(-1,3);HI=np.array(d['i']).reshape(-1,3)
gl=np.zeros(len(HI),bool)
for s,c,g in d['gr']:
    if g:gl[s//3:(s+c)//3]=True
C=HP[HI].mean(1);n=np.cross(HP[HI[:,1]]-HP[HI[:,0]],HP[HI[:,2]]-HP[HI[:,0]]);n/=np.maximum(np.linalg.norm(n,axis=1)[:,None],1e-9)
# buang: lantai palsu bay/radio dan sekatan penuh -4.5,-0.9,8.1
rem=((np.abs(n[:,1])>.95)&(np.abs(C[:,1]+.11)<.03)&(np.abs(C[:,0])<.95)&(C[:,2]>-4.6)&(C[:,2]<-.85))|((np.abs(n[:,2])>.95)&(np.abs(C[:,0])<1.2)&(np.abs(C[:,1])<1.6)&((np.abs(C[:,2]+4.5)<.06)|(np.abs(C[:,2]+.9)<.06)|(np.abs(C[:,2]-8.12)<.12)))
print('dibuang',rem.sum())
keep=~rem;skin=trimesh.Trimesh(HP,HI[keep],process=False);solid=trimesh.Trimesh(HP,HI[keep&~gl],process=False);glk=gl[keep]
from trimesh.ray.ray_pyembree import RayMeshIntersector
RS=RayMeshIntersector(skin)
Z0,Z1=-4.45,8.0;TH=96
def prof(zs,off=.0):
    zs=np.atleast_1d(zs);t=np.arange(TH)/TH*2*np.pi;D=np.stack([np.sin(t),np.cos(t),0*t],1)
    O=np.repeat(np.stack([0*zs,0*zs+.02,zs],1),TH,0);DD=np.tile(D,(len(zs),1))
    loc,ri,ti=RS.intersects_location(O,DD,multiple_hits=False);r=np.full(len(O),1.0);g=np.zeros(len(O),bool)
    r[ri]=np.linalg.norm(loc-O[ri],axis=1);g[ri]=glk[ti];return (r-off).reshape(len(zs),TH),g.reshape(len(zs),TH)
def P(z,k,r):t=k/TH*2*np.pi;return np.array([np.sin(t)*r,.02+np.cos(t)*r,z])
# ---------- atlas 4x4, 256 px setiap petak
A=1024;T=256;at=Image.new('RGB',(A,A),(255,255,255))
def noise(s,b,lo,hi):
    a=rng.random((s,s))*255;im=Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(b));x=np.asarray(im).astype(float);x=(x-x.min())/(x.max()-x.min());return lo+(hi-lo)*x
def put(i,arr):at.paste(Image.fromarray(np.clip(arr,0,255).astype('uint8')).convert('RGB'),((i%4)*T,(i//4)*T))
def skinT(seed):
    a=noise(T,18,205,250)+noise(T,2,-9,9)+np.repeat(noise(T,1,-5,5).mean(0)[None],T,0)*2
    im=Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGB');q=ImageDraw.Draw(im)
    for x in(9,T-10):
        for y in range(8,T,14):q.ellipse([x-2,y-2,x+2,y+2],fill=(150,150,150));q.point((x-1,y-1),fill=(255,255,255))
    for y in(9,T-10):
        for x in range(8,T,14):q.ellipse([x-2,y-2,x+2,y+2],fill=(150,150,150));q.point((x-1,y-1),fill=(255,255,255))
    for _ in range(9):
        x,y=rng.integers(20,T-20,2);l=rng.integers(8,60);q.line([x,y,x+l*rng.random(),y+l*.4],fill=(255,255,255),width=1)
    o=Image.new('L',(T,T),0);w=ImageDraw.Draw(o)
    for _ in range(4):
        x,y=rng.integers(0,T,2);r=rng.integers(12,40);w.ellipse([x-r,y-r,x+r,y+r*1.6],fill=60)
    o=np.asarray(o.filter(ImageFilter.GaussianBlur(14))).astype(float);return np.asarray(im).astype(float)-o[...,None]
for i in range(4):put(i,skinT(i))
w=np.zeros((T,T));                                    # 4 papan lapis
for k in range(4):w[:,k*64:(k+1)*64]=205+rng.random()*30
g=noise(T,1,-16,16);g=np.repeat(g.mean(1)[:,None],T,1)*0+np.asarray(Image.fromarray(((rng.random((8,T))*255).astype('uint8'))).resize((T,T),Image.BICUBIC)).astype(float)*.16-20
w+=g+noise(T,10,-22,12);w[:,[0,1,64,65,128,129,192,193]]*=.45;put(4,w)
put(5,noise(T,12,200,250)+noise(T,1,-14,14))            # cat bercalar
c=np.indices((T,T)).sum(0)%6;put(6,215+(c<3)*18+noise(T,16,-30,8))  # kanvas
def dials(col,n):
    im=Image.new('RGB',(T,T),col);q=ImageDraw.Draw(im)
    for r in range(n):
        for k in range(n):
            s=T/n;x=(k+.5)*s;y=(r+.5)*s;R=s*.34
            if (r+k)%3==2:
                for u in(-.18,.18):q.ellipse([x+u*s-R*.32,y-R*.32,x+u*s+R*.32,y+R*.32],fill=(20,20,20),outline=(140,140,140))
                q.rectangle([x-s*.3,y+R*.6,x+s*.3,y+R*.75],fill=(200,200,195))
            else:
                q.ellipse([x-R,y-R,x+R,y+R],fill=(12,12,12),outline=(120,120,120),width=2)
                for a in range(0,300,25):
                    a2=np.radians(a+120);q.line([x+np.cos(a2)*R*.72,y+np.sin(a2)*R*.72,x+np.cos(a2)*R*.9,y+np.sin(a2)*R*.9],fill=(230,230,220))
                a2=rng.random()*5;q.line([x,y,x+np.cos(a2)*R*.7,y+np.sin(a2)*R*.7],fill=(250,240,210),width=2)
    for p in[(6,6),(T-8,6),(6,T-8),(T-8,T-8)]:q.ellipse([p[0]-3,p[1]-3,p[0]+3,p[1]+3],fill=(150,150,150))
    return np.asarray(im).astype(float)
put(7,dials((46,46,44),3));put(8,dials((40,42,40),4))
im=Image.fromarray(np.clip(noise(T,14,190,240),0,255).astype('uint8')).convert('RGB');q=ImageDraw.Draw(im)   # kotak peluru kayu
for y in(0,85,170):q.line([0,y,T,y],fill=(110,110,110),width=3)
from PIL import ImageFont
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26)
except:F=None
q.text((30,96),'CAL .50 M2',fill=(40,36,30),font=F);q.text((30,128),'265 ROUNDS',fill=(40,36,30),font=F);put(9,np.asarray(im).astype(float))
b=np.zeros((T,T))+225+noise(T,2,-10,10);put(10,b);put(11,np.zeros((T,T))+250)
im=Image.new('RGB',(T,T),(215,215,215));q=ImageDraw.Draw(im)
for x in range(4,T,16):q.rectangle([x,0,x+9,T],fill=(250,250,250));q.rectangle([x+9,0,x+11,T],fill=(90,90,90))
put(12,np.asarray(im).astype(float))                    # tali peluru
at.save('int_us.png');SK=[0,1,2,3];WOOD,PAINT,CANV,DIAL,DIAL2,AMMO,PLAIN,WHITE,BELT=4,5,6,7,8,9,10,11,12
# ---------- pembina mesh
V,N,U,K,F_,G=[],[],[],[],[],[];nv=0;grp=0
def add(v,nn,uv,col,f,tile,two=False):
    global nv
    v=np.asarray(v,float);uv=np.clip(np.asarray(uv,float),.012,.988);V.append(v);N.append(np.asarray(nn,float));U.append(np.stack([(tile%4+uv[:,0])/4,1-(tile//4+1-uv[:,1])/4],1));K.append(np.tile(col,(len(v),1)) if np.ndim(col)==1 else col);f=np.asarray(f);F_.append(f+nv);G.append(np.full(len(f),grp));nv+=len(v)
def quad(a,b,c,dd,col,tile,seg=.12,uv=(0,1,0,1)):
    a,b,c,dd=map(lambda x:np.asarray(x,float),(a,b,c,dd));nx=max(1,int(np.ceil(np.linalg.norm(b-a)/seg)));ny=max(1,int(np.ceil(np.linalg.norm(dd-a)/seg)))
    s,t=np.meshgrid(np.linspace(0,1,nx+1),np.linspace(0,1,ny+1));s=s.ravel()[:,None];t=t.ravel()[:,None]
    v=(a*(1-s)+b*s)*(1-t)+(dd*(1-s)+c*s)*t;nn=np.cross(b-a,dd-a);nn=nn/(np.linalg.norm(nn)+1e-9);ff=[]
    for j in range(ny):
        for i in range(nx):p=j*(nx+1)+i;ff+=[[p,p+1,p+nx+2],[p,p+nx+2,p+nx+1]]
    add(v,np.tile(nn,(len(v),1)),np.hstack([uv[0]+(uv[1]-uv[0])*s,uv[2]+(uv[3]-uv[2])*t]),np.array(col),ff,tile)
def box(c,s,col,tile=PAINT,R=None,seg=.14,front=None):
    c=np.array(c,float);h=np.array(s,float)/2;R=np.eye(3) if R is None else R;q=lambda x,y,z:c+R@(np.array([x,y,z])*h)
    for k,(a,b,cc,dd) in enumerate([((-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)),((1,-1,-1),(-1,-1,-1),(-1,1,-1),(1,1,-1)),((1,-1,1),(1,-1,-1),(1,1,-1),(1,1,1)),((-1,-1,-1),(-1,-1,1),(-1,1,1),(-1,1,-1)),((-1,1,1),(1,1,1),(1,1,-1),(-1,1,-1)),((-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1))]):
        t=front[1] if front and front[0]==k else tile;quad(q(*a),q(*b),q(*cc),q(*dd),((np.array([.95,.95,.93]) if front[1]!=AMMO else WD*1.25) if front and front[0]==k else col),t,seg)
def rot(ax,a):
    c,s=np.cos(a),np.sin(a);return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
def lathe(c,ax,prof_,col,tile=PAINT,n=14,cols=None):   # prof_: [(jarak paksi, jejari)]
    ax=np.array(ax,float);ax/=np.linalg.norm(ax);u=np.cross(ax,[0,1,0] if abs(ax[1])<.9 else [1,0,0]);u/=np.linalg.norm(u);w=np.cross(ax,u);v=[];nn=[];uv=[];cc=[]
    m=len(prof_)
    for j,(l,r) in enumerate(prof_):
        a,b=prof_[max(0,j-1)],prof_[min(m-1,j+1)];dl,dr=b[0]-a[0],b[1]-a[1]
        for i in range(n+1):
            t=i/n*2*np.pi;e=np.cos(t)*u+np.sin(t)*w;v.append(np.array(c)+ax*l+e*r);q=e*dl-ax*dr;nn.append(q/(np.linalg.norm(q)+1e-9));uv.append([i/n,j/(m-1)]);cc.append(cols[j] if cols else col)
    ff=[]
    for j in range(m-1):
        for i in range(n):p=j*(n+1)+i;ff+=[[p,p+n+1,p+n+2],[p,p+n+2,p+1]]
    # pusingan muka ikut normal
    v=np.array(v);nn=np.array(nn);ff=np.array(ff);fn=np.cross(v[ff[:,1]]-v[ff[:,0]],v[ff[:,2]]-v[ff[:,0]]);bad=(fn*nn[ff[:,0]]).sum(1)<0;ff[bad]=ff[bad][:,::-1];add(v,nn,uv,np.array(cc),ff,tile)
def cyl(a,b,r,col,tile=PAINT,n=8,cap=True):
    a,b=np.array(a,float),np.array(b,float);L=np.linalg.norm(b-a);k=max(2,int(L/.3)+1);p=[(0,0),(0,r)] if cap else [];p+=[(L*i/(k-1),r) for i in range(k)];p+=[(L,0)] if cap else [];
    if cap:p=[(0,1e-4)]+[(1e-4,r)]+[(L*i/(k-1),r) for i in range(1,k-1)]+[(L-1e-4,r),(L,1e-4)]
    lathe(a,b-a,p,col,tile,n)
def tube(pts,r,col,n=6,tile=PLAIN):
    for a,b in zip(pts[:-1],pts[1:]):cyl(a,b,r,col,tile,n,False)
AL=np.array([.62,.63,.63]);GR=np.array([.20,.25,.15]);DK=np.array([.055,.055,.06]);OD=np.array([.16,.17,.09]);YE=np.array([.72,.50,.05]);WD=np.array([.50,.33,.17]);CV=np.array([.34,.32,.20]);ST=np.array([.33,.34,.35]);BR=np.array([.62,.42,.14])
# kulit dalam (grid ikut rangka) + rangka + stringer
FR=.46;frames=np.arange(Z0,Z1+.01,(Z1-Z0)/round((Z1-Z0)/FR));SUB=4;SEC=8
for fi in range(len(frames)-1):
    zs=np.linspace(frames[fi],frames[fi+1],SUB+1);R,gg=prof(zs,.012)
    for s in range(TH//SEC):
        ks=np.arange(s*SEC,s*SEC+SEC+1);r=R[:,ks%TH];g2=gg[:,ks%TH];zz=np.repeat(zs[:,None],SEC+1,1);t=ks/TH*2*np.pi
        v=np.stack([np.sin(t)*r,.02+np.cos(t)*r,zz],-1).reshape(-1,3);nn=np.stack([-np.sin(t)*np.ones_like(r),-np.cos(t)*np.ones_like(r),0*r],-1).reshape(-1,3)
        uv=np.stack([np.repeat(np.linspace(0,1,SEC+1)[None],SUB+1,0),np.repeat(np.linspace(0,1,SUB+1)[:,None],SEC+1,1)],-1).reshape(-1,2);ff=[]
        for j in range(SUB):
            for i in range(SEC):
                p=j*(SEC+1)+i;q=[p,p+1,p+SEC+2,p+SEC+1]
                if g2.reshape(-1)[q].any():continue
                if np.ptp(r.reshape(-1)[q])>.22:continue
                ff+=[[q[0],q[2],q[1]],[q[0],q[3],q[2]]]
        if ff:
            tone=1-.06*rng.random();col=(GR*1.05 if zs[0]<-4.4 else AL)*tone;add(v,nn,uv,col,ff,SK[rng.integers(4)])
def ring(z,depth,wid,col,tile=PAINT):
    R,gg=prof([z],.012);R,gg=R[0],gg[0];R=np.minimum(R,np.minimum(np.roll(R,1),np.roll(R,-1))+.03);t=np.arange(TH)/TH*2*np.pi;e=np.stack([np.sin(t),np.cos(t),0*t],1);o=np.array([0,.02,z])
    for i in range(TH):
        j=(i+1)%TH
        if gg[i] or gg[j] or abs(R[i]-R[j])>.12:continue
        a,b=o+e[i]*R[i],o+e[j]*R[j];ai,bi=o+e[i]*(R[i]-depth),o+e[j]*(R[j]-depth);h=np.array([0,0,wid/2]);zc=np.array([0,0,1.])
        hole=.55 if i%8 in(3,4) else 1   # lubang pelepas jisim: gelapkan
        for sg in(1,-1):add([a+h*0+zc*sg*.0015,b+zc*sg*.0015,bi+zc*sg*.0015,ai+zc*sg*.0015],np.tile(zc*sg,(4,1)),[[0,0],[1,0],[1,1],[0,1]],col*hole,[[0,1,2],[0,2,3]] if sg<0 else [[0,2,1],[0,3,2]],tile)
        add([ai-h,ai+h,bi+h,bi-h],[-e[i],-e[i],-e[j],-e[j]],[[0,0],[1,0],[1,1],[0,1]],col*1.05,[[0,1,2],[0,2,3]],tile)
        add([ai+h,ai+h*.99+e[i]*.014,bi+h*.99+e[j]*.014,bi+h],np.tile(zc,(4,1)),[[0,0],[1,0],[1,1],[0,1]],col*.8,[[0,1,2],[0,2,3]],tile)
for fi,z in enumerate(frames):
    if fi and fi<len(frames)-1:ring(z,.075,.04,AL*.93)
for k in range(2,TH,6):   # stringer hat-section
    if 40<k<56:continue
    zs=np.arange(Z0+.05,Z1-.05,.23);R,gg=prof(zs,.012);r=R[:,k];g=gg[:,[(k-1)%TH,k,(k+1)%TH]].any(1);t=k/TH*2*np.pi;e=np.array([np.sin(t),np.cos(t),0]);sd=np.array([np.cos(t),-np.sin(t),0])
    for i in range(len(zs)-1):
        if g[i] or g[i+1] or abs(r[i]-r[i+1])>.06:continue
        a=np.array([0,.02,zs[i]])+e*r[i];b=np.array([0,.02,zs[i+1]])+e*r[i+1];w,h=.013,.022
        q=[a-sd*w*1.5,b-sd*w*1.5,b-sd*w-e*h,a-sd*w-e*h,a+sd*w-e*h,b+sd*w-e*h,b+sd*w*1.5,a+sd*w*1.5]
        for m,nm in(((0,1,2,3),-sd),((3,2,5,4),-e),((4,5,6,7),sd)):add([q[x] for x in m],np.tile(nm,(4,1)),[[0,0],[1,0],[1,1],[0,1]],AL*.97,[[0,1,2],[0,2,3],[0,2,1],[0,3,2]][:2] if np.dot(np.cross(q[m[1]]-q[m[0]],q[m[2]]-q[m[0]]),nm)>0 else [[0,2,1],[0,3,2]],PLAIN)
# sekatan dengan pintu
def bulk(z,dw,dt,db,col):
    R,_=prof([z],.0);R=R[0];t=np.arange(TH)/TH*2*np.pi
    for sg in(1,-1):
        vs=[];
        for i in range(TH):
            e=np.array([np.sin(t[i]),np.cos(t[i])]);o=np.array([0,.02]);out=o+e*R[i]
            # titik pada bukaan pintu (segi empat bulat) sepanjang sinar
            hx,cy,hy=dw/2,(dt+db)/2,(dt-db)/2;L=1e9
            if abs(e[0])>1e-6:L=min(L,hx/abs(e[0]))
            if e[1]>1e-6:L=min(L,(dt-.02)/e[1])
            if e[1]<-1e-6:L=min(L,(.02-db)/-e[1])
            vs.append((o+e*min(L,R[i]),out))
        for i in range(TH):
            j=(i+1)%TH;a,b=vs[i],vs[j];S=5;vv=[];uv=[]
            for q in range(S+1):
                for w in(a,b):p=w[0]+(w[1]-w[0])*q/S;vv.append([p[0],p[1],z+sg*.012]);uv.append([(p[0]+1.3)%.65/.65*.9+.05,(p[1]+1.6)%.65/.65*.9+.05])
            ff=[]
            for q in range(S):p=q*2;f=[[p,p+1,p+3],[p,p+3,p+2]];ff+=f if sg<0 else [x[::-1] for x in f]
            vv=np.array(vv);nz=np.cross(vv[ff[0][1]]-vv[ff[0][0]],vv[ff[0][2]]-vv[ff[0][0]])[2]
            if nz*sg<0:ff=[x[::-1] for x in ff]
            add(vv,np.tile([0,0,sg],(len(vv),1)),uv,col,ff,PAINT)
    for x in(-1,1):box((x*(dw/2+.015),(dt+db)/2,z),(.03,dt-db,.06),col*.8)
    box((0,dt+.015,z),(dw+.06,.03,.06),col*.8)
    for x in np.arange(-.75,.8,.3):
        if abs(x)>dw/2+.08:box((x,-.05,z+.035),(.03,1.5,.04),col*.9)
bulk(-4.42,.56,.62,-1.02,GR*1.1);bulk(-2.05,.5,.66,-1.02,AL*.9);bulk(-.62,.5,.66,-.86,AL*.9);bulk(7.75,.46,.42,-.6,AL*.9)
# ---- bay bom -4.4..-2.05
for x in(-.17,.17):box((x,-1.02,-3.25),(.03,.12,2.3),AL*.8)
box((0,-.96,-3.25),(.30,.025,2.3),AL*.75,PAINT)
for x in(-.17,.17):
    for z in(-4.1,-3.7,-2.75,-2.35):cyl((x,-.95,z),(x*1.25,.95,z),.022,GR*.9,PLAIN,6)
    for y in np.arange(-.75,.85,.2):
        for z in(-3.9,-2.55):box((x*1.13,y,z),(.025,.03,.42),GR*.8,PLAIN)
for x in(-.72,.72):
    for z in(-4.1,-2.35):cyl((x,-.7,z),(x*.86,.75,z),.02,GR*.9,PLAIN,6)
tube([(-.17,.05,-4.3),(-.17,.05,-2.1)],.009,ST);tube([(.17,.05,-4.3),(.17,.05,-2.1)],.009,ST)
grp=1   # bom: berasingan, hilang selepas dijatuh
def bomb(c,L,r):
    o=OD*.95;pr=[(-.5,1e-4),(-.49,.10),(-.45,.42),(-.38,.76),(-.28,.96),(-.15,1),(.15,1),(.25,.93),(.33,.70),(.40,.42),(.42,.34)];y=[YE if j in(3,) else o for j in range(len(pr))]
    lathe(c,(0,0,1),[(a*L,b*r) for a,b in pr],o,PAINT,18,y)
    cz=c[2]+L*.45
    for q in range(4):
        a=np.pi/4+q*np.pi/2;R=rot('z',a);box(np.array([c[0],c[1],cz])+R@np.array([r*.62,0,0]),(r*.75,.006,L*.17),o*.9,PAINT,R)
    s=r*.98
    for sx,sy,w,h in((0,1,2*s,.008),(0,-1,2*s,.008),(1,0,.008,2*s),(-1,0,.008,2*s)):box((c[0]+sx*s,c[1]+sy*s,cz+.03),(w,h,L*.1),o*.9)
    lathe((c[0],c[1],c[2]-L*.5-.05),(0,0,1),[(0,1e-4),(.001,.028),(.05,.034),(.06,.034)],BR,PLAIN,10)
    for z in(-.18,.18):box((c[0],c[1]+r+.012,c[2]+z),(.02,.03,.05),ST)
for x in(-.46,.46):
    for y in(-.62,-.14,.34):bomb((x,y,-3.22),1.35,.178)
grp=0
# ---- bilik radio -2.05..-.62
FY=-.88
quad((-.62,FY,-.62),(.62,FY,-.62),(.62,FY,-2.05),(-.62,FY,-2.05),WD,WOOD,.12)
box((-.60,-.22,-1.35),(.42,.035,.95),WD*.8,WOOD)
for z in(-1.78,-.92):cyl((-.42,FY,z),(-.42,-.23,z),.015,ST,PLAIN,6)
for i,(y,h) in enumerate(((-.05,.26),(.23,.24))):
    for k,z in enumerate((-1.66,-1.28,-.92)):box((-.70+.05*i,y,z),(.26,h,.33),DK*1.2,PAINT,front=(2,DIAL if (i+k)%2 else DIAL2))
box((-.46,-.19,-1.28),(.09,.02,.14),DK*1.4);cyl((-.46,-.18,-1.24),(-.46,-.14,-1.24),.014,DK,PLAIN,8);box((-.46,-.165,-1.29),(.02,.012,.1),BR,PLAIN)
box((-.50,-.198,-1.62),(.2,.004,.27),np.array([.8,.78,.68]),WHITE)
for z in(-1.8,-1.45,-1.1):box((.74,.12,z),(.2,.36,.28),DK*1.3,PAINT,front=(3,DIAL2))
box((.66,-.6,-1.45),(.3,.5,.75),OD*1.2,PAINT)
cyl((-.12,FY,-1.3),(-.12,-.52,-1.3),.03,ST,PLAIN,8);box((-.12,-.49,-1.3),(.34,.07,.34),CV*.6,CANV);box((.04,-.24,-1.3),(.05,.42,.34),CV*.6,CANV)
# ---- waist -.62..7.75
WY=lambda z:np.interp(z,[-.62,2,5,7.75],[-.84,-.80,-.68,-.55])
zz=np.linspace(-.62,7.7,19)
for a,b in zip(zz[:-1],zz[1:]):
    w=.40 if a>.5 else .3
    if a<.55 and b>-.6 and a<.35:   # sekitar turret bola: dua laluan tepi
        for s in(-1,1):quad((s*.66-.17,WY(b),b),(s*.66+.17,WY(b),b),(s*.66+.17,WY(a),a),(s*.66-.17,WY(a),a),WD*.95,WOOD,.12)
        continue
    quad((-w,WY(b),b),(w,WY(b),b),(w,WY(a),a),(-w,WY(a),a),WD*.95,WOOD,.12)
    for s in(-1,1):quad((s*w-.012,WY(b)-.03,b),(s*w+.012,WY(b)-.03,b),(s*w+.012,WY(a)+.004,a),(s*w-.012,WY(a)+.004,a),AL*.8,PLAIN)
# turret bola: tiang sokong, gelang, cangkerang atas
for s in(-1,1):cyl((s*.13,-.2,-.05),(s*.13,.80,-.05),.045,GR*.9,PAINT,10)
box((0,.74,-.05),(.5,.09,.16),GR*.9);box((0,-.18,-.05),(.44,.1,.2),GR*.8)
a=np.linspace(0,2*np.pi,33);pts=[(np.sin(t)*.56,-.80,-.05+np.cos(t)*.56) for t in a];tube(pts,.035,ST,8,PAINT);pts=[(np.sin(t)*.50,-.74,-.05+np.cos(t)*.50) for t in a];tube(pts,.018,DK*1.5,6)
lathe((0,-1.36,-.05),(0,1,0),[(.60,.55),(.72,.52),(.84,.45),(.95,.35),(1.03,.23),(1.08,.12),(1.10,1e-3)],GR*1.0,PAINT,26)
for s in(-1,1):box((s*.30,-.36,-.05),(.26,.28,.4),OD,PAINT,rot('z',s*.5))
# kotak peluru dan tali peluru ke tingkap
for s,z in((-1,1.75),(1,3.9)):
    box((s*.60,WY(z)+.20,z),(.26,.36,.52),WD*.9,WOOD,front=(3 if s>0 else 2,AMMO));box((s*.60,WY(z)+.20,z+.56*(-1 if s>0 else 1)*-1),(.26,.36,.5),WD*.85,WOOD,front=(3 if s>0 else 2,AMMO))
    pz=2.75;P0=np.array([s*.6,WY(z)+.40,z]);P1=np.array([s*.66,-.02,pz-.05]);L=[P0*(1-t)+P1*t+np.array([-s*.05*np.sin(np.pi*t),.16*np.sin(np.pi*t),0]) for t in np.linspace(0,1,14)]
    for A1,B1 in zip(L[:-1],L[1:]):
        w=np.array([0,0,.055]);quad(A1-w,A1+w,B1+w,B1-w,BR*1.1,BELT,.3);quad(A1+w,A1-w,B1-w,B1+w,BR*1.0,BELT,.3)
# tangki oksigen kuning (tekanan rendah), berikat
def oxy(c,ax,L=.52,r=.115):
    lathe(np.array(c)-np.array(ax)*L/2,ax,[(0,1e-4),(.012,r*.45),(.045,r*.85),(.085,r),(L-.085,r),(L-.045,r*.85),(L-.012,r*.45),(L,1e-4)],YE,PAINT,16)
    for q in(-.13,.13):lathe(np.array(c)+np.array(ax)*q-np.array(ax)*.012,ax,[(0,r+.004),(.024,r+.004)],ST,PLAIN,16)
for z in(.95,1.55):oxy((-.60,.42,z),(0,0,1));oxy((.60,.42,z),(0,0,1))
for z in(5.0,5.6):oxy((.50,.24,z),(0,0,1),.5,.1);oxy((-.50,.24,z),(0,0,1),.5,.1)
for z in(-4.05,):oxy((-.62,.62,z+.2),(0,0,1),.45,.1)
# kabel kawalan + takal di siling, berkas wayar, saluran pemanas
for x in(-.16,-.12,.12,.16):tube([(x,np.interp(z,[-.6,8],[.70,.40]),z) for z in(-.6,2,5,7.7)],.0035,ST*1.2,5)
for z in(.8,3.0,5.2,7.0):box((0,np.interp(z,[-.6,8],[.715,.415]),z),(.42,.02,.03),AL*.8,PLAIN)
for z in(.8,3.0,5.2,7.0):
    for x in(-.14,.14):cyl((x-.045,np.interp(z,[-.6,8],[.685,.385]),z),(x+.045,np.interp(z,[-.6,8],[.685,.385]),z),.022,DK*2,PLAIN,10)
for s,k in((-1,.0),(1,.03)):tube([(s*.80,.34,-.55),(s*.79,.33,1),(s*.77,.32,2.2)],.016,DK*1.5,6);tube([(s*.72,.26,3.6),(s*.66,.22,5.5),(s*.58,.18,7.6)],.014,DK*1.5,6)
tube([(-.70,-.55,-.5),(-.71,-.53,1.6)],.05,AL*1.05,10,PAINT);tube([(-.66,-.48,3.5),(-.56,-.38,7.6)],.045,AL*1.05,10,PAINT)
for z in(.4,4.4,6.6):lathe((0,np.interp(z,[-.6,8],[.76,.46]),z),(0,-1,0),[(0,.05),(.02,.05),(.05,.035),(.06,1e-3)],np.array([.95,.9,.75])*1.3,WHITE,12)
# barang: payung, pemadam, kit cemas, botol jalan, kotak interkom, panel regulator
for z,s in((3.45,-1),(1.95,1)):
    r=float(prof([z])[0][0][72 if s<0 else 24]);box((s*(r-.13),-.32,z),(.16,.34,.28),CV*1.15,CANV,rot('z',-s*.12),.1);
    for q in(-.07,.07):box((s*(r-.215),-.32,z+q),(.008,.34,.03),CV*.6,PLAIN,rot('z',-s*.12))
lathe((.70,-.34,.75),(0,1,0),[(0,1e-4),(.002,.055),(.27,.055),(.31,.03),(.36,.028),(.365,1e-4)],np.array([.50,.05,.035]),PAINT,14)
box((-.70,-.02,3.95),(.09,.17,.24),np.array([.30,.32,.2]),CANV);box((-.65,-.02,3.95),(.004,.1,.03),np.array([.6,.06,.05]),WHITE);box((-.65,-.02,3.95),(.0045,.03,.1),np.array([.6,.06,.05]),WHITE)
for z,s in((2.2,-1),(3.35,1),(-.95,1)):
    r=.86;box((s*(r-.06),.14,z),(.05,.12,.16),DK*1.5,PAINT,front=(3 if s>0 else 2,DIAL));tube([(s*(r-.08),.08,z),(s*(r-.13),-.06,z+.05),(s*(r-.10),-.2,z+.1)],.013,GR*.5,6)
# pintu masuk kanan (z 5.7-6.9): kerangka
for z in(5.75,6.75):box((.63,-.12,z),(.05,.95,.04),AL*.8,PLAIN)
box((.63,.36,6.25),(.05,.04,1.04),AL*.8,PLAIN)
# penyokong senapang waist
for s in(-1,1):
    box((s*.86,-.24,2.75),(.06,.05,.78),AL*.8);cyl((s*.80,-.22,2.75),(s*.80,-.04,2.75),.022,DK*1.6,PLAIN,8)
import crew
def put_crew(parts,at,sc,yaw=0):
    c,q=np.cos(yaw),np.sin(yaw);R=np.array([[c,0,q],[0,1,0],[-q,0,c]])
    for v,f,k in parts:
        v=v@R.T*sc+np.array(at);m=trimesh.Trimesh(v,f,process=False);add(v,m.vertex_normals,np.full((len(v),2),.5),np.asarray(k),f,WHITE)
grp=2
if '--nocrew' not in sys.argv:
    put_crew(crew.gunner(-1),(-.21,WY(2.6)+.015,2.62),.88);put_crew(crew.gunner(1),(.21,WY(2.6)+.015,2.38),.88);put_crew(crew.radioop(),(-.14,FY,-1.3),.9,np.pi/2)
grp=0
V=np.vstack(V);N=np.vstack(N);U=np.vstack(U);K=np.vstack(K);F=np.vstack(F_);G=np.concatenate(G);print('verts',len(V),'tris',len(F))
# ---------- pembakaran cahaya: langit melalui tingkap + 3 lantunan
scene=trimesh.Trimesh(np.vstack([solid.vertices,V]),np.vstack([solid.faces,F+len(solid.vertices)]),process=False);RT=RayMeshIntersector(scene);nh=len(solid.faces)
key=np.round(np.hstack([V,N*2]),3);uq,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel();VV=uq[:,:3];NN=uq[:,3:]/2;NN/=np.maximum(np.linalg.norm(NN,axis=1)[:,None],1e-9)
print('unik',len(VV));RN=int(sys.argv[1]) if len(sys.argv)>1 else 160
i=np.arange(RN)+.5;ph=np.pi*(1+5**.5)*i;ct=np.sqrt(1-i/RN);st=np.sqrt(i/RN);LD=np.stack([np.cos(ph)*st,np.sin(ph)*st,ct],1)   # cos-weighted
t1=np.cross(NN,np.where(np.abs(NN[:,[1]])<.9,[[0,1,0]],[[1,0,0]]));t1/=np.linalg.norm(t1,axis=1)[:,None];t2=np.cross(NN,t1)
hitF=np.full((len(VV),RN),-1,int);skyL=np.zeros((len(VV),3))
B=4000
for s in range(0,len(VV),B):
    e=min(len(VV),s+B);a=rng.random(e-s)*6.28;c,q=np.cos(a),np.sin(a);u=t1[s:e]*c[:,None]+t2[s:e]*q[:,None];w=-t1[s:e]*q[:,None]+t2[s:e]*c[:,None]
    D=(u[:,None]*LD[None,:,0,None]+w[:,None]*LD[None,:,1,None]+NN[s:e,None]*LD[None,:,2,None]).reshape(-1,3);O=np.repeat(VV[s:e]+NN[s:e]*.004,RN,0)
    h=RT.intersects_first(O,D).reshape(e-s,RN);hitF[s:e]=h;up=D[:,1].reshape(e-s,RN);sky=np.where(up[...,None]>0,np.array([1.0,1.12,1.3])*(.8+.5*up[...,None]),np.array([.50,.52,.46]));skyL[s:e]=(sky*(h<0)[...,None]).mean(1)
LAMP=[((0,.66,.4),(1.0,.78,.5),.012),((0,.5,4.4),(1,.78,.5),.010),((0,.42,6.6),(1,.78,.5),.010),((-.45,.62,-1.3),(1,.80,.52),.030),((0,.85,-2.7),(1,.86,.66),.13),((0,.85,-3.8),(1,.86,.66),.13)]
E0=skyL*2.6
for p,c,k in LAMP:
    dv=np.array(p)-VV;r2=(dv**2).sum(1);dn=dv/np.sqrt(r2)[:,None];cs=np.clip((dn*NN).sum(1),0,1);bl=RT.intersects_first(VV+NN*.006,dn);loc=np.full(len(VV),1e9)
    m=bl>=0;tri=scene.triangles_center[bl[m]];loc[m]=((tri-VV[m])**2).sum(1);vis=(~m)|(loc>r2*.75);E0+=(np.array(c)[None]*(k*cs/np.maximum(r2,.02)*vis)[:,None])
KU=np.zeros((len(VV),3));KU[inv]=K;faceU=inv[F];E=E0.copy()
for it in range(3):
    rad=(E*KU)[faceU].mean(1);rad=np.vstack([np.full((nh,3),.02),rad]);g=np.zeros_like(E)
    for s in range(0,len(VV),B):
        h=hitF[s:s+B];x=np.where((h>=0)[...,None],rad[np.maximum(h,0)],0);g[s:s+B]=x.mean(1)
    E=E0+g*1.0
L=E[inv]*K;print('E median',np.median(E),'p95',np.percentile(E,95))
ex=.62/np.percentile(E,88);L=L*ex;L=L*(1+L/6)/(1+L);out=np.clip(L,0,1)**(1/2.2)
q=lambda a,s:np.round(a*s).astype(int).ravel().tolist()
o=np.argsort(G,kind='stable');F=F[o];nb=int((G==0).sum())
json.dump({'p':q(V,1000),'n':q(N,100),'u':q(U,4096),'c':q(out,255),'i':F.ravel().tolist(),'nb':nb,'rem':np.nonzero(rem)[0].tolist()},open('int_us.json','w'),separators=(',',':'))
import os;print('KB',os.path.getsize('int_us.json')//1024)
