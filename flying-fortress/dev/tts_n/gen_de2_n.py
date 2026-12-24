import json,sys,os,numpy as np,wave,subprocess
os.chdir('/home/claude/tts/de/w')
src=open('gen_de.py').read().split('part=int')[0]
exec(src)
L=json.load(open('/home/claude/tts/x/lines_n.json'))['de']
sos=butter(4,[320,3300],'bandpass',fs=22050,output='sos')
def trim(a):
    th=np.abs(a).max()*.03;idx=np.where(np.abs(a)>th)[0];return a[max(idx[0]-200,0):idx[-1]+400]
# espeak beri 'ç' terurai (c + sedila); model kenal 'ç' tunggal sahaja. Tanpa ini 'ich' disebut 'ick'
def _nfc(V):
    f=V.phonemize
    def g(t):return [list(''.join(x).replace('c\u0327','ç')) for x in f(t)]
    V.phonemize=g
for _v in M.values():_nfc(_v)
by={}
for sp,t,d in L:by.setdefault(sp,[]).append((t,d))
for sp,items in by.items():
    off={};buf=[];pos=0;gap=np.zeros(int(.12*22050))
    for t,d in items:
        Lv=lvl(t);ls,pt=PAR[Lv];mk,pf=VO[sp];V=M[mk];sid=(1 if Lv==2 else 4) if mk==TE else None
        cfg=SynthesisConfig(speaker_id=sid,length_scale=ls*LS.get(sp,1.0))
        a=np.concatenate([ch.audio_int16_array for ch in V.synthesize(d,syn_config=cfg)]).astype(float)
        if V.config.sample_rate!=22050:a=resample(a,int(len(a)*22050/V.config.sample_rate))
        pt*=pf;a=trim(a)
        if pt!=1.0:a=resample(a,int(len(a)/pt))
        drive=.55-.08*Lv;a=sosfilt(sos,a);a=np.tanh(a/(np.abs(a).max()*drive))*0.9;a=a/np.abs(a).max()*(.82+.05*Lv)
        off[t]=[round(pos/22050,3),round(len(a)/22050,3)];buf+=[a,gap];pos+=len(a)+len(gap)
    y=(np.concatenate(buf)*32767).astype(np.int16);fn=f'/home/claude/tts/x/de_{sp}+n'
    w=wave.open(fn+'.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(y.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',fn+'.wav','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','24k',fn+'.mp3']);os.remove(fn+'.wav')
    json.dump(off,open(fn+'.json','w'),ensure_ascii=False);print(sp,off)
