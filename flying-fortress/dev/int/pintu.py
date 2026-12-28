# pintu roda P-38 tertutup: kepingan melengkung menyambung keratan depan dan belakang lubang roda (dipanggil selepas p38geo.py)
import json,base64,numpy as np,trimesh
F='/home/claude/kubu/p38geo.json';d=json.load(open(F));M=d['meshes'];dec=lambda s,t:np.frombuffer(base64.b64decode(s),t)
p=M['body']['prims'][0];V=dec(p['pos'],'<f4').reshape(-1,3).astype(float);U=dec(p['uv'],'<f4').reshape(-1,2);I=dec(p['idx'],'<u4').reshape(-1,3);m=trimesh.Trimesh(V,I,process=False)
def ray(x,z):
    L,_,_=m.ray.intersects_location([[x,-3.,z]],[[0,1.,0]],multiple_hits=False);return L[0,1] if len(L) else None
def bot(cx,z):return ray(cx,z)
def hole(cx,z0,z1,lim):   # hujung sebenar lubang
    a=None;b=None
    for z in np.arange(z0,z1,-.02):
        y=ray(cx+.01,z)
        if y is None or y>lim:
            a=z if a is None else a;b=z
    return a,b
grey=U[np.argmin(np.linalg.norm(V-[2.45,-.74,2.6],axis=1))]
def door(cx,a,b,xe):
    a+=.03;b-=.03;n=14;k=13;ya,yb=ray(cx+.01,a),ray(cx+.01,b);P=[];Q=[]
    for j in range(n):
        z=a+(b-a)*j/(n-1);w=xe(z);E=[]
        for s in(-1,1):
            y=None
            for dx in(.0,.01,.02,.03,.045,.06):
                q=ray(cx+s*(w+dx),z)
                if q is not None and q<.1:y=q;w0=w+dx;break
            E.append((s*(w0 if y is not None else w-.03),y if y is not None else -.02))
        by=ya+(yb-ya)*j/(n-1);row=[]
        for i in range(k):
            t=-1+2*i/(k-1);s=0 if t<0 else 1;ex,ey=E[s];th=abs(t)*np.arccos(.0+.18);x=ex*np.sin(th)/np.sin(np.arccos(.18));c=1-np.cos(th);c/=1-.18
            row.append([cx+x,by+(ey-by)*c-.004,z])
        P.append(row)
    P=np.array(P);du=np.gradient(P,axis=1);dv=np.gradient(P,axis=0);N=np.cross(du,dv);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-9
    if N[n//2,k//2,1]>0:N=-N
    T=[]
    for j in range(n-1):
        for i in range(k-1):
            q=j*k+i;T+=[[q,q+1,q+k],[q+1,q+k+1,q+k]]
    P=P.reshape(-1,3);N=N.reshape(-1,3);T=np.array(T);f=T[len(T)//2]
    if np.dot(np.cross(P[f[1]]-P[f[0]],P[f[2]]-P[f[0]]),N[f[0]])<0:T=T[:,::-1]
    return P,N,T,(a,b)
R=[]
for cx in(-2.4,2.4):
    a,b=hole(cx,2.2,-1.4,-.15 if False else -.12);print(cx,a,b);R.append((cx,)+door(cx,a,b,lambda z:.375 if z>-.2 else .375-(-.2-z)*.03))
a,b=hole(0,4.6,1.8,-.5);print(0,a,b);R.append((0,)+door(0,a,b,lambda z:.20))
def app(pr,A):
    P,N,Q,T=A;v=dec(pr['pos'],'<f4').reshape(-1,3);n=dec(pr['nrm'],'<f4').reshape(-1,3);u=dec(pr['uv'],'<f4').reshape(-1,2);i=dec(pr['idx'],'<u4');e=lambda a,t:base64.b64encode(np.asarray(a,t).tobytes()).decode()
    pr['pos']=e(np.r_[v,P],'<f4');pr['nrm']=e(np.r_[n,N],'<f4');pr['uv']=e(np.r_[u,Q],'<f4');pr['idx']=e(np.r_[i,T.reshape(-1)+len(v)],'<u4')
for cx,P,N,T,ab in R:
    Q=np.repeat(grey[None],len(P),0)
    for k in('body','body_lo'):app(M[k]['prims'][0],(P,N,Q,T))
    # garis rapat dua daun pintu
    c=P.reshape(-1,13,3)[:,6];w=.007;S=[];
    for q in c:S+=[[q[0]-w,q[1]-.004,q[2]],[q[0]+w,q[1]-.004,q[2]]]
    t=[]
    for j in range(len(c)-1):q=2*j;t+=[[q,q+2,q+1],[q+1,q+2,q+3],[q,q+1,q+2],[q+1,q+3,q+2]]
    app(M['body']['prims'][1],(np.array(S),np.tile([0,-1.,0],(len(S),1)),np.zeros((len(S),2)),np.array(t)))
json.dump(d,open(F,'w'));print('pintu ok')
