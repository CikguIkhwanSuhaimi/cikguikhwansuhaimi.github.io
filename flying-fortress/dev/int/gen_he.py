# dalaman He 111H: python3 gen_he.py [sinar]   (unit: m melintang/tegak; z dalam bingkai hull)
import numpy as np,sys
FAC='de';Z0,Z1=-5.3,4.9
REM=lambda C,n:np.zeros(len(C),bool)
def FIXR(zs,r,g):
    t=np.arange(96)/96*360;t=np.minimum(t,360-t);r=r.copy();g=g.copy()
    for k,z in enumerate(zs):
        for i in range(96):
            if 80<t[i]<=128 and r[k,i]>1.0 and z<-1.4:r[k,i]=.95+.0*z;g[k,i]=False      # pangkal sayap: panel sisi
            if t[i]>122 and z>-2.95 and z<.80:g[k,i]=True                 # bukaan gondola
            if t[i]<42 and -3.75<z<-2.2 and r[k,i]>1.2:g[k,i]=True                         # B-Stand
    return r,g
exec(open('c_a.py').read())
RL=np.array([.215,.235,.175]);SKINC=lambda z:RL*1.12
RLD=RL*.8;BK=np.array([.02,.02,.022]);BLU=np.array([.10,.20,.30]);LTH=np.array([.10,.055,.03])
exec(open('c_b.py').read())
bulk(-5.22,.46,.62,-.86,RL);bulk(-3.72,.46,.66,-.86,RL);bulk(3.55,.42,.40,-.56,RL)
# ---- bay bom: 8 sel ESAC, bom SC 250 digantung tegak, lorong tengah
for s in(-1,1):
    for k,z in enumerate(np.linspace(-4.98,-3.96,4)):
        x=s*.56;w=.33
        for a,b_ in((-1,-1),(1,-1),(-1,1),(1,1)):cyl((x+a*w/2*1.02,-.86,z+b_*.155),(x+a*w/2*1.02,.62,z+b_*.155),.012,RLD,PLAIN,6)
        for y in(-.84,-.35,.12,.60):
            for a in(-1,1):box((x+a*w/2,y,z),(.014,.055,.31),RL,PAINT)
            for b_ in(-1,1):box((x,y,z+b_*.155),(w,.055,.014),RL,PAINT)
        box((x,.68,z),(.22,.07,.2),BK*2,PAINT);cyl((x,.56,z),(x,.66,z),.016,ST,PLAIN,6)
        box((s*.385,.34,z),(.012,.10,.12),np.array([.6,.56,.4]),WHITE)
grp=1
def sc250(c):
    o=np.array([.27,.29,.24]);r=.148;pr=[(-.52,1e-4),(-.50,.35),(-.44,.70),(-.33,.94),(-.20,1),(.18,1),(.30,.86),(.40,.58),(.47,.36)];L=1.12
    lathe(c,(0,1,0),[(a*L,b*r) for a,b in pr],o,PAINT,14,[o]*6+[np.array([.62,.47,.06])]*2+[o])   # hidung ke bawah, jalur kuning di kon ekor
    for q in range(4):R=rot('y',np.pi/4+q*np.pi/2);box(np.array([c[0],c[1]+L*.43,c[2]])+R@np.array([r*.60,0,0]),(r*.8,L*.18,.006),o*.9,PAINT,R)
    lathe((c[0],c[1]+L*.49,c[2]),(0,1,0),[(0,r*.96),(.05,r*.96)],o*.9,PLAIN,14)
    for q in(-1,1):box((c[0]+q*(r+.008),c[1]+.02,c[2]),(.02,.05,.05),ST)
for s in(-1,1):
    for z in np.linspace(-4.98,-3.96,4):sc250((s*.56,-.16,z))
grp=0
box((0,-.84,-4.47),(.44,.03,1.44),RL*.9,PAINT)
for s in(-1,1):tube([(s*.27,.30,-5.18),(s*.27,.30,-3.76)],.012,BK*3,6);tube([(s*.18,.80,-5.2),(s*.18,.82,-4.4),(s*.18,.80,-3.7)],.022,(YE if s>0 else BLU)*.8,6)
# ---- ruang belakang: lantai, gondola, kerusi B-Stand
FY=-.74
for a,b_ in((-3.70,-3.2),(-3.2,-2.72)):quad((-.52,FY,b_),(.52,FY,b_),(.52,FY,a),(-.52,FY,a),RL*.8,PAINT,.3)
zz=np.linspace(-2.72,.62,8)
for a,b_ in zip(zz[:-1],zz[1:]):   # lantai kiri/kanan lubang gondola; papan pijak penembak sisi lebih lebar
    for s in(-1,1):
        x0=.21 if -1.75<(a+b_)/2<-.1 else .47;x1=.74;p,q=sorted((s*x0,s*x1));quad((p,FY,b_),(q,FY,b_),(q,FY,a),(p,FY,a),RL*.8,PAINT,.3);quad((p,FY-.025,a),(q,FY-.025,a),(q,FY-.025,b_),(p,FY-.025,b_),RLD,PAINT,.3);box((s*x0,FY-.02,(a+b_)/2),(.03,.07,b_-a),RLD,PAINT)
zz=np.linspace(.62,3.5,7)
for a,b_ in zip(zz[:-1],zz[1:]):
    y0,y1=np.interp([a,b_],[.62,3.5],[-.74,-.58]);w0,w1=np.interp([a,b_],[.62,3.5],[.40,.30]);quad((-w1,y1,b_),(w1,y1,b_),(w0,y0,a),(-w0,y0,a),WD*.7,WOOD,.3)
# tikar berkapas dalam gondola (penembak C-Stand meniarap)
for k in range(9):
    z=-2.35+k*.21;box((0,-1.235,z),(.50,.075,.195),np.array([.23,.15,.08]),CANV)
box((0,-1.16,-.42),(.34,.09,.20),np.array([.23,.15,.08]),CANV)
box((0,FY+.006,-1.95),(.98,.032,.30),WD*.7,WOOD)   # papan lintang di atas bukaan gondola
# kerusi gantung B-Stand
for s in(-1,1):tube([(s*.23,.86,-2.89),(s*.20,.52,-2.89)],.008,CV,5)
box((0,.47,-2.87),(.42,.05,.30),LTH*1.6,CANV);box((0,.435,-2.87),(.44,.02,.32),RLD);tube([(-.23,.86,-2.45),(-.20,.13,-2.22),(.20,.13,-2.22),(.23,.86,-2.45)],.008,CV,5);box((0,.12,-2.22),(.44,.03,.10),RLD)
lathe((0,.88,-2.97),(0,1,0),[(0,.50),(.035,.50),(.035,.46),(0,.46)],RLD,PAINT,24)
# radio FuG 10 di sekatan depan, sebelah kanan dan kiri
c8=[RL*.62,BK*2.4]
for r_,y in enumerate((-.42,-.14,.14)):
    for k,x in enumerate((-.62,-.42)):box((x,y,-3.54),(.19,.26,.26),c8[(r_+k)%2],PAINT,front=(0,DIAL2 if (r_+k)%2 else DIAL))
    for k,x in enumerate((.42,.62)):box((x,y,-3.54),(.19,.26,.26),c8[(r_+k+1)%2],PAINT,front=(0,DIAL if (r_+k)%2 else DIAL2))
for s in(-1,1):box((s*.52,-.60,-3.52),(.44,.04,.32),RLD);box((s*.52,.29,-3.52),(.44,.03,.32),RLD)
box((-.62,-.30,-3.05),(.30,.03,.46),RL*.9);box((-.60,-.275,-3.02),(.16,.03,.10),BK*2);box((-.60,-.25,-2.99),(.02,.012,.09),BR,PLAIN);box((-.62,-.283,-3.18),(.19,.004,.15),np.array([.8,.78,.68]),WHITE)
# dram MG 15 (pelana) dalam rak
def xw(z,y):
    x=.8
    for _ in range(4):r=prof([z])[0][0];k=int(round(np.arctan2(x,y-.02)/(2*np.pi)*96))%96;x=np.sqrt(max(.01,r[k]**2-(y-.02)**2))
    return min(float(x),.90)
def drum(c,R=np.eye(3)):
    for q in(-1,1):lathe(np.array(c)+R@np.array([0,0,q*.046]),R@np.array([0,0,q*1.]),[(-.036,.045),(-.036,.066),(.030,.066),(.036,.050),(.036,1e-3)],BK*2.2,PAINT,12)
    box(np.array(c)+R@np.array([0,.035,0]),(.05,.035,.09),BK*2.6,PAINT,R)
for s in(-1,1):
    for z in(.35,.62,.89,1.16):
        for y in(-.12,.10):
            x=xw(z,y)-.10;drum((s*x,y,z),rot('y',np.pi/2))
    for y in(-.20,.02,.24):box((s*.67,y,.755),(.13,.014,1.12),RLD,PAINT)
    for z in(.20,1.31):box((s*.66,.02,z),(.12,.46,.014),RLD,PAINT)
    for z in(-1.75,-1.45):
        for y in(.05,-.18):drum((s*(xw(z,y)-.10),y,z),rot('y',np.pi/2))
    xr=xw(-1.6,-.12)-.09;box((s*xr,-.255,-1.6),(.17,.014,.7),RLD,PAINT);box((s*xr,-.025,-1.6),(.17,.014,.7),RLD,PAINT)
# oksigen: botol sfera biru, pengatur, hos
for z in(1.7,2.0,2.3):
    for s in(-1,1):
        x=float(prof([z])[0][0][24])-.15;c=np.array([s*x,-.22,z]);lathe(c-np.array([0,.12,0]),(0,1,0),[(0,1e-3),(.018,.062),(.06,.103),(.12,.12),(.18,.103),(.222,.062),(.24,1e-3)],BLU,PAINT,14);lathe(c-np.array([0,.012,0]),(0,1,0),[(0,.124),(.024,.124)],ST,PLAIN,14)
for s in(-1,1):
    box((s*.84,.24,-.10),(.05,.15,.13),BK*2.4,PAINT,front=(3 if s>0 else 2,DIAL));tube([(s*.81,.16,-.10),(s*.74,.0,-.16),(s*.76,-.14,-.22)],.013,BK*3,6)
    tube([(s*.62,.70,-3.6),(s*.62,.70,-1),(s*.60,.66,1),(s*.50,.52,3.5)],.012,BK*3,6);tube([(s*.66,.64,-3.6),(s*.66,.64,-1),(s*.63,.60,1),(s*.53,.47,3.5)],.009,YE*.7,5)
    tube([(s*.13,.86,-2.1),(s*.13,.84,1),(s*.12,.64,3.5)],.004,ST*1.3,5)
    box((s*.86,-.02,-.77),(.05,.05,.62),RLD);cyl((s*.80,0,-.77),(s*.80,.10,-.77),.02,BK*3,PLAIN,8)
for z in(-1.6,.6,2.4):box((0,float(np.interp(z,[-2.1,3.5],[.875,.655])),z),(.34,.02,.03),RLD,PLAIN)
# peti kecemasan (merah-putih), pemadam, payung, peti bot getah
box((-.70,.30,2.45),(.10,.20,.28),np.array([.55,.53,.48]),PAINT);box((-.645,.30,2.45),(.004,.12,.035),np.array([.5,.04,.04]),WHITE);box((-.645,.30,2.45),(.0045,.035,.12),np.array([.5,.04,.04]),WHITE)
lathe((.62,-.52,1.55),(0,1,0),[(0,1e-4),(.002,.05),(.26,.05),(.30,.026),(.35,.024),(.352,1e-4)],np.array([.45,.05,.035]),PAINT,12)
for s,z in((-1,2.9),(1,2.75)):box((s*.50,-.36,z),(.20,.32,.30),CV*1.1,CANV)
box((0,-.40,3.28),(.50,.30,.34),np.array([.42,.34,.10]),CANV);
for x in(-.15,.15):box((x,-.40,3.28),(.035,.31,.35),CV*.6,CANV)
for z in(-1.0,1.9):lathe((0,float(np.interp(z,[-2.1,3.5],[.93,.70])),z),(0,-1,0),[(0,.05),(.02,.05),(.05,.035),(.06,1e-3)],np.array([1.2,1.1,.9]),WHITE,12)
BZ=22.66/24.06;_n0=len(V)
exec(open('c_de2.py').read())
for _q in range(_n0,len(V)):V[_q][:,2]/=BZ
import crew;crew.Q[0]=.03
OCC=[]
def occ(parts,at,sc,yaw=0):
    c,q=np.cos(yaw),np.sin(yaw);R=np.array([[c,0,q],[0,1,0],[-q,0,c]])
    for v,f,k in parts:OCC.append(trimesh.Trimesh(v@R.T*sc+np.array(at),f,process=False))
occ(crew.gunner(-1,True),(-.19,-.73,-.8),.84);occ(crew.gunner(1,True),(.19,-.73,-.8),.84)
LAMP=[((0,.80,-1.0),(1.0,.78,.5),.035),((0,.60,1.9),(1,.78,.5),.035),((0,.72,-4.5),(1,.84,.6),.09),((-.35,.55,-3.2),(1,.80,.52),.03)]
LIMO=.022
def LIMFIX(l):   # sekitar gondola: had ikut fiuslaj bulat, bukan dinding gondola
    p0,p1=prof([-2.95],.0)[0][0],prof([.95],.0)[0][0];a=np.mod(np.arctan2(np.abs(V[:,0]),V[:,1]-.02),2*np.pi)/(2*np.pi)*TH;k=a.astype(int)%TH;t=np.clip((V[:,2]+2.95)/3.9,0,1);r=np.minimum(p0[k],.99)*(1-t)+np.minimum(p1[k],.99)*t-.03
    m=(a>TH*.30)&(V[:,2]>-2.95)&(V[:,2]<.8)&(np.abs(V[:,0])>.455);return np.where(m,np.minimum(l,r),l)
IP=np.array(d['ip']).reshape(-1,3);II=np.array(d['ii']).reshape(-1,3)   # HE.int: buang kulit polos lama di belakang kokpit, kekalkan gondola dan cincin B-Stand
_,iv=np.unique(np.round(IP,3),axis=0,return_inverse=True);iv=iv.ravel();import scipy.sparse as sp;from scipy.sparse.csgraph import connected_components as cc_
W_=iv[II];nn_=iv.max()+1;lab=cc_(sp.coo_matrix((np.ones(len(W_)*2),(np.r_[W_[:,0],W_[:,1]],np.r_[W_[:,1],W_[:,2]])),shape=(nn_,nn_)),directed=False)[1][W_[:,0]]
CI=IP[II].mean(1);REMI=[]
for l in np.unique(lab):
    m=lab==l;zz_=IP[II[m]].reshape(-1,3);lo,hi=zz_.min(0),zz_.max(0)
    if lo[2]<-8 and hi[2]>-2.5:REMI+=list(np.nonzero(m&(CI[:,2]>-5.2))[0]);print('buang HE.int',l,m.sum(),(m&(CI[:,2]>-5.2)).sum())
exec(open('c_bake.py').read())
