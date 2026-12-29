# senarai fail untuk "DOWNLOAD EVERYTHING" (jaga.js): hanya versi yang benar-benar dimuat (webp dan .q.json bila ada)
import os,sys,json,hashlib
D=sys.argv[1];S=set(os.listdir(D));L=[]
SK={'sw.js','ver.json','files.json','index.html','manifest.json','b17.json','b17.glb','peerjs.min.js','three.min.js'}
def add(r):
    b=open(os.path.join(D,r),'rb').read();L.append([r,len(b),hashlib.md5(b).hexdigest()[:7]])
for n in sorted(S):
    p=os.path.join(D,n)
    if os.path.isdir(p):
        if n in('audio','audio_de','music'):
            for q in sorted(os.listdir(p)):add(n+'/'+q)
        continue
    b,x=os.path.splitext(n)
    if n in SK or n.startswith('icon-'):continue
    if x in('.png','.jpg') and b+'.webp' in S:continue
    if x=='.json' and not n.endswith('.q.json') and b+'.q.json' in S:continue
    add(n)
json.dump({'f':L},open(os.path.join(D,'files.json'),'w'),separators=(',',':'),ensure_ascii=False);print('files.json',len(L),round(sum(q[1] for q in L)/1e6,1),'MB')
