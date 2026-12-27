# B-24D dalam rangka kru B-17 (z/BZ): badan diletak supaya stesen turret atas..waist tepat (beza 2 cm); hidung dan ekor digeser ikut zon. -> kubu/lbgeo.json + int/hull_lb.json
import re
src=open('/home/claude/m5/b24.py').read();a=src.index("OUT={'meshes'");b_=src.index("mesh('hull',[");exec(src[:b_])
BZ=22.66/24.06;DY=.34
ZT=[-12,-10.30,-9.98,-9.0,-7.25,-7.17,-5.74,-4.96,-3.99,4.6,9.3,10.3,12];ZL=[-12.66,-10.96,-10.62,-9.64,-8.03,-7.95,-6.72,-6.50,-5.53,3.06,10.26,11.26,12.96]
def W(v,rigid=None):
    P=np.array(v[0],float).copy();z=P[...,2];P[...,2]=(z+rigid if rigid is not None else np.interp(z,ZT,ZL))/BZ;P[...,1]+=DY;return [P,v[1],v[2]]
OUT={'meshes':{},'mats':{'tex':{'c':[1,1,1,1],'blend':False,'tex':'b24_tex.png'},'gun':{'c':[1,1,1,1],'blend':False,'tex':'b17_gun.png'},'int':{'c':[1,1,1,1],'blend':False,'tex':'b24_pal.png'},'glass':{'c':[.12,.16,.18,.35],'blend':True}}}
def cut(v,ax,at):   # belah segi tiga pada satah: pulangkan (kecil, besar)
    A=[[],[],[]];B=[[],[],[]]
    for p,n,u in zip(*v):
        d=p[:,ax]-at if np.isscalar(ax) else p@ax-at
        if (d<=0).all():
            for L,x in zip(A,(p,n,u)):L.append(x)
            continue
        if (d>=0).all():
            for L,x in zip(B,(p,n,u)):L.append(x)
            continue
        f=[[],[]]
        for i in range(3):
            j=(i+1)%3;f[0 if d[i]<=0 else 1].append((p[i],n[i],u[i]))
            if (d[i]<=0)!=(d[j]<=0):
                t=d[i]/(d[i]-d[j]);m=tuple(x[i]+(x[j]-x[i])*t for x in(p,n,u));f[0].append(m);f[1].append(m)
        for s,L in((0,A),(1,B)):
            for k in range(2,len(f[s])):
                for q in range(3):L[q].append(np.array([f[s][0][q],f[s][k-1][q],f[s][k][q]]))
    return [np.array(x) for x in A],[np.array(x) for x in B]
def window(v,lo,hi):   # potong bukaan segi empat (rangka LOGIK meter: |x|>.4, y, z) daripada kulit; pulangkan (badan, keping yang dibuang)
    P=v[0];c=(P[...,1].max(1)>lo[0])&(P[...,1].min(1)<hi[0])&(P[...,2].max(1)>lo[1]/BZ)&(P[...,2].min(1)<hi[1]/BZ)&(np.abs(P[...,0]).min(1)>.4)
    keep=[x[~c] for x in v];w=[x[c] for x in v];out=[]
    for ax,at in((1,lo[0]),(2,lo[1]/BZ)):s,w=cut(w,ax,at);out.append(s)
    for ax,at in((1,hi[0]),(2,hi[1]/BZ)):w,s=cut(w,ax,at);out.append(s)
    out=[o for o in out if len(o[0])];return [np.concatenate([keep[i]]+[o[i] for o in out]) for i in range(3)],w
def disc(v,c,rad,y1,n=28):   # potong bulatan (rangka logik x,z) pada perut
    P=v[0];m=(P[...,1].max(1)<y1)&(np.abs(P[...,0]).min(1)<rad)&(P[...,2].min(1)<(c+rad)/BZ)&(P[...,2].max(1)>(c-rad)/BZ);keep=[x[~m] for x in v];w=[x[m] for x in v];out=[]
    for i in range(n):
        a=i/n*2*np.pi;ax=np.array([np.cos(a),0,np.sin(a)*BZ]);w,s=cut(w,ax,rad*np.cos(np.pi/n)+np.sin(a)*c)
        if len(s[0]):out.append(s)
        if not len(w[0]):break
    return [np.concatenate([keep[i]]+[o[i] for o in out]) for i in range(3)],w
def put(name,parts,t=[0,0,0]):
    pr=[];n=0
    for mm,v,tg,e in parts:
        q=[np.array(v[0])-np.array(t),v[1],v[2]];u,ix=simp(q,tg,e,1.5,.4,None);n+=len(ix)//3;pr.append({'mat':mm,'pos':b64(u[:,:3],'<f4'),'nrm':b64(u[:,3:6],'<f4'),'uv':b64(u[:,6:],'<f4'),'idx':b64(ix,'<u4')})
    OUT['meshes'][name]={'t':list(map(float,t)),'prims':pr};print('%-8s'%name,n)
C=lambda c,m:cat[c][m]
hull=W(C('hull','tex'));dc=W(C('doorC','tex'));dn=W(C('doorN','tex'))
hull,ck=window(hull,(-.42,-9.66),(.15,-9.04));print('tingkap pipi',len(ck[0]))
hull,wk=window(hull,(-.13,1.89),(.62,3.16));
def patch(v,s,y0,y1,z0,z1,zf):   # tampal kulit z0..z1 (lubang asal lebih panjang ke hadapan): bentuk dan uv ikut kulit sekeliling; zf = tepi belakang bukaan
    P=np.array(v[0]);c=P.mean(1);m=(c[:,0]*s>.5)&(c[:,1]>-.75)&(c[:,1]<.95)&(c[:,2]*BZ>z0-1.2)&(c[:,2]*BZ<zf+.9);Q=P[m].reshape(-1,3);n=np.array(v[1])[m].reshape(-1,3);U=np.array(v[2])[m].reshape(-1,2);k=n[:,0]*s>.7;Q,U=Q[k],U[k]
    A=lambda y,z:np.stack([y*0+1,y,z,y*y,z*z,y*z],1);cu=np.linalg.lstsq(A(Q[:,1],Q[:,2]),U,rcond=None)[0];w=(Q[:,1]>-.45)&(Q[:,1]<.85);w8=np.exp(-((Q[:,2]*BZ-z0)/.5)**2)[:,None];cx=np.linalg.lstsq(A(Q[:,1],Q[:,2])*w8,Q[:,:1]*w8,rcond=None)[0]
    ys=np.linspace(y0,y1,7);zs=np.linspace(z0,z1,4)/BZ;G=[[ (y,z) for y in ys] for z in zs];o=[[],[],[]]
    def pt(q):a=A(np.array([q[0]]),np.array([q[1]]));x=float((a@cx)[0,0]);d=float((A(np.array([q[0]+.01]),np.array([q[1]]))@cx)[0,0])-x;nn=np.array([s,-d/.01*s,0]);nn=nn/np.linalg.norm(nn);return np.array([x,q[0],q[1]]),nn,(a@cu)[0]
    for i in range(len(zs)-1):
        for j in range(len(ys)-1):
            q=[pt(G[i][j]),pt(G[i][j+1]),pt(G[i+1][j+1]),pt(G[i+1][j])]
            for tri in((0,1,2),(0,2,3)) if s<0 else((0,2,1),(0,3,2)):
                a_=np.cross(q[tri[1]][0]-q[tri[0]][0],q[tri[2]][0]-q[tri[0]][0]);tri=tri if a_[0]*s>0 else tri[::-1]
                for L in range(3):o[L].append(np.array([q[g][L] for g in tri]))
    print('tampal',s,'uv ralat',np.abs(A(Q[:,1],Q[:,2])@cu-U).max().round(4));return [np.concatenate([np.array(v[L]),np.array(o[L])]) for L in range(3)]
for s_ in(-1,1):hull=patch(hull,s_,-.135,.625,1.885,2.20,3.16)
pass   # bukaan waist B-24: panel dibuka dalam penerbangan, senapang di ambang
hull,bk=disc(hull,-.16,.565,-1.0);print('lubang turret bola',len(bk[0]))
hull=[np.concatenate([a_,b,c]) for a_,b,c in zip(hull,dc,dn)]
eng=[W(C(e,'eng')) for e in('engL','engR','eng2')];gl=W(C('glass','glass'))
_P=hull[0];_c=(np.abs(_P[...,0]).max(1)<.14)&(_P[...,1].min(1)>.07)&(_P[...,1].max(1)<.31)&(_P[...,2].max(1)*BZ<-10.38);print('plat hidung -> kaca',_c.sum())   # plat legap di garis bidik senapang hidung jadi kaca
gl=[np.concatenate([a_,q]) for a_,q in zip(gl,(hull[0][_c],hull[1][_c],np.full_like(hull[2][_c],.42)*0+np.array([440/1024,668/1024])))];hull=[a_[~_c] for a_ in hull]
put('hull',[('tex',hull,None,0)]+[('int',e,t,.02) for e,t in zip(eng,(4200,4200,2200))]+[('glass',gl,None,0)])
hs=lambda c,p:[('tex' if m=='tex' else m if m=='glass' else 'gun',v,None if m!='gun' else 900,.006) for m,v in cat.get(c,{}).items()]
def turret(k,cs,piv,rig):
    parts=[]
    for c in cs:
        for m,v in cat.get(c,{}).items():
            q=W(v,rig)
            if k==4:q=[q[0]*np.array([-1,1,-1])+np.array([0,0,2*piv[2]/BZ]),np.array(q[1])*np.array([-1,1,-1]),q[2]]   # rangka turret dalam game menghadap -z
            if k==4 and m!='glass':   # pintu belakang turret terbuka: badan penembak di situ
                p=np.array(q[0])-np.array([0,piv[1],piv[2]/BZ]);kq=~((p[...,2].min(1)*BZ>.24)&(np.abs(p[...,0]).min(1)<.36));print('pintu turret ekor',(~kq).sum());q=[np.array(a_)[kq] for a_ in q]
            parts.append((m,q,900 if m=='gun' else None,.006))
    put('hs%d'%k,parts,[0,piv[1],piv[2]/BZ])
P0=[0,1.42,-6.02];P4=[0,.33+DY,9.86+.96];turret(0,['hs0','hs0g'],P0,-1.55);turret(4,['hs4','hs4g'],P4,.96)
lo=[('tex',[np.concatenate(x) for x in zip(hull,W(C('hs0','tex'),-1.55),W(C('hs4','tex'),.96))],3400,.02)]+[('int',[np.concatenate(x) for x in zip(eng[0],eng[1])],500,.3),('glass',gl,300,.1)]
put('hull_lo',lo)
hub=[[-7.91,.16,-5.334],[-3.43,.095,-5.704],[3.43,.095,-5.704],[7.91,.16,-5.334]]
for k in range(4):
    h=hub[k];z=h[2]-1.54;v=C('prop1','tex');p=np.array(v[0])-np.array(hub[1]);p[...,2]/=BZ;put('prop%d'%k,[('tex',[p+np.array([h[0],h[1]+DY,z/BZ]),v[1],v[2]],None,0)],[h[0],h[1]+DY,z/BZ])
G=[W(C(c,'tex'),-1.54 if c!='gearN' else -.72) for c in('gearL','gearR','gearN')];put('gear',[('tex',[np.concatenate(x) for x in zip(*G)],5000,.01)])
def fold(v,piv,s):
    P=np.array(v[0],float)-piv;c,q=0,s;R=np.array([[c,-q,0],[q,c,0],[0,0,1.]]);N=np.array(v[1])@R.T;P=P@R.T+piv+np.array([0,-.10,0]);return [P,N,v[2]]
wu=[fold(C('gearL','tex'),np.array([-3.95,-.03,-2.29]),-1),fold(C('gearR','tex'),np.array([3.95,-.03,-2.29]),1)];put('wheelup',[('tex',[np.concatenate(x) for x in zip(*[W(w,-1.54) for w in wu])],3000,.01)])
b17=json.load(open(K+'b17geo.json'))
for n in('gun0','gun1','gun2','gun3','gun4','gun5','gun6','hs1'):OUT['meshes'][n]=b17['meshes'][n]
OUT['meshes']['hs1']['prims']=[dict(p,mat='tex1' if p['mat']=='tex' else p['mat']) for p in OUT['meshes']['hs1']['prims']];OUT['mats']['tex1']={'c':[1,1,1,1],'blend':False,'tex':'b17e_tex.png'}
json.dump(OUT,open(K+'lbgeo.json','w'))
# badan untuk penjana dalaman: kulit + kaca, tanpa enjin; ruang bom tertutup
def flat(vs):
    P=np.concatenate([np.array(v[0]).reshape(-1,3) for v in vs]);return P
hs0=W(C('hs0','tex'),-1.55);A=flat([hull]);B=flat([gl]);PP=np.concatenate([A,B]);u,ix=np.unique(np.round(PP,4),axis=0,return_inverse=True)
json.dump({'p':u.ravel().tolist(),'i':ix.reshape(-1).tolist(),'gr':[[0,len(A),0],[len(A),len(B),1]]},open('/home/claude/int/hull_lb.json','w'));print('hull_lb',len(A)//3,len(B)//3)
