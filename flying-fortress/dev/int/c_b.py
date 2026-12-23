# kulit dalam (grid ikut rangka) + rangka + stringer
FR=.46;frames=np.arange(Z0,Z1+.01,(Z1-Z0)/round((Z1-Z0)/FR));SUB=3;SEC=8;ST2=2
for fi in range(len(frames)-1):
    zs=np.linspace(frames[fi],frames[fi+1],SUB+1);R,gg=prof(zs,.012)
    for s in range(TH//SEC):
        ks=np.arange(s*SEC,s*SEC+SEC+1,ST2);r=R[:,ks%TH];g2=gg[:,ks%TH];zz=np.repeat(zs[:,None],SEC//ST2+1,1);t=ks/TH*2*np.pi
        v=np.stack([np.sin(t)*r,.02+np.cos(t)*r,zz],-1).reshape(-1,3);nn=np.stack([-np.sin(t)*np.ones_like(r),-np.cos(t)*np.ones_like(r),0*r],-1).reshape(-1,3)
        uv=np.stack([np.repeat(np.linspace(0,1,SEC//ST2+1)[None],SUB+1,0),np.repeat(np.linspace(0,1,SUB+1)[:,None],SEC//ST2+1,1)],-1).reshape(-1,2);ff=[]
        for j in range(SUB):
            for i in range(SEC//ST2):
                p=j*(SEC//ST2+1)+i;q=[p,p+1,p+SEC//ST2+2,p+SEC//ST2+1]
                if g2.reshape(-1)[q].any():continue
                if np.ptp(r.reshape(-1)[q])>.22:continue
                ff+=[[q[0],q[2],q[1]],[q[0],q[3],q[2]]]
        if ff:
            tone=1-.06*rng.random();col=SKINC(zs[0])*tone;add(v,nn,uv,col,ff,SK[rng.integers(4)])
def ring(z,depth,wid,col,tile=PAINT):
    R,gg=prof([z],.012);R,gg=R[0],gg[0];R=np.minimum(R,np.minimum(np.roll(R,1),np.roll(R,-1))+.03);t=np.arange(TH)/TH*2*np.pi;e=np.stack([np.sin(t),np.cos(t),0*t],1);o=np.array([0,.02,z])
    for i in range(0,TH,2):
        j=(i+2)%TH
        if gg[i] or gg[j] or abs(R[i]-R[j])>.2:continue
        a,b=o+e[i]*R[i],o+e[j]*R[j];ai,bi=o+e[i]*(R[i]-depth),o+e[j]*(R[j]-depth);h=np.array([0,0,wid/2]);zc=np.array([0,0,1.])
        hole=1   # lubang pelepas jisim: gelapkan
        for sg in(1,-1):add([a+h*0+zc*sg*.0015,b+zc*sg*.0015,bi+zc*sg*.0015,ai+zc*sg*.0015],np.tile(zc*sg,(4,1)),[[0,0],[1,0],[1,1],[0,1]],col*hole,[[0,1,2],[0,2,3]] if sg<0 else [[0,2,1],[0,3,2]],tile)
        add([ai-h,ai+h,bi+h,bi-h],[-e[i],-e[i],-e[j],-e[j]],[[0,0],[1,0],[1,1],[0,1]],col*1.05,[[0,1,2],[0,2,3]],tile)
        add([ai+h,ai+h*.99+e[i]*.014,bi+h*.99+e[j]*.014,bi+h],np.tile(zc,(4,1)),[[0,0],[1,0],[1,1],[0,1]],col*.8,[[0,1,2],[0,2,3]],tile)
for fi,z in enumerate(frames):
    if fi and fi<len(frames)-1:ring(z,.032 if FAC=='us' and 1.7<z<3.2 else .075,.04,SKINC(z)*.93)
for k in range(2,TH,6):   # stringer hat-section
    if 40<k<56:continue
    zs=np.arange(Z0+.05,Z1-.05,.46);R,gg=prof(zs,.012);r=R[:,k];g=gg[:,[(k-1)%TH,k,(k+1)%TH]].any(1);t=k/TH*2*np.pi;e=np.array([np.sin(t),np.cos(t),0]);sd=np.array([np.cos(t),-np.sin(t),0])
    for i in range(len(zs)-1):
        if g[i] or g[i+1] or abs(r[i]-r[i+1])>.06:continue
        a=np.array([0,.02,zs[i]])+e*r[i];b=np.array([0,.02,zs[i+1]])+e*r[i+1];w,h=.013,.022
        q=[a-sd*w*1.5,b-sd*w*1.5,b-sd*w-e*h,a-sd*w-e*h,a+sd*w-e*h,b+sd*w-e*h,b+sd*w*1.5,a+sd*w*1.5]
        for m,nm in(((0,1,2,3),-sd),((3,2,5,4),-e),((4,5,6,7),sd)):add([q[x] for x in m],np.tile(nm,(4,1)),[[0,0],[1,0],[1,1],[0,1]],SKINC(zs[i])*.97,[[0,1,2],[0,2,3],[0,2,1],[0,3,2]][:2] if np.dot(np.cross(q[m[1]]-q[m[0]],q[m[2]]-q[m[0]]),nm)>0 else [[0,2,1],[0,3,2]],PLAIN)
# sekatan dengan pintu
def bulk(z,dw,dt,db,col):
    R,_=prof([z],.0);R=R[0];t=np.arange(TH)/TH*2*np.pi
    for sg in(1,-1):
        vs=[];
        for i in range(TH):
            e=np.array([np.sin(t[i]),np.cos(t[i])]);o=np.array([0,.02]);out=o+e*R[i]
            # titik pada bukaan pintu (segi empat bulat) sepanjang sinar
            hx,cy,hy=dw/2,(dt+db)/2,(dt-db)/2;L=1e9
            if abs(e[0])>1e-6:L=min(L,hx/abs(e[0]))
            if e[1]>1e-6:L=min(L,(dt-.02)/e[1])
            if e[1]<-1e-6:L=min(L,(.02-db)/-e[1])
            vs.append((o+e*min(L,R[i]),out))
        for i in range(0,TH,2):
            j=(i+2)%TH;a,b=vs[i],vs[j];S=3;vv=[];uv=[]
            for q in range(S+1):
                for w in(a,b):p=w[0]+(w[1]-w[0])*q/S;vv.append([p[0],p[1],z+sg*.012]);uv.append([(p[0]+1.3)%.65/.65*.9+.05,(p[1]+1.6)%.65/.65*.9+.05])
            ff=[]
            for q in range(S):p=q*2;f=[[p,p+1,p+3],[p,p+3,p+2]];ff+=f if sg<0 else [x[::-1] for x in f]
            vv=np.array(vv);nz=np.cross(vv[ff[0][1]]-vv[ff[0][0]],vv[ff[0][2]]-vv[ff[0][0]])[2]
            if nz*sg<0:ff=[x[::-1] for x in ff]
            add(vv,np.tile([0,0,sg],(len(vv),1)),uv,col,ff,PAINT)
    for x in(-1,1):box((x*(dw/2+.015),(dt+db)/2,z),(.03,dt-db,.06),col*.8)
    box((0,dt+.015,z),(dw+.06,.03,.06),col*.8)
    for x in np.arange(-.75,.8,.3):
        if abs(x)>dw/2+.08:box((x,-.05,z+.035),(.03,1.5,.04),col*.9)
