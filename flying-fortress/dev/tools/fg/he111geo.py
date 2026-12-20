# He 111H (FlightGear, Emmanuel Baranger, GPL v2) -> geo JSON game. Frame game: hidung -z, kiri -x, y atas (sama dengan B-17)
import ac,math,json,base64,struct,shutil
mats,objs=ac.parse('/home/claude/fg/he111b/Models/he111.ac')
DROP=('roue','axe','porte','propblur','propdisc')
G=lambda v:(-v[2],v[1],v[0])          # x_g=-z_ac, z_g=x_ac
bins={}   # nama mesh -> mat -> (P,N,U)
def add(mesh,mat,tri):
    B=bins.setdefault(mesh,{}).setdefault(mat,[[],[],[]])
    for p,n,u in tri:B[0]+=p;B[1]+=n;B[2]+=u
HUB={}
for o in objs:
    nm=o['name'];
    if not o['wverts'] or nm.startswith(DROP):continue
    mesh='hull';
    if nm.startswith('helice') or nm.startswith('bol'):mesh='prop'+('R' if nm.endswith('D') else 'L')
    W=[G(v) for v in o['wverts']]
    # segi tiga + normal licin ikut crease
    tris=[]
    for s in o['surfs']:
        if (s['flags']&0xF)!=0:continue   # bukan poligon (garis)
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
    glass=o['tex'] is None or nm.startswith('vitre')
    mat='glass' if glass else ('prop' if o['tex']=='prop.png' else 'tex')
    for fi,t in enumerate(tris):
        tri=[]
        for x in t:
            acc=[0,0,0]
            for fj in inc[x[0]]:
                if sum(fn[fi][i]*fn[fj][i] for i in range(3))>=cc:acc=[acc[i]+fn[fj][i] for i in range(3)]
            l=math.sqrt(sum(a*a for a in acc)) or 1
            tri.append((list(W[x[0]]),[a/l for a in acc],[x[1],1-x[2]]))
        # AC: putaran lawan jam = depan; tukar paksi (x_g=-z) mengekalkan orientasi (putaran wajar)
        add(mesh,mat,tri)
# hab kipas
BOL={o['name']:[G(v) for v in o['wverts']] for o in objs if o['name'].startswith('bol')}
for k,b in (('propL','bolG'),('propR','bolD')):
    P=BOL[b];c=[(min(p[i] for p in P)+max(p[i] for p in P))/2 for i in range(3)];HUB[k]=c
    for m in bins[k].values():
        for i in range(0,len(m[0]),3):
            for j in range(3):m[0][i+j]-=c[j]
b64=lambda arr,fmt:base64.b64encode(struct.pack('<%d%s'%(len(arr),fmt),*arr)).decode()
out={'meshes':{},'mats':{'tex':{'tex':'he111_tex.png'},'prop':{'tex':'he111_prop.png'},'glass':{'blend':True}}}
for mesh,B in bins.items():
    prims=[]
    for mat,(P,N,U) in B.items():
        n=len(P)//3;prims.append({'mat':mat,'pos':b64(P,'f'),'nrm':b64(N,'f'),'uv':b64(U,'f'),'idx':b64(list(range(n)),'I')})
    out['meshes'][mesh]={'t':HUB.get(mesh,[0,0,0]),'prims':prims}
    print(mesh,{m:len(v[0])//9 for m,v in B.items()})
json.dump(out,open('/home/claude/kubu/he111geo.json','w'))
shutil.copy('/home/claude/fg/he111b/Models/texture.png','/home/claude/kubu/he111_tex.png');shutil.copy('/home/claude/fg/he111b/Models/prop.png','/home/claude/kubu/he111_prop.png')
print('hub',HUB)
