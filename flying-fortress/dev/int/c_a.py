import json,numpy as np,trimesh,sys,os
from PIL import Image,ImageDraw,ImageFilter
from trimesh.ray.ray_pyembree import RayMeshIntersector
rng=np.random.default_rng(7)
d=json.load(open(f'hull_{FAC}.json'));HP=np.array(d['p']).reshape(-1,3);HI=np.array(d['i']).reshape(-1,3)
gl=np.zeros(len(HI),bool)
for s,c,g in d['gr']:
    if g:gl[s//3:(s+c)//3]=True
C=HP[HI].mean(1);n=np.cross(HP[HI[:,1]]-HP[HI[:,0]],HP[HI[:,2]]-HP[HI[:,0]]);n/=np.maximum(np.linalg.norm(n,axis=1)[:,None],1e-9)
rem=REM(C,n);print('dibuang',rem.sum())
keep=~rem;skin=trimesh.Trimesh(HP,HI[keep],process=False);solid=trimesh.Trimesh(HP,HI[keep&~gl],process=False);glk=gl[keep]
RS=RayMeshIntersector(skin);TH=96
def prof(zs,off=.0):
    zs=np.atleast_1d(zs);t=np.arange(TH)/TH*2*np.pi;D=np.stack([np.sin(t),np.cos(t),0*t],1)
    O=np.repeat(np.stack([0*zs,0*zs+.02,zs],1),TH,0);DD=np.tile(D,(len(zs),1))
    loc,ri,ti=RS.intersects_location(O,DD,multiple_hits=False);r=np.full(len(O),1.0);g=np.zeros(len(O),bool)
    r[ri]=np.linalg.norm(loc-O[ri],axis=1);g[ri]=glk[ti];r=r.reshape(len(zs),TH);g=g.reshape(len(zs),TH);r,g=FIXR(zs,r,g);return r-off,g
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
at.save(f'int_{FAC}.png');SK=[0,1,2,3];WOOD,PAINT,CANV,DIAL,DIAL2,AMMO,PLAIN,WHITE,BELT=4,5,6,7,8,9,10,11,12
# ---------- pembina mesh
V,N,U,K,F_,G=[],[],[],[],[],[];nv=0;grp=0
def add(v,nn,uv,col,f,tile,two=False):
    global nv
    v=np.asarray(v,float);uv=np.clip(np.asarray(uv,float),.012,.988);V.append(v);N.append(np.asarray(nn,float));U.append(np.stack([(tile%4+uv[:,0])/4,1-(tile//4+1-uv[:,1])/4],1));K.append(np.tile(col,(len(v),1)) if np.ndim(col)==1 else col);f=np.asarray(f);F_.append(f+nv);G.append(np.full(len(f),grp));nv+=len(v)
def quad(a,b,c,dd,col,tile,seg=.24,uv=(0,1,0,1)):
    a,b,c,dd=map(lambda x:np.asarray(x,float),(a,b,c,dd));nx=max(1,int(np.ceil(np.linalg.norm(b-a)/seg)));ny=max(1,int(np.ceil(np.linalg.norm(dd-a)/seg)))
    s,t=np.meshgrid(np.linspace(0,1,nx+1),np.linspace(0,1,ny+1));s=s.ravel()[:,None];t=t.ravel()[:,None]
    v=(a*(1-s)+b*s)*(1-t)+(dd*(1-s)+c*s)*t;nn=np.cross(b-a,dd-a);nn=nn/(np.linalg.norm(nn)+1e-9);ff=[]
    for j in range(ny):
        for i in range(nx):p=j*(nx+1)+i;ff+=[[p,p+1,p+nx+2],[p,p+nx+2,p+nx+1]]
    add(v,np.tile(nn,(len(v),1)),np.hstack([uv[0]+(uv[1]-uv[0])*s,uv[2]+(uv[3]-uv[2])*t]),np.array(col),ff,tile)
def box(c,s,col,tile=PAINT,R=None,seg=.30,front=None):
    c=np.array(c,float);h=np.array(s,float)/2;R=np.eye(3) if R is None else R;q=lambda x,y,z:c+R@(np.array([x,y,z])*h)
    for k,(a,b,cc,dd) in enumerate([((-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)),((1,-1,-1),(-1,-1,-1),(-1,1,-1),(1,1,-1)),((1,-1,1),(1,-1,-1),(1,1,-1),(1,1,1)),((-1,-1,-1),(-1,-1,1),(-1,1,1),(-1,1,-1)),((-1,1,1),(1,1,1),(1,1,-1),(-1,1,-1)),((-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1))]):
        t=front[1] if front and front[0]==k else tile;quad(q(*a),q(*b),q(*cc),q(*dd),((np.array([.95,.95,.93]) if front[1]!=AMMO else WD*1.25) if front and front[0]==k else col),t,seg)
def rot(ax,a):
    c,s=np.cos(a),np.sin(a);return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax])
def lathe(c,ax,prof_,col,tile=PAINT,n=12,cols=None):   # prof_: [(jarak paksi, jejari)]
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
    a,b=np.array(a,float),np.array(b,float);L=np.linalg.norm(b-a);k=max(2,int(L/.6)+1);p=[(0,0),(0,r)] if cap else [];p+=[(L*i/(k-1),r) for i in range(k)];p+=[(L,0)] if cap else [];
    if cap:p=[(0,1e-4)]+[(1e-4,r)]+[(L*i/(k-1),r) for i in range(1,k-1)]+[(L-1e-4,r),(L,1e-4)]
    lathe(a,b-a,p,col,tile,n)
def tube(pts,r,col,n=6,tile=PLAIN):
    for a,b in zip(pts[:-1],pts[1:]):cyl(a,b,r,col,tile,n,False)
AL=np.array([.62,.63,.63]);GR=np.array([.20,.25,.15]);DK=np.array([.055,.055,.06]);OD=np.array([.16,.17,.09]);YE=np.array([.72,.50,.05]);WD=np.array([.50,.33,.17]);CV=np.array([.34,.32,.20]);ST=np.array([.33,.34,.35]);BR=np.array([.62,.42,.14])
