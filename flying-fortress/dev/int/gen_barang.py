# barang rumah panjang, buluh dan L-4 (model user 28 Dis 2026). Masuk ke rakyat.json (d_*) + rk_barang.png, rk_bbatang.png, rk_bdaun.png
#   L-4H Grasshopper: mgg8 (CC0). Mandau: cristianelza127, Perisai: apasipepgapuak, Bakul: Mehdi Shahsavan, Buluh: evolveduk (semua CC BY 4.0)
# sumber: /home/claude/m6 ; jalankan SELEPAS gen_askar.py, gen_daun.py, ringkas.mjs ; kemudian pack.py
import json,base64,subprocess,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
sys.path.insert(0,'/home/claude/int')
import rd,see_gltf as sg
M='/home/claude/m6/';K='/home/claude/kubu/';S=1024
AT=Image.new('RGB',(S,S),(255,255,255));bn=lambda x:base64.b64encode(x.tobytes()).decode();J=json.load(open(K+'rakyat.json'));JOB=[];DAT={}
def box(im,x,y,w,h):AT.paste(im.convert('RGB').resize((w,h),Image.LANCZOS),(x,y))
def uv(U,x,y,w,h):return np.c_[(x+.5+U[:,0].clip(0,1)*(w-1))/S,(y+.5+U[:,1].clip(0,1)*(h-1))/S]
WH=np.array([[1016.5/S,250.5/S+256/S]])   # petak putih
def weld(P,N,U,C,I):
    k=np.c_[np.round(P*2e4),np.round(N*60),np.round(U*4096),np.round(C*64)].astype(np.int64);_,a,b=np.unique(k,axis=0,return_index=True,return_inverse=True);b=b.reshape(-1);return P[a],N[a],U[a],C[a],b[I]
def add(name,L,tri,scale=1,err=.02,wu=1.,wn=.35,flags=None):
    P=np.concatenate([q[0] for q in L]);N=np.concatenate([q[1] for q in L]);U=np.concatenate([q[2] for q in L]);C=np.concatenate([q[3] for q in L]);o=0;I=[]
    for q in L:I.append(q[4]+o);o+=len(q[0])
    P,N,U,C,I=weld(P,N,U,C,np.concatenate(I));DAT[name]=(P,N,U,C,I,scale);JOB.append(dict(p=P.ravel().tolist(),n=N.ravel().tolist(),u=U.ravel().tolist(),i=I.ravel().tolist(),wn=wn,wu=wu,out=[[name,tri,err]],**({'flags':flags} if flags else {})))
one=lambda n,c=(1,1,1):np.tile(np.array(c,float),(n,1))
s2=lambda c:np.array(c)/255.
# ---------- L-4 ----------
d,O=sg.load(M+'l4');R=np.diag([-1,1,-1.]);OLV=np.array([82,82,54]);T={}
pal=np.asarray(Image.open(M+'l4/textures/PaletteMaterial001_baseColor.png').convert('RGB'))[1]
DROP=[(29,43,81),(226,226,215),(181,50,44),(220,145,43),(240,230,218),(145,180,214),(123,73,49)]
body=[];glass=[];prop=[]
def fit(o,ax):   # uv = A*[dua paksi dunia,1]
    X=np.c_[o['P'][:,ax],np.ones(len(o['P']))];return np.linalg.lstsq(X,o['U'],rcond=None)[0]
for o in O:
    n,c,im,al=sg.tex(M+'l4',d,o['m']);P=o['P']@R;N=o['N']@R;I=o['I']
    if n=='PaletteMaterial001':
        C=pal[(o['U'][:,0]*128).astype(int).clip(0,127)];dr=np.zeros(len(P),bool)
        for q in DROP:dr|=(np.abs(C.astype(int)-q).sum(1)<4)
        I=I[~dr[I].any(1)];body.append((P,N,np.repeat(WH,len(P),0),s2(C)*np.where((C.astype(int).min(1)>140)[:,None],.45,1.12),I))
    elif n=='PaletteMaterial002':glass.append((P,N,np.repeat(WH,len(P),0),one(len(P)),I))
    elif n=='PaletteMaterial006':prop.append((P-np.array([0,1.615,-3.27]),N,np.repeat(WH,len(P),0),one(len(P),(.34,.22,.12)),I))
    elif n.startswith('piper_cub_paint'):
        k=n.split('_')[-1];ax=[0,2] if k!='side' else [2,1];A=fit(o,ax);res=np.abs(np.c_[o['P'][:,ax],np.ones(len(P))]@A-o['U']).max();W,H=im.size
        a=np.asarray(im.convert('RGB')).astype(float);g=(np.abs(a-np.median(a.reshape(-1,3),0)).max(2)>14);m=Image.fromarray((g*255).astype('u1')).filter(ImageFilter.MaxFilter(9));g=np.asarray(m)>0
        if k=='side':g[:, :int(W*.21)]=False   # ekzos dan pintu kekal
        fl=np.roll(a,W//7 if k!='side' else W//4,1);fl=np.where((np.abs(fl-np.median(a.reshape(-1,3),0)).max(2)>14)[...,None],np.median(a.reshape(-1,3),0),fl);a=np.where(g[...,None],fl,a);im=Image.fromarray(a.clip(0,255).astype('u1'));D=ImageDraw.Draw(im)
        def rnd(u,v,r):   # bulatan biru putih gaya RAAF Pasifik (tiada merah)
            q=np.array([u,v,1])@A*[W,H];e=np.abs(np.array([[1,0],[0,1]])@A[:2])*[W,H];ex=r*np.linalg.norm(A[:2,0])*W;ey=r*np.linalg.norm(A[:2,1])*H
            for s,cc in((1,(36,48,84)),(.42,(206,206,194))):D.ellipse([q[0]-ex*s,q[1]-ey*s,q[0]+ex*s,q[1]+ey*s],fill=cc)
        if k=='side':rnd(-1.25,1.02,.27)
        else:
            for x in(-3.9,3.9):rnd(x,1.35,.50)
        r={'top':(0,0,512,256),'bottom':(512,0,512,256),'side':(0,256,512,128)}[k];box(im,*r);body.append((P,N,uv(o['U'],*r),one(len(P)),I));print(k,'sisihan uv',res.round(4),im.size)
add('d_l4',body,17000,.5,.01,wu=.6);add('d_l4k',glass,900,.5,.02);add('d_l4p',prop,420,.5,.02)
# ---------- mandau bersarung ----------
d,O,img=rd.load(M+'glb/mandau.glb');L=[];ims={}
for j,o in enumerate(O):
    if j in(0,1,45,46):continue
    P=o['P'].copy();x=P[:,0].mean();im=img(o['m'])
    if im is not None:
        a=np.asarray(im.convert('RGB')).astype(float)/255;u=o['U']%1;C=a[(u[:,1]*(a.shape[0]-1)).astype(int),(u[:,0]*(a.shape[1]-1)).astype(int)]
    else:C=one(len(P),(.4,.4,.4))
    if x<0:P+=np.array([.235,.36,0])
    C=C*{2:(.80,.66,.50),3:(.62,.40,.27)}.get(j,(.82,.68,.46) if j<36 else (1,1,1));L.append((P*.33,o['N'],np.repeat(WH,len(P),0),C.clip(0,1),o['I']))
P=np.concatenate([q[0] for q in L]);c=(P.min(0)+P.max(0))/2;L=[(q[0]-c,)+q[1:] for q in L];print('mandau',np.ptp(P,0).round(3));add('d_mandau',L,1300,1,.03,wu=0)
# ---------- perisai ----------
d,O,img=rd.load(M+'glb/perisai.glb');o=O[0];k=1.22/np.ptp(o['P'][:,1]);P=(o['P']-(o['P'].min(0)+o['P'].max(0))/2)*k;box(img(o['m']).crop((0,0,1024,712)),512,512,512,512)
add('d_perisai',[(P,o['N'],uv(o['U']*[1,1024/712],512,512,512,512),one(len(P)),o['I'])],1100,1,.02,wu=2.)
# ---------- bakul ----------
d,O,img=rd.load(M+'glb/bakul.glb');box(img(O[0]['m']),0,512,512,512)
for j,(nm,t) in {4:('d_bk1',700),3:('d_bk2',620),2:('d_bk3',700),6:('d_bk4',620),5:('d_bk5',300)}.items():
    o=O[j];P=o['P'].copy();c=(P.min(0)+P.max(0))/2;P-=[c[0],P[:,1].min(),c[2]];h=np.clip(P[:,1]/.5,0,1)[:,None];add(nm,[(P,o['N'],uv(o['U'],0,512,512,512),(.72+.28*h)*np.ones((1,3)),o['I'])],t,1,.02,wu=2.)
# ---------- buluh ----------
d,O,img=rd.load(M+'glb/buluh.glb')
for o,nm in zip(O,('d_bb','d_bd')):
    P=o['P'].copy();P[:,1]-=O[0]['P'][:,1].min();U=o['U'].copy();r=np.hypot(P[:,0],P[:,2]);h=P[:,1]
    if nm=='d_bb':U=np.c_[U[:,0]+1,U[:,1]/10.6];C=np.clip(.45+.5*h/1.2,.45,1)[:,None]*np.ones((1,3));N=o['N']
    else:
        U[:,1]+=1.04;U[:,1]/=1.05;U[:,0]=U[:,0].clip(0,1);C=np.clip(.50+.35*r/1.1+.18*h/4.2,.4,1)[:,None]*np.array([[1.,1.,.86]]);N=o['N']*.35+np.array([0,.6,0])+np.c_[P[:,0],0*h,P[:,2]]*.25;N/=np.linalg.norm(N,axis=1)[:,None]
    DAT[nm]=(P,N,U,C.clip(0,1),o['I'],1);JOB.append(None)
img(O[0]['m']).convert('RGB').resize((256,256),Image.LANCZOS).save(K+'rk_bbatang.png')
im=img(O[1]['m']).convert('RGBA');a=np.asarray(im).astype(float).copy();al=a[...,3];a[...,:3]=np.where((al>120)[...,None],a[...,:3],np.array([58,96,22]));a[...,:3]=(a[...,:3]*[1.25,1.12,1.3]).clip(0,255);Image.fromarray(a.astype('u1')).resize((512,512),Image.LANCZOS).save(K+'rk_bdaun.png')
# ---------- ringkas dan simpan ----------
AT.save(K+'rk_barang.png');json.dump([j for j in JOB if j],open('/tmp/bj.json','w'));print(subprocess.run(['node','simp.mjs','/tmp/bj.json','/tmp/bo.json'],capture_output=True,text=True,cwd='/home/claude/int').stdout);RS=json.load(open('/tmp/bo.json'))
for k in list(J):
    if k in('d_sape',) or k.startswith('d_bk'):del J[k]
t=0
for nm,(P,N,U,C,I,s) in DAT.items():
    I=np.array(RS[nm]).reshape(-1,3) if nm in RS else I;a,b=np.unique(I,return_inverse=True);b=b.reshape(-1,3);assert len(a)<65536;assert np.abs(P[a]*s*8000).max()<32767 or nm in('d_bb','d_bd'),nm
    q=1.
    if nm in('d_bb','d_bd'):q=.5
    J[nm]=dict(p=bn(np.round(P[a]*s*q*8000).astype('<i2')),n=bn(np.round(N[a]/(np.linalg.norm(N[a],axis=1)[:,None]+1e-9)*127).astype('i1')),c=bn(np.round(C[a].clip(0,1)*255).astype('u1')),i=bn(b.astype('<u2')),t=bn(np.round(U[a].clip(0,1)*65535).astype('<u2')));t+=len(b);print(nm,len(a),len(b),(np.ptp(P[a],0)).round(2))
json.dump(J,open(K+'rakyat.json','w'),separators=(',',':'));json.dump(J,open('rakyat.json','w'),separators=(',',':'));print('jumlah',t)
