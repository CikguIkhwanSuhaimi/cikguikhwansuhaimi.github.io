import json,sys,numpy as np,wave,subprocess,os
sys.path.insert(0,'/home/claude/tts');os.chdir('/home/claude/tts')
from scipy.signal import butter,sosfilt
from f0 import synth,ids
exec(open('gen.py').read().split('part=int')[0].split('from f0 import synth,ids')[1])
J=json.load(open('/home/claude/tts/td/lines_t.json'));L=[(s,t) for s in J for t in J[s]]
sos=butter(4,[320,3300],'bandpass',fs=22050,output='sos')
def trim(a):
    th=np.abs(a).max()*.03;idx=np.where(np.abs(a)>th)[0];return a[max(idx[0]-200,0):idx[-1]+400]
by={}
for sp,t in L:by.setdefault(sp,[]).append(t)
for sp,items in by.items():
    off={};buf=[];pos=0;gap=np.zeros(int(.12*22050))
    for t in items:
        a=synth(t,ids[VO[sp]] if sp in VO else ids['p254'],LS.get(sp,1.0)).astype(float);a=trim(a);a=sosfilt(sos,a);a=np.tanh(a/(np.abs(a).max()*.55))*0.9;a=a/np.abs(a).max()*.85
        off[t]=[round(pos/22050,3),round(len(a)/22050,3)];buf+=[a,gap];pos+=len(a)+len(gap)
    y=(np.concatenate(buf)*32767).astype(np.int16);fn=f'/home/claude/tts/td/{sp}_t'
    w=wave.open(fn+'.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(y.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',fn+'.wav','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','24k',fn+'.mp3']);os.remove(fn+'.wav')
    json.dump(off,open(fn+'.json','w'));print(sp,off)
