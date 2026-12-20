import json,numpy as np,io,wave,sys
from piper import PiperVoice, SynthesisConfig
v=PiperVoice.load('vctk.onnx')
ids=json.load(open('vctk.onnx.json'))['speaker_id_map']
def synth(text,sid,ls=1.0):
    cfg=SynthesisConfig(speaker_id=sid,length_scale=ls)
    out=[]
    for ch in v.synthesize(text,syn_config=cfg): out.append(ch.audio_int16_array)
    return np.concatenate(out)
def f0(a,sr=22050):
    a=a.astype(float);fr=1024;res=[]
    for i in range(0,len(a)-fr*2,fr//2):
        x=a[i:i+fr*2];x=x-x.mean()
        if np.abs(x).mean()<300:continue
        ac=np.correlate(x,x,'full')[len(x)-1:]
        lo,hi=int(sr/300),int(sr/70)
        k=lo+np.argmax(ac[lo:hi]);
        if ac[k]>.5*ac[0]:res.append(sr/k)
    return float(np.median(res)) if res else 0
if __name__=='__main__':
    r={}
    for n,sid in ids.items():
        a=synth("Bandit at three o'clock high, coming in fast.",sid);r[n]=(sid,f0(a),len(a)/22050)
    json.dump(r,open('f0.json','w'))
    for n,(s,f,d) in sorted(r.items(),key=lambda x:x[1][1]):print(n,s,round(f),round(d,2))
