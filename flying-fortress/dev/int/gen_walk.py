# kru bertulang (berjalan/duduk/meniarap): satu badan neutral + berat tulang. Jalankan selepas gen_crew.py, kemudian split_crew.py
import json,base64,numpy as np,crew
src=open('gen_crew.py').read();exec(src[:src.index('out={};tot=0')])
A=np.array
J=dict(pel=[0,.93,.02],che=[0,1.25,0],nek=[0,1.44,-.015],hed=[0,1.565,-.04],yaw=0.,pit=-.05,sh=[[-.185,1.35,0],[.185,1.35,0]],el=[[-.305,1.09,.0],[.305,1.09,.0]],ha=[[-.375,.84,-.05],[.375,.84,-.05]],hi=[[-.095,.90,.02],[.095,.90,.02]],kn=[[-.115,.50,.0],[.115,.50,.0]],an=[[-.12,.105,.03],[.12,.105,.03]],toe=[[-.14,0,-.99],[.14,0,-.99]])
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def seg(P,a,b):ab=b-a;t=np.clip(((P-a)@ab)/(ab@ab),0,1);return np.linalg.norm(P-a-t[:,None]*ab,axis=1)
j={k:(A(v,float) if not isinstance(v,float) else v) for k,v in J.items()}
def W(P,k):
    w=np.zeros((len(P),13));n=len(P)
    if k==0:
        dT=np.minimum(seg(P,j['pel'],j['che'])-.165,seg(P,j['che'],j['nek'])-.10);y=ss(P[:,1],1.0,1.16);ar=np.zeros(n)
        for s in(0,1):
            e,h,q=j['sh'][s],j['el'][s],j['ha'][s];dA=np.minimum(seg(P,e,h),seg(P,h,q))-.07;a=ss(dT-dA,-.035,.045)*(P[:,0]*(s*2-1)>.08);u=(h-e)/np.linalg.norm(h-e);b=ss((P-h)@u,-.055,.055);w[:,3+2*s]=a*(1-b);w[:,4+2*s]=a*b;ar+=a
        w[:,0]=(1-ar)*(1-y);w[:,1]=(1-ar)*y
    elif k==1:
        r=ss(P[:,0],-.018,.018);g=1-ss(P[:,1],.80,.955);b=1-ss(P[:,1],.43,.57)
        for s,f in((0,1-r),(1,r)):w[:,7+2*s]=f*g*(1-b);w[:,8+2*s]=f*g*b
        w[:,0]=1-g
    elif k==2:w[:,0]=.75;w[:,1]=.25
    elif k==3:w[:,1]=.8;w[:,2]=.2
    elif k in(4,6):w[:,4 if k==4 else 6]=1
    elif k in(5,7):
        s=0 if k==5 else 1;b=1-ss(P[:,1],.11,.20);w[:,8+2*s]=1-b;w[:,11+s]=b
    elif k in(16+0,) :w[:,2]=1
    elif k==17:b=ss(P[:,1],1.20,1.46);w[:,2]=b;w[:,1]=1-b
    elif k<17:w[:,2]=1
    else:
        y=ss(P[:,1],1.0,1.16);w[:,0]=1-y;w[:,1]=y
    return w
C=json.load(open('crewgeo.json'))
for fac in('us','de'):
    crew.Q[0]=.19;crew.rg=np.random.default_rng(3);p=crew.figure(J,vest=True,mask=True,de=fac=='de');print(len(p),[len(q[0]) for q in p])
    g,n=pack(p);w=np.vstack([W(q[0],k) for k,q in enumerate(p)]);o=np.argsort(-w,1)[:,:3];v=np.take_along_axis(w,o,1);v/=v.sum(1)[:,None]
    b=lambda a:base64.b64encode(a.tobytes()).decode();g['s']=b(np.hstack([o,np.round(v[:,1:]*255)]).astype('u1'));C[fac+'_walk_h']=g;print(fac,n)
json.dump(C,open('crewgeo.json','w'),separators=(',',':'))
# badan pandangan pertama (tanpa kepala, kolar, hos): lebih halus sebab dekat dengan mata
C=json.load(open('crewgeo.json'))
_tor=crew.tor
for fac in('us','de'):
    crew.Q[0]=.62;crew.rg=np.random.default_rng(3);_m=crew.mesh
    crew.mesh=lambda fn,lo,hi,*r:_m((lambda P:np.maximum(fn(P),P[...,1]-1.365)) if abs(A(lo)[1]-(1.25-.33))<1e-6 else fn,lo,hi,*r)   # gelung leher baju pelampung dipotong rata
    p=crew.figure(J,vest=True,mask=False,de=fac=='de');crew.mesh=_m
    keep=[k for k in range(len(p)) if k<3 or 4<=k<=7 or k>=len(p)-2]
    # hang = 16 baju pelampung, 17 abah (tiada topeng: indeks beralih 2)
    q=[p[k] for k in keep]
    g,n=pack(q);w=np.vstack([W(a[0],k if k<8 else 18) for k,a in zip(keep,q)]);o=np.argsort(-w,1)[:,:3];vv=np.take_along_axis(w,o,1);vv/=vv.sum(1)[:,None]
    b=lambda a:base64.b64encode(a.tobytes()).decode();g['s']=b(np.hstack([o,np.round(vv[:,1:]*255)]).astype('u1'));C[fac+'_pov_h']=g;print('pov',fac,n,len(p),keep)
json.dump(C,open('crewgeo.json','w'),separators=(',',':'))
