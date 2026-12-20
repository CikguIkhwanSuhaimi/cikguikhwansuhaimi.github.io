# Bf 110 (FlightGear, Emmanuel Baranger, GPL v2) -> bf110geo.json. Frame pejuang: hidung +z, paksi tujahan y 0.
import ac,math,json,base64,struct,shutil,re
from lodm import lod
R='/home/claude/fg/bf110/Models/'
mats,objs=ac.parse(R+'bf110.ac')
SKIP=re.compile(r'^(propblur|propdisc|antennesradar|roue|axe|porte|articule|shadow)')
keep=[o for o in objs if o['wverts'] and not SKIP.match(o['name'])]
bol={o['name']:o['wverts'] for o in objs if o['name'] in('bolG','bolD')}
cen=lambda W:[(min(p[i] for p in W)+max(p[i] for p in W))/2 for i in range(3)]
hG,hD=cen(bol['bolG']),cen(bol['bolD'])
xs=[v[0] for o in keep for v in o['wverts']];xc=(min(xs)+max(xs))/2;hy=hG[1]
G=lambda v:(v[2],v[1]-hy,-(v[0]-xc))
HG,HD=G(hG),G(hD)
bins={}
def add(o,mesh,mat,off):
    W=[G(v) for v in o['wverts']];tris=[]
    for s in o['surfs']:
        if (s['flags']&0xF)!=0:continue
        r=s['refs']
        for k in range(1,len(r)-1):tris.append((r[0],r[k],r[k+1]))
    fn=[]
    for t in tris:
        a,b,c=[W[x[0]] for x in t];u=[b[i]-a[i] for i in range(3)];v=[c[i]-a[i] for i in range(3)]
        n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];l=math.sqrt(sum(x*x for x in n)) or 1;fn.append([x/l for x in n])
    inc={}
    for fi,t in enumerate(tris):
        for x in t:inc.setdefault(x[0],[]).append(fi)
    cc=math.cos(math.radians(o['crease']));B=bins.setdefault(mesh,{}).setdefault(mat,[[],[],[]])
    for fi,t in enumerate(tris):
        for x in t:
            acc=[0,0,0]
            for fj in inc[x[0]]:
                if sum(fn[fi][i]*fn[fj][i] for i in range(3))>=cc:acc=[acc[i]+fn[fj][i] for i in range(3)]
            l=math.sqrt(sum(a*a for a in acc)) or 1;p=W[x[0]]
            B[0]+=[p[0]-off[0],p[1]-off[1],p[2]-off[2]];B[1]+=[a/l for a in acc];B[2]+=[x[1],1-x[2]]
for o in keep:
    nm=o['name'];glass=o['tex'] is None
    if nm in('heliceG','bolG'):add(o,'prop','tex',HG)
    elif nm in('heliceD','bolD'):continue
    else:add(o,'body','glass' if glass else 'tex',(0,0,0))
bins['body_lo']=lod(bins['body'],.16)
b64=lambda arr,fmt:base64.b64encode(struct.pack('<%d%s'%(len(arr),fmt),*arr)).decode()
out={'meshes':{},'mats':{'tex':{'tex':'bf110_tex.png'},'glass':{'blend':True}},'hub2':list(HD)}
for mesh,B in bins.items():
    prims=[]
    for k,(P,N,U) in B.items():
        n=len(P)//3;D={};P2=[];N2=[];U2=[];IX=[]
        for i in range(n):
            kk=tuple(round(x,4) for x in P[i*3:i*3+3]+N[i*3:i*3+3]+U[i*2:i*2+2])
            if kk not in D:D[kk]=len(D);P2+=P[i*3:i*3+3];N2+=N[i*3:i*3+3];U2+=U[i*2:i*2+2]
            IX.append(D[kk])
        prims.append({'mat':k,'pos':b64(P2,'f'),'nrm':b64(N2,'f'),'uv':b64(U2,'f'),'idx':b64(IX,'I')})
    out['meshes'][mesh]={'t':list(HG) if mesh=='prop' else [0,0,0],'prims':prims}
    print(mesh,{k:len(v[0])//9 for k,v in B.items()})
json.dump(out,open('/home/claude/kubu/bf110geo.json','w'))
from PIL import Image
im=Image.open(R+'texture.png').convert('RGBA')
if max(im.size)>1024:im=im.resize((1024,1024))
im.save('/home/claude/kubu/bf110_tex.png');print('hubs',HG,HD, 'size',im.size)
