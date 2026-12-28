"""Enjin susunan muzik: rakaman VSCO-2-CE (CC0). Lagu = kelas S; not = (rentak, nada midi, panjang, kuat)."""
import json,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;U=json.load(open('ukur.json'));C={};JAUH={}
for k,L in U.items():
    if k in('sp','rc','bl','mh'):continue
    for q in L:
        o={'pn':0,'sv':0}.get(k,12)
        if q['o']!=o:q['o']=o;q['c']=0
        q['c']=max(-.14,min(.14,q['c']))
def lp(x,f,o=2):return sosfilt(butter(o,f/(SR/2),output='sos'),x,axis=0)
def hp(x,f,o=2):return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x,axis=0)
def ruang(rt,pre,seed=7):
    r=np.random.default_rng(seed);n=int(rt*1.3*SR);t=np.arange(n)/SR;o=np.zeros((n,2))
    for lo,hi,k,b in((60,300,1.15,1),(300,1200,1.,1),(1200,3500,.75,1),(3500,9000,.42,.8)):
        z=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),r.normal(0,1,(n,2)),axis=0);o+=z*np.exp(-6.9*t/(rt*k))[:,None]*b
    o*=np.minimum(1,t/.03)[:,None];o=np.vstack([np.zeros((int(pre*SR),2)),o])
    for d,g in((.013,.5),(.021,.42),(.029,.36),(.041,.3),(.055,.22)):o[int(d*SR),int(d*1e3)%2]+=g*6
    return o/np.sqrt((o**2).sum(0))
class S:
    def __init__(s,beats,bpm,seed=1,rit=0,rub=.012):
        s.R=np.random.default_rng(seed);t=[0.]
        for b in range(beats+12):
            v=bpm*(1+rub*np.sin(b/16*2*np.pi))
            if rit and b>=beats-rit:v*=1-.16*(b-beats+rit)/rit
            t.append(t[-1]+60/v)
        s.T=np.array(t);s.n=beats;s.L=int((s.T[beats]+8)*SR);s.B={};s.log=[]
    def t(s,b):return float(np.interp(b,np.arange(len(s.T)),s.T))
    def put(s,bus,t,y,pan,g):
        if bus not in s.B:s.B[bus]=np.zeros((s.L,2))
        i=int(max(0,t)*SR);y=y[:s.L-i];l=np.cos((pan+1)*np.pi/4)*1.414;r=np.sin((pan+1)*np.pi/4)*1.414;s.B[bus][i:i+len(y)]+=y*g*np.array([l,r])
    def raw(s,k,m,dur,want,skip):
        L=[q for q in U[k] if want is None or want in q['f']]
        if k=='pz':
            Q={}
            for q in U[k]:
                if q['n'] not in Q or q['f'].split('_v')[1][:1]>Q[q['n']]:Q[q['n']]=q['f'].split('_v')[1][:1]
            L=[q for q in U[k] if q['f'].split('_v')[1][:1]==Q[q['n']]]
        d=min(abs(q['n']+q['o']-m) for q in L);c=[q for q in L if abs(q['n']+q['o']-m)==d];q=c[int(s.R.integers(len(c)))]
        if q['f'] not in C:
            x,sr=sf.read(q['f'],always_2d=True);x=np.repeat(x,2,1) if x.shape[1]==1 else x;C[q['f']]=x[int(max(0,q['on']-.004)*sr):]
        x=C[q['f']];r=2**((m-(q['n']+q['o']+q['c']))/12);p=np.arange(int((dur+.05)*SR))*r+skip*SR;p=p[p<len(x)-2];i=p.astype(int);f=(p-i)[:,None]
        a,b,c_,d_=x[np.maximum(i-1,0)],x[i],x[i+1],x[np.minimum(i+2,len(x)-1)];y=b+.5*f*(c_-a+f*(2*a-5*b+4*c_-d_+f*(3*(b-c_)+d_-a)))
        if d>4:JAUH.setdefault((k,m),d)
        return y
    def not_(s,bus,k,b,m,h,v,want=None,a=.02,r=.2,pan=0,skip=0.,late=0.,cut=None,hum=.008,shape=None):
        d=s.t(b+h)-s.t(b)+r*.7;y=s.raw(k,m,d,want,skip)
        if k in('pn','pz','sp','bl'):y=y/max(1e-6,np.abs(y[:int(.4*SR)]).max())*.45
        else:
            q=y[int(min(.15,d*.3)*SR):int(min(1.5,d)*SR)];y=y/np.sqrt((q**2).mean()+1e-9)*.1
        if cut:y=lp(y,cut,1)
        n=len(y);e=np.ones(n);A=min(int(a*SR),n//2);Z=min(int(r*SR),n-A)
        if A:e[:A]=np.sin(np.linspace(0,np.pi/2,A))**2
        if Z:e[n-Z:]*=np.cos(np.linspace(0,np.pi/2,Z))**2
        if shape:e*=np.interp(np.linspace(0,1,n),*shape)
        t=s.t(b)+s.R.normal(0,hum)+late;s.put(bus,t,y*e[:,None],pan,v);s.log.append((bus,t,m,s.t(b+h)-s.t(b)))
    def lagu(s,bus,k,seq,start,v=.8,want=None,a=.025,r=.16,pan=0,skip=.06,**kw):
        """barisan melodi (nada,panjang[,kuat]) ; None = senyap; not bersambung dimainkan legato"""
        b=start;leg=False
        for q in seq:
            m,h=q[0],q[1];w=(q[2] if len(q)>2 else 1)
            if m is not None:
                s.not_(bus,k,b,m,h,v*w,want,(.05 if leg else a),(r if h<2 else r*2),pan,(skip if leg else 0),shape=([0,.25,.7,1],[.82,1,.97,.74]) if h>=1.5 else None,**kw);leg=True
            else:leg=False
            b+=h
        return b
    def dram(s,f,b,g,pan=0,dur=None,gain=None,bus='dr',cut=None,hum=.006):
        x,sr=sf.read('vsco/Percussion/'+f+'.wav',always_2d=True);x=np.repeat(x,2,1) if x.shape[1]==1 else x
        if gain:x=x[int(.3*sr):int((.3+dur)*sr)].copy()
        elif dur:x=x[:int(dur*sr)].copy();z=int(min(.12,dur*.5)*sr);x[-z:]*=np.linspace(1,0,z)[:,None]
        x=x/np.abs(x).max()*.5
        if gain:x=x*np.interp(np.linspace(0,1,len(x)),*gain)[:,None]
        if cut:x=lp(x,cut,1)
        s.put(bus,s.t(b)+(s.R.normal(0,hum) if not gain else 0),x,pan,g)
    def siap(s,nama,cfg,hall=(2.6,.028),tail=5.,fade=3.,lufs=-17,mono=False,kb=128,out='siap'):
        H=ruang(*hall);mix=np.zeros((s.L+len(H)-1,2));A={}
        for k,(g,dry,wet,cut) in cfg.items():
            if k not in s.B:continue
            x=hp(s.B[k],38 if k in('pn','vc','pz','cb','dr','bn') else 90)*g
            if cut:x=lp(x,cut,1)
            A[k]=x;mix[:s.L]+=x*dry
            for c in(0,1):mix[:,c]+=fftconvolve(x[:,c],H[:,c])*wet
        e=int((s.t(s.n)+tail)*SR);mix=mix[:e];z=int(fade*SR);mix[-z:]*=np.cos(np.linspace(0,np.pi/2,z))[:,None]**2;mix/=np.abs(mix).max()/.8
        os.makedirs(out,exist_ok=True);sf.write('/tmp/r.wav',mix,SR,subtype='PCM_24')
        subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/r.wav','-af',f'loudnorm=I={lufs}:TP=-1.5:LRA=14','-ar','44100','-ac','1' if mono else '2','-c:a','libmp3lame','-b:a',f'{kb}k',f'{out}/{nama}.mp3'],check=True)
        db=lambda x:round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)))
        print('jauh',JAUH);print(nama,'%.1f s'%(e/SR),{k:db(x) for k,x in A.items()});return A
