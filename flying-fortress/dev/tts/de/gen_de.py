import json,sys,numpy as np,wave,subprocess,os,re
from scipy.signal import butter,sosfilt,resample
from piper import PiperVoice, SynthesisConfig
M={k:PiperVoice.load(f'/home/claude/tts/de/de_DE-{k}.onnx') for k in ['thorsten_emotional-medium','karlsson-low','pavoque-low','thorsten-medium']}
# espeak beri 'ç' terurai (c + sedila); model kenal 'ç' tunggal sahaja. Tanpa ini 'ich' disebut 'ick'
def _nfc(V):
    f=V.phonemize
    V.phonemize=lambda t:[list(''.join(x).replace('c\u0327','ç')) for x in f(t)]
for _v in M.values():_nfc(_v)
TE='thorsten_emotional-medium'
VO={'Pilot':(TE,1.0),'You':(TE,1.05),'Otto':(TE,.92),'Caesar':(TE,1.08),'Karl':('pavoque-low',1.0),'Heinz':('pavoque-low',1.08),'Berta':('pavoque-low',.94),
 'Willi':('karlsson-low',1.0),'Hans':('karlsson-low',1.1),'Dora':('karlsson-low',.95),'Messerschmitt':('karlsson-low',.93),'Control':('thorsten-medium',.96),'Emil':('thorsten-medium',1.06)}
LS={'Otto':1.04,'Hans':.95,'Messerschmitt':.92,'Control':1.04}
U2=re.compile(r"fire!|burning|[Bb]ail|BAIL|going down|hit bad|I am hit|am badly hurt|[Ss]pinning|cannot get out|Ditching|Brace|Losing control|Lost (a wing|the tail|control)|breaking up|coming apart|going to blow|starving|critical|They got me|Aaa|Ugh|exploding|Fireball|Everybody out|Going out|Out the hatch|Belly landing|Do not leave me|Glycol leak|Engines are (done|failing)|We cannot go on|I am hit")
U1=re.compile(r"!|[Bb]andit|[Ff]ighter|o'clock|o’clock|[Ff]lak|[Ww]atch|coming|closing|[Cc]ontact|Indianer|[Hh]urry|tracers?|[Jj]am")
def lvl(t):return 2 if U2.search(t) else 1 if U1.search(t) else 0
PAR={0:(1.0,1.0),1:(.92,1.02),2:(.85,1.05)}
part=int(sys.argv[1]);N=int(sys.argv[2])
C=json.load(open('de_lines.json'))
spks=sorted(set(c[0] for c in C));mine=[s for i,s in enumerate(spks) if i%N==part]
sos=butter(4,[320,3300],'bandpass',fs=22050,output='sos')
def trim(a):
    th=np.abs(a).max()*.03;idx=np.where(np.abs(a)>th)[0]
    return a[max(idx[0]-200,0):idx[-1]+400] if len(idx) else a
OUT='/home/claude/tts/de/out';os.makedirs(OUT,exist_ok=True)
for sp in mine:
    if os.path.exists(f'{OUT}/{sp}.mp3'):continue
    items=[(t,d) for s,t,d in C if s==sp];off={};buf=[];pos=0;gap=np.zeros(int(.12*22050))
    for t,d in items:
        L=lvl(t);ls,pt=PAR[L];mk,pf=VO[sp];V=M[mk]
        sid=(1 if L==2 else 4) if mk==TE else None
        cfg=SynthesisConfig(speaker_id=sid,length_scale=ls*LS.get(sp,1.0))
        a=np.concatenate([ch.audio_int16_array for ch in V.synthesize(d,syn_config=cfg)]).astype(float)
        if V.config.sample_rate!=22050:a=resample(a,int(len(a)*22050/V.config.sample_rate))
        pt*=pf
        a=trim(a)
        if pt!=1.0:a=resample(a,int(len(a)/pt))
        drive=.55-.08*L
        a=sosfilt(sos,a);a=np.tanh(a/(np.abs(a).max()*drive))*0.9;a=a/np.abs(a).max()*(.82+.05*L)
        off[t]=[round(pos/22050,3),round(len(a)/22050,3)];buf+=[a,gap];pos+=len(a)+len(gap)
    y=(np.concatenate(buf)*32767).astype(np.int16)
    w=wave.open(f'{OUT}/{sp}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(y.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{OUT}/{sp}.wav','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','24k',f'{OUT}/{sp}.mp3'])
    os.remove(f'{OUT}/{sp}.wav');json.dump(off,open(f'{OUT}/{sp}.json','w'),ensure_ascii=False)
    print(sp,len(items),round(pos/22050),'s',os.path.getsize(f'{OUT}/{sp}.mp3'),flush=True)
