# FlightGear AC3D -> geo JSON pejuang (hidung +z, paksi tujahan y 0). Guna: python3 fg2geo.py <cfg>
import ac,math,json,base64,struct,os,re,sys
from PIL import Image
CFG={
 'spit':dict(ac='/home/claude/fg/Spitfire/Models/spitfireIIa.ac',pre='spit',ycut=0.0),
 'hurri':dict(ac='/home/claude/fg/Hurricane/Models/hurricane-ver-29.ac',pre='hurri',ycut=None),
}[sys.argv[1]]
mats,objs=ac.parse(CFG['ac']);D=os.path.dirname(CFG['ac'])
GEAR=re.compile(r'^(Tyre|Hub|Leg|drum|wheel-nuts|centre-nut|Chocks|Axle|Strut|Arm|Radius-Arm|Stirrup|Shaft|Door-OS|Door-IS|Door-Edge|Wheel-?[Ww]ell|Housing)',re.I)
JUNK=re.compile(r'(Rain$|^line$|^disk$|^lcalculated$|PropellerDisk|^rect$)',re.I)
PROP=re.compile(r'^(Propeller\d|Spinner)',re.I)
ally=[v[1] for o in objs for v in o['wverts']];
ycut=CFG['ycut'] if CFG['ycut'] is not None else (min(ally)+max(ally))/2-0.2
keep=[]
for o in objs:
    if not o['wverts']:continue
    nm=o['name'];ys=[v[1] for v in o['wverts']]
    if JUNK.search(nm):continue
    if GEAR.search(nm) and max(ys)<ycut:continue
    keep.append(o)
# hab dari spinner
sp=[v for o in keep if PROP.search(o['name']) for v in o['wverts']]
hub=[(min(v[i] for v in sp)+max(v[i] for v in sp))/2 for i in range(3)]
xs=[v[0] for o in keep for v in o['wverts']];xc=(min(xs)+max(xs))/2
G=lambda v:(v[2],v[1]-hub[1],-(v[0]-xc))      # hidung -x_ac -> +z
TEX={}
def texfile(t):
    if t in TEX:return TEX[t]
    src=None
    for d in (D,os.path.join(D,'..'),os.path.join(D,'Liveries')):
        p=os.path.join(d,t)
        if os.path.exists(p):src=p;break
    if not src:TEX[t]=None;return None
    name=CFG['pre']+'_'+re.sub(r'[^A-Za-z0-9_-]','_',os.path.splitext(t)[0])+'.png'
    im=Image.open(src);im=im.convert('RGBA');
    if max(im.size)>1024:im=im.resize((1024,1024))
    im.save('/home/claude/kubu/'+name);TEX[t]=name;return name
bins={'body':{},'prop':{}};MATS={}
for o in keep:
    nm=o['name'];W=[G(v) for v in o['wverts']];cat='prop' if PROP.search(nm) else 'body'
    tris=[];fm=[]
    for s in o['surfs']:
        if (s['flags']&0xF)!=0:continue
        r=s['refs']
        for k in range(1,len(r)-1):tris.append((r[0],r[k],r[k+1]));fm.append(s['mat'])
    if not tris:continue
    fn=[]
    for t in tris:
        a,b,c=[W[x[0]] for x in t];u=[b[i]-a[i] for i in range(3)];v=[c[i]-a[i] for i in range(3)]
        n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];l=math.sqrt(sum(x*x for x in n)) or 1;fn.append([x/l for x in n])
    inc={}
    for fi,t in enumerate(tris):
        for x in t:inc.setdefault(x[0],[]).append(fi)
    cc=math.cos(math.radians(o['crease']))
    tf=texfile(o['tex']) if o['tex'] else None
    for fi,t in enumerate(tris):
        m=mats[fm[fi]] if fm[fi]<len(mats) else {'rgb':[1,1,1],'trans':0}
        glass=m['trans']>.3 or (o['tex'] in (None,'blank.png') and m['trans']>.1)
        key=('glass' if glass else (tf or 'c%02x%02x%02x'%tuple(int(min(1,c)*255) for c in m['rgb'])))
        if key not in MATS:MATS[key]={'blend':True} if glass else ({'tex':tf} if tf else {'col':'#'+key[1:]})
        B=bins[cat].setdefault(key,[[],[],[]])
        for x in t:
            acc=[0,0,0]
            for fj in inc[x[0]]:
                if sum(fn[fi][i]*fn[fj][i] for i in range(3))>=cc:acc=[acc[i]+fn[fj][i] for i in range(3)]
            l=math.sqrt(sum(a*a for a in acc)) or 1;p=list(W[x[0]])
            if cat=='prop':p=[p[0],p[1],p[2]-(-(hub[0]-xc))]
            B[0]+=p;B[1]+=[a/l for a in acc];B[2]+=[x[1],1-x[2]]
HUBG=[0,0,-(hub[0]-xc)]
from lodm import lod
bins['body_lo']=lod(bins['body'],.16,lambda m:'blend' in MATS[m])
b64=lambda arr,fmt:base64.b64encode(struct.pack('<%d%s'%(len(arr),fmt),*arr)).decode()
out={'meshes':{},'mats':MATS}
for mesh,B in bins.items():
    prims=[]
    for k,(P,N,U) in B.items():
        n=len(P)//3;D={};P2=[];N2=[];U2=[];IX=[]
        for i in range(n):
            kk=tuple(round(x,4) for x in P[i*3:i*3+3]+N[i*3:i*3+3]+U[i*2:i*2+2])
            if kk not in D:D[kk]=len(D);P2+=P[i*3:i*3+3];N2+=N[i*3:i*3+3];U2+=U[i*2:i*2+2]
            IX.append(D[kk])
        prims.append({'mat':k,'pos':b64(P2,'f'),'nrm':b64(N2,'f'),'uv':b64(U2,'f'),'idx':b64(IX,'I')})
    out['meshes'][mesh]={'t':HUBG if mesh=='prop' else [0,0,0],'prims':prims}
    print(mesh,sum(len(v[0])//9 for v in B.values()),'tri')
json.dump(out,open('/home/claude/kubu/%sgeo.json'%CFG['pre'],'w'))
allp=[W for o in keep for W in [G(v) for v in o['wverts']]]
print('bbox',[round(min(p[i] for p in allp),2) for i in range(3)],[round(max(p[i] for p in allp),2) for i in range(3)],'hub',HUBG,'tex',TEX,'mats',len(MATS))
