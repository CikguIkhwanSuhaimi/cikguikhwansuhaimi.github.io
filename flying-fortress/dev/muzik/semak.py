# semak nada setiap lagu: ujian kroma (12 nada) lawan nota yang ditulis dan klik
import glob,subprocess,numpy as np,soundfile as sf
for f in sorted(glob.glob('siap/*.mp3')):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ar','44100','/tmp/k.wav']);x=sf.read('/tmp/k.wav',always_2d=True)[0].mean(1);n=1<<16;c=np.zeros(120)
    for i in range(0,len(x)-n,n//2):
        P=np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2;fr=np.fft.rfftfreq(n,1/44100);k=(fr>110)&(fr<2500);m=(12*np.log2(fr[k]/440)*10+690)%120;np.add.at(c,m.astype(int),P[k])
    ofs=[c[(np.arange(12)*10+j)%120].sum() for j in range(10)];d=np.abs(np.diff(x,2));w=[d[i:i+441].max()/(d[max(0,i-2205):i+2646].std()+1e-4) for i in range(0,len(d)-441,441)]
    db=lambda y:round(float(20*np.log10(np.sqrt((y**2).mean())+1e-9)));q=len(x)//8
    print(f,'%.0fs'%(len(x)/44100),'tenaga ikut sen',[round(v/sum(ofs)*100) for v in ofs],'klik',round(max(w),1),'aras',[db(x[i*q:(i+1)*q]) for i in range(8)])
