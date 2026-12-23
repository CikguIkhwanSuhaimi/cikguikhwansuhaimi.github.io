import json,numpy as np,trimesh,sys
from trimesh.ray.ray_pyembree import RayMeshIntersector
import scipy.sparse as sp;from scipy.sparse.csgraph import connected_components as cc
for fac in('us','de'):
    d=json.load(open(f'/home/claude/int/hull_{fac}.json'));P=np.array(d['p']).reshape(-1,3);I=np.array(d['i']).reshape(-1,3)
    m=trimesh.Trimesh(P,I,process=False);R=RayMeshIntersector(m);C=P[I].mean(1);n=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);n/=np.maximum(np.linalg.norm(n,axis=1)[:,None],1e-9)
    sel=np.nonzero((abs(C[:,0])<1.3)&(abs(C[:,1])<2.4))[0];k=96;i=np.arange(k)+.5;ph=np.pi*(1+5**.5)*i;D=np.stack([np.cos(ph)*np.sqrt(1-(1-2*i/k)**2),np.sin(ph)*np.sqrt(1-(1-2*i/k)**2),1-2*i/k],1)
    esc=np.zeros(len(sel),bool)
    for s in(-1,1):
        O=np.repeat(C[sel]+n[sel]*s*.01,k,0);dd=np.tile(D,(len(sel),1));ok=(dd*np.repeat(n[sel]*s,k,0)).sum(1)>.05
        h=np.ones(len(O),bool);h[ok]=R.intersects_any(O[ok],dd[ok]);esc|=(~h.reshape(-1,k)).any(1)
    inn=sel[~esc];np.save(f'/tmp/inn_{fac}.npy',inn);print(fac,len(inn),len(sel))
    _,iv=np.unique(np.round(P,3),axis=0,return_inverse=True);iv=iv.ravel();w=iv[I[inn]];N=iv.max()+1
    lab=cc(sp.coo_matrix((np.ones(len(w)*2),(np.r_[w[:,0],w[:,1]],np.r_[w[:,1],w[:,2]])),shape=(N,N)),directed=False)[1][w[:,0]]
    for l in sorted(np.unique(lab),key=lambda l:-(lab==l).sum())[:26]:
        q=inn[lab==l];v=P[I[q]].reshape(-1,3);print(len(q),v.min(0).round(2).tolist(),v.max(0).round(2).tolist(),'n',np.abs(n[q]).mean(0).round(2).tolist())
