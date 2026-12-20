# He 111H (FlightGear, Emmanuel Baranger, GPL v2) -> he111geo.json. Frame game: hidung -z, x kanan, y atas.
import ac,math,json,base64,struct,shutil,sys
R='/home/claude/fg/he111b/Models/'
G=lambda v:(-v[2],v[1],v[0])
bins={}
def add(mesh,mat,tri):
    B=bins.setdefault(mesh,{}).setdefault(mat,[[],[],[]])
    for p,n,u in tri:B[0]+=p;B[1]+=n;B[2]+=u
def xf(off=(0,0,0),hd=0,pt=0,sc=1):
    ch,sh=math.cos(math.radians(hd)),math.sin(math.radians(hd));cp,sp=math.cos(math.radians(pt)),math.sin(math.radians(pt))
    def f(v,n=False):
        x,y,z=v[0]*(1 if n else sc),v[1]*(1 if n else sc),v[2]*(1 if n else sc)
        y,z=y*cp-z*sp,y*sp+z*cp        # pitch (+ = hidung naik untuk arah -z)
        x,z=x*ch+z*sh,-x*sh+z*ch       # heading 180 = pusing balik
        return (x,y,z) if n else (x+off[0],y+off[1],z+off[2])
    return f
def objtris(o,X,mesh,mat):
    W=[G(v) for v in o['wverts']]
    tris=[]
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
    cc=math.cos(math.radians(o['crease']))
    for fi,t in enumerate(tris):
        tri=[]
        for x in t:
            acc=[0,0,0]
            for fj in inc[x[0]]:
                if sum(fn[fi][i]*fn[fj][i] for i in range(3))>=cc:acc=[acc[i]+fn[fj][i] for i in range(3)]
            l=math.sqrt(sum(a*a for a in acc)) or 1
            tri.append((list(X(W[x[0]])),list(X([a/l for a in acc],True)),[x[1],1-x[2]]))
        add(mesh,mat,tri)
    return len(tris)
I=xf()
mats,objs=ac.parse(R+'he111.ac')
HUB={}
for o in objs:
    nm=o['name']
    if not o['wverts'] or nm.startswith(('propblur','propdisc')):continue
    if nm.startswith(('roue','axe','porte')):mesh='gear'
    elif nm.startswith(('helice','bol')):mesh='prop'+('R' if nm.endswith('D') else 'L')
    else:mesh='hull'
    glass=o['tex'] is None or nm.startswith('vitre')
    mat='glass' if glass else ('prop' if o['tex']=='prop.png' else 'tex')
    objtris(o,I,mesh,mat)
BOL={o['name']:[G(v) for v in o['wverts']] for o in objs if o['name'].startswith('bol')}
for k,b in (('propL','bolG'),('propR','bolD')):
    P=BOL[b];c=[(min(p[i] for p in P)+max(p[i] for p in P))/2 for i in range(3)];HUB[k]=c
    for m in bins[k].values():
        for i in range(0,len(m[0]),3):
            for j in range(3):m[0][i+j]-=c[j]
gb=min(min(p[1] for p in [G(v) for v in o['wverts']]) for o in objs if o['name'] in('roueD','roueG'))
tb=min(G(v)[1] for o in objs if o['name']=='roueA' for v in o['wverts'])
tz=[G(v)[2] for o in objs if o['name']=='roueA' for v in o['wverts']];mz=[G(v)[2] for o in objs if o['name']=='roueD' for v in o['wverts']]
print('gear bottom main',gb,'tail',tb,'main z',sum(mz)/len(mz),'tail z',sum(tz)/len(tz))
# dalaman (kabin, kerusi) — game frame sama
m2,io=ac.parse(R+'Interior/interior.ac')
for o in io:
    if o['wverts'] and o['tex']:objtris(o,I,'int','int')
# kru: model pilot FG (Augras/Baranger). game = (y-m, z-m, x-m) daripada offset xml FG
pm,po=ac.parse(R+'Pilot/ww2_pilot_old.ac')
CREW=[((-.273,.114,-5.82),0,0,True),((.16,-.25,-7.15),0,-8,False),((0,.70,-2.62),180,0,False)]
for off,hd,pt,stick in CREW:
    for o in po:
        if o['wverts'] and (stick or o['name']!='manche'):objtris(o,xf(off,hd,pt),'crew','pil')
# MG 15 (satu, arah -z)
gm,go=ac.parse(R+'Interior/Guns/guns.ac')
for o in go:
    if o['wverts']:n=objtris(o,I,'gun','gun')
GP=[g for g in bins['gun']['gun'][0]]
zs=GP[2::3];print('gun z range',min(zs),max(zs))
b64=lambda arr,fmt:base64.b64encode(struct.pack('<%d%s'%(len(arr),fmt),*arr)).decode()
# LOD rendah: pengelompokan bucu (grid) per bahan
def lod(B,cell):
    out={}
    for mat,(P,N,U) in B.items():
        if mat=='glass':continue
        key={};VP=[];VN=[];VU=[];cnt=[];T=[]
        for i in range(len(P)//3):
            p=P[i*3:i*3+3];n=N[i*3:i*3+3];k=(round(p[0]/cell),round(p[1]/cell),round(p[2]/cell),n[0]>0,n[1]>0,n[2]>0)
            if k not in key:key[k]=len(VP);VP.append([0,0,0]);VN.append([0,0,0]);VU.append(U[i*2:i*2+2]);cnt.append(0)
            j=key[k];VP[j]=[VP[j][a]+p[a] for a in range(3)];VN[j]=[VN[j][a]+n[a] for a in range(3)];cnt[j]+=1;T.append(j)
        VP=[[v/c for v in p] for p,c in zip(VP,cnt)]
        tris=[(T[a],T[a+1],T[a+2]) for a in range(0,len(T),3)];tris=[t for t in tris if len(set(t))==3];tris=list(dict.fromkeys(tris))
        P2=[];N2=[];U2=[]
        for t in tris:
            for j in t:
                l=math.sqrt(sum(x*x for x in VN[j])) or 1;P2+=VP[j];N2+=[x/l for x in VN[j]];U2+=VU[j]
        out[mat]=[P2,N2,U2]
    return out
bins['hull_lo']=lod(bins['hull'],.32)
W1=[1,1,1,1]
out={'meshes':{},'mats':{'tex':{'tex':'he111_tex.png','c':W1},'prop':{'tex':'he111_prop.png','c':W1},'glass':{'blend':True,'c':[.5,.58,.6,.3]},'int':{'tex':'he111_int.png','c':W1},'pil':{'tex':'he111_pilot.png','c':W1},'gun':{'tex':'he111_gun.png','c':W1}},
     'info':{'gearY':gb,'tailY':tb,'mainZ':sum(mz)/len(mz),'tailZ':sum(tz)/len(tz)}}
for mesh,B in bins.items():
    prims=[]
    for mat,(P,N,U) in B.items():
        n=len(P)//3;D={};P2=[];N2=[];U2=[];IX=[]
        for i in range(n):
            k=tuple(round(x,4) for x in P[i*3:i*3+3]+N[i*3:i*3+3]+U[i*2:i*2+2])
            if k not in D:D[k]=len(D);P2+=P[i*3:i*3+3];N2+=N[i*3:i*3+3];U2+=U[i*2:i*2+2]
            IX.append(D[k])
        prims.append({'mat':mat,'pos':b64(P2,'f'),'nrm':b64(N2,'f'),'uv':b64(U2,'f'),'idx':b64(IX,'I')})
    out['meshes'][mesh]={'t':HUB.get(mesh,[0,0,0]),'prims':prims}
    print(mesh,{m:len(v[0])//9 for m,v in B.items()})
json.dump(out,open('/home/claude/kubu/he111geo.json','w'))
for a,b in (('texture.png','he111_tex.png'),('prop.png','he111_prop.png'),('Interior/interior.png','he111_int.png'),('Pilot/ww2_pilot_old.png','he111_pilot.png'),('Interior/Guns/guns.png','he111_gun.png')):shutil.copy(R+a,'/home/claude/kubu/'+b)
print('hub',HUB)
