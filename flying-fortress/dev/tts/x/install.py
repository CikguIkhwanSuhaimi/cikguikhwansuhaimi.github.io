# pasang pek x ke audio/ (US) dan audio_de/ (DE) dan kemas idx.json
import json,shutil,glob,os
for pre,d in (('us','/home/claude/tts/pub/audio'),('de','/home/claude/kubu/audio_de')):
    ix=json.load(open(d+'/idx.json'))
    for f in glob.glob(f'/home/claude/tts/x/{pre}_*+x.mp3'):
        sp=os.path.basename(f)[len(pre)+1:-6];k=sp+'_x'
        shutil.copy(f,f'{d}/{k}.mp3');ix[k]=json.load(open(f[:-4]+'.json'))
    if pre=='de':
        for a,b in json.load(open('/home/claude/tts/x/alias_de.json')):   # teks selepas deTx
            for k in ix:
                if k.endswith('_x') and a in ix[k]:ix[k][b]=ix[k][a]
    json.dump(ix,open(d+'/idx.json','w'),ensure_ascii=False)
    print(pre,[k for k in ix if k.endswith('_x')])
