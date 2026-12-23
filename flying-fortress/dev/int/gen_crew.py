
import crew,numpy as np,trimesh,json,base64
from trimesh.ray.ray_pyembree import RayMeshIntersector
rng=np.random.default_rng(5);RN=96;i=np.arange(RN)+.5;ph=np.pi*(1+5**.5)*i;ct=np.sqrt(1-i/RN);st=np.sqrt(i/RN);LD=np.stack([np.cos(ph)*st,np.sin(ph)*st,ct],1)
def pack(parts):
    V=[];F=[];C=[];n=0
    for v,f,c in parts:V.append(v);F.append(f+n);C.append(np.tile(c,(len(v),1)));n+=len(v)
    V=np.vstack(V);F=np.vstack(F);C=np.vstack(C);m=trimesh.Trimesh(V,F,process=False);N=np.asarray(m.vertex_normals).copy();N[~np.isfinite(N).all(1)]=[0,1,0]
    nn=np.linalg.norm(N,axis=1);N[nn<.5]=[0,1,0];R=RayMeshIntersector(m);t1=np.cross(N,np.where(np.abs(N[:,[1]])<.9,[[0,1,0]],[[1,0,0]]));t1/=np.linalg.norm(t1,axis=1)[:,None];t2=np.cross(N,t1)
    D=(t1[:,None]*LD[None,:,0,None]+t2[:,None]*LD[None,:,1,None]+N[:,None]*LD[None,:,2,None]).reshape(-1,3);O=np.repeat(V+N*.006,RN,0);h=R.intersects_first(O,D).reshape(-1,RN);ao=1-(h>=0).mean(1);ao=(.30+.70*ao)*(.86+.14*N[:,1])
    c=np.clip((C**(1/2.2))*ao[:,None]*1.12,0,1);b=lambda a:base64.b64encode(a.tobytes()).decode();assert len(V)<65535
    return dict(p=b(np.round(V*8000).astype('<i2')),n=b(np.round(N*127).astype('i1')),c=b(np.round(c*255).astype('u1')),i=b(F.astype('<u2'))),len(F)
out={};tot=0
for fac in('us','de'):
    for p in crew.P_:
        if fac=='us' and p in('lie','gunhi') or fac=='de' and p in('desk','stand','gun'):continue
        for lv,q in(('h',.19),('l',.027)):
            crew.Q[0]=q;crew.rg=np.random.default_rng(3);g,n=pack(crew.pose(p,fac=='de'));out[f'{fac}_{p}_{lv}']=g;tot+=n;print(fac,p,lv,n)
    crew.Q[0]=.42
    for k,v in crew.pilot_parts(fac=='de').items():g,n=pack(v);out[f'{fac}_p_{k}']=g;print(fac,'pilot',k,n)
json.dump(out,open('crewgeo.json','w'),separators=(',',':'));import os;print('KB',os.path.getsize('crewgeo.json')//1024,'tris',tot)
