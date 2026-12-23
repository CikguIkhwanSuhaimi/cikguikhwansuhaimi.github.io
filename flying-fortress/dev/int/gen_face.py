# muka kru berbeza-beza: setiap kru satu kepala sendiri (bentuk, kulit, mata, kening, misai) + topi kulit + goggle; topeng oksigen mesh berasingan supaya boleh ditanggalkan di altitud rendah
# output kubu/face{us,de}.json: {n:{p,n,c,i,k}} k = bilangan indeks kepala, selebihnya topeng. Bingkai: pusat kepala di (0,.11,0), muka -z
import json,base64,numpy as np,crew
src=open('gen_crew.py').read();exec(src[:src.index('out={};tot=0')])
from crew import sm,cap,ell,A_,mesh
A=A_;O=A([0,.11,0])
rosy=A([.62,.36,.27])
SK={'pale':A([.66,.45,.35]),'fair':A([.60,.39,.29]),'tan':A([.47,.28,.185]),'olive':A([.44,.28,.18]),'ruddy':A([.60,.33,.25])}
HR={'blond':A([.36,.25,.11]),'brown':A([.10,.055,.028]),'dark':A([.028,.019,.014]),'red':A([.30,.10,.035]),'grey':A([.22,.20,.18])}
EY={'blue':A([.10,.22,.38]),'brown':A([.09,.045,.02]),'green':A([.12,.20,.10]),'grey':A([.18,.22,.25])}
# w lebar, l panjang, jw rahang, ch dagu, nl hidung panjang, nw hidung lebar, ck pipi, br tebal kening, mu misai, st janggut subuh, gg goggle u/d/-, hc warna topi
V=dict(us={
 0:dict(w=1.05,l=1.00,jw=1.18,ch=1.15,nl=1.10,nw=1.20,ck=.9,br=1.4,sk='ruddy',hr='brown',ey='brown',mu=0,st=.75,gg='u',hc=1.0),
 1:dict(w=.95,l=.95,jw=.90,ch=.85,nl=.90,nw=.95,ck=1.0,br=.9,sk='fair',hr='red',ey='green',mu=0,st=.1,gg='-',hc=1.25,fr=1),
 2:dict(w=1.0,l=1.03,jw=1.0,ch=1.0,nl=1.05,nw=1.0,ck=.8,br=1.0,sk='tan',hr='dark',ey='brown',mu=0,st=.6,gg='u',hc=.85),
 3:dict(w=.96,l=.96,jw=.88,ch=.85,nl=.88,nw=.9,ck=1.15,br=.7,sk='pale',hr='blond',ey='blue',mu=0,st=0,gg='u',hc=1.45),
 4:dict(w=.99,l=1.06,jw=1.02,ch=1.1,nl=1.22,nw=1.05,ck=.72,br=1.2,sk='fair',hr='grey',ey='grey',mu=1,st=.5,gg='-',hc=.9),
 5:dict(w=.98,l=1.02,jw=.98,ch=1.05,nl=1.0,nw=.92,ck=.9,br=.95,sk='olive',hr='dark',ey='green',mu=2,st=.25,gg='u',hc=1.15),
 6:dict(w=.95,l=1.04,jw=.92,ch=.95,nl=1.12,nw=.88,ck=.85,br=.8,sk='pale',hr='brown',ey='grey',mu=0,st=.2,gg='-',hc=1.3),
 7:dict(w=1.06,l=.97,jw=1.10,ch=.9,nl=.94,nw=1.12,ck=1.25,br=1.05,sk='ruddy',hr='blond',ey='blue',mu=0,st=.3,gg='-',hc=1.0),
 8:dict(w=.99,l=1.02,jw=1.05,ch=1.05,nl=1.03,nw=.95,ck=.8,br=1.05,sk='tan',hr='brown',ey='blue',mu=0,st=.2,gg='u',hc=.95),
 9:dict(w=1.0,l=.98,jw=.95,ch=.95,nl=.95,nw=1.0,ck=1.05,br=.85,sk='fair',hr='dark',ey='grey',mu=0,st=.1,gg='-',hc=1.1)},
 de={
 0:dict(w=1.0,l=1.04,jw=1.05,ch=1.1,nl=1.15,nw=1.05,ck=.8,br=1.25,sk='tan',hr='brown',ey='grey',mu=0,st=.7,gg='u',hc=1.0),
 1:dict(w=1.07,l=.99,jw=1.2,ch=1.0,nl=1.0,nw=1.25,ck=1.1,br=1.4,sk='ruddy',hr='dark',ey='brown',mu=1,st=.6,gg='-',hc=1.4),
 2:dict(w=.97,l=1.0,jw=.95,ch=.95,nl=1.08,nw=.95,ck=.95,br=.9,sk='fair',hr='red',ey='green',mu=0,st=.25,gg='u',hc=1.8,fr=1),
 3:dict(w=.95,l=.96,jw=.88,ch=.88,nl=.9,nw=.9,ck=1.15,br=.7,sk='pale',hr='blond',ey='blue',mu=0,st=0,gg='-',hc=1.2),
 5:dict(w=.96,l=1.06,jw=.96,ch=1.12,nl=1.14,nw=.9,ck=.75,br=.95,sk='pale',hr='blond',ey='grey',mu=0,st=.1,gg='u',hc=1.5),
 8:dict(w=1.0,l=1.02,jw=1.08,ch=1.05,nl=1.05,nw=1.0,ck=.85,br=1.1,sk='fair',hr='brown',ey='blue',mu=0,st=.2,gg='-',hc=1.3)})
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def eye(s,q):   # bebola mata: grid kutub di hadapan supaya iris tajam
    c=A([s*.0305*q['w'],.014,-.0775]);r=.0118;P=[];C=[];F=[];th=[0,.18,.19,.42,.43,.7,1.0,1.4];n=14;co=[[.004]*3,[.004]*3,EY[q['ey']],EY[q['ey']]*.75,[.62,.58,.54],[.62,.57,.53],[.55,.45,.40],[.4,.3,.25]]
    P.append(c+[0,0,-r]);C.append(co[0])
    for t,k in zip(th[1:],co[1:]):
        for i in range(n):a=2*np.pi*i/n;P.append(c+r*A([np.sin(t)*np.cos(a),np.sin(t)*np.sin(a),-np.cos(t)]));C.append(k)
    for i in range(n):F.append([0,1+(i+1)%n,1+i])
    for j in range(len(th)-2):
        for i in range(n):a=1+j*n+i;b=1+j*n+(i+1)%n;F+=[[a,b,a+n],[b,b+n,a+n]]
    g=c+A([.0032,.0042,-r-.0006]);k=len(P)   # kilau mata
    P+=[g+[-.0013,0,0],g+[0,.0013,0],g+[.0013,0,0],g+[0,-.0013,0]];C+=[[1,1,1]]*4;F+=[[k,k+1,k+2],[k,k+2,k+3]]
    return A(P),A(F),A(C)
def head(q,de):
    w,l,jw,chn,nl,nw,ck=[q[k] for k in('w','l','jw','ch','nl','nw','ck')]
    def f(P):
        d=ell(P,(0,.014*l,.0),(.0715*w,.100*l,.0905))
        d=sm(d,ell(P,(0,-.046*l,-.034),(.0455*w*(.5+.5*jw),.046*l,.047)),.030)
        for s in(-1,1):d=sm(d,cap(P,(s*.050*w*(.6+.4*jw),-.040*l,-.012),(s*.022*jw,-.086*l,-.052),.0125,.0105),.022)   # garis rahang
        d=sm(d,ell(P,(0,-.090*l,-.058),(.0175*jw,.0150,.0170*chn)),.018)
        for s in(-1,1):
            d=sm(d,ell(P,(s*.0365*w,-.013,-.062),(.0150,.0115,.0120*ck)),.020)            # tulang pipi
            d=sm(d,cap(P,(s*.012,.034,-.0870),(s*.038*w,.033,-.0745),.0062,.0040),.014)      # tulang kening
        d=np.minimum(d,cap(P,(0,-.07,.012),(0,-.18,.028),.045*(.6+.4*jw),.050))
        for s in(-1,1):d=-sm(-d,ell(P,(s*.0305*w,.013,-.095),(.0185,.0125,.0165)),.007)   # rongga mata
        d=sm(d,cap(P,(0,.026,-.088),(0,-.016*nl,-.104-.004*nl),.0058*nw,.0082*nw),.008)   # hidung
        d=sm(d,ell(P,(0,-.0185*nl,-.1055-.004*nl),(.0088*nw,.0072,.0080)),.005)
        for s in(-1,1):d=sm(d,ell(P,(s*.0098*nw,-.0205*nl,-.0975),(.0056,.0055,.0070)),.004);d=np.maximum(d,-ell(P,(s*.0055*nw,-.0268*nl,-.1025),(.0026,.0026,.0040)))
        d=sm(d,ell(P,(0,-.0478*l,-.0805),(.0215,.0040,.0062)),.0055);d=sm(d,ell(P,(0,-.0555*l,-.0800),(.0185,.0046,.0062)),.0050)   # bibir
        d=np.maximum(d,-ell(P,(0,-.0516*l,-.0875),(.0215,.0010,.0070)))
        for s in(-1,1):   # kelopak mata
            c=A([s*.0305*w,.014,-.0775]);e=np.linalg.norm(P-c,axis=-1)-.0131;x=(P[...,0]-c[0])/.0118;op=np.maximum(np.maximum((P[...,1]-c[1])-.0044*(1-x*x),-(P[...,1]-c[1])-.0044*(1-x*x)),P[...,2]-c[2]);d=np.minimum(sm(d,e,.0035),1);d=np.maximum(d,-np.maximum(op,e-.004))
        return d
    HC=(crew.LE if not de else crew.DHL)*q['hc'];rim=lambda P:-ell(P,(0,-.028,-.120),(.0610*w,.084*l,.082))
    shl=lambda P:sm(sm(ell(P,(0,.014,.006),(.0850*w,.1045*l,.1025)),cap(P,(-.03*w,-.07,.03),(.03*w,-.07,.03),.064,.066),.03),sm(cap(P,(.046*w,-.010,-.012),(.040*w,-.070,-.014),.030,.027),cap(P,(-.046*w,-.010,-.012),(-.040*w,-.070,-.014),.030,.027),.001),.018)
    f0=f;f=lambda P:np.maximum(f0(P),np.minimum(-rim(P),shl(P)+.0025)-.06*ss(-P[...,1],.008,.050))   # muka tidak menembusi topi
    v,fc=mesh(lambda P:f(P-O),A([-.095,-.075,-.125]),A([.095,.235,.105]),.0034,0,.13);p=v-O;c=np.tile(SK[q['sk']],(len(v),1));front=p[:,2]<-.03
    mix=lambda k,col:c.__setitem__(slice(None),c*(1-k[:,None])+A(col)*k[:,None]);g=lambda ctr,r:np.exp(-(((p-A(ctr))/A(r))**2).sum(1))
    S=SK[q['sk']]
    for s in(-1,1):mix(.42*g((s*.043,-.018,-.075),(.02,.015,.03)),S*[1.08,.70,.66]);mix(.55*g((s*.0305*w,.010,-.085),(.019,.012,.02)),S*[.62,.50,.48])
    mix(.45*g((0,-.018*nl,-.108),(.012,.010,.02)),S*[1.05,.68,.62])
    lip=(np.abs(p[:,0])<.025)*front*(p[:,2]<-.074)*(ss(p[:,1],-.0620*l,-.0590*l)*(1-ss(p[:,1],-.0450*l,-.0425*l)))*(1-ss(np.abs(p[:,0]),.016,.024));mix(.6*lip,S*[.80,.50,.46]);mix(.8*g((0,-.0515*l,-.090),(.019,.0016,.01)),S*[.25,.13,.12])
    bd=ss(-p[:,1],.030,.052)*(1-ss(-p[:,1],.098,.120))*(1-.9*(lip>.2));up=g((0,-.034,-.098),(.018,.008,.02));mix(np.clip(q['st']*.42*np.maximum(bd,up)*front,0,1),HR[q['hr']]*.6+S*[.12,.12,.13])
    if q.get('fr'):r=np.random.default_rng(4);mix(.35*(r.random(len(v))>.80)*g((0,0,-.09),(.05,.025,.05)),S*[.62,.42,.33])
    out=[(v,fc,c)]
    h=HR[q['hr']]
    for s in(-1,1):
        t=.0034*q['br'];pr=lambda P,a,b,r0,r1:(lambda p2,a2,b2:np.hypot(*(np.moveaxis(p2-a2-np.clip(((p2-a2)@(b2-a2))/((b2-a2)@(b2-a2)),0,1)[...,None]*(b2-a2),-1,0)))-(r0+(r1-r0)*np.clip(((p2-a2)@(b2-a2))/((b2-a2)@(b2-a2)),0,1)))((P-O)[...,:2],A(a),A(b))
        b=lambda P:np.maximum(np.maximum(np.minimum(pr(P,(s*.0125,.0305),(s*.032*w,.0360),t,t),pr(P,(s*.032*w,.0360),(s*.0475*w,.0300),t,t*.5)),np.abs(f(P-O))-.0021)+.0005*np.sin(P[...,0]*1100+P[...,1]*900),(P-O)[...,2]+.05)
        out.append((*mesh(b,O+[min(s*.008,s*.055),.022,-.107],O+[max(s*.008,s*.055),.048,-.066],.0022,0,.16),h));ey=eye(s,q);out.append((ey[0]+O,ey[1],ey[2]))
    if q['mu']:
        r=.0042 if q['mu']==1 else .0024;X=.022 if q['mu']==1 else .017;m=lambda P:np.maximum(np.maximum(np.minimum(pr(P,(-.002,-.0360*l),(-X,-.0415*l),r,r*.6),pr(P,(.002,-.0360*l),(X,-.0415*l),r,r*.6)),np.abs(f(P-O))-.0024)+.0006*np.sin(P[...,0]*1500),(P-O)[...,2]+.05)
        out.append((*mesh(m,O+[-.032,-.058,-.112],O+[.032,-.022,-.07],.0022,0,.3),h))
    # topi kulit: terbuka di muka, tepi berjahit, fon telinga, tali dagu
    hm=lambda P:np.maximum(shl(P),rim(P))
    out.append((*mesh(lambda P:hm(P-O),O+[-.12,-.165,-.13],O+[.12,.155,.14],.0055,.0010,.075),HC))
    out.append((*mesh(lambda P:np.maximum(np.abs(np.abs(rim(P-O))-.001)-.0035,np.abs(shl(P-O)-.001)-.0030+1*(f(P-O)<-.001)),O+[-.12,-.165,-.13],O+[.12,.155,.14],.0036,0,.10),HC*.62))
    out.append((*mesh(lambda P:np.maximum(np.abs(P[...,0])-.0035,np.abs(shl(P-O)-.001)-.0018+1*(rim(P-O)>-.004)),O+[-.12,-.165,-.13],O+[.12,.155,.14],.0036,0,.13),HC*.7))   # jahitan tengah
    for s in(-1,1):
        out.append((*mesh(lambda P:np.maximum(np.hypot((P-O)[...,1]+.012,(P-O)[...,2]-.004)-.033,np.abs((P-O)[...,0]-s*.086*w)-.013)-.006,O+[s*.086*w-.03,-.065,-.05],O+[s*.086*w+.03,.04,.058],.0050,0,.12),crew.RB*1.4))
        out.append((*mesh(lambda P:np.maximum(np.hypot((P-O)[...,1]+.012,(P-O)[...,2]-.004)-.013,np.abs((P-O)[...,0]-s*.106*w)-.002)-.002,O+[s*.106*w-.012,-.035,-.02],O+[s*.106*w+.012,.012,.028],.0036,0,.15),A([.16,.15,.12])))
    if q['gg']=='u':   # goggle di dahi
        z=-.0895;y=.074*l;c0=A([0,y,z]);tl=.62;R=A([[1,0,0],[0,np.cos(tl),np.sin(tl)],[0,-np.sin(tl),np.cos(tl)]])
        lf=lambda P:(P-O-c0)@R.T
        out.append((*mesh(lambda P:(lambda u:np.maximum(sm(ell(u,(-.031,0,0),(.0345,.0265,.0200)),ell(u,(.031,0,0),(.0345,.0265,.0200)),.012),-np.minimum(ell(u,(-.031,0,-.022),(.0265,.0190,.030)),ell(u,(.031,0,-.022),(.0265,.0190,.030)))))(lf(P)),O+c0+[-.075,-.045,-.045],O+c0+[.075,.045,.045],.0036,0,.11),crew.LE*.45))
        for s in(-1,1):out.append((*mesh(lambda P:ell(lf(P),(s*.031,0,-.0085),(.0262,.0188,.0060)),O+c0+[s*.031-.034,-.036,-.034],O+c0+[s*.031+.034,.036,.034],.0040,0,.3),A([.13,.17,.15]) if not de else A([.10,.11,.10])))
        out.append((*mesh(lambda P:np.maximum(np.abs(np.abs(ell(P-O,(0,.014,.006),(.0875*w,.1070*l,.1050)))-.0005)-.0018,np.maximum(np.abs((P-O)[...,1]-y+((P-O)[...,2]-z)*.32)-.0105,z+.012-(P-O)[...,2])),O+[-.12,-.05,-.13],O+[.12,.15,.14],.0040,0,.10),A([.07,.065,.05])))
    M=[];RB=crew.RB*(1.0 if not de else 1.25)
    M.append((*mesh(lambda P:np.maximum(sm(ell(P-O,(0,-.046,-.092),(.0400*w,.0420,.0360)),cap(P-O,(0,-.075,-.115),(0,-.102,-.120),.0195,.0175),.014),-ell(P-O,(0,-.030,-.070),(.034,.045,.032))),O+[-.06,-.135,-.150],O+[.06,.010,-.040],.0040,0,.10),RB))
    M.append((*mesh(lambda P:np.maximum(np.hypot((P-O)[...,0],(P-O)[...,1]+.052)-.0135,np.abs((P-O)[...,2]+.128)-.004)-.002,O+[-.025,-.077,-.145],O+[.025,-.027,-.112],.0036,0,.12),A([.13,.14,.13])))
    for s in(-1,1):M.append((*mesh(lambda P:cap((P-O)*[1,1,1],(s*.034*w,-.042,-.092),(s*.082*w,-.030,-.030),.0040,.0040),O+[min(s*.02,s*.095),-.06,-.11],O+[max(s*.02,s*.095),-.01,-.01],.0030,0,.12),A([.10,.09,.06])))
    print([len(o[1]) for o in out],[len(o[1]) for o in M]);return out,M
def cat(parts):
    n=0;VV=[];F=[];C=[]
    for v,f,c in parts:c=A(c);VV.append(v);F.append(np.asarray(f)+n);C.append(np.tile(c,(len(v),1)) if c.ndim==1 else c);n+=len(v)
    return np.vstack(VV),np.vstack(F),np.vstack(C)
def pk(parts):
    V_,F,C=cat(parts);m=trimesh.Trimesh(V_,F,process=False);N=np.asarray(m.vertex_normals).copy();nn=np.linalg.norm(N,axis=1);N[~(nn>.5)]=[0,1,0];R=RayMeshIntersector(m);t1=np.cross(N,np.where(np.abs(N[:,[1]])<.9,[[0,1,0]],[[1,0,0]]));t1/=np.linalg.norm(t1,axis=1)[:,None];t2=np.cross(N,t1)
    D=(t1[:,None]*LD[None,:,0,None]+t2[:,None]*LD[None,:,1,None]+N[:,None]*LD[None,:,2,None]).reshape(-1,3);h=R.intersects_first(np.repeat(V_+N*.0015,RN,0),D,).reshape(-1,RN);ao=1-(h>=0).mean(1);ao=(.42+.58*ao)*(.90+.10*N[:,1])
    return V_,F,np.clip(C**(1/2.2)*ao[:,None]*1.12,0,1),N
if __name__=='__main__':
    b=lambda a:base64.b64encode(a.tobytes()).decode()
    for fac in V:
        J={}
        for n,q in V[fac].items():
            crew.rg=np.random.default_rng(3);H,M=head(q,fac=='de');a=pk(H);m=pk(M);v=np.vstack([a[0],m[0]]);f=np.vstack([a[1],m[1]+len(a[0])]);c=np.vstack([a[2],m[2]]);N=np.vstack([a[3],m[3]])
            J[n]=dict(p=b(np.round(v*20000).astype('<i2')),n=b(np.round(N*127).astype('i1')),c=b(np.round(c*255).astype('u1')),i=b(f.astype('<u2')),k=int(len(a[1])*3));print(fac,n,len(a[1]),len(m[1]),flush=True)
        # balutan kepala + tompok darah (satu untuk semua)
        crew.rg=np.random.default_rng(3);bw=lambda P:np.maximum(np.abs(ell(P-O,(0,.014,.006),(.0925,.1115,.1105)))-.0036,np.abs((P-O)[...,1]-.044+(P-O)[...,0]*.16+(P-O)[...,2]*.10)-.0185)+.0010*np.sin(P[...,1]*900)
        v,f,=mesh(bw,O+[-.12,-.02,-.14],O+[.12,.12,.14],.0050,.0008,.20);p=v-O;c=np.tile(A([.62,.58,.50]),(len(v),1));k=np.clip(1.3*np.exp(-(((p-A([.05,.040,-.085]))/A([.024,.016,.030]))**2).sum(1)),0,1);c=c*(1-k[:,None])+A([.26,.02,.015])*k[:,None]
        a=pk([(v,f,c)]);J['b']=dict(p=b(np.round(a[0]*20000).astype('<i2')),n=b(np.round(a[3]*127).astype('i1')),c=b(np.round(a[2]*255).astype('u1')),i=b(a[1].astype('<u2')),k=int(len(f)*3));print('balut',len(f))
        json.dump(J,open(f'/home/claude/kubu/face{fac}.json','w'),separators=(',',':'))
