# haiwan hutan Borneo. Dibina sendiri sebagai medan jarak (kon bulat bercantum lembut) -> marching cubes -> diringkaskan (meshopt) -> tulang, pemberat, warna, bulu
#   a_* dalam rakyat.json : beruang matahari, kera ekor panjang, orang utan, buaya, enggang badak. Dua LOD (…, …0).
#   a_tedung : "Snake Cobra (Head Up) Animated", Kim.David.Hauser, CC BY 4.0; badannya diluruskan ikut tulang supaya boleh menjalar ikut laluan (hw_tedung.png)
# jalankan SELEPAS gen_barang.py ; kemudian pack.py
import json,base64,subprocess,sys,numpy as np
from skimage.measure import marching_cubes
sys.path.insert(0,'/home/claude/int');sys.path.insert(0,'/tmp')
K='/home/claude/kubu/';bn=lambda x:base64.b64encode(x.tobytes()).decode();R=np.random.default_rng(7)
def nz(P,f,s=0):   # hingar nilai 3D
    q=P*f+s;i=np.floor(q).astype(int);u=q-i;u=u*u*(3-2*u);r=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):
                h=np.sin((i[:,0]+a)*127.1+(i[:,1]+b)*311.7+(i[:,2]+c)*74.7)*43758.5453;h-=np.floor(h);r=r+h*(u[:,0] if a else 1-u[:,0])*(u[:,1] if b else 1-u[:,1])*(u[:,2] if c else 1-u[:,2])
    return r
def fbm(P,f,s=0):return nz(P,f,s)*.6+nz(P,f*2.1,s+9)*.28+nz(P,f*4.3,s+17)*.12
mx=np.array([-1,1,1.])
def mir(B,S):
    b=[];s=[]
    for q in B:
        if q[0].endswith('L'):b+= [q,[q[0][:-1]+'R',q[1][:-1]+'R' if q[1].endswith('L') else q[1],*(np.array(q[2:5])*mx)]]
        else:b.append(q)
    for q in S:
        s.append(q)
        if q[0].endswith('L') or q[1][0]!=0 :
            t=dict(q[5]) if len(q)>5 else {};s.append([q[0][:-1]+'R' if q[0].endswith('L') else q[0],tuple(np.array(q[1])*mx),tuple(np.array(q[2])*mx),q[3],q[4],t])
    return b,s
def dist(P,q):
    a=np.array(q[1],float);b=np.array(q[2],float);o=q[5] if len(q)>5 else {};sx=np.array([o.get('sx',1),o.get('sy',1),1.]);A=a/sx;d=(b-a)/sx;L=d@d;Q=P/sx-A;t=np.clip((Q@d)/L,0,1) if L>1e-9 else np.zeros(len(P));return (np.linalg.norm(Q-t[:,None]*d,axis=1)-(q[3]+(q[4]-q[3])*t))*min(1,sx.min())
def field(P,S,k):
    D=None
    for q in S:
        d=dist(P,q);kk=(q[5] if len(q)>5 else {}).get('k',k)
        if D is None:D=d;continue
        h=np.maximum(kk-np.abs(D-d),0)/kk;D=np.minimum(D,d)-h*h*kk*.25
    return D
JOB=[];DAT={}
def cone(a,b,r,c,bone,n=4):   # taring, kuku, sisik tajam
    a=np.array(a,float);b=np.array(b,float);d=b-a;d/=np.linalg.norm(d);u=np.cross(d,[.3,.9,.2]);u/=np.linalg.norm(u);v=np.cross(d,u);P=[];N=[];
    for i in range(n):
        w=u*np.cos(i/n*6.283)+v*np.sin(i/n*6.283);P.append(a+w*r);N.append(w)
    P.append(b);N.append(d);I=[[i,(i+1)%n,n] for i in range(n)];return P,N,I,[c]*(n+1),[bone]*(n+1)
def ball(c,r,col,bone,n=6):
    P=[];I=[];C=[]
    for i in range(n+1):
        for j in range(n*2):
            t=i/n*np.pi;p=j/n*np.pi;P.append([np.sin(t)*np.cos(p),np.cos(t),np.sin(t)*np.sin(p)])
    for i in range(n):
        for j in range(n*2):
            a=i*n*2+j;b=i*n*2+(j+1)%(n*2);I+=[[a,b,a+n*2],[b,b+n*2,a+n*2]]
    P=np.array(P);return P*r+np.array(c),P,I,[col]*len(P),[bone]*len(P)
def build(name,B,S,h,k,col,tri,extra=(),tuft=None,sig=.03,tex=0):
    B,S=mir(B,S);nm=[q[0] for q in B];BP=np.array([q[2:5] for q in B],float);lo=np.min([np.minimum(q[1],q[2])-np.max(q[3:5])*1.8 for q in S],0)-.02;hi=np.max([np.maximum(q[1],q[2])+np.max(q[3:5])*1.8 for q in S],0)+.02
    n=np.ceil((hi-lo)/h).astype(int)+1;G=np.stack(np.meshgrid(*[lo[i]+np.arange(n[i])*h for i in range(3)],indexing='ij'),-1).reshape(-1,3);V=field(G,S,k).reshape(n)
    P,I,_,_=marching_cubes(V,0,spacing=(h,)*3);P=P+lo;e=h*.6;N=np.stack([field(P+np.eye(3)[i]*e,S,k)-field(P-np.eye(3)[i]*e,S,k) for i in range(3)],1);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    f=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);
    if (f*N[I[:,0]]).sum()<0:I=I[:,::-1]
    # oklusi: medan jarak sepanjang normal
    ao=np.zeros(len(P))
    for t in(1,2,4):q=h*3*t;ao+=np.clip(field(P+N*q,S,k)/q,0,1)/3
    BD=np.full((len(P),len(B)),9.)
    for q in S:j=nm.index(q[0]);BD[:,j]=np.minimum(BD[:,j],dist(P,q))
    W=np.exp(-(BD-BD.min(1)[:,None])/sig);W[BD>8]=0;C=col(P,N,{b:BD[:,j] for j,b in enumerate(nm)})*(.45+.55*ao)[:,None]
    DAT[name]=dict(B=B,nm=nm,BP=BP,P=P,N=N,I=I,C=C,W=W,extra=extra,tuft=tuft,tri=tri);JOB.append(dict(p=P.ravel().tolist(),n=N.ravel().tolist(),u=np.zeros(len(P)*2).tolist(),i=I.ravel().tolist(),wn=.30,wu=0,out=[[name+str(i),t,.03] for i,t in enumerate(tri)]));print(name,'mc',len(I))
def pack(name,lod,I0):
    D=DAT[name];nm=D['nm'];a,b=np.unique(np.array(I0).reshape(-1,3),return_inverse=True);b=b.reshape(-1,3);P=[D['P'][a]];N=[D['N'][a]];C=[D['C'][a]];W=[D['W'][a]];I=[b];o=len(a)
    def one(bs):
        w=np.zeros((len(bs),len(nm)));w[np.arange(len(bs)),[nm.index(q) for q in bs]]=1;return w
    for q in D['extra']:
        if lod and q[5:]and q[5]:continue
        P.append(np.array(q[0]));N.append(np.array(q[1]));I.append(np.array(q[2])+o);C.append(np.array(q[3],float));W.append(q[4] if isinstance(q[4],np.ndarray) else one(q[4]));o+=len(q[0])
    if D['tuft']:   # jambak bulu: segi tiga nipis ikut arah bulu
        n,ln,wd,flow,mask=D['tuft'];n=n if not lod else n//4;ln_=ln*(1 if not lod else 1.3);wd_=wd*(1 if not lod else 2.);p0=D['P'][a];n0=D['N'][a];T=p0[b];ar=np.linalg.norm(np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]),axis=1);m=mask(T.mean(1));pr=ar*m;pr/=pr.sum();f=R.choice(len(b),n,p=pr);u=R.random((n,2));u=np.where((u.sum(1)>1)[:,None],1-u,u);w=np.c_[1-u.sum(1),u];mixf=lambda A:(A[b[f]]*w[...,None]).sum(1)
        p=mixf(p0);nn=mixf(n0);nn/=np.linalg.norm(nn,axis=1)[:,None];c=mixf(D['C'][a]);ww=mixf(D['W'][a]);d=flow(p)+R.normal(0,.22,(n,3));d-=(d*nn).sum(1)[:,None]*nn;d/=np.linalg.norm(d,axis=1)[:,None]+1e-9;s=np.cross(nn,d);L=(ln_(p) if callable(ln_) else ln_)*(.6+.8*R.random(n));tip=p+d*L[:,None]+nn*(L*.16)[:,None];base=p-nn*.004
        Q=np.stack([base-s*wd_/2,base+s*wd_/2,tip],1).reshape(-1,3);P.append(Q);N.append(np.repeat(nn,3,0));g=(.80+.45*R.random(n))[:,None];C.append(np.stack([c*.78*g,c*.78*g,c*1.22*g],1).reshape(-1,3));W.append(np.repeat(ww,3,0));I.append(np.arange(n*3).reshape(-1,3)+o);o+=n*3
    P,N,C,W,I=map(np.concatenate,(P,N,C,W,I));N/=np.linalg.norm(N,axis=1)[:,None]+1e-9;j=np.argsort(-W,1)[:,:3];w=np.take_along_axis(W,j,1);w/=w.sum(1)[:,None];s=np.zeros((len(P),5),'u1');s[:,:3]=j;s[:,3]=np.round(w[:,1]*255);s[:,4]=np.round(w[:,2]*255);assert np.abs(P).max()*8000<32767,name
    r=dict(p=bn(np.round(P*8000).astype('<i2')),n=bn(np.round(N*127).astype('i1')),c=bn(np.round(C.clip(0,1)*255).astype('u1')),s=bn(s),i=bn(I.astype('<u2')));
    if not lod:r['b']=[[q[0],nm.index(q[1]) if q[1] else -1,*[round(float(x),4) for x in q[2:5]]] for q in D['B']]
    print(name,lod,len(P),len(I));return r
mixc=lambda a,b,t:np.array(a)*(1-t[:,None])+np.array(b)*t[:,None]
st=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def eye(S,k,x,y,z0,r,bone,c1=(.02,.015,.012),n=5,hl=1,slit=None,o=.30):   # biji mata tepat pada permukaan kulit
    _,SS=mir([],S);Z=np.linspace(z0,z0+.4,1601);d=field(np.c_[np.full(1601,x),np.full(1601,y),Z],SS,k);j=np.argmax(d<0);p=np.array([x,y,Z[j]]);e=.002;g=np.array([field((p+np.eye(3)[i]*e)[None],SS,k)[0]-field((p-np.eye(3)[i]*e)[None],SS,k)[0] for i in range(3)]);g/=np.linalg.norm(g);c=p-g*r*o;L=[ball(c,r,c1,bone,n)]
    if hl:h=g+np.array([.15*np.sign(x),.55,0]);h/=np.linalg.norm(h);L.append(ball(c+h*r*.86,r*.26,(1,1,1),bone,3))
    # kelopak gelap
    L.append(ball(c-g*r*.42,r*1.28,tuple(np.array(c1)*.0+.03),bone,5));return L
# ---------- beruang matahari ----------
def cb(P,N,D):
    f=fbm(P,16);c=mixc((.050,.045,.043),(.12,.105,.095),f);m=st(-.655,-.715,P[:,2])*st(.70,.66,P[:,1])*st(.45,.50,P[:,1]);c=mixc((0,0,0),(1,1,1),m)*np.array([.52,.40,.27])*(.8+.4*f)[:,None]+c*(1-m)[:,None]
    ns=st(-.800,-.812,P[:,2]);c=c*(1-ns)[:,None]+ns[:,None]*.03
    x=np.abs(P[:,0]);y=P[:,1];u=np.exp(-((y-(.40+x*x*9))/.022)**2)*st(.125,.10,x)*st(-.30,-.36,P[:,2]);return c*(1-u)[:,None]+u[:,None]*np.array([.80,.62,.34])
S=[['hips',(0,.52,.36),(0,.545,.15),.195,.20],['spine',(0,.545,.15),(0,.54,-.10),.20,.200],['chest',(0,.54,-.10),(0,.53,-.30),.205,.185],['chest',(.07,.57,-.24),(.09,.50,-.26),.11,.10],['neck',(0,.555,-.34),(0,.605,-.52),.155,.120],['head',(0,.622,-.55),(0,.612,-.625),.122,.100],['head',(.045,.590,-.585),(.03,.578,-.65),.072,.045],['head',(0,.580,-.66),(0,.572,-.775),.058,.043],['head',(0,.590,-.806),(0,.586,-.812),.020,.018,{'k':.015}],['jaw',(0,.545,-.63),(0,.537,-.755),.040,.026,{'k':.02}],['head',(.098,.705,-.535),(.112,.728,-.530),.036,.030,{'k':.028}],
 ['fuL',(.115,.47,-.27),(.155,.27,-.20),.098,.066],['flL',(.155,.27,-.20),(.145,.085,-.26),.066,.052],['fpL',(.145,.052,-.255),(.130,.040,-.345),.052,.040],
 ['huL',(.10,.47,.33),(.155,.28,.25),.130,.080],['hlL',(.155,.28,.25),(.145,.095,.36),.074,.050],['hpL',(.145,.050,.375),(.135,.038,.255),.050,.040],['hips',(0,.56,.55),(0,.53,.585),.035,.02]]
B=[['root','',0,.50,.10],['hips','root',0,.52,.32],['spine','root',0,.55,.06],['chest','spine',0,.54,-.18],['neck','chest',0,.56,-.38],['head','neck',0,.605,-.53],['jaw','head',0,.560,-.60],['fuL','chest',.135,.45,-.26],['flL','fuL',.155,.27,-.20],['fpL','flL',.145,.070,-.26],['huL','hips',.125,.46,.33],['hlL','huL',.155,.28,.25],['hpL','hlL',.145,.080,.36]]
X=[]
for s in(1,-1):
    X+=eye(S,.09,s*.050,.640,-.9,.0125,'head',(.07,.035,.018))
    for i in range(5):
        x=s*(.130+(i-2)*.018);X+=[cone((x,.044,-.372),(x-s*.004,.012,-.420),.0065,(.62,.55,.42),'fp'+('L' if s>0 else 'R')),cone((x+s*.005,.036,.225),(x+s*.004,.010,.190),.0055,(.55,.48,.38),'hp'+('L' if s>0 else 'R'))]
fl=lambda p:np.stack([p[:,0]*.4,-.55-0*p[:,0],np.full(len(p),.9)],1)
build('beruang',B,S,.0115,.09,cb,[3000,700],X,(900,.034,.0075,fl,lambda c:((c[:,2]>-.60)&(c[:,1]>.10))*1.),.028)
# ---------- kera ekor panjang ----------
def cm(P,N,D):
    f=fbm(P,30);c=mixc((.165,.135,.095),(.315,.262,.185),f)*(.86+.35*st(.2,.40,P[:,1]))[:,None];be=st(.1,-.7,N[:,1])*st(-.40,.0,-np.abs(P[:,0])*4+.0+.3);c=mixc((0,0,0),(1,1,1),be)*np.array([.47,.43,.36])+c*(1-be)[:,None]
    x=np.abs(P[:,0]);fa=st(-.262,-.280,P[:,2])*st(.050,.036,x)*st(.392,.378,P[:,1]);c=c*(1-fa)[:,None]+fa[:,None]*np.array([.40,.295,.24])*(.8+.4*f)[:,None];w=st(.030,.042,x)*st(-.245,-.262,P[:,2])*st(.36,.34,P[:,1])*st(.28,.30,P[:,1]);c=c*(1-w*.6)[:,None]+(w*.6)[:,None]*np.array([.52,.48,.41])
    h=st(.030,.020,P[:,1]);return c*(1-h)[:,None]+h[:,None]*np.array([.13,.11,.10])
S=[['hips',(0,.272,.13),(0,.280,.03),.066,.068],['spine',(0,.280,.03),(0,.283,-.05),.068,.074],['chest',(0,.283,-.05),(0,.285,-.13),.078,.070],['neck',(0,.295,-.16),(0,.330,-.215),.050,.044],['head',(0,.352,-.225),(0,.350,-.245),.055,.050],['head',(0,.326,-.262),(0,.318,-.306),.034,.022,{'k':.025}],['head',(0,.362,-.278),(.022,.360,-.272),.012,.010,{'k':.02}],['jaw',(0,.305,-.255),(0,.302,-.292),.020,.014,{'k':.015}],['head',(0,.388,-.215),(0,.398,-.200),.020,.010,{'k':.03}],['head',(0,.368,-.272),(.024,.366,-.262),.011,.009,{'k':.018}],['head',(.054,.352,-.222),(.064,.358,-.216),.014,.010,{'k':.012}],
 ['fuL',(.055,.262,-.125),(.068,.145,-.10),.034,.021],['flL',(.068,.145,-.10),(.062,.035,-.125),.021,.014],['fpL',(.062,.018,-.125),(.060,.012,-.172),.014,.009],
 ['huL',(.050,.258,.12),(.078,.150,.055),.046,.026],['hlL',(.078,.150,.055),(.062,.038,.13),.025,.014],['hpL',(.062,.018,.135),(.062,.012,.055),.015,.010],
 ['t1',(0,.290,.18),(0,.335,.30),.018,.015,{'k':.010}],['t2',(0,.335,.30),(0,.340,.42),.015,.014,{'k':.010}],['t3',(0,.340,.42),(0,.300,.54),.014,.013,{'k':.010}],['t4',(0,.300,.54),(0,.235,.66),.013,.010,{'k':.010}]]
B=[['root','',0,.27,.04],['hips','root',0,.275,.12],['spine','root',0,.28,.02],['chest','spine',0,.285,-.08],['neck','chest',0,.300,-.165],['head','neck',0,.335,-.220],['jaw','head',0,.315,-.245],['fuL','chest',.055,.255,-.125],['flL','fuL',.068,.145,-.10],['fpL','flL',.062,.026,-.125],['huL','hips',.055,.250,.12],['hlL','huL',.078,.150,.055],['hpL','hlL',.062,.028,.13],['t1','hips',0,.290,.18],['t2','t1',0,.335,.30],['t3','t2',0,.340,.42],['t4','t3',0,.300,.54]]
X=[]
for s in(1,-1):X+=eye(S,.035,s*.0185,.3470,-.40,.0068,'head',(.16,.08,.03))
X+=eye(S,.035,.0055,.3235,-.40,.0024,'head',(.05,.035,.03),3,0)+eye(S,.035,-.0055,.3235,-.40,.0024,'head',(.05,.035,.03),3,0)
fl=lambda p:np.stack([p[:,0]*1.5,-.35-0*p[:,0],np.full(len(p),.9)],1)
build('kera',B,S,.0052,.035,cm,[2100,480],X,(620,.020,.0042,fl,lambda c:((c[:,2]>-.255)&(c[:,1]>.12)&(c[:,2]<.18))*1.),.012)
# ---------- orang utan ----------
def co(P,N,D):
    f=fbm(P,14);c=mixc((.215,.085,.032),(.42,.185,.068),f);x=np.abs(P[:,0]);fa=st(-.150,-.172,P[:,2])*st(.105,.080,x)*st(.765,.735,P[:,1])*st(.50,.53,P[:,1]);g=np.array([.155,.125,.110])*(.75+.5*f)[:,None];c=c*(1-fa)[:,None]+fa[:,None]*g
    mz=fa*st(-.205,-.235,P[:,2]);c=c*(1-mz*.5)[:,None]+(mz*.5)[:,None]*np.array([.33,.26,.22]);h=np.minimum.reduce([D['haL'],D['haR'],D['hpL'],D['hpR']]);h2=np.minimum.reduce([D['faL'],D['faR'],D['hlL'],D['hlR']]);q=st(.004,-.004,h-h2);be=st(-.3,-.8,N[:,2])*st(.10,.05,x)*st(.42,.30,P[:,1])*st(-.12,-.02,P[:,1])*.45;c=c*(1-be)[:,None]+be[:,None]*np.array([.24,.17,.13]);return c*(1-q)[:,None]+q[:,None]*np.array([.12,.095,.085])
S=[['hips',(0,.02,0),(0,.16,-.015),.165,.200],['spine',(0,.16,-.02),(0,.34,-.005),.200,.185],['chest',(0,.36,0),(0,.48,.01),.180,.150],['chest',(.08,.50,.0),(.17,.51,.0),.11,.085],['neck',(0,.52,-.02),(0,.62,-.05),.115,.105],['head',(0,.690,-.065),(0,.700,-.085),.112,.104],['head',(0,.625,-.145),(0,.602,-.215),.085,.060,{'k':.06}],['head',(.030,.722,-.160),(.052,.715,-.150),.026,.022,{'k':.035}],['jaw',(0,.575,-.130),(0,.562,-.200),.060,.042,{'k':.03}],['head',(.112,.685,-.06),(.120,.690,-.055),.016,.012,{'k':.015}],
 ['auL',(.19,.50,0),(.50,.36,-.10),.078,.054],['faL',(.50,.36,-.10),(.80,.16,-.30),.056,.036],['haL',(.80,.16,-.30),(.860,.115,-.375),.033,.027],
 ['huL',(.10,-.01,-.02),(.28,-.10,-.26),.105,.062],['hlL',(.28,-.10,-.26),(.30,-.36,-.20),.060,.036],['hpL',(.30,-.38,-.205),(.300,-.440,-.285),.034,.026]]
for i in range(4):
    o=(i-1.5)*.017;S.append(['haL',(.858+o*.6,.118+o*.75,-.375),(.905+o*.6,.055+o*.75,-.425),.0125,.009,{'k':.012}]);S.append(['hpL',(.300+o,-.440,-.285),(.300+o,-.470,-.365),.0120,.009,{'k':.012}])
S+=[['haL',(.83,.125,-.36),(.835,.075,-.385),.011,.009,{'k':.012}]]
B=[['root','',0,.02,0],['hips','root',0,.05,0],['spine','root',0,.20,0],['chest','spine',0,.40,0],['neck','chest',0,.56,-.03],['head','neck',0,.64,-.06],['jaw','head',0,.600,-.09],['auL','chest',.17,.50,0],['faL','auL',.50,.36,-.10],['haL','faL',.80,.16,-.30],['huL','hips',.10,-.01,-.02],['hlL','huL',.28,-.10,-.26],['hpL','hlL',.30,-.36,-.20]]
X=[]
for s in(1,-1):X+=eye(S,.06,s*.037,.694,-.35,.0120,'head',(.10,.05,.025))+eye(S,.06,s*.013,.640,-.35,.0070,'head',(.03,.025,.02),3,0)
def flo(p):
    x=np.abs(p[:,0]);arm=x>.24;hd=p[:,1]>.60;return np.where(arm[:,None],np.stack([np.sign(p[:,0])*.35,-1+0*x,.05+0*x],1),np.where(hd[:,None],np.stack([p[:,0]*3,-.5+0*x,.7+0*x],1),np.stack([p[:,0]*1.2,-1+0*x,.12+0*x],1)))
build('utan',B,S,.0125,.06,co,[3000,800],X,(1500,.115,.013,flo,lambda c:((c[:,2]>-.125)|(np.abs(c[:,0])>.13))*(np.abs(c[:,0])<.77)*(c[:,1]>-.34)*1.),.030)
# ---------- buaya ----------
def cc(P,N,D):
    f=fbm(P,9);g=fbm(P,40,3);up=st(-.35,.15,N[:,1]);b=.5+.5*np.sin(P[:,2]*17+f*4);c=mixc((.150,.145,.085),(.30,.285,.175),f*.6+g*.4)*(1-.42*st(.55,.85,b)*st(-.55,-.2,P[:,2]))[:,None];be=np.array([.58,.54,.40])*(.85+.25*g)[:,None];return c*up[:,None]+be*(1-up)[:,None]
S=[['hips',(0,.170,.42),(0,.172,.16),.118,.140,{'sx':1.40}],['root',(0,.172,.16),(0,.172,-.08),.142,.146,{'sx':1.42}],['chest',(0,.172,-.08),(0,.172,-.36),.146,.122,{'sx':1.40}],['neck',(0,.175,-.38),(0,.178,-.62),.112,.090,{'sx':1.45}],['head',(0,.188,-.66),(0,.186,-.80),.074,.060,{'sx':1.62}],['head',(0,.172,-.82),(0,.162,-1.16),.046,.032,{'sx':1.75}],['head',(0,.190,-1.165),(0,.188,-1.185),.018,.014,{'sx':1.6,'k':.03}],['head',(.056,.246,-.745),(.054,.246,-.775),.021,.019,{'k':.03}],['jaw',(0,.132,-.66),(0,.128,-1.14),.044,.024,{'sx':1.75,'k':.02}],
 ['t1',(0,.166,.44),(0,.155,.80),.110,.082,{'sx':1.1}],['t2',(0,.155,.80),(0,.140,1.12),.084,.066,{'sx':.85}],['t3',(0,.140,1.12),(0,.115,1.42),.070,.050,{'sx':.62}],['t4',(0,.115,1.42),(0,.085,1.76),.052,.016,{'sx':.5}],
 ['fuL',(.13,.150,-.32),(.285,.150,-.255),.058,.040],['flL',(.285,.150,-.255),(.300,.040,-.340),.038,.026],['fpL',(.300,.026,-.345),(.318,.016,-.405),.026,.015],
 ['huL',(.13,.150,.30),(.330,.175,.205),.072,.050],['hlL',(.330,.175,.205),(.325,.045,.345),.046,.030],['hpL',(.325,.028,.350),(.352,.016,.255),.030,.017]]
for i in range(4):
    a=(i-1.5)*.42;S.append(['fpL',(.318,.016,-.400),(.318+np.sin(a)*.062,.009,-.400-np.cos(a)*.062),.012,.006,{'k':.012}])
    a=(i-1.5)*.36;S.append(['hpL',(.352,.016,.260),(.352+np.sin(a)*.085,.009,.260-np.cos(a)*.085),.013,.006,{'k':.012}])
B=[['root','',0,.17,.04],['hips','root',0,.17,.26],['chest','root',0,.17,-.18],['neck','chest',0,.175,-.42],['head','neck',0,.182,-.62],['jaw','head',0,.150,-.66],['t1','hips',0,.165,.46],['t2','t1',0,.155,.80],['t3','t2',0,.140,1.12],['t4','t3',0,.115,1.42],['fuL','chest',.14,.150,-.32],['flL','fuL',.285,.150,-.255],['fpL','flL',.300,.034,-.340],['huL','hips',.14,.150,.30],['hlL','huL',.330,.175,.205],['hpL','hlL',.325,.038,.345]]
_,SS=mir(B,S);X=[]
def top(x,z):
    y=np.linspace(.40,.02,381);d=field(np.c_[np.full(381,x),y,np.full(381,z)],SS,.07);j=np.argmax(d<0);return y[j] if d[j]<0 else None
def bon(z):return 'neck' if z<-.36 else 'chest' if z<-.08 else 'root' if z<.16 else 'hips' if z<.44 else 't1' if z<.80 else 't2' if z<1.12 else 't3' if z<1.42 else 't4'
def scute(x,z,l,w,h,b=None):
    y=top(x,z)
    if y is None:return
    c=(np.array([.135,.13,.075])*(.8+.5*R.random())).tolist();P=[[x-w,y-.012,z],[x,y-.008,z-l],[x+w,y-.012,z],[x,y-.006,z+l],[x,y+h,z+l*.45]];N=[[-.8,.6,0],[0,.7,-.7],[.8,.6,0],[0,.5,.8],[0,1,0]];X.append((P,N,[[0,4,1],[1,4,2],[2,4,3],[3,4,0]],[c,c,c,c,[q*1.7 for q in c]],[b or bon(z)]*5))
for i in range(17):
    z=-.34+i*.052
    for x in(.026,.082,.136):
        for s in(1,-1):scute(s*x,z,.026,.024,.017 if x<.1 else .012)
for x,z in((.03,-.47),(.075,-.49),(.03,-.55)):
    for s in(1,-1):scute(s*x,z,.030,.026,.020)
for i in range(11):
    z=.56+i*.052
    for s in(1,-1):scute(s*(.055-.004*i),z,.028,.014,.030+.002*i)
for i in range(10):scute(0,1.135+i*.062,.034,.010,.058-.003*i)
for s in(1,-1):
    X+=[ball((s*.0705,.2500,-.762),.0140,(.62,.50,.16),'head',4),ball((s*.0815,.2500,-.764),.0052,(.01,.01,.01),'head',3)]
    for i in range(13):
        z=-.80-i*.029;w=1.62*.060 if z>-.84 else 1.75*(.046-.014*(-z-.82)/.34);w=w*.90;X.append(cone((s*w,.150,z),(s*(w+.002),.127-(.010 if i in(3,4,11) else 0),z-.003),.0055,(.80,.75,.62),'head',3)+(1,));X.append(cone((s*(w-.008),.142,z-.014),(s*(w-.004),.166,z-.016),.0050,(.78,.73,.60),'jaw',3)+(1,))
build('buaya',B,S,.0125,.07,cc,[3600,800],X,None,.045)
# ---------- enggang badak ----------
def ce(P,N,D):
    f=fbm(P,30);c=mixc((.022,.022,.026),(.060,.060,.068),f);w=st(.02,.07,P[:,2])*st(.02,-.015,P[:,1]);c=c*(1-w)[:,None]+w[:,None]*.80;z=-P[:,2];b=st(.385,.400,z);bc=mixc((.80,.42,.10),(.86,.80,.62),st(.40,.47,z));c=c*(1-b)[:,None]+bc*b[:,None];q=st(.068,.080,P[:,1])*st(.335,.350,z);cq=mixc((.72,.16,.05),(.92,.55,.12),st(.40,.50,z));return c*(1-q)[:,None]+cq*q[:,None]
S=[['body',(0,0,-.10),(0,-.005,.10),.078,.066],['body',(0,-.005,.10),(0,0,.21),.060,.028],['neck',(0,.01,-.15),(0,.035,-.30),.052,.036],['head',(0,.045,-.335),(0,.045,-.365),.045,.040],['head',(0,.042,-.385),(0,.034,-.50),.027,.018,{'sx':.75,'k':.02}],['head',(0,.034,-.50),(0,-.004,-.60),.018,.004,{'sx':.75,'k':.02}],['head',(0,.022,-.385),(0,.000,-.56),.020,.005,{'sx':.7,'k':.015}],['head',(0,.082,-.350),(0,.086,-.450),.025,.022,{'sx':.85,'k':.02}],['head',(0,.088,-.450),(0,.128,-.505),.021,.007,{'sx':.85,'k':.02}]]
B=[['body','',0,0,0],['neck','body',0,.015,-.17],['head','neck',0,.040,-.32],['tail','body',0,0,.17],['wuL','body',.055,.035,-.09],['wlL','wuL',.30,.045,-.13],['wtL','wlL',.52,.045,-.07],['fL','body',.03,-.055,.05]]
X=[];BL=(.030,.030,.036)
def fea(a,b,w,c0,c1,bone,band=None,y=0,curl=0):   # sehelai bulu: 4 ruas
    a=np.array(a,float);b=np.array(b,float);d=b-a;s=np.cross(d,[0,1,0]);s/=np.linalg.norm(s);T=[0,.35,.62,.80,1];Wd=[.55,.95,1,.85,.18];P=[];N=[];C=[];I=[]
    for i,t in enumerate(T):
        p=a+d*t+np.array([0,curl*t*t,0])
        for q in(-1,1):P.append(p+s*q*w/2*Wd[i]);N.append([0,1,0]);C.append(band if band is not None and i in(2,3) else (c0 if i<3 else c1))
        if i:j=i*2;I+=[[j-2,j-1,j],[j-1,j+1,j]]
    return P,N,I,C,[bone]*len(P)
for i in range(7):
    a=(i-3)*.085;X.append(fea((np.sin(a)*.03,.004-abs(i-3)*.003,.17),(np.sin(a)*.40,.0-abs(i-3)*.004,.17+np.cos(a)*(.40-.012*abs(i-3))),.062,(.84,.82,.76),(.84,.82,.76),'tail',BL))
for s,l in((1,'L'),(-1,'R')):
    # penutup sayap: kepingan melengkung
    for bone,x0,z0,x1,z1,w in(('wu'+l,.04,-.10,.31,-.135,.105),('wl'+l,.29,-.135,.53,-.075,.085)):
        P=[];N=[];C=[];I=[]
        for i in range(5):
            u=i/4;x=x0+(x1-x0)*u;z=z0+(z1-z0)*u
            for j,(dz,dy) in enumerate(((-.018,0),(.0,.018),(.045,.014),(w,.003))):P.append([s*x,.040+dy,z+dz]);N.append([0,.9,-.3+j*.2]);k=.9+.5*((i+j)%2);C.append([q*k for q in(.034,.034,.042)])
            if i:
                for j in range(3):a=(i-1)*4+j;b=i*4+j;I+=[[a,b,a+1],[a+1,b,b+1]]
        X.append((P,N,I,C,[bone]*len(P)))
    for i in range(6):x=.075+i*.044;X.append(fea((s*x,.043-.0008*i,-.055),(s*(x+.012),.036,.135+.012*i),.056,BL,(.07,.07,.08),'wu'+l))
    for i in range(5):x=.325+i*.045;X.append(fea((s*x,.043,-.075+.010*i),(s*(x+.030+.012*i),.036,.185-.004*i),.054,BL,(.07,.07,.08),'wl'+l))
    for i in range(7):a=.25+i*.20;x=.535+i*.004;X.append(fea((s*x,.043,-.062),(s*(x+np.sin(a)*(.30+.006*i)),.036,-.062+np.cos(a)*.27),.046,BL,(.09,.09,.10),'wt'+l,None,0,.03))
    X+=[ball((s*.0375,.0560,-.362),.0085,(.62,.10,.04),'head',4),ball((s*.0445,.0565,-.363),.0042,(.01,.01,.01),'head',2),ball((s*.030,-.062,.055),.020,(.78,.76,.70),'f'+l,3)]
    for q in(-1,0,1):X.append(cone((s*.030,-.085,.055),(s*(.030+q*.016),-.106,.020),.005,(.30,.29,.24),'f'+l,3))
build('enggang',B,S,.0062,.035,ce,[850,260],X,None,.02)
# ---------- tedung ----------
import cb as Q
P,N=Q.P,Q.N;M=[np.linalg.inv(q)[:3,3] for q in Q.IB];nmj=[Q.J['nodes'][j]['name'] for j in Q.SK['joints']];ch=[i for i,n in enumerate(nmj) if n.startswith('Bone')]
C0=P.mean(0);_,_,Vt=np.linalg.svd(P-C0,full_matrices=False);t=(P-C0)@Vt[0];t-=t.min();LT=t.max();k=1.55/LT;x=(P-C0)@Vt[1];y=P[:,1]
# garis tengah setiap ruas dibuang supaya badan lurus; perut pada y=0
b=np.linspace(0,LT,60);cx=np.array([np.median(x[np.abs(t-q)<.35]) if (np.abs(t-q)<.35).sum()>6 else np.nan for q in b]);cy=np.array([np.percentile(y[np.abs(t-q)<.35],4) if (np.abs(t-q)<.35).sum()>6 else np.nan for q in b]);g=~np.isnan(cx);x=x-np.interp(t,b[g],cx[g]);y=y-np.interp(t,b[g],cy[g])
TP=np.c_[x,y,t]*k;VV=np.stack([Vt[1]-0*Vt[1],np.array([0,1.,0]),Vt[0]]);TN=N@VV.T;TN/=np.linalg.norm(TN,axis=1)[:,None]
TI=Q.F.copy();fn=np.cross(TP[TI[:,1]]-TP[TI[:,0]],TP[TI[:,2]]-TP[TI[:,0]]);
if (fn*TN[TI[:,0]]).sum()<0:TI=TI[:,::-1]
key=np.c_[np.round(TP*2e4),np.round(Q.U*4096),np.round(TN*20)].astype(np.int64);_,a,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);TP,TN,TU,TI=TP[a],TN[a],Q.U[a],inv[TI];TI=TI[(TI[:,0]!=TI[:,1])&(TI[:,1]!=TI[:,2])&(TI[:,0]!=TI[:,2])]
Q.I.resize((512,512)).save(K+'hw_tedung.png');print('tedung',len(TP),len(TI),'lebar',np.ptp(TP[:,0]).round(3),'tinggi',np.ptp(TP[:,1]).round(3))
TED=dict(p=bn(np.round(TP*8000).astype('<i2')),n=bn(np.round(TN*127).clip(-127,127).astype('i1')),t=bn(np.round((TU%1.0001).clip(0,1)*65535).astype('<u2')),i=bn(TI.astype('<u2')))
if __name__=='__main__':
    J=json.load(open(K+'rakyat.json'));json.dump(JOB,open('/tmp/hj.json','w'));print(subprocess.run(['node','simp.mjs','/tmp/hj.json','/tmp/ho.json'],capture_output=True,text=True,cwd='/home/claude/int').stdout);RS=json.load(open('/tmp/ho.json'));A={}
    for n in DAT:
        for l in(0,1):A['a_'+n+('0' if l else '')]=pack(n,l,RS[n+str(l)])
    A['a_tedung']=TED;J={k:v for k,v in J.items() if not k.startswith('a_')};J.update(A);json.dump(J,open(K+'rakyat.json','w'),separators=(',',':'));json.dump(J,open('rakyat.json','w'),separators=(',',':'))
    json.dump(A,open('/home/claude/int/haiwan.json','w'),separators=(',',':'));print(len(json.dumps(A))//1024,'KB')
