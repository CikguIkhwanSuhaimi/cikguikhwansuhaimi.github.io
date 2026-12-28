"""ukur sampel VCSL (CC0): nada sebenar, permulaan bunyi. sp=lut petik (strumstick, jadi sape'), rc=rekorder (suling), bl=balafon (gambang buluh), mh=harmonika"""
import glob,os,json,re,numpy as np,soundfile as sf
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11};U=json.load(open('ukur.json'))
def f0(x,sr):
    x=x-x.mean();n=len(x);X=np.fft.rfft(x*np.hanning(n),4*n);a=np.fft.irfft(np.abs(X)**2)[:n];w=np.fft.irfft(np.abs(np.fft.rfft(np.hanning(n),4*n))**2)[:n];a=a/w;lo,hi=int(sr/1500),int(sr/60);q=a[lo:hi]/a[0];m=q.max();i=next(i for i in range(1,len(q)-1) if q[i]>.93*m and q[i]>=q[i-1] and q[i]>=q[i+1])+lo
    y0,y1,y2=a[i-1:i+2];return sr/(i+.5*(y0-y2)/(y0-2*y1+y2)),m
for k,g in(('sp','Strumstick_*'),('rc','BaroqueTenor*'),('bl','Balafon*'),('mh','Sustains_Vib*')):
    L=[]
    for f in sorted(glob.glob('vcsl/'+g)):
        x,sr=sf.read(f,always_2d=True);m=x.mean(1);e=np.sqrt(np.convolve(m*m,np.ones(441)/441,'same'));on=int(np.argmax(e>e.max()*.06));a=on+int(sr*(.12 if k in('sp','bl') else .5));F,c=f0(m[a:a+int(sr*.35)],sr);M=69+12*np.log2(F/440)
        q=re.search(r'_([A-G])(#?)(\d)(?=_|\.)',f);nm=N[q[1]]+(q[2]=='#')+12*(int(q[3])+1);r=nm+12;L.append(dict(f=f,n=r,o=0,c=round(float((M-r+6)%12-6),3),on=on/sr,sr=sr));print(k,os.path.basename(f)[-28:],nm,round(float(M),2),round(float(c),2),'d%.1f'%(len(m)/sr),'pk%.2f'%np.abs(m).max(),sr)
    U[k]=L
json.dump(U,open('ukur.json','w'))
