import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from fractions import Fraction
SR=44100;R=np.random.default_rng(1943);U=json.load(open('ukur.json'));C={}
def bar_t():  # masa setiap pukulan, ada rubato
    t=[0.];n=22*4
    for b in range(n):
        k=b/4;bpm=70+1.6*np.sin(k/4*2*np.pi)
        if k>=16:bpm-=(k-16)*2.0
        if 3<=k<4:bpm-=3
        t.append(t[-1]+60/bpm)
    return np.array(t)
T=bar_t();tb=lambda b:float(np.interp(b,np.arange(len(T)),T))
def smp(q):
    if q['f'] not in C:
        x,sr=sf.read(q['f'],always_2d=True)
        if x.shape[1]==1:x=np.repeat(x,2,1)
        s=int(max(0,q['on']-.004)*sr);C[q['f']]=x[s:]
    return C[q['f']]
def pick(k,m,want=None):
    L=[q for q in U[k] if want is None or want in q['f']]
    if k=='pn':
        for q in L:
            if q['o']!=0:q['o']=0;q['c']=0
            q['c']=max(-.12,min(.12,q['c']))
    else:
        for q in L:q['o']=12
    d=min(abs(q['n']+q['o']-m) for q in L);c=[q for q in L if abs(q['n']+q['o']-m)==d];return c[int(R.integers(len(c)))]
def note(k,m,dur,want=None,skip=0.):
    q=pick(k,m,want);x=smp(q);r=2**((m-(q['n']+q['o']+q['c']))/12);n=int((dur+.05)*SR);p=np.arange(n)*r+skip*SR;p=p[p<len(x)-2];i=p.astype(int);f=(p-i)[:,None]
    a=x[np.maximum(i-1,0)];b=x[i];c=x[i+1];d=x[np.minimum(i+2,len(x)-1)]  # interpolasi kubik
    y=b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
    s=y[int(.15*SR):int(min(1.5,dur)*SR)] if k!='pn' else None
    if s is not None and len(s):y=y/np.sqrt((s**2).mean()+1e-9)*.1
    return y,q
def env(n,a,r,shape=None):
    e=np.ones(n);A=min(int(a*SR),n//2);Z=min(int(r*SR),n-A);e[:A]=np.sin(np.linspace(0,np.pi/2,A))**2 if A else 1;e[n-Z:]*=np.cos(np.linspace(0,np.pi/2,Z))**2
    if shape is not None:e*=np.interp(np.linspace(0,1,n),*shape)
    return e[:,None]
L=int((T[-1]+7)*SR);B={k:np.zeros((L,2)) for k in('pn','tp','vn','va','vc','hn')}
def put(bus,t,y,pan=0.,g=1.):
    s=int(t*SR);y=y[:L-s];l=np.cos((pan+1)*np.pi/4)*1.414;r=np.sin((pan+1)*np.pi/4)*1.414;B[bus][s:s+len(y)]+=y*g*np.array([l,r])
def lp(x,f,o=2):return sosfilt(butter(o,f/(SR/2),output='sos'),x,axis=0)
def hp(x,f,o=2):return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x,axis=0)
# ---------- akor: (bass, nota tengah arpeggio) ----------
D2,Fs2,G2,A2,B2,E2=38,42,43,45,47,40
CH=[(D2,[57,62,64,66]),(Fs2,[57,62,66,69]),(G2,[55,59,62,66]),(A2,[57,62,64,69]),
 (D2,[57,62,66,69]),(B2-12,[54,57,62,66]),(G2,[55,59,62,66]),(A2,[57,61,64,69]),
 (Fs2,[57,62,66,69]),(G2,[55,59,62,64]),(E2,[55,59,62,67]),(A2,[55,62,64,67]),
 (B2-12,[54,59,62,66]),(G2,[55,59,62,66]),(Fs2,[57,62,66,69]),(A2,[57,62,64,69]),
 (G2,[55,59,62,66]),(G2,[55,58,62,67]),(D2,[57,62,64,66]),(D2,[57,62,66,69])]
def pno(b,m,v,hold):
    t=tb(b)+R.normal(0,.007)+(.012 if v<.4 else 0);d=max(.5,tb(b+hold)-tb(b)+.12);y,_=note('pn',m,d,'_mf_');y=lp(y,900+5200*v,1)*env(len(y),.001,.28);put('pn',max(t,0),y,(m-60)/60,v*1.25)
for i,(b,c) in enumerate(CH):
    o=i*4;dy=.36 if i<4 else .30 if i<12 else .44 if i<16 else .32-.02*(i-16)
    if i<4 or i>=16:continue
    if i==19:
        pno(o,D2,.3,6);pno(o+.05,57,.22,6);pno(o+.1,62,.22,6);pno(o+.16,66,.26,6);pno(o+1.5,74,.2,5);pno(o+2.5,81,.15,4);continue
    pno(o,b,dy*1.15,4)
    if i>=12 and i<16:pno(o+.0,b+12,dy*.8,4)
    pat=[(.5,0),(1,1),(1.5,2),(2,3),(2.5,2),(3,1),(3.5,2)] if i%2==0 else [(.5,0),(1,1),(1.5,3),(2,2),(2.5,1),(3,2)]
    for p,j in pat:pno(o+p,61 if i==15 and p>=2 and c[j]==62 else c[j],dy*(.72+.12*(p in(1,2,3)))*R.uniform(.9,1.08),4-p)
# pembuka dan penutup: piano rendah dan jarang (kuint terbuka), tiada petikan mengalun
for b,m,h,v in [(0,35,4,.46),(.03,47,4,.36),(2.5,54,1.6,.26),(4,43,4,.4),(4.03,55,4,.28),(6.5,57,1,.24),(7.2,54,1,.22),
  (8,40,4,.42),(8.03,52,4,.3),(10.5,55,1.5,.26),(12,45,4,.4),(12.03,57,2,.28),(14,52,2,.24),
  (64,43,4,.36),(64.03,55,4,.26),(66.5,62,1.5,.22),(68,43,4,.34),(68.03,55,4,.24),(70.5,58,1.5,.22),
  (72,38,4,.36),(72.03,50,4,.26),(74.5,57,1.5,.2),(76,26,5,.34),(76.03,38,5,.32),(76.07,45,5,.2)]:pno(b,m,v,h)
# melodi piano pembuka dan jawapan
for b,m,h,v in [(31,81,.5,.3),(31.5,83,.5,.32),(46.5,76,.5,.3),(47,79,1,.32)]:pno(b,m,v,h)
# ---------- trompet solo (dari jauh) ----------
TP=[(20-4,66,1.5,.7),(17.5,64,.5,.6),(18,62,1.9,.7),(20,62,1,.65),(21,66,1,.72),(22,69,1.9,.82),(24,71,2.5,.88),(26.5,69,.5,.7),(27,67,1,.7),(28,69,2.8,.78),
 (32,74,1.5,.92),(33.5,73,.5,.78),(34,69,1.9,.8),(36,71,1,.82),(37,74,1,.9),(38,76,1.5,1.),(39.5,74,.5,.85),(40,71,2,.85),(42,67,1,.68),(43,69,1,.7),(44,64,3.,.66),
 (64,71,1.5,.72),(65.5,69,.5,.6),(66,71,1,.7),(67,74,1,.78),(68,70,2,.76),(70,69,1,.6),(71,67,1,.56),(72,66,3.6,.55)]
prev=-9
for b,m,h,v in TP:
    leg=abs(b-prev)<.15;t=tb(b)+R.normal(.012,.008);d=tb(b+h)-tb(b)+.09
    y,_=note('tpv',m,d,'_v2_' if v>.78 else '_v1_',.07 if leg else 0);y=y*env(len(y),.045 if leg else .02,.13 if h<2 else .35,([0,.25,.65,1],[.8,1,.98,.72]) if h>=1.5 else None)
    put('tp',t,y,-.12,v);prev=b+h
# ---------- string ----------
def st(k,b,m,h,v,want,a=.5,r=.7,pan=0,shape=None):
    d=tb(b+h)-tb(b)+r*.75;y,_=note(k,m,d,want,.05);y=y*env(len(y),a,r,shape);put(k,max(0,tb(b)-a*.35),y,pan,v)
W={'vn':'_v2','va':'_v2_','vc':'_v3_'}
VC=[(36-1,42),(43,50),(40,47),(45,52),(38,57),(47,54),(43,55),(45,52),(42,57),(43,55),(40,55),(45,55),(47,54),(43,55),(42,57),(45,52),(43,50),(43,50),(38,50),(38,50)]
VA=[None,None,None,(57,),(62,),(62,),(62,),(61,),(62,),(59,),(59,),(62,),(62,66),(62,59),(62,66),(62,64),(59,62),(58,62),(57,62),(57,62)]
VN=[None]*8+[(66,),(67,),(67,),(64,)]+[None]*4+[(66,),(67,),(66,),(66,)]
for i in range(20):
    lv=.27 if i<3 else .22 if i==3 else .16+.05*i/12 if i<12 else .42 if i<16 else .26-.03*(i-16)
    h=4 if i<19 else 5
    for m in VC[i] or ():st('vc',i*4,m,h,lv*(1. if m<50 else .7),W['vc'],.7,.9,.3)
    for m in VA[i] or ():
        if i==15 and m==62:st('va',60,62,2,lv*.75,W['va'],.8,.4,.12);st('va',62,61,2,lv*.75,W['va'],.35,.9,.12)
        else:st('va',i*4,m,h,lv*.75,W['va'],.8,.9,.12)
    for m in VN[i] or ():st('vn',i*4,m,h,lv*.6,W['vn'],.9,1.,-.35)
# biola membawa lagu, bar 13-16
for b,m,h,v in [(48,78,2,.62),(50,76,1,.54),(51,74,1,.54),(52,74,1.5,.6),(53.5,71,.5,.5),(54,74,2,.6),(56,81,2,.72),(58,78,1,.64),(59,74,1,.58),(60,74,2,.6),(62,73,2,.52)]:
    st('vn',b,m,h,v,W['vn'],.16 if h<2 else .22,.3,-.35);st('vn',b,m-12,h,v*.5,W['vn'],.2,.3,-.2)
for b,m,h,v in [(6,54,2,.16),(8,59,2,.24),(10,57,1,.2),(11,55,1,.2),(12,57,3.4,.2),(48,54,4,.3),(52,55,4,.32),(56,57,4,.36),(60,57,2,.34),(62,52,2,.28),(64,55,4,.2),(68,55,4,.17)]:st('hn',b,m,h,v,'_v3_' if m<58 else None,.35,.7,.35)
# ---------- dram jauh ----------
B['dr']=np.zeros((L,2))
def dram(f,t,g,pan=0,a=0,z=0,dur=None,gain=None):
    x,sr=sf.read('vsco/Percussion/'+f+'_Sum.wav',always_2d=True)
    if x.shape[1]==1:x=np.repeat(x,2,1)
    if dur:x=x[int(.3*sr):int((.3+dur)*sr)].copy()
    x=x/np.abs(x).max()*.5
    if gain:x=x*np.interp(np.linspace(0,1,len(x)),*gain)[:,None]
    put('dr',t,x,pan,g)
for b,g in((0,.5),(8,.42),(16,.5),(48,.7),(64,.4),(76,.45)):dram('BDrumNewhit_v2_rr%d'%(1+int(b)%3%2),tb(b),g)
dram('Snare2-rollSN_v1_rr1',tb(12.5),.34,.2,dur=tb(16)-tb(12.5)+.12,gain=([0,.8,.97,1],[0,.7,1,0]))
dram('Snare2-rollSN_v1_rr1',tb(45.5),.4,.2,dur=tb(48)-tb(45.5)+.1,gain=([0,.85,.96,1],[0,.8,1,0]))
# ---------- ruang dewan ----------
def ruang(rt,pre,bright,seed):
    r=np.random.default_rng(seed);n=int(rt*1.3*SR);t=np.arange(n)/SR;o=np.zeros((n,2))
    for lo,hi,k in((60,300,1.15),(300,1200,1.),(1200,3500,.75),(3500,9000,.42)):
        z=r.normal(0,1,(n,2));z=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),z,axis=0);o+=z*np.exp(-6.9*t/(rt*k))[:,None]*(bright if hi>3000 else 1)
    o*=np.minimum(1,t/.03)[:,None];p=int(pre*SR);o=np.vstack([np.zeros((p,2)),o])
    for d,g in((.013,.5),(.021,.42),(.029,.36),(.041,.3),(.055,.22)):o[int(d*SR),int(d*1e3)%2]+=g*6
    return o/np.sqrt((o**2).sum(0))
H=ruang(2.6,.028,.8,7);mix=np.zeros((L+len(H)-1,2))
#      aras  kering basah  potong
for k,(g,dry,wet,cut) in {'pn':(1.,.85,.34,7000),'tp':(.8,.42,.62,3800),'vn':(.8,.6,.5,6500),'va':(.8,.6,.5,5500),'vc':(.85,.65,.45,4500),'hn':(.75,.4,.6,3200),'dr':(.8,.45,.6,3000)}.items():
    x=hp(B[k],90 if k in('tp','vn','va','hn') else 32)*g
    if cut:x=lp(x,cut,1)
    if k=='pn':x=x*1.0
    sf.write(f'/tmp/st_{k}.wav',x,SR)
    mix[:L]+=x*dry
    for c in(0,1):mix[:,c]+=fftconvolve(x[:,c],H[:,c])*wet
    print(k,'rms',round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1),'puncak',round(20*np.log10(np.abs(x).max()+1e-9),1))
e=int((T[80]+5.5)*SR);mix=mix[:e];z=int(3.*SR);mix[-z:]*=np.cos(np.linspace(0,np.pi/2,z))[:,None]**2
mix/=np.abs(mix).max()/.8;sf.write('menu_raw.wav',mix,SR,subtype='PCM_24');print('panjang',len(mix)/SR)
