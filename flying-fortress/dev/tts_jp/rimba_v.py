import json,wave,subprocess,numpy as np,re
from scipy.signal import resample_poly
from fractions import Fraction
from piper import PiperVoice,SynthesisConfig
import f0
V=PiperVoice.load('id/id_ID-news_tts-medium.onnx')
def idn(t,ls):
    return np.concatenate([c.audio_int16_array for c in V.synthesize(t,syn_config=SynthesisConfig(length_scale=ls))]).astype(float)
def pit(a,k):  # k>1 = lebih tinggi dan pendek
    f=Fraction(1/k).limit_denominator(60);return resample_poly(a,f.numerator,f.denominator)
src=open('/home/claude/kubu/src/js/rimba.js').read()+open('/home/claude/kubu/src/js/jelajah.js').read()+open('/home/claude/kubu/src/js/haiwan.js').read()+open('/home/claude/kubu/src/js/catatan.js').read()+open('/home/claude/kubu/src/js/dunia.js').read()+open('/home/claude/kubu/src/js/khemah.js').read()+open('/home/claude/kubu/src/js/ilang.js').read()
L=[]
for w,t in re.findall(r"rm(?:Say|Talk)\('(\w+)','([^']+)'",src):L.append((w,t))
L+=[('Hunter',t) for t in('Tampoi. Yang masak, manis.','Tepus. Kupas, makan isi putihnya.','Periuk kera. Yang masih tertutup, airnya bersih.','Yang merah ini jangan. Racun.')]
L+=[('You',t) for t in('Voices. That is not English.','Somebody is coming. Boots.')]

L+=[('You',t) for t in re.findall(r"say:'([^']+)'",src)]
import pyworld as pw,os
names=re.findall(r"name:'(\w+)'",open('/home/claude/kubu/src/js/data.js').read()) if os.path.exists('/home/claude/kubu/src/js/data.js') else []
MATE=['Do not shoot! It is me!','Am I glad to see you.','My arm is cut up bad.']
VO={'Hank':'p254','Jack':'p245','Zeke':'p232','Eddie':'p286','Walt':'p345','Frank':'p259','Ray':'p226','Dan':'p251','Pilot':'p237','Co-pilot':'p316','You':'p278','Airman':'p326'}
LS={'Hank':1.12,'Jack':1.05,'Walt':1.1,'Eddie':.92,'You':1.08,'Airman':1.0}
L+=[(n,t) for n in VO if n not in('You','Airman') for t in MATE]
MY={'Hunter':(.50,.87,1.02),'Captive':(.56,.92,1.06),'Headman':(.41,.83,1.18),'Woman':(.92,1.0,1.05)}
def conv(a,k,fr):
    x=a/32768.;f,t=pw.harvest(x,22050,f0_floor=120,f0_ceil=450);sp=pw.cheaptrick(x,f,t,22050);ap=pw.d4c(x,f,t,22050);n=sp.shape[1];ix=np.minimum(np.arange(n)/fr,n-1)
    lo=ix.astype(int);hi=np.minimum(lo+1,n-1);w=ix-lo;W=lambda S:S[:,lo]*(1-w)+S[:,hi]*w
    return pw.synthesize(f*k,np.ascontiguousarray(W(sp)),np.ascontiguousarray(W(ap)),22050)
def trim(a):
    th=np.abs(a).max()*.02;i=np.where(np.abs(a)>th)[0];return a[max(i[0]-200,0):i[-1]+900]
seen={};buf=[];pos=0
for w,t in L:
    k=w+'|'+t
    if k in seen:continue
    if w in MY:
        kk,fr,ls=MY[w];a=conv(idn(t,ls),kk,fr)
    else:a=f0.synth(t,f0.ids[VO[w]],LS.get(w,1.0)).astype(float)
    a=trim(a);r=np.sqrt(np.mean(a**2));a=a/r*.13;p=np.abs(a).max();a=np.tanh(a/.95)*.95 if p>.9 else a
    a=np.concatenate([a,np.zeros(2600)]);seen[k]=[round(pos/22050,3),round(len(a)/22050-.09,3)];buf.append(a);pos+=len(a)
y=(np.clip(np.concatenate(buf),-1,1)*32000).astype(np.int16)
w=wave.open('/tmp/rimba.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(y.tobytes());w.close()
for d in('/home/claude/tts/pub/audio/',):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/rimba.wav','-c:a','libmp3lame','-b:a','40k',d+'rimba.mp3']);json.dump(seen,open(d+'rimba.json','w'),ensure_ascii=False,separators=(',',':'))
for w in('Hunter','Headman','Woman','You','Airman'):
    k=[q for q in seen if q.startswith(w)][0];o,d=seen[k];print(w,round(f0.f0(y[int(o*22050):int((o+d)*22050)])),'Hz')
print(len(seen),pos/22050)
