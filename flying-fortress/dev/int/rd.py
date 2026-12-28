import json,struct,io,numpy as np
from PIL import Image
def load(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];d=json.loads(b[20:20+n]);B=b[28+n:]
    def acc(i):
        a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];t={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];z=np.dtype(t).itemsize
        return np.ndarray((a['count'],k),t,B,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride') or k*z,z)).astype(float if t=='<f4' else int)
    out=[]
    def q2m(q):
        x,y,z,w=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    def walk(i,M):
        n=d['nodes'][i];L=np.eye(4)
        if 'matrix' in n:L=np.array(n['matrix']).reshape(4,4).T
        else:L[:3,:3]=q2m(n.get('rotation',[0,0,0,1]))*np.array(n.get('scale',[1,1,1]));L[:3,3]=n.get('translation',[0,0,0])
        M=M@L
        if 'mesh' in n:
            for p in d['meshes'][n['mesh']]['primitives']:
                A=p['attributes'];P=acc(A['POSITION'])@M[:3,:3].T+M[:3,3];N=acc(A['NORMAL'])@np.linalg.inv(M[:3,:3]);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
                out.append(dict(name=n.get('name',''),P=P,N=N,U=acc(A['TEXCOORD_0']) if 'TEXCOORD_0' in A else np.zeros((len(P),2)),I=acc(p['indices']).reshape(-1,3),m=p.get('material')))
        for c in n.get('children',[]):walk(c,M)
    for r in d['scenes'][d.get('scene',0)]['nodes']:walk(r,np.eye(4))
    def img(m,k='baseColorTexture'):
        t=d['materials'][m]['pbrMetallicRoughness'].get(k)
        if not t:return None
        v=d['bufferViews'][d['images'][d['textures'][t['index']]['source']]['bufferView']];return Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
    return d,out,img
