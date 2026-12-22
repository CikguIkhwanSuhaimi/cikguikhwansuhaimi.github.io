# pasang pek utama + sembang Jerman; semua kunci lama mesti wujud
import json,shutil,glob,os
d='/home/claude/kubu/audio_de';ix=json.load(open(d+'/idx.json'));bad=0
P=[(os.path.basename(f)[:-4],f) for f in glob.glob('/home/claude/tts/de/out/*.mp3')]+[(os.path.basename(f)[3:-4],f) for f in glob.glob('/home/claude/tts/c2/de_*_c.mp3')]
for k,f in P:
    n=json.load(open(f[:-4]+'.json'));o=ix.get(k,{});inv={}
    for t,v in o.items():inv.setdefault(tuple(v),[]).append(t)
    for t,v in o.items():
        if t in n:continue
        a=next((x for x in inv[tuple(v)] if x in n),None)   # alias: teks lain, klip sama
        if a:n[t]=n[a]
        else:bad+=1;print('TIADA',k,t[:90])
    x=set(n)-set(o)
    print(k,len(o),'->',len(n),'baru',len(x));ix[k]=n;shutil.copy(f,f'{d}/{k}.mp3')
if bad:print('BAD',bad)
else:json.dump(ix,open(d+'/idx.json','w'),ensure_ascii=False)
