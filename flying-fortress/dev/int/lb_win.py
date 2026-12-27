# potong tingkap tepat pada kulit dalam B-24 dan pasang bingkai; WALL = kedudukan dinding pada tinggi y
def winclip():
    global nv
    of=0;nn_=0
    for j in range(len(V)):
        n0=len(V[j]);f=F_[j]-of;hit=False
        for x0,y0,y1,z0,z1 in WINC:
            v=V[j];Z=z0/BZ,z1/BZ
            if not len(v) or not((np.abs(v[:,0]).max()>x0)&(v[:,1].max()>y0)&(v[:,1].min()<y1)&(v[:,2].max()>Z[0])&(v[:,2].min()<Z[1])):continue
            A=np.hstack([V[j],N[j],U[j],K[j]])[f];out=[]
            for T in A:
                if np.abs(T[:,0]).min()<x0:out.append(T);continue
                w=[p for p in T];parts=[]
                for ax,at,sg in((1,y0,-1),(1,y1,1),(2,Z[0],-1),(2,Z[1],1)):
                    d=[sg*(p[ax]-at) for p in w];kp=[];cn=[]
                    for i in range(len(w)):
                        q=(i+1)%len(w);(kp if d[i]>0 else cn).append(w[i])
                        if (d[i]>0)!=(d[q]>0):m=w[i]+(w[q]-w[i])*(d[i]/(d[i]-d[q]));kp.append(m);cn.append(m)
                    for i in range(2,len(kp)):parts.append(np.array([kp[0],kp[i-1],kp[i]]))
                    w=cn
                    if len(w)<3:break
                out+=[T] if len(w)<3 else parts
            q=np.array(out).reshape(-1,11);V[j]=q[:,:3];N[j]=q[:,3:6];U[j]=q[:,6:8];K[j]=q[:,8:];f=np.arange(len(q)).reshape(-1,3);hit=True
        g0=G[j][0] if len(G[j]) else 0;F_[j]=f+nn_;G[j]=np.full(len(f),g0);of+=n0;nn_+=len(V[j])
    nv=nn_
winclip()
def WALL(x,y,z,off):
    R=prof([z])[0][0];s=np.sign(x);a=1.0
    for _ in range(12):
        th=np.arctan2(a,y-.02);k=th/(2*np.pi)*96;k0=int(k);rr=R[k0%96]*(1-k+k0)+R[(k0+1)%96]*(k-k0);a=np.sqrt(max(.01,rr*rr-(y-.02)**2))
    return s*(a-off)
for x0,y0,y1,z0,z1 in WINC:
    c_=AL*.85 if -2<z0<7 else GR*.9
    for s in(-1,1):
        for y in(y0,y1):tube([(WALL(s,y,z/BZ,.012),y,z/BZ) for z in np.linspace(z0,z1,5)],.016,c_,8,PAINT)
        for z in(z0,z1):tube([(WALL(s,y,z/BZ,.012),y,z/BZ) for y in np.linspace(y0,y1,6)],.016,c_,8,PAINT)
