import numpy as np,sys
sys.path.insert(0,'/home/claude/int')
from see_gltf import load
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
def comps(O,sel):
    P=np.concatenate([O[i]['P'] for i in sel]);N=np.concatenate([O[i]['N'] for i in sel]);U=np.concatenate([O[i]['U'] for i in sel]);I=[];k=0
    for i in sel:I.append(O[i]['I']+k);k+=len(O[i]['P'])
    I=np.concatenate(I);_,w=np.unique(np.round(P,3),axis=0,return_inverse=True);w=w.reshape(-1);J=w[I];n=w.max()+1
    g=coo_matrix((np.ones(len(J)*2),(np.r_[J[:,0],J[:,1]],np.r_[J[:,1],J[:,2]])),(n,n));_,L=connected_components(g,directed=False);return P,N,U,I,L[J[:,0]]
if __name__=='__main__':
    d,O=load('p38');sel=[i for i,o in enumerate(O) if d['materials'][o['m']]['name']=='DefaultWhite_texture.png' or d['materials'][o['m']]['name']=='DefaultWhite']
    P,N,U,I,L=comps(O,sel);print(len(I),L.max()+1)
    for c in range(L.max()+1):
        q=P[I[L==c]].reshape(-1,3);a,b=q.min(0),q.max(0);n=(L==c).sum()
        if n>60:print(c,n,a.round(2),b.round(2))
