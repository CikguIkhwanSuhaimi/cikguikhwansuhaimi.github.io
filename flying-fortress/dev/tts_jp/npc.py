# suara latar: askar Jepun (Open JTalk, HTS Voice "NIT ATR503 M001", CC BY 3.0, tiga watak melalui pyworld) dan orang rumah panjang (BM, Piper id + pyworld). -> audio/npc.mp3 + npc.json
import re,json,wave,subprocess,numpy as np,pyworld as pw,sys
import pyopenjtalk as oj
from pyopenjtalk.htsengine import HTSEngine
from scipy.signal import resample_poly
SR=16000;E=HTSEngine(b'/home/claude/tts/jp/m.htsvoice');JS=open('/home/claude/kubu/src/js/suara.js').read()
def raw(t,sp):
    E.set_speed(sp);E.add_half_tone(0);x=E.synthesize(oj.extract_fullcontext(t));f=E.get_sampling_frequency();return x.astype(float)/32768.,f
# watak: nada, formant, laju, julat intonasi
V={'0':(.95,1.0,.94,1.25),'1':(1.22,1.07,1.02,1.35),'2':(.80,.93,.87,1.15)}
def jp(t,v,sh):
    k,fr,sp,iv=V[v];x,sr=raw(t.replace('！','。'),sp*(1.08 if sh else 1));f,tm=pw.harvest(x,sr,f0_floor=60,f0_ceil=300);q=pw.cheaptrick(x,f,tm,sr);ap=pw.d4c(x,f,tm,sr);n=q.shape[1];ix=np.minimum(np.arange(n)/fr,n-1);lo=ix.astype(int);hi=np.minimum(lo+1,n-1);w=ix-lo;W=lambda S:np.ascontiguousarray(S[:,lo]*(1-w)+S[:,hi]*w)
    q,ap=W(q),W(ap);m=np.exp(np.mean(np.log(f[f>0]))) if (f>0).any() else 110;g=np.where(f>0,m*(np.maximum(f,1)/m)**(iv*(1.25 if sh else 1))*k*(1.42 if sh else 1),0)
    if sh:   # menjerit: lebih tenaga di jalur tinggi
        fq=np.arange(n)/n*sr/2;q=q*(1+3.2*np.clip((fq-900)/1600,0,1)*np.clip((5200-fq)/1500,0,1))[None]
    y=pw.synthesize(g,q,ap,sr)
    if sh:y=np.tanh(y/np.abs(y).max()*2.0)
    return resample_poly(y,SR//100,sr//100)
import importlib.util
from piper import PiperVoice,SynthesisConfig
P=PiperVoice.load('/home/claude/tts/id/id_ID-news_tts-medium.onnx');MY={'m':(.50,.87,1.02),'e':(.41,.83,1.18),'w':(.92,1.0,1.02),'k':(1.32,1.14,.98)}
def bm(t,v):
    k,fr,ls=MY[v];x=np.concatenate([c.audio_int16_array for c in P.synthesize(t,syn_config=SynthesisConfig(length_scale=ls))]).astype(float)/32768.;sr=22050;f,tm=pw.harvest(x,sr,f0_floor=120,f0_ceil=450);q=pw.cheaptrick(x,f,tm,sr);ap=pw.d4c(x,f,tm,sr);n=q.shape[1];ix=np.minimum(np.arange(n)/fr,n-1);lo=ix.astype(int);hi=np.minimum(lo+1,n-1);w=ix-lo;W=lambda S:np.ascontiguousarray(S[:,lo]*(1-w)+S[:,hi]*w);y=pw.synthesize(f*k,W(q),W(ap),sr);return resample_poly(y,160,220)
def trim(a):
    i=np.where(np.abs(a)>np.abs(a).max()*.02)[0];return a[max(i[0]-120,0):i[-1]+500]
J=json.loads(re.search(r'/\*DATA\*/(.*?)/\*END\*/',JS,re.S).group(1));L=[]
for d in J['dlg']:
    for i,t in enumerate(d):
        for a,b in(('0','1'),('2','0'),('1','2')):L.append((a if i%2==0 else b,t,0))
for c,ts in J['one'].items():
    for t in ts:
        for v in'012':L.append((v,t,c in('alert','pegang')))
for d in J['bm']:
    for v,t in d:L.append((v,t,0))
seen={};buf=[];pos=0
for v,t,sh in L:
    k=v+'|'+t
    if k in seen:continue
    a=trim(jp(t,v,sh) if v in V else bm(t,v));a=a/np.sqrt(np.mean(a**2))*.13;a=np.tanh(a/.95)*.95;a=np.concatenate([a,np.zeros(900)]);seen[k]=[round(pos/SR,3),round((len(a)-900)/SR,3)];buf.append(a);pos+=len(a)
y=(np.clip(np.concatenate(buf),-1,1)*32000).astype(np.int16);w=wave.open('/tmp/npc.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(y.tobytes());w.close()
D='/home/claude/tts/pub/audio/';subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/npc.wav','-c:a','libmp3lame','-b:a','32k',D+'npc.mp3']);json.dump(seen,open(D+'npc.json','w'),ensure_ascii=False,separators=(',',':'));print(len(seen),round(pos/SR),'s')
