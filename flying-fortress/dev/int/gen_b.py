# pek suara _k (kisah kru, pilot bertanya, kumpulan lain): python3 gen_k.py us|de ; baris dari /tmp/vl_*.txt (dev/int/vl.json)
import json,sys
src=open('/home/claude/tts/w/gen_w.py').read()
a=src.index('from scipy.signal import butter');de=sys.argv[1]=='de'
J=json.load(open('/home/claude/tts/k/vlb_%s.txt'%sys.argv[1]));seen=[]
for _,d in J:
    k=tuple(d.split(': ',1))
    if k not in seen:seen.append(k)
import os,numpy as np,wave,subprocess
if de:
    os.chdir('/home/claude/tts/de/w');exec(open('gen_de.py').read().split('part=int')[0])
    from scipy.signal import resample
    exec(open('/home/claude/tts/k/trb.py').read());L=[(s,t,G[t]) for s,t in seen]
else:
    sys.path.insert(0,'/home/claude/tts');os.chdir('/home/claude/tts')
    from f0 import synth,ids
    exec(open('gen.py').read().split('part=int')[0].split('from f0 import synth,ids')[1]);L=[(s,t,t) for s,t in seen]
exec(src[a:].replace("{sp}_w","{sp}_b").replace("sp+'_w'","sp+'_b'"))
