# Kecilkan fail model dan gambar untuk muat turun. Jalankan SELEPAS mana-mana *geo.json / crew / face / png berubah.
#   python3 /home/claude/int/pack.py            -> /home/claude/kubu/*.q.json dan *.webp
# Model: kedudukan 16-bit ikut kotak sempadan, normal 8-bit, uv 16-bit; beza berturut + pisah bait + deflate. muat.js memulihkannya kepada bentuk asal.
import json,base64,zlib,os,sys,glob
import numpy as np
from PIL import Image
K='/home/claude/kubu/'
MESH=['b17geo','he111geo','p51geo','p47geo','bfgeo','spitgeo','hurrigeo','bf110geo','zerogeo','ki43geo','p38geo','jvxgeo','vehgeo','b24geo','lbgeo','intlbgeo','intusgeo','intdegeo','intdrusgeo','intdrdegeo','crewus','crewde','faceus','facede','rakyat']
FL={'pos':('<f4',3),'nrm':('<f4',3),'uv':('<f4',2),'idx':('<u4',1)}
IN={'p':('<i2',3),'n':('i1',3),'c':('u1',3),'u':('<u2',2),'i':('<u2',1),'s':('u1',1),'t':('<u2',2),'rem':('<u4',1),'remi':('<u4',1)}
def planes(a):   # pisah bait
    b=np.ascontiguousarray(a).view(np.uint8).reshape(a.size,a.itemsize);return b.T.tobytes()
def zz(a,bits):  # beza berturut, zigzag
    a=a.astype(np.int64);d=np.diff(a,axis=0,prepend=np.zeros_like(a[:1]));z=np.where(d>=0,d*2,-d*2-1);return (z&((1<<bits)-1)).astype({8:np.uint8,16:np.uint16,32:np.uint32}[bits])
def delta(a,bits):  # modulo, boleh dipulihkan tepat
    a=a.astype(np.int64);d=np.diff(a,axis=0,prepend=np.zeros_like(a[:1]));m=1<<bits;d=((d+m//2)%m)-m//2;z=np.where(d>=0,d*2,-d*2-1);return z.astype({8:np.uint8,16:np.uint16,32:np.uint32}[bits])
rep=[]
for f in MESH:
    J=json.load(open(K+f+'.json'));A=[];raw=[]
    def put(s,k,int_,box=None):
        T,n=(IN if int_ else FL)[k];a=np.frombuffer(base64.b64decode(s),T).reshape(-1,n);m={'n':n,'l':len(a)}
        if not int_ and k in('pos','uv'):
            lo,hi=(box if box and k=='pos' else (a.min(0).astype(float),a.max(0).astype(float)));r=np.maximum(hi-lo,1e-9);q=np.round((a-lo)/r*65535).astype(np.int64);m.update(t='f16',lo=[float(x) for x in lo],r=[float(x/65535) for x in r]);d=delta(q,16)
        elif not int_ and k=='nrm':
            q=np.clip(np.round(a*1023),-1023,1023).astype(np.int64);m.update(t='f11');d=delta(q,16)
        else:
            t=a.dtype.str[1:];m.update(t=t);d=delta(a,a.itemsize*8)
        raw.append(b''.join(planes(d[:,j]) for j in range(n)));m['b']=len(raw[-1]);A.append(m);return {'$':len(A)-1}
    def walk(o,int_,box=None):
        if isinstance(o,dict):
            if 'prims' in o:
                q=[np.frombuffer(base64.b64decode(p['pos']),'<f4').reshape(-1,3) for p in o['prims']];q=[x for x in q if len(x)];box=(np.min([x.min(0) for x in q],0).astype(float),np.max([x.max(0) for x in q],0).astype(float))
            for k,v in list(o.items()):
                if isinstance(v,str) and k in (IN if int_ else FL) and (len(v)>40):o[k]=put(v,k,int_,box)
                elif isinstance(v,(dict,list)):walk(v,int_,box)
        elif isinstance(o,list):
            for v in o:
                if isinstance(v,(dict,list)):walk(v,int_,box)
    int_=not f.endswith('geo') or f.startswith('int')
    if f.startswith('int'):IN['i']=('<u4',1)
    else:IN['i']=('<u2',1)
    walk(J,int_)
    for m in (J.get('mats') or {}).values():pass
    c=zlib.compressobj(9,zlib.DEFLATED,-15,9);z=c.compress(b''.join(raw))+c.flush()
    s=json.dumps({'q':1,'a':A,'h':J,'z':base64.b64encode(z).decode()},separators=(',',':'));open(K+f+'.q.json','w').write(s);rep.append((f,os.path.getsize(K+f+'.json'),len(s)))
# gambar: data (peta matahari, alpha tepat) tanpa rugi, selebihnya mutu tinggi
import re
src=''.join(open(g).read() for g in glob.glob(K+'src/js/*.js'));U=set(re.findall(r"[\w.-]+\.(?:png|jpg)",src))
for f in MESH:
    for m in (json.load(open(K+f+'.json')).get('mats') or {}).values() if f.endswith('geo') and not f.startswith('int') else []:
        if m.get('tex'):U.add(m['tex'])
U|={'hw_tedung.png','rk_barang.png','rk_bbatang.png','rk_bdaun.png','int_us.png','int_de.png','sun_us.png','sun_de.png'};L=[]
for u in sorted(U):
    p=K+u
    if not os.path.exists(p):continue
    i=Image.open(p);i=i.convert('RGBA' if 'A' in i.getbands() or i.mode=='P' and 'transparency' in i.info else 'RGB')
    if i.mode=='RGBA' and i.getchannel('A').getextrema()==(255,255):i=i.convert('RGB')
    o=p.rsplit('.',1)[0]+'.webp';ll=u.startswith('sun_') or i.size[0]*i.size[1]<=70000
    if ll:i.save(o,'WEBP',lossless=True,quality=100,method=6,exact=True)
    else:i.save(o,'WEBP',quality=91,alpha_quality=100,method=6)
    a,b=os.path.getsize(p),os.path.getsize(o)
    if b<a*.95:L.append(u);rep.append((u,a,b))
    else:os.remove(o)
js=open(K+'src/js/muat.js').read();js=re.sub(r"const LDW=new Set\(.*?\);","const LDW=new Set("+json.dumps(L,separators=(',',':'))+");",js,flags=re.S) if 'const LDW=' in js else js;open(K+'src/js/muat.js','w').write(js)
for r in rep:print(*r,'%.0f%%'%(100*r[2]/r[1]))
for d in(K,'/home/claude/t/'):
    for f in glob.glob(K+'*.q.json')+glob.glob(K+'*.webp'):
        if d!=K:open(d+os.path.basename(f),'wb').write(open(f,'rb').read())
print('JUMLAH',sum(r[1] for r in rep),sum(r[2] for r in rep))
