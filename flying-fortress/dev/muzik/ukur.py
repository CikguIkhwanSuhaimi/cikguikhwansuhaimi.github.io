import glob,re,json,os,numpy as np,soundfile as sf
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def mid(n):
    m=re.search(r'_([A-G])(#?)(\d)(?=_)',n);return N[m[1]]+(1 if m[2] else 0)+12*(int(m[3])+1)
def f0(x,sr,base):
    # nsdf-like autocorrelation near expected midi in octaves 0,+1,-1
    x=x-x.mean();n=len(x);X=np.fft.rfft(x*np.hanning(n),4*n);P=np.abs(X);fr=np.fft.rfftfreq(4*n,1/sr);best=None
    for o in(-12,0,12):
        for c in np.arange(-1.0,1.01,.02):
            f=440*2**((base+o+c-69)/12);s=0
            for h in range(1,9):
                if h*f>sr/2.2:break
                i=int(round(h*f*4*n/sr));s+=np.log(P[max(0,i-2):i+3].max()+1e-6)-np.log(P[max(0,int(round((h-.5)*f*4*n/sr))-2):int(round((h-.5)*f*4*n/sr))+3].max()+1e-6)
            if best is None or s>best[0]:best=(s,o,c)
    return best
G={'cl':'Woodwinds/Clarinet/susLong','ob':'Woodwinds/Oboe/Vib','bn':'Woodwinds/Bassoon/vib','pz':'Strings/Solo Contrabass/Pizz','sv':'Strings/Solo Violin/Arco Vib','sm':'Brass/Trumpet/straightM-sus','hm':'Brass/Trumpet/harmonM-sus','tbv':'Brass/Tenor Trombone/vib','tb':'Brass/Tenor Trombone/sus','tpv':'Brass/Trumpet/susvib','tp':'Brass/Trumpet/sus','hn':'Brass/F Horn/sus','vc':'Strings/Cello Section/susvib','va':'Strings/Viola Section/susvib','vn':'Strings/Violin Section/susVib','pn':'Keys/Upright Nr1'}
out={}
for k,d in G.items():
    L=[]
    for f in sorted(glob.glob('vsco/'+d+'/*.wav')):
        x,sr=sf.read(f,always_2d=True);m=x.mean(1);e=np.sqrt(np.convolve(m*m,np.ones(441)/441,'same'));pk=e.max();on=int(np.argmax(e>pk*.05))
        b=mid(os.path.basename(f));a=on+int(sr*.4);seg=m[a:a+int(sr*.6)]
        s,o,c=f0(seg,sr,b);rms=float(np.sqrt((m[on+int(.2*sr):on+int(1.5*sr)]**2).mean()))
        L.append(dict(f=f,n=b,o=o,c=round(float(c),2),on=on/sr,at=float(np.argmax(e>pk*.7))/sr-on/sr,d=len(m)/sr,rms=rms,sr=sr,s=round(float(s),1)))
    out[k]=L
    print(k,'okt',{o:sum(q['o']==o for q in L) for o in(-12,0,12)},'sr',{q['sr'] for q in L},'julat',min(q['n'] for q in L),max(q['n'] for q in L))
    for q in L[:60 if k in('tpv','tp') else 7]:print('  ',os.path.basename(q['f']),q['n'],q['o'],q['c'],'on%.2f at%.2f d%.1f rms%.3f s%s'%(q['on'],q['at'],q['d'],q['rms'],q['s']))
json.dump(out,open('ukur.json','w'))
