import json,numpy as np,sys
sys.path.insert(0,'/home/claude/tts')
from piper import PiperVoice, SynthesisConfig
from f0 import f0
v=PiperVoice.load('/home/claude/tts/de/de_DE-mls-medium.onnx')
ids=json.load(open('/home/claude/tts/de/de_DE-mls-medium.onnx.json'))['speaker_id_map']
r={}
for n,sid in ids.items():
    out=[c.audio_int16_array for c in v.synthesize("Indianer auf drei Uhr hoch, sie kommen schnell rein!",syn_config=SynthesisConfig(speaker_id=sid))]
    a=np.concatenate(out);r[n]=(sid,f0(a),len(a)/22050)
json.dump(r,open('/home/claude/tts/de/f0de.json','w'))
L=sorted(r.items(),key=lambda x:x[1][1]);print(len([1 for k,x in L if 0<x[1]<150]));print([(k,round(x[1])) for k,x in L[:60]])
