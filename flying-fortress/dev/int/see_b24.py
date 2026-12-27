# lukis model gltf (transform nod dikira): see.py nama paksi_atas
import json,sys,numpy as np
from PIL import Image,ImageDraw
def load(b):
    d=json.load(open(b+'/scene.gltf'));B=open(b+'/scene.bin','rb').read()
    def acc(i):
        a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];t={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];z=np.dtype(t).itemsize
        return np.ndarray((a['count'],n),t,B,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride') or n*z,z)).astype(float if t=='<f4' else int)
    out=[]
    def q2m(q):
        x,y,z,w=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    def walk(i,M,path):
        n=d['nodes'][i];L=np.eye(4)
        if 'matrix' in n:L=np.array(n['matrix']).reshape(4,4).T
        else:
            L[:3,:3]=q2m(n.get('rotation',[0,0,0,1]))*np.array(n.get('scale',[1,1,1]));L[:3,3]=n.get('translation',[0,0,0])
        M=M@L;nm=n.get('name','');p2=path+[nm]
        if 'mesh' in n:
            for p in d['meshes'][n['mesh']]['primitives']:
                A=p['attributes'];P=acc(A['POSITION'])@M[:3,:3].T+M[:3,3];N=acc(A['NORMAL'])@np.linalg.inv(M[:3,:3]) if 'NORMAL' in A else np.zeros_like(P);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
                I=acc(p['indices']).reshape(-1,3) if 'indices' in p else np.arange(len(P)).reshape(-1,3)
                if np.linalg.det(M[:3,:3])<0:I=I[:,::-1]
                out.append(dict(name='/'.join(p2[-3:]),P=P,N=N,U=acc(A['TEXCOORD_0']) if 'TEXCOORD_0' in A else np.zeros((len(P),2)),I=I,m=p.get('material')))
        for c in n.get('children',[]):walk(c,M,p2)
    for r in d['scenes'][d.get('scene',0)]['nodes']:walk(r,np.eye(4),[])
    return d,out
def tex(b,d,m):
    M=d['materials'][m] if m is not None else {};p=M.get('pbrMetallicRoughness',{});c=np.array(p.get('baseColorFactor',[1,1,1,1]));t=p.get('baseColorTexture');im=None
    if t:im=Image.open(b+'/'+d['images'][d['textures'][t['index']]['source']]['uri'])
    return M.get('name','?'),c,im,M.get('alphaMode')
if __name__=='__main__':
    import subprocess
    from ctypes import CDLL
    k=sys.argv[1];b='/home/claude/m5/'+k;d,O=load(b);C={}
    V=[];K=[]
    for o in O:
        if o['m'] not in C:
            n,c,im,al=tex(b,d,o['m']);C[o['m']]=(c,np.array(im.convert('RGB').resize((256,256)))/255. if im else None)
        c,im=C[o['m']];uv=o['U'][o['I']].mean(1)%1;col=(im[(uv[:,1]*255).astype(int),(uv[:,0]*255).astype(int)] if im is not None else np.ones((len(o['I']),3)))*c[:3];V.append(o['P'][o['I']]);K.append(col)
    V=np.concatenate(V);K=np.concatenate(K);lo,hi=V.reshape(-1,3).min(0),V.reshape(-1,3).max(0);ce=(lo+hi)/2;s=560/(hi-lo).max();print(k,'bbox',lo.round(2),hi.round(2),len(V))
    n=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]);n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
    if len(V)>250000:pass
    S=Image.new('RGB',(1200,640),(196,208,220));dr=ImageDraw.Draw(S)
    for (ry,rx),(ox,oy) in zip(((.7,.4),(.7+3.1416/2+1.2,-.35)),((300,320),(900,320))):
        cy,sy,cx,sx=np.cos(ry),np.sin(ry),np.cos(rx),np.sin(rx);R=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])
        Q=(V-ce)@R.T;N=n@R.T;f=N[:,2]>-.05;q=Q[f];l=np.clip(.35+.75*(N[f]@np.array([.3,.8,.5])),.2,1.1);col=(K[f]*l[:,None]).clip(0,1)*255
        for t in np.argsort(q[:,:,2].mean(1)):dr.polygon([(ox+p[0]*s,oy-p[1]*s) for p in q[t]],fill=tuple(int(x) for x in col[t]))
    S.save('/tmp/b_%s.png'%k)
