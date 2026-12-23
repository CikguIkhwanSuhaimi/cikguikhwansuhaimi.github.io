V=np.vstack(V);N=np.vstack(N);U=np.vstack(U);K=np.vstack(K);F=np.vstack(F_);G=np.concatenate(G);print('verts',len(V),'tris',len(F))
# had badan: tiada satu bucu pun menembusi kulit luar
zg=np.arange(Z0-.05,Z1+.05,.04);RG,_=prof(zg,.0);RG=np.minimum(RG,np.minimum(np.roll(RG,1,1),np.roll(RG,-1,1))+.02);RG=np.minimum(RG,np.minimum(np.vstack([RG[:1],RG[:-1]]),np.vstack([RG[1:],RG[-1:]]))+.02)
iz=np.clip(((V[:,2]-zg[0])/.04),0,len(zg)-1.001);k0=iz.astype(int);fz=iz-k0;an=np.mod(np.arctan2(V[:,0],V[:,1]-.02),2*np.pi)/(2*np.pi)*TH;a0=an.astype(int)%TH;fa=an-np.floor(an);a1=(a0+1)%TH
lim=(RG[k0,a0]*(1-fa)+RG[k0,a1]*fa)*(1-fz)+(RG[k0+1,a0]*(1-fa)+RG[k0+1,a1]*fa)*fz-globals().get('LIMO',.009);lim=globals().get('LIMFIX',lambda l:l)(lim);rv=np.hypot(V[:,0],V[:,1]-.02);mz=(V[:,2]>Z0-.05)&(V[:,2]<Z1+.05)&(rv>lim);print('dipotong ke badan',mz.sum(),'maks',(rv-lim)[mz].max() if mz.any() else 0)
q=lim[mz]/rv[mz];V[mz,0]*=q;V[mz,1]=.02+(V[mz,1]-.02)*q
# ---------- pembakaran cahaya: langit melalui tingkap + 3 lantunan
ov=[solid.vertices,V];of=[solid.faces,F+len(solid.vertices)];oo=len(solid.vertices)+len(V)
for m in OCC:ov.append(m.vertices);of.append(m.faces+oo);oo+=len(m.vertices)
scene=trimesh.Trimesh(np.vstack(ov),np.vstack(of),process=False);nocc=sum(len(m.faces) for m in OCC);RT=RayMeshIntersector(scene);nh=len(solid.faces)
key=np.round(np.hstack([V,N*2]),3);uq,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel();VV=uq[:,:3];NN=uq[:,3:]/2;NN/=np.maximum(np.linalg.norm(NN,axis=1)[:,None],1e-9)
print('unik',len(VV));RN=int(sys.argv[1]) if len(sys.argv)>1 else 192
i=np.arange(RN)+.5;ph=np.pi*(1+5**.5)*i;ct=np.sqrt(1-i/RN);st=np.sqrt(i/RN);LD=np.stack([np.cos(ph)*st,np.sin(ph)*st,ct],1)   # cos-weighted
t1=np.cross(NN,np.where(np.abs(NN[:,[1]])<.9,[[0,1,0]],[[1,0,0]]));t1/=np.linalg.norm(t1,axis=1)[:,None];t2=np.cross(NN,t1)
hitF=np.full((len(VV),RN),-1,int);skyL=np.zeros((len(VV),3))
B=4000
for s in range(0,len(VV),B):
    e=min(len(VV),s+B);a=rng.random(e-s)*6.28;c,q=np.cos(a),np.sin(a);u=t1[s:e]*c[:,None]+t2[s:e]*q[:,None];w=-t1[s:e]*q[:,None]+t2[s:e]*c[:,None]
    D=(u[:,None]*LD[None,:,0,None]+w[:,None]*LD[None,:,1,None]+NN[s:e,None]*LD[None,:,2,None]).reshape(-1,3);O=np.repeat(VV[s:e]+NN[s:e]*.004,RN,0)
    h=RT.intersects_first(O,D).reshape(e-s,RN);hitF[s:e]=h;up=D[:,1].reshape(e-s,RN);sky=np.where(up[...,None]>0,np.array([1.0,1.12,1.3])*(.8+.5*up[...,None]),np.array([.50,.52,.46]));skyL[s:e]=(sky*(h<0)[...,None]).mean(1)
E0=skyL*2.6
for p,c,k in LAMP:
    dv=np.array(p)-VV;r2=(dv**2).sum(1);dn=dv/np.sqrt(r2)[:,None];cs=np.clip((dn*NN).sum(1),0,1);bl=RT.intersects_first(VV+NN*.006,dn);loc=np.full(len(VV),1e9)
    m=bl>=0;tri=scene.triangles_center[bl[m]];loc[m]=((tri-VV[m])**2).sum(1);vis=(~m)|(loc>r2*.75);E0+=(np.array(c)[None]*(k*cs/np.maximum(r2,.02)*vis)[:,None])
KU=np.zeros((len(VV),3));KU[inv]=K;faceU=inv[F];E=E0.copy()
for it in range(3):
    rad=(E*KU)[faceU].mean(1);rad=np.vstack([np.full((nh,3),.02),rad,np.full((nocc,3),.03)]);g=np.zeros_like(E)
    for s in range(0,len(VV),B):
        h=hitF[s:s+B];x=np.where((h>=0)[...,None],rad[np.maximum(h,0)],0);g[s:s+B]=x.mean(1)
    E=E0+g*1.0
L=E[inv]*K;print('E median',np.median(E),'p95',np.percentile(E,95))
ex=.62/np.percentile(E,88);L=L*ex;L=L*(1+L/6)/(1+L);out=np.clip(L,0,1)**(1/2.2)
import base64
REMI=globals().get('REMI',[])
b=lambda a:base64.b64encode(a.tobytes()).decode()
o=np.argsort(G,kind='stable');F=F[o];nb=int((G==0).sum());key=np.round(np.hstack([V*4000,U*8192,out*255,N*40])).astype(int);uq2,fi,iv=np.unique(key,axis=0,return_index=True,return_inverse=True);F=iv.ravel()[F];V,N,U,out=V[fi],N[fi],U[fi],out[fi]
bad=(F[:,0]==F[:,1])|(F[:,1]==F[:,2])|(F[:,0]==F[:,2]);nb-=int(bad[:nb].sum());F=F[~bad]
json.dump({'ps':2650,'p':b(np.round(V*2650).astype('<i2')),'n':b(np.round(N*127).astype('i1')),'u':b(np.round(np.clip(U,0,1)*65535).astype('<u2')),'c':b(np.round(out*255).astype('u1')),'i':b(F.astype('<u4')),'nb':nb,'rem':b(np.nonzero(rem)[0].astype('<u4')),'remi':b(np.asarray(REMI,dtype='<u4'))},open(f'int{FAC}geo.json','w'),separators=(',',':'))
print('akhir verts',len(V),'tris',len(F),'KB',os.path.getsize(f'int{FAC}geo.json')//1024)
