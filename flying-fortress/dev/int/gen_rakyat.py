# orang di darat Borneo: pemburu dan warga rumah panjang Lun Dayeh, juruterbang tanpa peralatan terbang, rondaan Jepun.
# Badan ikut tulang yang sama dengan kru (gen_walk.py); kepala ikut pembina muka (gen_face.py) tanpa topi. Keluaran kubu/rakyat.json
import json,base64,sys,numpy as np,crew
A=np.array
s=open('gen_face.py').read()
s=s.replace("rosy=A(","rosy=A(",1)
i=s.index("    f0=f;f=lambda P:");j=s.index("\n",i)
s=s[:i]+"""    f0=f
    if q.get('bare'):
        def f(P):
            d=f0(P)
            for e in(-1,1):
                c=(e*.0735*w,-.004,.010);d=sm(d,ell(P,c,(.0085,.0290,.0165)),.006);d=np.maximum(d,-ell(P,(e*.0815*w,.000,.006),(.0045,.0170,.0085)));d=sm(d,ell(P,(e*.0735*w,-.030,.004),(.0060,.0080,.0065)),.004)
            return d
    else:"""+s[i+7:j].replace("f0=f;","")+s[j:]
s=s.replace("-.0044*(1-x*x)","-q.get('ol',.0044)*(1-x*x)")
k=s.index("    # topi kulit: terbuka di muka");s=s[:k]+"    if q.get('bare'):return out+rambut(q,f),[]\n"+s[k:]
s=s[:s.index("if __name__==")]
def rambut(q,f):
    w,l=q['w'],q['l'];h=HR[q['hr']];o=[];kd=q['bare'];r=np.random.default_rng(8)
    wav=lambda P,a:a*np.sin(np.arctan2(P[...,0],P[...,2]+.01)*46+np.sin(P[...,1]*60)*.6)
    top=lambda P,t,y0:np.maximum(ell(P,(0,.016*l,.004),(.0745*w+t,.103*l+t,.0935+t))+wav(P,.0011),-(P[...,1]-y0(P)))
    B=(O+[-.13,-.26,-.14],O+[.13,.17,.16])
    # garis rambut: tinggi di dahi, turun di pelipis dan tengkuk
    def ln(P,dahi,sisi,blk):
        z=P[...,2];u=np.clip((z+.085)/.10,0,1);v=np.clip((z-.015)/.07,0,1);return dahi+(sisi-dahi)*u*u*(3-2*u)+(blk-sisi)*v*v*(3-2*v)
    if kd=='pendek':o.append((*mesh(lambda P:top(P-O,.0022,lambda p:ln(p,.066*l,.016,-.062)+.004*np.sin(p[...,0]*170)),*B,.0045,.0008,.10),h))
    elif kd=='panjang':   # Lun Dayeh: rambut depan dipotong lurus, belakang panjang melepasi bahu
        o.append((*mesh(lambda P:top(P-O,.0085,lambda p:ln(p,.044*l,.006,-.075)),*B,.0045,.0009,.10),h))
        def ek(P):
            p=P-O;x=p[...,0];y=p[...,1];zc=.070+.022*np.clip(-y/.2,0,1)-.35*x*x/.1;return np.maximum(np.maximum(np.hypot(np.maximum(np.abs(x)-.050,0),p[...,2]-zc)-.020+wav(P*[1,0,1]+A([0,0,0]),.0009)+.0012*np.sin(x*420),y-.03),-y-.215)
        o.append((*mesh(ek,O+[-.11,-.23,.0],O+[.11,.05,.14],.0045,.0008,.12),h))
    elif kd=='sanggul':
        o.append((*mesh(lambda P:top(P-O,.0080,lambda p:ln(p,.060*l,.004,-.062)),*B,.0045,.0009,.10),h));o.append((*mesh(lambda P:ell(P-O,(0,.012,.112),(.040,.036,.032))+.0012*np.sin((P-O)[...,0]*300+(P-O)[...,1]*200),O+[-.06,-.05,.06],O+[.06,.07,.16],.0045,0,.12),h))
    if q.get('manik'):   # topi manik wanita
        c0=lambda P:np.maximum(ell(P-O,(0,.018*l,.004),(.0745*w+.014,.103*l+.012,.0935+.014)),-((P-O)[...,1]-ln(P-O,.066*l,.045,.010)))
        v,fc=mesh(c0,*B,.0045,0,.40);p=v-O;t=((np.arctan2(p[:,0],p[:,2])*22).astype(int)+(p[:,1]*150).astype(int))%4;pal=A([[.55,.10,.06],[.70,.52,.12],[.10,.22,.42],[.75,.70,.58]]);o.append((v,fc,pal[t]))
    if q.get('ikat'):o.append((*mesh(lambda P:np.maximum(np.abs(ell(P-O,(0,.016*l,.004),(.0745*w+.0105,.103*l+.0105,.0935+.0105)))-.0030,np.abs((P-O)[...,1]-.052*l-.10*(P-O)[...,2])-.0085),O+[-.12,0,-.13],O+[.12,.12,.14],.0040,0,.14),A([.42,.30,.16])))
    if q.get('anting'):
        for e in(-1,1):o.append((*mesh(lambda P:crew.tor(P-O,(e*.0745*w,-.050,.004),.0125,.0022,1,0),O+[e*.0745*w-.01,-.07,-.018],O+[e*.0745*w+.01,-.03,.026],.0028,0,.3),A([.55,.38,.12])))
    if q.get('topi'):   # topi medan Jepun dengan kain tengkuk
        kh=A([.34,.29,.15]);o.append((*mesh(lambda P:np.maximum(ell(P-O,(0,.030,.004),(.0745*w+.013,.098,.0935+.013)),-((P-O)[...,1]-.040)),*B,.0050,.0010,.09),kh));o.append((*mesh(lambda P:np.maximum(np.maximum(np.abs(ell(P-O,(0,.044,-.060),(.066,.060,.082)))-.003,np.abs((P-O)[...,1]-.046-.25*((P-O)[...,2]+.10))-.006),(P-O)[...,2]+.075),O+[-.09,-.0,-.17],O+[.09,.09,-.05],.0040,0,.12),kh*.7));o.append((*mesh(lambda P:np.maximum(np.maximum(np.hypot((P-O)[...,0]/1.0,(P-O)[...,2]-.012)-.092+.004*np.sin(np.arctan2((P-O)[...,0],(P-O)[...,2])*9),-(np.hypot((P-O)[...,0],(P-O)[...,2]-.012)-.087)),np.maximum((P-O)[...,1]-.045,np.maximum(-(P-O)[...,1]-.105,-(P-O)[...,2]+.005))),*B,.0048,0,.10),kh*.92));o.append((*mesh(lambda P:ell(P-O,(0,.062,-.1085),(.0075,.0075,.004)),O+[-.012,.05,-.12],O+[.012,.075,-.10],.003,0,.3),A([.65,.50,.10])))
    return o
SK2={'sawo':A([.30,.160,.088]),'gelap':A([.250,.135,.075]),'cerah':A([.42,.25,.15]),'jp':A([.50,.33,.21])}
g=dict(globals());exec(s,g)
for n in('HR','SK','mesh','sm','cap','ell','O'):globals()[n]=g[n]
SK.update(SK2);HR['hitam']=A([.012,.010,.009]);HR['uban']=A([.30,.29,.27]);g['rambut']=rambut;g['EY']['hitam']=A([.035,.020,.012])
head,pk=g['head'],g['pk']
src=open('gen_walk.py').read();a=src.index('J=dict(');b=src.index("C=json.load(open('crewgeo.json'))");exec(src[a:b])
pk0=pk
def bn(x):return base64.b64encode(x.tobytes()).decode()
def rec(V,F,C,N,w=None):
    d=dict(p=bn(np.round(V*8000).astype('<i2')),n=bn(np.round(N*127).astype('i1')),c=bn(np.round(C*255).astype('u1')),i=bn(np.asarray(F).astype('<u2')))
    if w is not None:o=np.argsort(-w,1)[:,:3];v=np.take_along_axis(w,o,1);v/=v.sum(1)[:,None];d['s']=bn(np.hstack([o,np.round(v[:,1:]*255)]).astype('u1'))
    assert len(V)<65535;return d
def skin(parts):   # parts: (v,f,c,k)
    V,F,C,N=pk0([p[:3] for p in parts]);w=np.vstack([W(p[0],p[3]) if p[3]>=0 else np.eye(13)[np.full(len(p[0]),-p[3]-1)] for p in parts]);return rec(V,F,C,N,w),len(F)
PEL,CHE,NEK=j['pel'],j['che'],j['nek']
def dada(P,fem=0):
    d=ell(P,CHE+[0,.015,.0],(.158,.190,.098));d=sm(d,cap(P,PEL+[0,.02,-.005],CHE,.112,.128),.06);d=sm(d,cap(P,NEK+[0,-.06,.012],NEK+[0,.10,.0],.055,.049),.035)
    for s in(0,1):
        q=s*2-1;S,E,H=j['sh'][s],j['el'][s],j['ha'][s];d=sm(d,cap(P,NEK+[0,-.03,.02],S+[0,.0,.01],.040,.050),.045);d=sm(d,ell(P,CHE+[q*.070,.058,-.066],(.074,.052,.040)),.022)   # trapezius, dada
        if fem:d=sm(d,ell(P,CHE+[q*.072,.030,-.088],(.056,.058,.050)),.025)
        a=cap(P,S+[-q*.012,-.005,0],S*.55+E*.45,.058,.046);a=sm(a,cap(P,S*.5+E*.5+[0,0,-.008],E,.045,.036),.02);u=E*.72+H*.28;a=sm(a,cap(P,E,u,.036,.0405),.02);a=sm(a,cap(P,u,H,.040,.0255),.02);d=sm(d,a,.028)
        d=sm(d,ell(P,CHE+[q*.075,.03,.075],(.070,.10,.030)),.03)   # belikat
    for y in(-.075,-.125,-.175):
        for q in(-1,1):d=sm(d,ell(P,CHE+[q*.032,y,-.092+.10*abs(y+.05)],(.030,.022,.016)),.010)
    return d
def kaki(P):
    d=ell(P,PEL+[0,-.01,.012],(.148,.105,.112))
    for s in(0,1):
        q=s*2-1;H,K,N_=j['hi'][s],j['kn'][s],j['an'][s];l=cap(P,H+[0,.0,.0],K,.084,.052);l=sm(l,ell(P,K+[0,.012,-.016],(.040,.046,.036)),.015);m=K*.72+N_*.28;l=sm(l,cap(P,K+[0,-.02,.008],m+[0,0,.022],.046,.052),.02);l=sm(l,cap(P,m+[0,0,.018],N_,.050,.033),.025);d=sm(d,l,.030)
    return d
lo,hi=A([-.50,.0,-.22]),A([.50,1.60,.22])
def tapak(s,c):
    an=j['an'][s];td=j['toe'][s]
    def f(P):
        d=sm(cap(P,an+[0,.06,0],an+[0,-.03,.006],.034,.034),cap(P,an+[0,-.052,.030],an+td*.115+[0,-.066,0],.031,.027),.022)
        for t in range(5):d=sm(d,cap(P,an+td*.12+[(t-2)*.0145,-.070,0],an+td*(.170-.006*abs(t-(1 if s else 3)))+[(t-2)*.0165,-.073,0],.0105,.0092),.004)
        return d
    return(*mesh(f,an-A([.09,.10,.24]),an+A([.09,.10,.12]),.0062,0,.12),c)
def tangan(s,c):   # tangan terbuka separuh menggenggam
    h,e=j['ha'][s],j['el'][s];u=(h-e)/np.linalg.norm(h-e);side=np.cross(u,[0,1,0]);side/=np.linalg.norm(side)+1e-6
    def f(P):
        d=cap(P,h-u*.08,h-u*.015,.0275,.026);d=sm(d,ell(P,h+u*.030,(.034,.030,.036)),.016)
        for q in(-1.4,-.45,.45,1.4):k=h+u*.066+side*q*.0155;d=sm(d,cap(P,h+u*.035+side*q*.0150+A([0,.006,0]),k,.0100,.0092),.005);d=sm(d,cap(P,k,k+A([0,-.030,0])-u*.010,.0090,.0080),.004)
        return sm(d,cap(P,h+u*.012-side*.032,h+u*.050-side*.042+A([0,-.010,0]),.0110,.0092),.008)
    return(*mesh(f,h-.12,h+.12,.0056,0,.13),c)
def orang(sk,elder=0,fem=0):
    c=SK[sk];o=[];v,f=mesh(lambda P:np.maximum(dada(P,fem),.90-P[...,1]),lo,hi,.0095,0,.13);k=np.tile(c,(len(v),1))
    for q in(-1,1):
        if not fem:t=np.exp(-(((v-(CHE+A([q*.074,.040,-.105])))/.011)**2).sum(1));k=k*(1-.55*t[:,None])+c*A([.55,.40,.38])*.55*t[:,None]
    o.append((v,f,k,0));o.append((*mesh(lambda P:np.maximum(kaki(P),P[...,1]-.985),lo,hi,.0095,0,.13),c,1))
    for s in(0,1):o.append((*tangan(s,c*1.02),4 if s==0 else 6));o.append((*tapak(s,c*.92),5 if s==0 else 7))
    kn=A([.20,.115,.055]) if not elder else A([.09,.075,.06]);R=lambda P,y,r,h,t:np.maximum(np.abs(np.hypot((P-PEL)[...,0]/1.28,(P-PEL)[...,2]-.004)-r)-t,np.abs(P[...,1]-y)-h)
    if fem:
        kain=A([.035,.030,.030]);sk_=lambda P:(lambda y:np.maximum(np.maximum(np.abs(np.hypot((P)[...,0]/(1.30-.12*y),(P)[...,2]-.012)-(.128+.030*y)+.004*np.sin(np.arctan2(P[...,0],P[...,2])*11)*y)-.0085,P[...,1]-1.02),.50-P[...,1]))(np.clip((1.02-P[...,1])/.5,0,1))
        v,f=mesh(sk_,A([-.26,.47,-.24]),A([.26,1.05,.24]),.0085,.0015,.13);k=np.tile(kain,(len(v),1));b=(np.abs(v[:,1]-.55)<.020)|(np.abs(v[:,1]-.60)<.006);k[b]=[.42,.09,.05];b=np.abs(v[:,1]-.55)<.006;k[b]=[.62,.48,.14];o.append((v,f,k,1))
        o.append((*mesh(lambda P:np.maximum(np.abs(dada(P,1)-.007)-.0085,np.maximum(P[...,1]-1.335+.10*np.abs(P[...,0]),.98-P[...,1])+0*P[...,0]+np.where(np.abs(P[...,0])>.172,1,0)),lo,hi,.0095,.0015,.20),A([.30,.10,.07]),0))
    else:
        o.append((*mesh(lambda P:np.minimum(R(P,.985,.112,.030,.010),R(P,.955,.114,.012,.013)),A([-.24,.90,-.2]),A([.24,1.05,.2]),.0075,.0012,.24),kn,-1))
        for z,y0,w in((-.128,.60,.070),(.132,.66,.062)):o.append((*mesh(lambda P:np.maximum(np.maximum(np.abs(P[...,2]-z-.02*np.cos((P[...,0])*22)-(P[...,1]-.95)*.05*np.sign(z)*-1)-.006,np.abs(P[...,0]+.004*np.sin(P[...,1]*25))-w),np.maximum(P[...,1]-.99,y0-P[...,1])),A([-.12,y0-.03,z-.06]),A([.12,1.02,z+.06]),.0075,.0012,.24),kn*1.12,-1))
        o.append((*mesh(lambda P:np.maximum(np.abs(kaki(P)-.004)-.008,np.maximum(P[...,1]-.965,.835-P[...,1])+np.where(np.abs(P[...,0])>.075+(P[...,1]-.835)*.9,1,0)*.02),lo,hi,.0085,.0010,.2),kn,-1))
    if elder:   # rompi kulit kayu
        o.append((*mesh(lambda P:np.maximum(np.abs(dada(P)-.011)-.006,np.maximum(np.maximum(P[...,1]-1.44,1.00-P[...,1]),np.where((np.abs(P[...,0])<.035+.02*(P[...,1]-1))&(P[...,2]<0),.02,-.02))+np.where(np.abs(P[...,0])>.178,1,0)),lo,hi,.0085,.0020,.22),A([.36,.22,.11]),0))
    # kalung manik, gelang rotan
    kl=[A([.50,.10,.06]),A([.68,.50,.14]),A([.12,.24,.42])]
    for t,(rr,yy) in enumerate(((.078,.105),(.092,.080),(.106,.050))[:3 if not fem else 3]):
        for a in np.arange(0,2*np.pi,.20/(rr*10)):
            p=NEK+A([np.sin(a)*rr,-.03-yy*(.5+.5*np.cos(a))*1.15+.012,.004-np.cos(a)*rr*(1.0 if np.cos(a)<0 else 1.18)]);import trimesh as tm;b=tm.creation.icosphere(0,.0068);
            # tolak ke permukaan kulit
            for _ in range(5):dd=float(dada(p[None],fem)[0]);gr=A([float(dada((p+e)[None],fem)[0])-dd for e in np.eye(3)*.002]);p=p-gr/(np.linalg.norm(gr)+1e-9)*(dd-.006)
            o.append((np.asarray(b.vertices)+p,np.asarray(b.faces),kl[(t+int(a*4))%3],0))
    for s in(0,1):
        S,E,H=j['sh'][s],j['el'][s],j['ha'][s]
        for c0,u,r in((S*.45+E*.55,E-S,.050),(H*.86+E*.14,H-E,.036)):
            u=u/np.linalg.norm(u);g2=lambda P:(lambda t:np.maximum(np.abs(np.linalg.norm(P-c0-t[...,None]*u,axis=-1)-r)-.0042,np.abs(t)-.011)+.0010*np.cos(t*900))((P-c0)@u);o.append((*mesh(g2,c0-.075,c0+.075,.0050,0,.3),A([.10,.06,.03]),0))
    return o
def tentera():   # askar rondaan: seragam tropika, balutan betis
    K=A([.36,.31,.17]);crew.Q[0]=.55;crew.rg=np.random.default_rng(3);p=crew.figure(J,suit=K,trou=K*.92,vest=False,mask=False);crew.Q[0]=1.;o=[(p[0][0],p[0][1],K,0),(p[1][0],p[1][1],K*.92,1)]
    for s in(0,1):o.append((*tangan(s,SK['jp']),4 if s==0 else 6));q=p[5 if s==0 else 7];o.append((q[0],q[1],A([.16,.10,.05]),5 if s==0 else 7))
    for s in(0,1):
        K_,N_=j['kn'][s],j['an'][s];u=(N_-K_)/np.linalg.norm(N_-K_);L=np.linalg.norm(N_-K_);o.append((*mesh(lambda P:(lambda t:np.maximum(np.abs(np.linalg.norm(P-K_-t[...,None]*u-A([0,0,.012]),axis=-1)-(.070-.022*t/L))-.007+.0025*np.abs(np.sin(t*62)),np.maximum(t-L*.93,.09-t)))((P-K_)@u),N_-A([.12,.02,.12]),K_+A([.12,.02,.14]),.0078,0,.22),K*.80,1))
    R=lambda P,y,r,h,t:np.maximum(np.abs(np.hypot((P-PEL)[...,0]/1.22,(P-PEL)[...,2]-.0)-r)-t,np.abs(P[...,1]-y)-h);o.append((*mesh(lambda P:R(P,1.02,.142,.022,.006),A([-.26,.97,-.22]),A([.26,1.07,.22]),.0075,0,.22),A([.13,.075,.035]),-1))
    for x in(-.085,.085):o.append((*mesh(lambda P:crew.rbox(P,A([x,1.005,-.168]),(.040,.034,.022),.008),A([x-.06,.95,-.21]),A([x+.06,1.06,-.12]),.0070,0,.2),A([.14,.08,.04]),-1))
    o.append((*mesh(lambda P:np.minimum(np.abs(np.hypot((P-NEK)[...,0],(P-NEK)[...,2]-.01)-.070)-.012,1)+np.where(np.abs((P-NEK)[...,1]-.0)>.022,1,0),NEK-.12,NEK+.12,.0075,0,.22),K*.9,3));return o
def udara():   # juruterbang selepas terjun: kemeja dan seluar sahaja, tangan tidak bersarung
    K=A([.40,.345,.225]);crew.Q[0]=.55;crew.rg=np.random.default_rng(3);p=crew.figure(J,suit=K,trou=A([.30,.25,.15]),vest=False,mask=False);crew.Q[0]=1.;o=[(p[0][0],p[0][1],K,0),(p[1][0],p[1][1],A([.30,.25,.15]),1)]
    for s in(0,1):o.append((*tangan(s,SK['fair']),4 if s==0 else 6));q=p[5 if s==0 else 7];o.append((q[0],q[1],A([.12,.075,.04]),5 if s==0 else 7))
    o.append((*mesh(lambda P:np.minimum(np.abs(np.hypot((P-NEK)[...,0],(P-NEK)[...,2]-.01)-.072)-.013,1)+np.where(np.abs((P-NEK)[...,1]-.0)>.026,1,0),NEK-.12,NEK+.12,.0075,0,.22),K*.93,3));o.append((*mesh(lambda P:np.maximum(np.abs(np.hypot((P-PEL)[...,0]/1.22,(P-PEL)[...,2])-.146)-.006,np.abs(P[...,1]-1.02)-.018),A([-.26,.97,-.22]),A([.26,1.07,.22]),.0075,0,.22),A([.16,.12,.06]),-1));return o
out={}
B_={'m':lambda:orang('sawo'),'m2':lambda:orang('gelap'),'e':lambda:orang('sawo',1),'w':lambda:orang('cerah',0,1),'jp':tentera,'us':udara}
base=dict(w=.99,l=.96,jw=1.0,ch=.85,nl=.82,nw=1.28,ck=1.25,br=.85,sk='sawo',hr='hitam',ey='hitam',mu=0,st=0,gg='-',hc=1,ol=.0029)
H_={'m':dict(base,bare='panjang',ikat=1,anting=1),'m2':dict(base,w=1.02,jw=1.12,nl=.88,ck=1.05,br=1.1,sk='gelap',bare='panjang',anting=1),'e':dict(base,w=.97,l=1.0,jw=.95,ck=.85,nl=.95,hr='uban',bare='panjang',mu=2,st=.25,anting=1),
 'w':dict(base,w=.95,l=.94,jw=.82,ch=.72,nl=.76,nw=1.12,br=.55,ck=1.2,sk='cerah',bare='sanggul',manik=1,anting=1),'w2':dict(base,w=.96,l=.96,jw=.86,ch=.75,nl=.80,nw=1.18,br=.6,sk='cerah',bare='panjang',anting=1),
 'jp':dict(base,w=.98,l=.97,jw=.98,nw=1.08,nl=.9,sk='jp',bare='pendek',topi=1,st=.35),'jp2':dict(base,w=1.03,l=.95,jw=1.12,nw=1.15,nl=.85,sk='jp',bare='pendek',topi=1,st=.15,mu=2)}
US=g['V']['us'];
for k,q in US.items():H_['u%d'%k]=dict(q,bare='pendek',ol=.0036,st=min(1,q['st']+.35))
only=sys.argv[1].split(',') if len(sys.argv)>1 else None
if only and __import__('os').path.exists('rakyat.json'):out=json.load(open('rakyat.json'))
for n,f in B_.items():
    if only and 'b_'+n not in only:continue
    crew.Q[0]=1.;crew.rg=np.random.default_rng(3);d,t=skin(f());out['b_'+n]=d;print('badan',n,t,flush=True)
for n,q in H_.items():
    if only and 'h_'+n not in only:continue
    crew.Q[0]=1.;crew.rg=np.random.default_rng(3);o,_=head(q,False);V,F,C,N=pk0(o);out['h_'+n]=rec(V,F,C,N);print('kepala',n,len(F),flush=True)
json.dump(out,open('rakyat.json','w'),separators=(',',':'));import os;print('KB',os.path.getsize('rakyat.json')//1024)
