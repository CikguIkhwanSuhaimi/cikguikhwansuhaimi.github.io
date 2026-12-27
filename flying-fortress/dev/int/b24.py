# B-24D "Consolidated B-24 Liberator" oleh helijah (Sketchfab, CC BY 4.0) -> kubu/b24geo.json + b24_*.png
# Rangka game: hidung -z, kanan +x, y atas; unit meter. Bahagian berasingan: badan, kaca, kipas, roda, turret, senapang, pintu bom, enjin, kokpit.
import sys,json,base64,subprocess,numpy as np;sys.path.insert(0,'/home/claude/m5')
from see import *
from PIL import ImageDraw as ID,ImageFont,ImageFilter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components as cc
K='/home/claude/kubu/';b='/home/claude/m5/b24';d,O=load(b)
# ---------- cat: biru-putih Navy -> olive drab / kelabu neutral USAAF, lencana 1944 berbar ----------
import glob
T=Image.open(b+'/textures/DefaultWhite_texture.png_baseColor.png').convert('RGB').resize((2048,2048),Image.LANCZOS)
x=np.array(T).astype(float);yy,xx=np.mgrid[0:2048,0:2048]
st=[(443,793,37),(688,940,37),(170.5,556,22),(171,678,22)];ins=np.zeros((2048,2048),bool)
for cx,cy,r in st:ins|=(xx-cx*2)**2+(yy-cy*2)**2<(r*2+2)**2
base=yy<264;L=x.mean(2);sat=x.max(2)-x.min(2)
rng=np.random.default_rng(4);nz=np.array(Image.fromarray((rng.random((256,256))*255).astype('uint8')).resize((2048,2048),Image.BICUBIC)).astype(float)/255-.5
fine=rng.normal(0,1,(2048,2048));work=~base&~ins
wt=np.clip((L-118)/(232-118),0,1);bl=np.clip((x[...,2]-x[...,0])/26,0,1)
# teks dan gambar lama dibuang: isi dengan warna sekeliling
def wipe(x0,y0,x1,y1):
    a,b_,c,e=[int(v*2) for v in(x0,y0,x1,y1)];top=np.median(x[b_-6:b_-1,a:c].reshape(-1,3),0);bot=np.median(x[e+1:e+6,a:c].reshape(-1,3),0);n=e-b_
    for i in range(n):x[b_+i,a:c]=top+(bot-top)*i/n
for q in((866,756,930,800),(202,900,262,947),(462,218,546,246),(370,362,458,388)):wipe(*q)
L=x.mean(2)
LB=np.array(Image.fromarray(L.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(14))).astype(float);hp=np.clip((L-LB)/150,-.42,.30)      # garis panel dan kotoran sahaja, bukan dua ton cat lama
wt=np.clip((LB-150)/(225-150),0,1);wm=Image.fromarray(((L>172)*255).astype('uint8'));e9=np.array(wm.filter(ImageFilter.MaxFilter(3)).resize((512,512),Image.BILINEAR).filter(ImageFilter.GaussianBlur(5)).resize((2048,2048),Image.BICUBIC)).astype(float)/255;hp*=np.clip(np.maximum((.10-e9)/.08,(e9-.80)/.12),0,1)   # sempadan cat lama tidak dibawa masuk
orig=x.copy()
# sisi badan dan sirip olive; kelabu hanya di perut (dalam gambar, atas = bawah kapal), sempadan beralun lembut
X=xx/2.;Y=yy/2.;wv=3*np.sin(X*.045)+2*np.sin(X*.11+1)
bel=lambda xs,ys:np.interp(X,xs,ys)+24+wv
m1=(Y>725)&(Y<872);b1=bel([100,140,230,300,440,640,850,1000,1014],[850,790,778,764,744,730,730,745,820]);m2=(Y>=872);b2=bel([118,130,190,280,480,560,760,870,960,1024],[960,893,882,875,875,878,894,914,930,990])
for m,q in((m1,b1),(m2,b2)):wt=np.where(m,wt*np.clip((q-Y)/5+.5,0,1),wt)
fin=(Y>132)&(Y<440)&(X>338)&(X<592);wt=np.where(fin,0,wt)
gry=np.array([132,137,140])*(1+hp)[...,None];od=np.array([62,62,42])*(1+hp*1.1)[...,None]
y=od*(1-wt[...,None])+gry*wt[...,None];y*=(1+.09*nz+.016*fine)[...,None]
# pudar matahari tropika di atas, kotoran di bawah
x=np.where(work[...,None],y,x)
for q in((294,781,338,793),(794,927,842,939)):   # tingkap kecil: kaca gelap
    a,b_,c,e=[int(v*2) for v in q];o=orig[b_:e,a:c];m=(o[...,2]-o[...,0]>34)&(o.mean(2)>70);x[b_:e,a:c][m]=o[m].mean(1)[:,None]*np.array([.30,.35,.37])
ty=base&(xx<770)&(sat<70);x[ty]=np.stack([L*1.0+26,L*1.02+28,L*.80+18],2)[ty]
wl=base&(xx>=1020)&(xx<=1270);x[wl]=np.stack([L*.95,L*.94,L*.90],2)[wl]   # tayar dan rim: kelabu, bukan biru
nb=base&(xx>1270)&(x[...,2]>x[...,0]+8)&(L>14);x[nb]=np.stack([L*1.35+6]*3,2)[nb]*np.array([1.0,1.0,.70])   # tapak turret dan bahagian lain: biru Navy -> olive
T=Image.fromarray(x.clip(0,255).astype('uint8'));dr=ID.Draw(T);navy=(30,36,62);wh=(226,226,218)
def star(cx,cy,r,rot=0,flip=1):
    cx*=2;cy*=2;r*=2;t=r/6;w=r;h=r/2
    dr.rectangle((cx-r-w-t,cy-h/2-t,cx+r+w+t,cy+h/2+t),fill=navy);dr.rectangle((cx-r-w,cy-h/2,cx+r+w,cy+h/2),fill=wh);dr.ellipse((cx-r-t*.75,cy-r-t*.75,cx+r+t*.75,cy+r+t*.75),fill=navy);p=[]
    for i in range(10):
        a=np.pi/2+i*np.pi/5;q=r*(.98 if i%2==0 else .382);p.append((cx+np.cos(a)*q,cy+np.sin(a)*q*flip))
    dr.polygon(p,fill=wh)
star(443,793,34);star(688,940,34);star(170.5,556,21);star(171,678,21)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',30)
def txt(s,cx,cy,col,sz=30,mir=False):
    g=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',sz);w=int(g.getlength(s))+8;m=Image.new('L',(w,sz+10),0);ID.Draw(m).text((4,2),s,font=g,fill=255);m=m.transpose(Image.FLIP_TOP_BOTTOM)
    if mir:m=m.transpose(Image.FLIP_LEFT_RIGHT)
    T.paste(Image.new('RGB',m.size,col),(int(cx*2-w/2),int(cy*2-sz/2)),m)
txt('240961',392,376,(196,164,62));txt('240961',528,232,(196,164,62))
T.save(K+'b24_tex.png')
G=Image.open(b+'/textures/DefaultWhite_baseColor.png').convert('RGB');G.save(K+'b24_gun.png')
# ---------- kepingan ----------
cat={}
def add(c,mat,P,N,U):cat.setdefault(c,{}).setdefault(mat,[]).append((P,N,U))
def cls(k,s,a,z):
    c=(a+z)/2;ax=abs(c[0])
    if k in range(24,40):return 'engR' if c[0]>0 else 'engL'
    if k in range(16,24):return None
    if k in(3,4,5,6,7,8,10,11,12,13,14):return 'cab'
    if k==9:return 'gun0' if c[1]>.9 and c[2]<-4 else 'gun4' if c[2]>9 else 'gun5' if c[2]<-9 else ('gun3' if c[0]>0 else 'gun2') if 3.5<c[2]<4.5 else 'hull'
    if k==15:return 'hs0g' if a[1]>.9 and -5<c[2]<-3.9 else 'hs4g' if c[2]>9.3 else 'glass'
    if k==2:
        if s==1114:return 'hs4'
        if .95<ax<1.3 and a[1]<-1.7 and s in(40,56):return 'door'
        return 'inner' if s==4523 else 'cat'
    if k==40:return 'eng2'
    if k==41:
        if s in(384,192):return 'gearR' if c[0]>0 else 'gearL'
        if s in(24,12):return 'door'
        return 'hull'
    if k==42:
        if s==1600:return 'gearN' if ax<.5 else 'gearR' if c[0]>0 else 'gearL'
        if s==606:return 'hs4'
        if s==209:return 'hs0'
        if s==100:return 'prop%d'%(0 if c[0]<-5.6 else 1 if c[0]<0 else 2 if c[0]<5.6 else 3)
        if s==68:return 'gearR' if c[0]>0 else 'gearL'
        if s==12 and a[1]<-1.9:return 'gearN'
        return 'hull'
    if k==43:
        if s==1220:return 'gearR' if c[0]>0 else 'gearL'
        if s in(436,384,352):return 'gearN'
        if s==288:return 'prop%d'%(0 if c[0]<-5.6 else 1 if c[0]<0 else 2 if c[0]<5.6 else 3)
        if s==26:return 'gearN'
        return 'hull'
    return 'hull'
for o in O:
    k=int(o['name'].split('_')[-1]);P=o['P'];Q=np.stack([-P[:,2],P[:,1],P[:,0]],1);N=o['N'];M=np.stack([-N[:,2],N[:,1],N[:,0]],1);I=o['I'];U=o['U']
    u,ix=np.unique(np.round(Q,4),axis=0,return_inverse=True);t=ix.reshape(-1)[I];g=coo_matrix((np.ones(len(t)*2),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),(len(u),)*2);n,l=cc(g,False);lt=l[t[:,0]]
    nm,col,im,al=tex(b,d,o['m'])
    mat='glass' if k==15 else 'tex' if k in(41,42,43) else 'gun' if k in(2,9) else 'eng' if k in range(24,41) else 'cab'
    od_=np.argsort(lt,kind='stable');sp=np.split(od_,np.cumsum(np.bincount(lt,minlength=n))[:-1])
    for q in sp:
        if not len(q):continue
        i=I[q];pp=Q[i].reshape(-1,3);c=cls(k,len(q),pp.min(0),pp.max(0))
        if not c:continue
        uu=U[i]
        if mat in('cab','eng'):   # warna rata setiap segi tiga daripada gambar asal: satu palet kecil
            uu=uu.mean(1);a=np.array(im.convert('RGB'));h,w,_=a.shape;cc_=a[((uu[:,1]%1)*(h-1)).astype(int),((uu[:,0]%1)*(w-1)).astype(int)].astype(float);add(c,mat,Q[i],M[i],np.repeat(cc_[:,None],3,1));continue
        add(c,mat,Q[i],M[i],uu)
for c in cat:
    for m in cat[c]:cat[c][m]=[np.concatenate([q[j] for q in cat[c][m]]) for j in range(3)]
# pintu roda hidung sebelah kanan bercantum dengan badan: asingkan supaya ikut roda
v=cat['hull']['tex'];p=v[0];zc=p[...,2].mean(1);k=(np.abs(p[...,0]).max(1)<.62)&(zc>-7.75)&(zc<-6.22)&(p[...,2].min(1)>-7.85)&(p[...,2].max(1)<-6.15)&((p[...,1]+1.985+(p[...,2]+7.9)*.078).min(1)<-.02);print('pintu hidung kanan',k.sum())
g=cat['gearN']['tex'];cat['gearN']['tex']=[np.concatenate([a,b_[k]]) for a,b_ in zip(g,v)];cat['hull']['tex']=[b_[~k] for b_ in v]
# palet warna untuk enjin dan kokpit
pal=[];
def topal(c,m):
    C=cat[c][m][2][:,0];q=(np.round(C/24)*24).clip(0,255)
    if m=='eng':q=q*np.array([.92,.92,.95])
    r=np.zeros((len(C),3,2))
    for i,v in enumerate(map(tuple,q.astype(int))):
        if v not in idx:idx[v]=len(idx)
        j=idx[v]%1024;r[i]=[(j%32+.5)/32,(j//32+.5)/32]
    cat[c][m][2]=r
idx={}
for c in cat:
    for m in list(cat[c]):
        if m in('cab','eng'):topal(c,m)
pi=Image.new('RGB',(32,32))
for v,j in idx.items():pi.putpixel((j%32,j//32),v)
pi.resize((256,256),Image.NEAREST).save(K+'b24_pal.png');print('palet',len(idx))
# ---------- pintu bom tertutup: profil perut sebelum dan selepas ruang bom ----------
H=np.concatenate([cat['hull']['tex'][0]]);
def prof(z,ys):
    out=[];tr=cat['hull']['tex'][0];zz=tr[...,2];m=(zz.min(1)<z)&(zz.max(1)>z);S=[]
    for t in tr[m]:
        p=[]
        for i in range(3):
            a,b_=t[i],t[(i+1)%3]
            if (a[2]-z)*(b_[2]-z)<0:f=(z-a[2])/(b_[2]-a[2]);p.append(a+(b_-a)*f)
        if len(p)==2:S.append(p)
    S=np.array(S);
    for a in ys:   # sudut dari bawah: jejari terjauh
        di=np.array([np.sin(a),-np.cos(a)]);best=0
        for p,q in S[:,:,:2]:
            p=p-[0,-.6];q=q-[0,-.6];e=q-p;D=di[0]*-e[1]+di[1]*e[0]
            if abs(D)<1e-9:continue
            s=(p[0]*-e[1]+p[1]*e[0])/D;v=(di[0]*p[1]-di[1]*p[0])/D
            if s>0 and -.001<=v<=1.001:best=max(best,s)
        out.append([di[0]*best,-.6+di[1]*best])
    return np.array(out)
an=np.linspace(.13,1.45,15);A=prof(-4.62,an);B=prof(1.25,an);print('profil depan',A[[0,7,14]].round(2).tolist(),'belakang',B[[0,7,14]].round(2).tolist())
P=[];N=[];U=[];zs=np.linspace(-4.44,1.0,9)
for sg in(1,-1):
    for i in range(len(an)-1):
        for j in range(8):
            v=lambda a,z:np.array([*((A[a]+(B[a]-A[a])*(z+4.62)/5.87)*[sg,1]),z]);q=[v(i,zs[j]),v(i+1,zs[j]),v(i+1,zs[j+1]),v(i,zs[j+1])];nn=np.cross(q[1]-q[0],q[2]-q[0]);nn/=np.linalg.norm(nn)+1e-9
            if nn@(q[0]+q[2]-[0,-1.2,0])*1.0<0 and nn[1]>0:q=q[::-1];nn=-nn
            s=(i*7%11)/11*.004
            for t in((0,1,2),(0,2,3)):P.append([q[k] for k in t]);N.append([nn]*3);U.append([[(.415 if i<7 else .30)+q[k][2]*.006,(.482 if i<7 else .845)+(.004 if (i%3) else .0)+s] for k in t])
cat['doorC']={'tex':[np.array(P),np.array(N),np.array(U)]}
A=prof(-7.9,[.02,.16,.30]);B=prof(-6.1,[.02,.16,.30]);P=[];N=[];U=[];print('hidung',A.round(2).tolist(),B.round(2).tolist())
for sg in(1,-1):
    for i in range(2):
        v=lambda a,z:np.array([*((A[a]+(B[a]-A[a])*(z+7.9)/1.8)*[sg,1]),z]);q=[v(i,-7.70),v(i+1,-7.70),v(i+1,-6.27),v(i,-6.27)];q=[k+np.array([0,.012,0]) for k in q];nn=np.array([0,-1.,0]);q=q if np.cross(q[1]-q[0],q[2]-q[0])[1]<0 else q[::-1]
        for t in((0,1,2),(0,2,3)):P.append([q[k] for k in t]);N.append([nn]*3);U.append([[.44+q[k][2]*.004,.484] for k in t])
cat['doorN']={'tex':[np.array(P),np.array(N),np.array(U)]}
# ---------- keluaran ----------
# jurang antara pintu ruang bom dan rasuk tengah ditutup: jalur kulit |x| .07-.21, uv ikut tepi pintu
import trimesh as _tm
_one=lambda v:v if len(v)==3 and np.asarray(v[2]).ndim==3 and np.asarray(v[2]).shape[-1]==2 else [np.concatenate(z) for z in zip(*[_one(x) if np.asarray(x[0]).ndim==3 else [np.asarray(y)[None] for y in x] for x in v])]
_h=[np.concatenate(z) for z in zip(_one(cat['hull']['tex']),_one(cat['doorC']['tex']))]
_P=np.array(_h[0]).reshape(-1,3);_RM=_tm.ray.ray_pyembree.RayMeshIntersector(_tm.Trimesh(_P,np.arange(len(_P)).reshape(-1,3),process=False))
def _yb(x,z):
    l,a_,b_=_RM.intersects_location([[x,-4,z]],[[0,1.,0]],multiple_hits=False);return l[0][1] if len(l) and l[0][1]<-1.2 else None
_dv=_one(cat['doorC']['tex'])
_Q=np.array(_dv[0]).reshape(-1,3);_U=np.array(_dv[2]).reshape(-1,2);_o=[[],[],[]]
_zs=np.linspace(-4.30,.86,15)
for _s in(-1,1):
    G_=[]
    for z in _zs:
        zc=min(max(z,-4.15),.66);a0=_yb(_s*.05,zc);a1=_yb(_s*.24,zc);c_=_Q[:,0]*_s>.1;k_=np.argmin(np.where(c_,np.abs(_Q[:,2]-z)+np.abs(np.abs(_Q[:,0])-.24)*2,9e9));G_.append([(np.array([_s*.062,a0-.004,z]),_U[k_]),(np.array([_s*.235,a1-.004,z]),_U[k_])])
    for i_ in range(len(G_)-1):
        q=[G_[i_][0],G_[i_][1],G_[i_+1][1],G_[i_+1][0]]
        for tr in((0,1,2),(0,2,3)):
            n_=np.cross(q[tr[1]][0]-q[tr[0]][0],q[tr[2]][0]-q[tr[0]][0]);tr=tr if n_[1]<0 else tr[::-1];n_=np.array([_s*.12,-1,0])
            for L_,w in zip(_o,([q[j][0] for j in tr],[n_]*3,[q[j][1] for j in tr])):L_.append(np.array(w))
cat['doorC']['tex']=[np.concatenate([np.array(a_),np.array(b_)]) for a_,b_ in zip(_dv,_o)]
print('jalur perut',len(_o[0]))
OUT={'meshes':{},'mats':{'tex':{'tex':'b24_tex.png'},'gun':{'tex':'b24_gun.png'},'cab':{'tex':'b24_pal.png'},'glass':{'blend':True}}};b64=lambda a,t:base64.b64encode(np.asarray(a,t).tobytes()).decode()
def simp(v,t,e,wu,wn,fl):
    M=np.round(np.concatenate([np.reshape(q,(-1,w)) for q,w in zip(v,(3,3,2))],1),4);u,ix=np.unique(M,axis=0,return_inverse=True);ix=ix.reshape(-1)
    if t and t<len(ix)//3:
        json.dump([{'p':u[:,:3].ravel().tolist(),'n':u[:,3:6].ravel().tolist(),'u':u[:,6:].ravel().tolist(),'i':ix.tolist(),'wu':wu,'wn':wn,'flags':fl,'out':[['a',t,e]]}],open('/tmp/si.json','w'));r=subprocess.run(['node','/home/claude/m4/simp.mjs','/tmp/si.json','/tmp/so.json'],capture_output=True,text=True)
        if r.returncode:print(r.stderr[:400])
        ix=np.array(json.load(open('/tmp/so.json'))['a'],int)
    us,ix=np.unique(ix,return_inverse=True);return u[us],ix.reshape(-1)
def mesh(name,parts,t=[0,0,0]):
    pr=[];n=0
    for c,tg,e in parts:
        for m,v in cat.get(c,{}).items():
            mm='cab' if m=='eng' else m;q=[v[0]-np.array(t),v[1],v[2]];u,ix=simp(q,tg,e,1.5,.4,None);n+=len(ix)//3;pr.append({'mat':mm,'pos':b64(u[:,:3],'<f4'),'nrm':b64(u[:,3:6],'<f4'),'uv':b64(u[:,6:],'<f4'),'idx':b64(ix,'<u4')})
    ms={}
    OUT['meshes'][name]={'t':list(map(float,t)),'prims':pr};print('%-7s'%name,n,'tri',[p['mat'] for p in pr])
mesh('hull',[('hull',None,0),('inner',2600,.01),('cat',500,.02),('engL',5200,.02),('engR',5200,.02),('eng2',2400,.02),('cab',2600,.02)])
mesh('glass',[('glass',None,0)]);mesh('hull_lo',[('hull',3600,.02),('engL',300,.3),('engR',300,.3),('glass',400,.1),('hs0',90,.1),('hs4',200,.1),('hs0g',120,.1),('hs4g',160,.1),('doorC',120,.05)])
hub=[]
for k in range(4):
    v=cat['prop%d'%k]['tex'][0].reshape(-1,3);c=(v.min(0)+v.max(0))/2;hub.append([round(float(np.round((-7.91,-3.43,3.43,7.91)[k],3)),3),[.16,.095,.095,.16][k],round(float(v[:,2].min()+.2),3)]);
mesh('prop',[('prop1',None,0)],hub[1]);OUT['hubs']=hub
for c in('gearL','gearR','gearN'):
    v=np.concatenate([q[0].reshape(-1,3) for q in cat[c].values()]);print(c,v.min(0).round(2),v.max(0).round(2));mesh(c,[(c,1500,.01)],{'gearL':[-3.95,-.03,-2.29],'gearR':[3.95,-.03,-2.29],'gearN':[0,-.95,-6.45]}[c])
mesh('door',[('door',None,0)]);mesh('doorC',[('doorC',None,0)]);mesh('doorN',[('doorN',None,0)])
PV={'hs0':[0,1.10,-4.47],'hs4':[0,.33,9.86],'gun2':[-.86,-.28,3.89],'gun3':[.86,-.28,3.89],'gun5':[0,-.55,-9.98]}
mesh('hs0',[('hs0',None,0),('hs0g',None,0)],PV['hs0']);mesh('gun0',[('gun0',1100,.004)],PV['hs0']);mesh('hs4',[('hs4',1100,.006),('hs4g',None,0)],PV['hs4']);mesh('gun4',[('gun4',1100,.004)],PV['hs4'])
for c in('gun2','gun3','gun5'):mesh(c,[(c,700,.004)],PV[c])
json.dump(OUT,open(K+'b24geo.json','w'));print('hub',hub)
