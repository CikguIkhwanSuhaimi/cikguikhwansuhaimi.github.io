# kru berbentuk manusia: SDF (kapsul licin + lipatan kain) -> marching cubes -> dipermudah. Unit meter, muka -z, tapak kaki y=0
import numpy as np
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
import fast_simplification as fs
A_=np.array
def sm(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def cap(P,a,b,r1,r2):
    a,b=A_(a,float),A_(b,float);ab=b-a;t=np.clip(((P-a)@ab)/(ab@ab),0,1);return np.linalg.norm(P-a-t[...,None]*ab,axis=-1)-(r1+(r2-r1)*t)
def ell(P,c,r):r=A_(r,float);q=(P-A_(c,float))/r;l=np.linalg.norm(q,axis=-1);return (l-1)*min(r)
def tor(P,c,R,r,sy=1,ax=1):q=P-A_(c,float);o=[i for i in range(3) if i!=ax];d=np.hypot(q[...,o[0]],q[...,o[1]]/1)-R;return np.hypot(d,q[...,ax]/sy)-r
def rbox(P,c,h,r,R=None):
    q=P-A_(c,float);q=q@R if R is not None else q;q=np.abs(q)-A_(h,float)+r;return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
rg=np.random.default_rng(3);Q=[1.]
def mesh(fn,lo,hi,s,fold=0,target=.25,fs_=6):
    lo,hi=A_(lo,float),A_(hi,float);n=np.ceil((hi-lo)/s).astype(int)+1;g=np.stack(np.meshgrid(*[lo[i]+np.arange(n[i])*s for i in range(3)],indexing='ij'),-1);d=fn(g)
    if fold:
        a=gaussian_filter(rg.random(d.shape)-.5,(.022/s,.010/s,.022/s));b=gaussian_filter(rg.random(d.shape)-.5,(.05/s,.03/s,.05/s));a/=a.std();b/=b.std();d=d+fold*(np.abs(a)*.38+b*.45-.45)
    v,f,_,_=marching_cubes(d,0,spacing=(s,)*3);v=v+lo;v2,f2=fs.simplify(v.astype(np.float32),f.astype(np.int32),target_reduction=min(.994,1-target*Q[0]));return v2.astype(float),f2
SH=A_([.27,.155,.075]);SHT=A_([.23,.14,.07]);FUR=A_([.40,.31,.19]);LE=A_([.12,.065,.035]);GL=A_([.10,.055,.03]);BO=A_([.09,.05,.03]);MW=A_([.70,.46,.04]);RB=A_([.035,.04,.035]);HR=A_([.38,.35,.25]);SKN=A_([.52,.33,.24]);GG=A_([.05,.06,.06])
def crease(P,j,a,b,amp=.0062):   # kedut melintang berhampiran sendi, seperti kulit/kapas tebal yang dibengkokkan
    j,a,b=A_(j,float),A_(a,float),A_(b,float);u=(j-a)/np.linalg.norm(j-a);w=(b-j)/np.linalg.norm(b-j);r=0
    for e in(u,w):t=(P-j)@e;q=np.linalg.norm(P-j-t[...,None]*e,axis=-1);r=r+amp*np.sin(t*165+q*22+(P[...,0]+P[...,1])*9)*np.exp(-(t/.085)**2)
    return r
DSU=A_([.165,.150,.105]);DST=A_([.150,.138,.098]);DKV=A_([.46,.33,.10]);DGL=A_([.018,.016,.014]);DHL=A_([.045,.034,.026])
def figure(J,suit=SH,trou=SHT,vest=True,mask=True,de=False,parts='all'):
    global FUR,GL,BO,LE,MW,HR
    if de:suit,trou=DSU,DST
    """J: pel, che, nek, hed, yaw(kepala), sh/el/ha/hi/kn/an (kiri,kanan), toe dir"""
    out=[];j={k:A_(v,float) if not isinstance(v,(int,float)) else v for k,v in J.items()}
    pel,che,nek,hed=j['pel'],j['che'],j['nek'],j['hed'];lo=np.min([pel,che,hed]+list(j['sh'])+list(j['el'])+list(j['ha'])+list(j['hi'])+list(j['kn'])+list(j['an']),0)-.2;hi=np.max([pel,che,hed]+list(j['sh'])+list(j['el'])+list(j['ha'])+list(j['hi'])+list(j['kn'])+list(j['an']),0)+.2
    def jac(P):
        up=(nek-pel);d=ell(P,che,(.205,.20,.145));d=sm(d,cap(P,pel+[0,.06,0],che,.150,.165),.07)
        for s in(0,1):
            d=sm(d,cap(P,che+(j['sh'][s]-che)*.35+[0,.03,0],j['sh'][s],.09,.082),.05);a=cap(P,j['sh'][s],j['el'][s],.078,.064);a=sm(a,cap(P,j['el'][s],j['ha'][s]+(j['el'][s]-j['ha'][s])*.22,.062,.052),.03);d=sm(d,a+crease(P,j['el'][s],j['sh'][s],j['ha'][s]),.035)
        return d
    def tro(P):
        d=ell(P,pel,(.170,.12,.135))
        for s in(0,1):l=cap(P,j['hi'][s],j['kn'][s],.098,.074);l=sm(l,cap(P,j['kn'][s],j['an'][s],.072,.062),.03);d=sm(d,l+crease(P,j['kn'][s],j['hi'][s],j['an'][s],.007),.045)
        return d
    out.append((*mesh(jac,lo,hi,.0125,.0052,.20),suit));out.append((*mesh(tro,lo,hi,.0125,.0050,.20),trou))
    # hujung jaket berbulu, kolar berbulu
    b=pel+(che-pel)*.18;out.append((*mesh(lambda P:np.hypot(np.hypot((P-b)[...,0]/1.18,(P-b)[...,2])-.140,(P-b)[...,1]/1.4)-.030,b-.26,b+.26,.011,.004,.3),FUR if not de else suit*.7))
    c=nek+A_([0,-.005,.012]);out.append((*mesh(lambda P:np.minimum(np.hypot(np.hypot((P-c)[...,0],(P-c)[...,2])-.098,(P-c)[...,1]/1.35)-(.038 if not de else .024),1),c-.2,c+.2,.010,.004,.3),FUR if not de else suit*.8))
    # sarung tangan dan but
    for s in(0,1):
        h,e=j['ha'][s],j['el'][s];u=(h-e)/np.linalg.norm(h-e);side=np.cross(u,[0,1,0]);side/=np.linalg.norm(side)+1e-6
        def hand(P):
            d=cap(P,h-u*.10,h-u*.02,.080,.046);d=sm(d,ell(P,h+u*.025,(.045,.036,.048)),.02)
            for q in(-1.4,-.45,.45,1.4):k=h+u*.062+side*q*.017;d=sm(d,cap(P,h+u*.03+side*q*.017+A_([0,.012,0]),k+A_([0,.004,0]),.0128,.0125),.006);d=sm(d,cap(P,k+A_([0,.004,0]),k+A_([0,-.032,0])-u*.012,.0125,.0118),.005);d=sm(d,cap(P,k+A_([0,-.032,0])-u*.012,k+A_([0,-.036,0])-u*.042,.0115,.0105),.005)
            return sm(d,cap(P,h+u*.02-side*.04,h+u*.055-side*.045+A_([0,-.012,0]),.014,.012),.012)
        out.append((*mesh(hand,h-.17,h+.17,.0075,.0010,.22),GL if not de else DGL))
        an=j['an'][s];kd=j['kn'][s]-an;kd/=np.linalg.norm(kd);td=j['toe'][s]
        out.append((*mesh(lambda P:sm(sm(cap(P,an+kd*.16,an,.078,.066),cap(P,an+[0,-.035,0],an+td*.15+[0,-.045,0],.056,.050),.03),rbox(P,an+td*.055+[0,-.083,0],(.05,.014,.05),.01),.01),an-.28,an+.30,.011,.003,.25),BO if not de else DGL*1.6))
    # kepala
    cy,sy=np.cos(j['yaw']),np.sin(j['yaw']);cp,sp=np.cos(j.get('pit',0.)),np.sin(j.get('pit',0.));RY=A_([[cy,0,sy],[0,1,0],[-sy,0,cy]])@A_([[1,0,0],[0,cp,-sp],[0,sp,cp]]);H=lambda P:(P-hed)@RY;W=lambda v:v@RY.T+hed;Hm=lambda fn,s,f,t,c,r=.24:out.append((lambda v,q:(W(v),q,c))(*mesh(fn,A_([-r]*3),A_([r]*3),s,f,t)))
    Hm(lambda P:sm(sm(ell(P,(0,0,-.005),(.072,.10,.088)),ell(P,(0,-.055,-.045),(.05,.05,.045)),.03),sm(cap(P,(0,-.05,.01),(0,-.16,.03),.052,.056),ell(P,(0,-.012,-.092),(.013,.024,.018)),.012),.02),.0065,0,.22,SKN)
    Hm(lambda P:np.maximum(sm(ell(P,(0,.012,.006),(.086,.112,.102)),cap(P,(-.03,-.07,.03),(.03,-.07,.03),.066,.066),.03),-ell(P,(0,-.03,-.11),(.062,.082,.075))),.0065,.0012,.25,LE if not de else DHL)
    for s in(-1,1):Hm(lambda P:np.maximum(np.hypot(P[...,1]+.012,P[...,2]-.004)-.036,np.abs(P[...,0]-s*.088)-.014)-.006,.006,0,.25,RB)
    Hm(lambda P:np.maximum(np.abs(sm(ell(P,(-.032,.022,-.088),(.036,.030,.022)),ell(P,(.032,.022,-.088),(.036,.030,.022)),.01))-.0045,-(P[...,2]+.20)),.005,0,.3,LE*.7)
    for s in(-1,1):Hm(lambda P:ell(P,(s*.032,.022,-.092),(.029,.024,.017)),.005,0,.3,GG)
    Hm(lambda P:np.maximum(np.abs(np.hypot(P[...,0]/.092,(P[...,2]-.004)/.108)-1)*.09-.004,np.abs(P[...,1]-.022)-.012),.005,0,.3,LE*.6)
    if mask:
        Hm(lambda P:sm(ell(P,(0,-.052,-.086),(.043,.046,.040)),cap(P,(0,-.075,-.115),(0,-.10,-.118),.020,.018),.015),.006,0,.25,RB)
        a=W(A_([[0,-.10,-.118]]))[0];e=che+A_([.06,-.05,-.17]);pts=[a*(1-t)**2+2*t*(1-t)*((a+e)/2+A_([.02,-.10,-.08]))+e*t*t for t in np.linspace(0,1,9)]
        out.append((*mesh(lambda P:np.min([cap(P,x,y,.0155,.0155) for x,y in zip(pts[:-1],pts[1:])],0)+.0022*np.sin((P[...,1]+P[...,2]*.5)*420),np.min(pts,0)-.04,np.max(pts,0)+.04,.006,0,.35),RB*1.5))
    if vest and de:   # Schwimmweste kapok: gulungan melintang
        def kv(P):
            q=P-che;d=1.
            for k in range(5):
                y=.15-k*.072
                for s in(-1,1):d=np.minimum(d,cap(P,che+A_([s*.035,y,-.150]),che+A_([s*.150,y,-.095]),.036,.034))
            d=np.minimum(d,cap(P,che+A_([-.09,.21,.09]),che+A_([.09,.21,.09]),.05,.05))
            for s in(-1,1):d=np.minimum(d,cap(P,che+A_([s*.11,.17,-.10]),che+A_([s*.10,.22,.07]),.038,.038))
            return d
        out.append((*mesh(kv,che-.33,che+.33,.0105,.0015,.25),DKV))
    elif vest:   # Mae West + tali payung
        def mw(P):
            d=1.
            for s in(-1,1):d=np.minimum(d,cap(P,che+A_([s*.075,.12,-.095]),che+A_([s*.070,-.13,-.150]),.040,.050))
            return sm(d,tor(P,nek+A_([0,-.045,-.01]),.115,.030,1.2),.04)
        out.append((*mesh(mw,che-.33,che+.33,.0105,.0025,.25),MW))
    if vest and de:pass
    def hr(P):
        d=1.;body=jac(P)
        for s in(-1,1):d=np.minimum(d,np.abs((P-che)[...,0]-s*.112-(P-che)[...,1]*-.12*s)-.017)
        d=np.minimum(d,np.abs((P-che)[...,1]+.10)-.017);return np.maximum(d,np.maximum(np.abs(body-.010)-.0045,np.maximum(np.abs((P-che)[...,0])-.19,np.maximum((P-nek)[...,1]-.02,(pel-P)[...,1]))))
    out.append((*mesh(hr,che-.36,che+.36,.0085,0,.35),HR))
    return out

GUNJ=dict(pel=[0,.80,.05],che=[0,1.10,.0],nek=[0,1.285,-.01],hed=[0,1.40,-.035],yaw=0.,pit=-.05,sh=[[-.185,1.20,.0],[.185,1.20,.0]],el=[[-.235,1.00,-.17],[.235,1.00,-.17]],ha=[[-.085,1.03,-.42],[.085,1.03,-.42]],hi=[[-.095,.77,.04],[.095,.77,.04]],kn=[[-.15,.44,-.10],[.14,.45,.0]],an=[[-.17,.105,.03],[.17,.105,.20]],toe=[[-.25,0,-.97],[.35,0,-.94]])
P_={'gun':GUNJ,
 'gunhi':dict(GUNJ,pel=[0,.83,.04],hi=[[-.095,.80,.03],[.095,.80,.03]],che=[0,1.125,.0],nek=[0,1.31,-.01],hed=[0,1.425,-.035],sh=[[-.185,1.225,.0],[.185,1.225,.0]],el=[[-.27,1.10,-.19],[.27,1.10,-.19]],ha=[[-.085,1.25,-.42],[.085,1.25,-.42]]),
 'stand':dict(pel=[0,.93,.02],che=[0,1.25,.0],nek=[0,1.44,-.015],hed=[0,1.565,-.04],yaw=0.,pit=-.05,sh=[[-.185,1.35,.0],[.185,1.35,.0]],el=[[-.24,1.13,-.15],[.24,1.13,-.15]],ha=[[-.20,1.21,-.42],[.20,1.21,-.42]],hi=[[-.095,.90,.02],[.095,.90,.02]],kn=[[-.12,.50,-.03],[.12,.50,.0]],an=[[-.13,.105,.02],[.13,.105,.05]],toe=[[-.2,0,-.98],[.2,0,-.98]]),
 'sit':dict(pel=[0,.50,.04],che=[0,.82,.0],nek=[0,1.01,-.02],hed=[0,1.135,-.045],yaw=0.,pit=-.08,sh=[[-.185,.92,.0],[.185,.92,.0]],el=[[-.24,.70,-.13],[.24,.70,-.13]],ha=[[-.17,.74,-.42],[.17,.74,-.42]],hi=[[-.095,.47,.0],[.095,.47,.0]],kn=[[-.13,.52,-.42],[.13,.52,-.42]],an=[[-.13,.12,-.56],[.13,.12,-.56]],toe=[[-.12,0,-1.],[.12,0,-1.]]),
 'desk':dict(pel=[0,.50,.06],che=[0,.79,.0],nek=[0,.965,-.035],hed=[0,1.075,-.075],yaw=.12,pit=-.22,sh=[[-.18,.885,-.01],[.18,.885,-.01]],el=[[-.22,.66,-.12],[.22,.67,-.10]],ha=[[-.10,.69,-.37],[.12,.69,-.36]],hi=[[-.09,.46,.02],[.09,.46,.02]],kn=[[-.12,.48,-.38],[.12,.48,-.38]],an=[[-.12,.105,-.34],[.13,.105,-.26]],toe=[[-.1,0,-1.],[.15,0,-1.]]),
 'kneel':dict(pel=[0,.47,.06],che=[0,.78,-.01],nek=[0,.965,-.035],hed=[0,1.085,-.065],yaw=0.,pit=-.05,sh=[[-.185,.88,-.01],[.185,.88,-.01]],el=[[-.24,.68,-.15],[.24,.68,-.15]],ha=[[-.10,.74,-.42],[.10,.74,-.42]],hi=[[-.095,.44,.04],[.095,.44,.04]],kn=[[-.14,.085,-.05],[.14,.085,-.05]],an=[[-.13,.10,.36],[.13,.10,.36]],toe=[[0,-.6,.6],[0,-.6,.6]]),
 'lie':dict(pel=[0,.15,.42],che=[0,.21,.10],nek=[0,.27,-.10],hed=[0,.36,-.21],yaw=0.,pit=.05,sh=[[-.17,.21,.0],[.17,.21,.0]],el=[[-.22,.08,-.22],[.22,.08,-.22]],ha=[[-.08,.24,-.45],[.08,.24,-.45]],hi=[[-.09,.14,.46],[.09,.14,.46]],kn=[[-.11,.095,.88],[.11,.095,.88]],an=[[-.11,.10,1.27],[.11,.10,1.27]],toe=[[-.2,-.8,.4],[.2,-.8,.4]])}
def pose(p,de=False):return figure(P_[p],vest=p!='desk',mask=p not in('desk',),de=de)
def gunner(sx,de=False):
    f=pose('gun',de);a=np.pi/2*(-sx);c,s=np.cos(a),np.sin(a);R=A_([[c,0,s],[0,1,0],[-s,0,c]]);return [(v@R.T,q,k) for v,q,k in f]
def radioop():return pose('desk')
def pilot_parts(de=False):   # bahagian juruterbang kokpit dalam bingkai mkFig: badan tanpa lengan/kepala, lengan atas/bawah (0.3 m, paksi y), sarung tangan, kepala, topi kulit
    J=P_['sit'];j={k:A_(v,float) if not isinstance(v,(int,float)) else v for k,v in J.items()};col=(A_([.115,.075,.042]),A_([.17,.15,.095])) if not de else (DSU,DST);o={}
    pel,che,nek=j['pel'],j['che'],j['nek']
    def tor_(P):
        d=ell(P,che,(.200,.20,.135));d=sm(d,cap(P,pel+[0,.06,0],che,.142,.158),.07)
        for s in(-1,1):d=sm(d,ell(P,(s*.185,.925,-.015),(.075,.075,.080)),.05)
        return d+.0035*np.sin(P[...,1]*95+P[...,0]*14)*np.exp(-((P[...,1]-.62)/.10)**2)
    def leg(P):
        d=ell(P,pel,(.168,.12,.13))
        for s in(0,1):l=cap(P,j['hi'][s],j['kn'][s],.095,.072);l=sm(l,cap(P,j['kn'][s],j['an'][s],.070,.060),.03);d=sm(d,l+crease(P,j['kn'][s],j['hi'][s],j['an'][s],.006),.045)
        return d
    b=[(*mesh(tor_,che-.42,che+.36,.0115,.0035,.22),col[0]),(*mesh(leg,A_([-.33,0,-.75]),A_([.33,.75,.28]),.0125,.0045,.2),col[1])]
    c=pel+[0,.10,0];b.append((*mesh(lambda P:np.hypot(np.hypot((P-c)[...,0]/1.16,(P-c)[...,2])-.140,(P-c)[...,1]/1.5)-.020,c-.24,c+.24,.010,.001,.3),col[0]*.6))
    k=nek+A_([0,-.012,.01]);b.append((*mesh(lambda P:np.hypot(np.hypot((P-k)[...,0],(P-k)[...,2])-.088,(P-k)[...,1]/1.5)-.022,k-.18,k+.18,.009,.002,.3),col[0]*.8))
    for s in(0,1):
        an=j['an'][s];td=j['toe'][s];b.append((*mesh(lambda P:sm(cap(P,an+A_([0,.16,.03]),an,.074,.062),cap(P,an+[0,-.035,0],an+td*.15+[0,-.045,0],.054,.048),.03),an-.28,an+.30,.011,.002,.25),BO if not de else DGL*1.6))
    o['body']=b
    o['up']=[(*mesh(lambda P:cap(P,(0,.12,0),(0,-.12,0),.066,.057)+.0042*np.sin(P[...,1]*120+P[...,0]*25)*(.35+.65*(P[...,1]<-.02)),A_([-.1,-.24,-.1]),A_([.1,.24,.1]),.010,.003,.3),col[0])]
    o['lo']=[(*mesh(lambda P:np.maximum(cap(P,(0,.13,0),(0,-.13,0),.050,.057)+.0036*np.sin(P[...,1]*130+P[...,2]*25),P[...,1]-.15),A_([-.1,-.24,-.1]),A_([.1,.24,.1]),.010,.0025,.3),col[0])]   # +y = pergelangan
    def hd(P):
        d=ell(P,(0,0,0),(.047,.040,.050))
        for q in(-1.4,-.45,.45,1.4):x=q*.018;d=sm(d,cap(P,(x,.012,-.035),(x,.006,-.075),.0128,.0125),.006);d=sm(d,cap(P,(x,.006,-.075),(x,-.032,-.066),.0122,.0115),.005)
        return sm(d,cap(P,(.040,-.005,-.02),(.052,-.012,-.062),.0135,.012),.012)
    o['hand']=[(*mesh(hd,A_([-.12]*3),A_([.12]*3),.0065,.0008,.3),A_([.20,.115,.055]) if not de else DGL)]
    H=A_([0,.155,0])
    def face(P):
        q=P-H;d=sm(ell(q,(0,.012,.004),(.076,.104,.094)),ell(q,(0,-.055,-.036),(.052,.055,.052)),.03);d=sm(d,cap(q,(0,-.05,.012),(0,-.17,.025),.052,.056),.02);d=sm(d,ell(q,(0,-.012,-.094),(.0125,.023,.017)),.010)
        for s in(-1,1):d=sm(d,ell(q,(s*.080,-.004,.008),(.010,.030,.019)),.006);d=np.maximum(d,-ell(q,(s*.031,.016,-.106),(.017,.012,.018)))
        return np.maximum(d,-ell(q,(0,-.050,-.102),(.022,.0035,.02)))
    o['head']=[(*mesh(face,A_([-.15,-.06,-.17]),A_([.15,.32,.17]),.0058,0,.3),SKN)]
    o['helm']=[(*mesh(lambda P:np.maximum(sm(ell(P-H,(0,.014,.008),(.088,.116,.106)),cap(P-H,(-.03,-.07,.03),(.03,-.07,.03),.066,.066),.03),-ell(P-H,(0,-.03,-.11),(.060,.080,.075))),A_([-.18,-.05,-.2]),A_([.18,.34,.2]),.0062,.0010,.3),LE if not de else DHL)]
    return o
