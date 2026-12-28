"""TABOH: penjana muzik set gong gaya Iban, berdiri sendiri. Perlu: numpy scipy soundfile, ffmpeg.
  python3 taboh.py                      -> keluar/{gendang,tawak,bebendai,engkerumong}.mp3 (gelung) + lagu.mp3
  python3 taboh.py --bpm 74 --benih 5   -> laju lain, motif lain (motif direka sendiri setiap benih)
Dipelajari dengan MENGUKUR satu rakaman; tiada bunyi atau corak rakaman itu disalin.
PERATURAN BUNYI: gong kecil TIADA oktaf (oktaf atau dua nada rapat = bunyi piano). Penalaan tidak sama rata. Pukulan mekar ~30 ms, bukan petikan."""
import argparse,json,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
D=os.path.dirname(os.path.abspath(__file__));SR=44100
lp=lambda x,f,o=1:sosfilt(butter(o,f/(SR/2),output='sos'),x);hp=lambda x,f,o=1:sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
SEN=[0,172,391,560,803,985,1236,1431]   # lapan gong engkerumong, dalam sen
def gong(f,d,v,R,kecil=True):
    n=int(d*SR);t=np.arange(n)/SR;u=R.uniform
    P=((1,1,.17),(1.082,.085*u(.7,1.3),.10),(1.49,.11*u(.7,1.3),.09),(2.36,.01,.05),(3.87,.06,.05),(3.96,.05,.045)) if kecil else ((1,1,.62),(1.981,.42,.30),(1.32,.05,.4),(2.47,.09,.16),(3.05,.05,.12),(4.2,.025,.07))
    y=sum(a*np.sin(2*np.pi*f*r*t+(0 if r==1 else u(0,6.28)))*np.exp(-t/T)*v**(.8*(r-1)) for r,a,T in P)
    if kecil:y=y+.1*np.sin(2*np.pi*f*t)*np.exp(-t/.5)
    a=int((.030 if kecil else .022)*SR);y[:a]*=np.sin(np.linspace(.12,np.pi/2,a))**1.6
    k=int(.03*SR);h=lp(hp(R.normal(0,1,k),f*.7),f*2.2,2)*np.exp(-np.arange(k)/(.006*SR));y[:k]+=h*(.3 if kecil else .2)*v
    z=int(.03*SR);y[-z:]*=np.linspace(1,0,z);return y*v
# kitaran 16 langkah. Prinsip: gendang di tapak, tawak di celahnya, tiada alat main semuanya
CORAK=dict(gendang=[1,0,.35,.3,.9,0,0,.5,1,0,.35,0,.9,.3,0,.5],tawak=[0,0,1,0,0,0,0,.85,0,0,1,0,.8,0,0,.9],tawak2=[.8,0,0,0,.6,0,0,0,.8,0,0,0,0,0,.6,0],bebendai=[0,0,0,.7,0,.6,0,0,0,0,0,.7,0,.6,0,0])
OMBAK=[0,0,1,1,2,2,3,3,4,4,3,3,2,2,1,1]   # motif dialih satu gong setiap 2 bar, naik kemudian turun
def motif(R):   # 16 langkah, nilai 0-2 (gong dari pangkal) atau None; 5 ruang kosong, not akhir balik ke pangkal
    m=[0]
    for i in range(15):m.append(int(np.clip(m[-1]+R.choice([-1,1,1,-1,2,-2]),0,2)))
    for i in R.choice([3,5,7,9,11,13],4,replace=False):m[i]=None
    m[8]=1;m[15]=0;return m
def jana(bpm=66,benih=0,asas=498.,keluar='keluar'):
    os.makedirs(keluar,exist_ok=True);R=np.random.default_rng(benih);st=60/bpm/4
    C=[0,2,1,None,1,0,2,None,0,1,None,2,1,None,0,1] if benih==0 else motif(R);bar=16*st;G={n:[sf.read(f'{D}/sampel/{n}_{r}.wav')[0] for r in(1,2)] for n in('Tumba_HitN_v4','Conga_HitN_v2')}
    def gelung(nbar):return np.zeros(int(round(nbar*bar*SR)))
    def letak(L,t,y,g):   # ekor dibalut ke awal supaya gelung tidak putus
        i=int((t%(len(L)/SR))*SR);np.add.at(L,(i+np.arange(len(y)))%len(L),y*g)
    J=lambda:R.normal(0,.004);LAP={k:gelung(16 if k=='engkerumong' else 4) for k in('gendang','tawak','bebendai','engkerumong')}
    for b in range(4):
        for j in range(16):
            t=b*bar+j*st;v=CORAK['gendang'][j]
            if v:
                q=G['Tumba_HitN_v4' if v>.8 else 'Conga_HitN_v2'][int(R.integers(2))];r=2**((-4 if v>.8 else -1)/12);y=np.interp(np.arange(int(min(len(q)/r,.6*SR)))*r,np.arange(len(q)),q);y=y/np.abs(y).max();y[-1500:]*=np.linspace(1,0,1500);letak(LAP['gendang'],t+J(),hp(y,115,2),v*.62)
            for k,f,d,g in(('tawak',asas/3,.62,.36),('tawak2',asas/3.66,.7,.27),('bebendai',asas/2.25,.17,.34)):
                v=CORAK[k][j]
                if v:letak(LAP['tawak' if k=='tawak2' else k],t+J(),gong(f,d,v,R,False),g)
    for b,base in enumerate(OMBAK):
        for j,q in enumerate(C):
            if q is not None:letak(LAP['engkerumong'],b*bar+j*st+J(),gong(asas*2**(SEN[min(7,base+q)]/1200),.55,(.8 if j%4==0 else .64 if j%2==0 else .55)*R.uniform(.9,1.06),R),.34)
    P=.1
    def tulis(n,x,kb):
        sf.write('/tmp/_t.wav',x,SR,subtype='PCM_16');subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_t.wav','-c:a','libmp3lame','-b:a',f'{kb}k',f'{keluar}/{n}.mp3'],check=True)
    for k,L in LAP.items():p=int(P*SR);tulis(k,np.tanh(np.r_[L[-p:],L,L[:p*2]]),64)   # sedikit sebelum dan selepas: loopStart/loopEnd di dalam bahagian berulang
    M=np.zeros(int(19*bar*SR)+SR*3)
    for k,a in(('gendang',0),('tawak',2),('bebendai',3),('engkerumong',3)):
        i=int(a*bar*SR);n=int(19*bar*SR)-i;M[i:i+n]+=np.resize(LAP[k],n)
    z=2*SR;M[-SR*3-z:-SR*3]*=np.cos(np.linspace(0,np.pi/2,z))**2;tulis('lagu',np.tanh(M),112)
    json.dump(dict(bpm=bpm,bar=bar,mula=P,panjang={k:len(L)/SR for k,L in LAP.items()}),open(f'{keluar}/taboh.json','w'));print('siap',{k:(round(len(L)/SR,2),round(float(np.abs(L).max()),2)) for k,L in LAP.items()},'motif',C)
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--bpm',type=float,default=66);a.add_argument('--benih',type=int,default=0);a.add_argument('--asas',type=float,default=498);a.add_argument('--keluar',default='keluar');jana(**vars(a.parse_args()))
