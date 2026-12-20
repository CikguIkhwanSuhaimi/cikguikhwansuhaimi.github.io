import json,sys,numpy as np,wave,subprocess,os
from scipy.signal import butter,sosfilt
from f0 import synth,ids
VO={'Hank':'p254','Jack':'p245','Zeke':'p232','Eddie':'p286','Walt':'p345','Frank':'p259','Ray':'p226','Dan':'p251','Pilot':'p237','Mustang':'p274','Eagle':'p316','Swallow':'p302','Falcon':'p363','Hawk':'p247','You':'p278','Control':'p284'}
LS={'Hank':1.12,'Jack':1.05,'Zeke':1.0,'Eddie':.88,'Walt':1.1,'Frank':.97,'Ray':1.0,'Dan':.92,'Pilot':1.05,'Mustang':.9,'You':1.0,'Control':1.05}
part=int(sys.argv[1]);N=int(sys.argv[2])
C=json.load(open('corpus.json'))
spks=sorted(set(c[0] for c in C))
mine=[s for i,s in enumerate(spks) if i%N==part]
sos=butter(4,[320,3300],'bandpass',fs=22050,output='sos')
def trim(a):
    th=np.abs(a).max()*.03;idx=np.where(np.abs(a)>th)[0]
    return a[max(idx[0]-200,0):idx[-1]+400] if len(idx) else a
os.makedirs('out',exist_ok=True)
for sp in mine:
    items=[t for s,t in C if s==sp];off={};buf=[];pos=0;gap=np.zeros(int(.12*22050))
    for t in items:
        a=synth(t,ids[VO[sp]] if sp in VO else ids['p254'],LS.get(sp,1.0)).astype(float)
        a=trim(a);a=sosfilt(sos,a);a=np.tanh(a/ (np.abs(a).max()*.55))*0.9  # soft clip, radio crunch
        a=a/np.abs(a).max()*.85
        off[t]=[round(pos/22050,3),round(len(a)/22050,3)];buf+= [a,gap];pos+=len(a)+len(gap)
    y=(np.concatenate(buf)*32767).astype(np.int16)
    w=wave.open(f'out/{sp}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(y.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{sp}.wav','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','24k',f'out/{sp}.mp3'])
    os.remove(f'out/{sp}.wav');json.dump(off,open(f'out/{sp}.json','w'))
    print(sp,len(items),round(pos/22050),'s',os.path.getsize(f'out/{sp}.mp3'),flush=True)
