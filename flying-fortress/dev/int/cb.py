# cobra: baca skin+animasi, bakar bingkai, lukis pandangan
import json,struct,numpy as np,io,sys
from PIL import Image
b=open('/mnt/user-data/uploads/b3671116-snake_cobra_head_up_animated.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+n]);B=b[28+n:]
CT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];d=np.dtype(CT[a['componentType']]);k=NC[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride',0) or d.itemsize*k
    return np.array([np.frombuffer(B,d,k,o+s*j) for j in range(a['count'])])
im=J['images'][0];v=J['bufferViews'][im['bufferView']];I=Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB');I.save('/tmp/cb_tex.png');print(I.size)
q=[m for m in J['meshes'] if 'JOINTS_0' in m['primitives'][0]['attributes']][0]['primitives'][0];A=q['attributes']
P=acc(A['POSITION']).astype(float);N=acc(A['NORMAL']).astype(float);U=acc(A['TEXCOORD_0']).astype(float);JN=acc(A['JOINTS_0']).astype(int);W=acc(A['WEIGHTS_0']).astype(float);F=acc(q['indices']).reshape(-1,3).astype(int)
par={c:i for i,x in enumerate(J['nodes']) for c in x.get('children',[])};AN=J['animations'][0];CH={}
for c in AN['channels']:
    s=AN['samplers'][c['sampler']];CH[(c['target']['node'],c['target']['path'])]=(acc(s['input'])[:,0],acc(s['output']).astype(float))
def qm(q):
    x,y,z,w=q/np.linalg.norm(q);return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def loc(i,t):
    x=J['nodes'][i]
    if 'matrix' in x and (i,'rotation') not in CH:return np.array(x['matrix']).reshape(4,4).T
    def g(p,d):
        k=CH.get((i,p))
        if k is None:return np.array(x.get(p,d),float)
        T,V=k;j=np.clip(np.searchsorted(T,t)-1,0,len(T)-2);u=np.clip((t-T[j])/(T[j+1]-T[j]),0,1);a,c=V[j],V[j+1]
        if p=='rotation' and a@c<0:c=-c
        return a*(1-u)+c*u
    M=np.eye(4);M[:3,:3]=qm(g('rotation',[0,0,0,1]))*g('scale',[1,1,1]);M[:3,3]=g('translation',[0,0,0]);return M
SK=J['skins'][0];IB=acc(SK['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1).astype(float)
def pose(t):
    C={}
    def w(i):
        if i not in C:C[i]=(w(par[i]) if i in par else np.eye(4))@loc(i,t)
        return C[i]
    M=np.array([w(j)@IB[k] for k,j in enumerate(SK['joints'])]);S=np.einsum('vk,vkij->vij',W,M[JN]);return np.einsum('vij,vj->vi',S,np.c_[P,np.ones(len(P))])[:,:3],np.einsum('vij,vj->vi',S[:,:3,:3],N)
if __name__=="__main__":
    for t in(0,.8,1.6,2.4,3.29):
        p,_=pose(t);print(t,p.min(0).round(3),p.max(0).round(3))
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt;from mpl_toolkits.mplot3d.art3d import Poly3DCollection
    a=np.asarray(I)/255.;f=plt.figure(figsize=(16,8));k=0
    for t,az,el in((0,20,15),(1.1,110,15),(2.2,200,20),(0,0,80)):
        p,_=pose(t);p=p[:,[0,2,1]]*[1,-1,1];k+=1;x=f.add_subplot(2,2,k,projection='3d');u=U[F].mean(1)%1;c=a[(u[:,1]*(a.shape[0]-1)).astype(int),(u[:,0]*(a.shape[1]-1)).astype(int)];x.add_collection3d(Poly3DCollection(p[F],facecolors=c));m=p.mean(0);r=np.ptp(p,0).max()/2;[g(q-r,q+r) for g,q in zip((x.set_xlim,x.set_ylim,x.set_zlim),(p.min(0)+p.max(0))/2)];x.view_init(el,az)
    plt.tight_layout();plt.savefig('/tmp/cb.png',dpi=70)
