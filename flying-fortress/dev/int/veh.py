# Kenderaan pangkalan, rumah, pokok pisang -> kubu/vehgeo.json ; kapal kargo ditambah ke jvxgeo.json (jalankan SELEPAS jvx.py)
import sys,json,base64,numpy as np;sys.path.insert(0,'/home/claude/m4');sys.path.insert(0,'/home/claude/fg/tool')
from see import *
from lodm import lod
from PIL import ImageDraw as ID
K='/home/claude/kubu/';b64=lambda a,t:base64.b64encode(np.asarray(a,t).tobytes()).decode()
def prim(k,v):
    M=np.round(np.concatenate([np.reshape(v[0],(-1,3)),np.reshape(v[1],(-1,3)),np.reshape(v[2],(-1,2))],1),4);u,ix=np.unique(M,axis=0,return_inverse=True);return {'mat':k,'pos':b64(u[:,:3],'<f4'),'nrm':b64(u[:,3:6],'<f4'),'uv':b64(u[:,6:],'<f4'),'idx':b64(ix.reshape(-1),'<u4')}
import subprocess
def put(OUT,name,v,k,tg=None,wu=1.5,wn=.35,flags=None):
    if not tg:return put0(OUT,name,v,k)
    P,N,U=(np.reshape(x,(-1,w)) for x,w in zip(v,(3,3,2)));M=np.round(np.concatenate([P,N,U],1),4);u,ix=np.unique(M,axis=0,return_inverse=True)
    json.dump([{'p':u[:,:3].ravel().tolist(),'n':u[:,3:6].ravel().tolist(),'u':u[:,6:].ravel().tolist(),'i':ix.ravel().tolist(),'wu':wu,'wn':wn,'flags':flags,'out':tg}],open('/tmp/si.json','w'));print(subprocess.run(['node','/home/claude/m4/simp.mjs','/tmp/si.json','/tmp/so.json'],capture_output=True,text=True))
    for n,i in json.load(open('/tmp/so.json')).items():i=np.array(i);put0(OUT,n,[u[i,:3],u[i,3:6],u[i,6:]],k)
def put0(OUT,name,v,k):OUT['meshes'][name]={'t':[0,0,0],'prims':[prim(k,v)]};A=np.reshape(v[0],(-1,3));print(name,len(A)//3,'tri',A.min(0).round(2),A.max(0).round(2))
def model(k,skip,tile,fix,xf,cell,uq,sz):
    b='/home/claude/m4/'+k;d,O=load(b);O=[o for o in O if not skip(o,tex(b,d,o['m'])[0])];ms=[];
    for o in O:
        if o['m'] not in ms:ms.append(o['m'])
    n=int(np.ceil(np.sqrt(len(ms))));at=Image.new('RGB',(n*tile,n*tile));P=[];N=[];U=[]
    for i,m in enumerate(ms):
        nm,c,im,_=tex(b,d,m);T=im.convert('RGB').resize((tile,tile),Image.LANCZOS) if im is not None else Image.new('RGB',(tile,tile),tuple(int(np.clip(x,0,1)**.4545*255) for x in c[:3]));T=fix(nm,T) or T;at.paste(T,((i%n)*tile,i//n*tile))
    for o in O:
        i=ms.index(o['m']);q=o['I'];u=o['U'][q];u=u-np.floor(u.mean(1,keepdims=True));u=np.clip(u,1.5/tile,1-1.5/tile);u=(u+[i%n,i//n])/n;P.append(o['P'][q].reshape(-1,3));N.append(o['N'][q].reshape(-1,3));U.append(u.reshape(-1,2))
    P=np.concatenate(P);N=np.concatenate(N);U=np.concatenate(U);P,N=xf(P,N,O);N=N/(np.linalg.norm(N,axis=1)[:,None]+1e-9);B={'x':[P.reshape(-1).tolist(),N.reshape(-1).tolist(),U.reshape(-1).tolist()]}
    
    at=at.resize((sz,sz),Image.LANCZOS) if at.size[0]!=sz else at;return B['x'],at
yaw=lambda a:np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
V={'meshes':{},'mats':{}}
def save(OUT,name,at,k):at.save(K+k);OUT['mats'][k]={'tex':k}
def fj(n,T):
    a=np.array(T).astype(int);c=np.bincount((a.reshape(-1,3)@[65536,256,1])).argmax();c=np.array([c>>16,c>>8&255,c&255]);print('latar jeep',c);m=np.abs(a-c).max(2)<14
    if c.min()>150:a[m]=[50,49,24]
    return Image.fromarray(a.astype('uint8'))
# --- Willys: hadapan -z
def xj(P,N,O):R=yaw(np.pi);P=P@R.T;N=N@R.T;P=P.copy();P[:,1]-=P[:,1].min();P[:,2]-=(P[:,2].min()+P[:,2].max())/2;return P*1.0,N
v,at=model('jeep',lambda o,n:False,1024,fj,xj,0,0,512);save(V,'jeep',at,'veh_jeep.png');put(V,'jeep',v,'veh_jeep.png',[['jeep',11306,.0001],['jeepL',3800,.03]])
# --- ambulans US (Dodge): paksi panjang dicari dengan PCA
def xa(P,N,O):
    c=P[:,[0,2]]-P[:,[0,2]].mean(0);ax=np.linalg.svd(c[::7],full_matrices=False)[2][0];a=np.arctan2(ax[0],ax[1]);R=yaw(-a);Q=P@R.T;M=N@R.T;L=np.ptp(Q[:,2]);s=4.95/L;Q=Q*s;Q[:,1]-=Q[:,1].min();Q[:,0]-=(Q[:,0].min()+Q[:,0].max())/2;Q[:,2]-=(Q[:,2].min()+Q[:,2].max())/2
    hi=lambda m:np.percentile(Q[m,1],99);f=hi(Q[:,2]>1.6)<hi(Q[:,2]<-1.6)
    if f:Q=Q@yaw(np.pi).T;M=M@yaw(np.pi).T      # hadapan (bonet rendah) ke -z
    print('amb lebar',np.ptp(Q[:,0]).round(2),'tinggi',Q[:,1].max().round(2));return Q,M
def fa(n,T):
    if n=='mat14':return Image.new('RGB',T.size,(38,46,50))
    x=np.array(T).astype(float);g=(x[...,1]>x[...,0]+12)&(x[...,1]>x[...,2]+12);l=x[g].max(1,keepdims=True)/80.;x[g]=np.array([74,78,52])*np.clip(l,.55,1.25);return Image.fromarray(x.clip(0,255).astype('uint8'))
v,at=model('amb',lambda o,n:n in('mat20','mat21'),256,fa,xa,.052,34,1024);save(V,'amb',at,'veh_amb.png');put(V,'amb',v,'veh_amb.png',[['amb',16000,.02],['ambL',3000,.08]])
# --- Opel Blitz: kelabu 1940
def grey(T,k=1.):
    x=np.array(T).astype(float);l=x.mean(2,keepdims=True);return Image.fromarray(((l*.62+14)*np.array([.93,.97,1.0])*k).clip(0,255).astype('uint8'))
def fo(n,T):
    if n=='tex_43878_0':
        g=np.array(grey(T));h=g.shape[0];x=np.array(T).astype(float);m=np.zeros(g.shape[:2],bool);m[int(h*.24):int(h*.98),int(h*.25):int(h*.86)]=1;m[int(h*.5):int(h*.98),:int(h*.86)]=1;g=np.where(m[...,None],x*.80,g);return Image.fromarray(g.astype('uint8'))
    return grey(T)
def xo(P,N,O):R=yaw(0);Q=P*.01;Q=Q@R.T;Q=Q.copy();Q[:,1]-=Q[:,1].min();Q[:,0]-=(Q[:,0].min()+Q[:,0].max())/2;Q*=6.02/np.ptp(Q[:,2]);Q[:,2]-=(Q[:,2].min()+Q[:,2].max())/2;return Q,N@R.T
v,at=model('opel',lambda o,n:'54394' in n or '54472' in n,512,fo,xo,.055,40,1024);save(V,'opel',at,'veh_opel.png');put(V,'opel',v,'veh_opel.png',[['opel',14000,.02],['opelL',5200,.04]])
# --- ambulans Opel: hadapan +z dalam fail -> -z; palang merah biasa
def fp(n,T):
    w,h=T.size
    if n=='ambulance_paint':
        d=ID.Draw(T);d.rectangle((0,0,w,int(h*.24)),fill=(206,200,182));cx,cy=int(w*.497),int(h*.40);r=int(w*.185);d.rectangle((cx-r-4,cy-r-4,cx+r+4,cy+r+4),fill=(206,200,182));a,bb=int(r*.80),int(r*.27);d.rectangle((cx-a,cy-bb,cx+a,cy+bb),fill=(176,24,26));d.rectangle((cx-bb,cy-a,cx+bb,cy+a),fill=(176,24,26));return T
    if n in('Metal_painted','paint_gray_dark','grooves'):return Image.new('RGB',T.size,{'Metal_painted':(84,89,93),'paint_gray_dark':(72,76,80),'grooves':(52,55,58)}[n])
    if n=='armytruck':return Image.fromarray((np.array(T)*np.array([.86,.91,.95])).clip(0,255).astype('uint8'))
    if n=='aloominum':return Image.new('RGB',T.size,(120,122,122))
    if n=='mirror':return Image.new('RGB',T.size,(150,160,166))
def xp(P,N,O):R=yaw(np.pi);Q=P@R.T;Q=Q.copy();Q[:,1]-=Q[:,1].min();Q[:,2]-=(Q[:,2].min()+Q[:,2].max())/2;return Q,N@R.T
v,at=model('opamb',lambda o,n:n in('headlight_glass','dirty_glass','dirty_windshield','seats','textureford'),256,fp,xp,.05,30,1024);save(V,'opamb',at,'veh_opamb.png');put(V,'opamb',v,'veh_opamb.png',[['opamb',15000,.02],['opambL',3000,.08]])
# --- rumah bertiang dan pokok pisang
def xh(P,N,O):Q=P*(9.2/57.6);Q[:,1]-=Q[:,1].min();c=(Q.min(0)+Q.max(0))/2;Q[:,0]-=c[0];Q[:,2]-=c[2];return Q,N
def fh(n,T):
    if n=='Wooddd':x=np.array(T).astype(float);l=x.mean(2,keepdims=True);return Image.fromarray((l*np.array([1.05,.90,.62])+22).clip(0,255).astype('uint8'))   # buluh kering
v,at=model('house',lambda o,n:False,256,fh,xh,.13,3,512);save(V,'house',at,'veh_house.png');put(V,'house',v,'veh_house.png',[['house',2600,.05],['houseL',700,.2]])
def xb(P,N,O):Q=P*.42;Q[:,1]-=Q[:,1].min();return Q,N
v,at=model('banana',lambda o,n:False,512,lambda n,T:None,xb,0,0,512);save(V,'banana',at,'veh_banana.png');put(V,'banana',v,'veh_banana.png',[['banana',700,.1],['bananaL',260,.3]])
# --- pokok rimba: batang, akar gantung, daun (alpha)
b='/home/claude/m4/tree';d,O=load(b);ms=[('cypreschauve_bark_D',0,0),('Vine01',1,0),('bald_cypress_03Leaves',0,1)];at=Image.new('RGBA',(1024,1024),(70,84,44,0));idx={}
for m in range(len(d['materials'])):
    n,c,im,_=tex(b,d,m)
    for q,x,y in ms:
        if n.startswith(q) and im is not None:
            w,h=((512,512) if y==0 else (1024,512));T=im.convert('RGBA').resize((w,h),Image.LANCZOS)
            if y==0:T.putalpha(255)
            else:
                A=np.array(T).astype(float);A[...,:3]*=np.array([.80,.86,.62]);T=Image.fromarray(A.clip(0,255).astype('uint8'))
            at.paste(T,(x*512,y*512));idx[m]=(x*.5,y*.5,w/1024,h/1024,q)
rs=np.random.RandomState(5);G=[[],[],[]];H=[[],[],[]]
for o in O:
    if o['m'] not in idx:continue
    x,y,w,h,q=idx[o['m']];I=o['I'];u=o['U'][I];u=u-np.floor(u.mean(1,keepdims=True)+1e-6);u=np.clip(u,.004,.996)*[w,h]+[x,y];T=[o['P'][I],o['N'][I],u]
    if q=='Vine01' and rs.rand()<.5:continue
    if 'Leaves' in q:
        par=np.arange(len(o['P']))
        key={};
        def f(a):
            while par[a]!=a:par[a]=par[par[a]];a=par[a]
            return a
        for t in I:
            a=f(t[0]);par[f(t[1])]=a;par[f(t[2])]=a
        r=np.array([f(t[0]) for t in I]);un=np.unique(r);keep=set(un[rs.rand(len(un))<.15].tolist());k=np.array([z in keep for z in r]);print('kad daun',len(un),k.sum())
        Pp=T[0].copy()
        for z in keep:
            m=r==z;c0=Pp[m].reshape(-1,3).mean(0);Pp[m]=c0+(Pp[m]-c0)*2.0
        T=[Pp[k],T[1][k],T[2][k]]
        cc=T[0].reshape(-1,3).mean(0);nn=T[0]-cc+[0,4,0];T[1]=nn/np.linalg.norm(nn,axis=2,keepdims=True)
        for a,t in zip(H,T):a.append(t)
    else:
        for a,t in zip(G,T):a.append(t)
sc=np.array([.95,.95,.95])
def S_(X):P=np.concatenate(X[0])*sc;P[...,1]+=3.6;return [P,np.concatenate(X[1]),np.concatenate(X[2])]
save(V,'tree',at,'veh_tree.png');put(V,'bark',S_(G),'veh_tree.png',[['bark',1300,.1]]);put(V,'leaf',S_(H),'veh_tree.png')
json.dump(V,open(K+'vehgeo.json','w'))
# --- kapal kargo: haluan +x, 128 m, garis air y 0; hull hitam, atas kelabu; bendera Jepun
J=json.load(open(K+'jvxgeo.json'))
def xl(P,N,O):
    L=np.ptp(P[:,2]);s=128./L;Q=np.stack([P[:,2],P[:,1],-P[:,0]],1)*s;M=np.stack([N[:,2],N[:,1],-N[:,0]],1);Q[:,1]-=Q[:,1].min()+7.2
    e=lambda m:np.ptp(Q[m&(np.abs(Q[:,1]-3)<2.5),2]);a,b=e(Q[:,0]>56),e(Q[:,0]<-56);print('lebar hujung +x',a.round(2),'-x',b.round(2))
    if a>b:Q=Q*[-1,1,-1];M=M*[-1,1,-1]
    return Q,M
def fl(n,T):
    x=np.array(T).astype(float);r=(x[...,0]>x[...,1]*1.6)&(x[...,0]>70);l=x.mean(2,keepdims=True);y=np.where(r[...,None],x*np.array([.62,.75,.75]),l*np.array([.98,1.0,1.02]));return Image.fromarray(y.clip(0,255).astype('uint8'))
v,at=model('lib',lambda o,n:False,1024,fl,xl,.62,55,1024);save(J,'lib',at,'jvx_lib.png');put(J,'lib',v,'jvx_lib.png',[['lib',7000,.02]],3.);json.dump(J,open(K+'jvxgeo.json','w'))
