# kenderaan dan barang pangkalan daripada model user -> ditambah ke intdrusgeo/intdrdegeo.json (jalankan SELEPAS gen_darat.py). warna dibakar pada bucu; +z hadapan; kedudukan x2000
#   SBD-3 Scene: United4192 (trak, kereta bom, tangga, peti), FREE WWII Army Truck Collection: Libau Media. Kedua-dua CC BY 4.0
import sys,json,base64,subprocess,numpy as np
sys.path.insert(0,'/home/claude/int')
from rd import load
from PIL import Image
K='/home/claude/kubu/';M='/home/claude/m6/glb/';bn=lambda x:base64.b64encode(np.ascontiguousarray(x).tobytes()).decode()
def bake(f,s,adj):
    d,O,img=load(M+f);R=[]
    for o in O:
        m=d['materials'][o['m']];n=m['name'];im=img(o['m']);fa=np.array(m['pbrMetallicRoughness'].get('baseColorFactor',[1,1,1,1]))[:3]**(1/2.2)
        if im is not None:
            a=np.asarray(im.convert('RGB').resize((256,256),Image.BOX)).astype(float)/255;a=adj(n,a);u=o['U']%1;C=a[(u[:,1]*255.99).astype(int),(u[:,0]*255.99).astype(int)]
        else:C=adj(n,np.tile(fa,(len(o['P']),1)))
        R.append((n,o['P']*s,C,o['I']))
    return R
def pick(R,ok,skip=()):
    P=[];C=[];I=[];b=0
    for n,p,c,i in R:
        if n in skip:continue
        g=p[i].mean(1);k=ok(g,n);i=i[k]
        if not len(i):continue
        a,q=np.unique(i,return_inverse=True);P.append(p[a]);C.append(c[a]);I.append(q.reshape(-1,3)+b);b+=len(a)
    return np.concatenate(P),np.concatenate(C),np.concatenate(I)
JB=[];KP=[]
def add(fac,nm,P,C,I,t,e=.02,yaw=0,cen=None,ground=True):
    if yaw:
        c,s=np.cos(yaw),np.sin(yaw);P=P@np.array([[c,0,-s],[0,1,0],[s,0,c]])
    P=P.copy();lo,hi=P.min(0),P.max(0);P[:,0]-=(lo[0]+hi[0])/2;P[:,2]-=(lo[2]+hi[2])/2 if cen is None else cen;P[:,1]-=lo[1]
    k=np.c_[np.round(P*800),np.round(C*20)].astype(int);_,a,b=np.unique(k,axis=0,return_index=True,return_inverse=True);P=P[a];C=C[a];I=b.reshape(-1)[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
    n=np.zeros_like(P);f=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);[np.add.at(n,I[:,j],f) for j in range(3)];n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
    JB.append(dict(p=P.ravel().tolist(),a=np.c_[n,C,C*0].ravel().tolist(),i=I.ravel().tolist(),t=t,e=e));KP.append((fac,nm,P,C))
def ax(n,a):
    if n=='armytruck':   # buang lambang Latvia di pintu
        g=a.copy();x0,x1,y0,y1=int(.44*256),int(.70*256),int(.10*256),int(.30*256);g[y0:y1,x0:x1]=np.median(a.reshape(-1,3),0);return g*.86
    k={'lorrymetal':1.6,'Metal_painted':1.9,'paint2':1.6,'CHASSIS':.42,'tyre_texture_bake':1,'lorrywheel_dusty':.75,'canvaslowres':.72,'woodbed':.95,'grooves':1.2,'aloominum':.55,'mirror':.7,'seats':.8,'dirty_glass':.9,'dirty_windshield':.9}.get(n,1);a=a*k
    if n=='tyre_texture_bake':a=a*.5+.085
    if n=='CHASSIS':a=a.mean(-1,keepdims=True)*np.array([.95,.95,1.0])
    if n in('Glass','headlight_glass','dirty_glass','dirty_windshield'):a=a*0+np.array([.14,.18,.20])
    return a
R=bake('opel.glb',1,ax);X=lambda c:(lambda g,n:np.abs(g[:,0]-c)<1.45)
cs=sorted({round(float(p[:,0].mean()),1) for n,p,c,i in R if n=='armytruck'});print('pusat',cs)
no=('Glass','headlight_glass','tail_light','bottle','material','textureford')
P,C,I=pick(R,X(6.53),no);add('de','opkan',P,C,I,4200,.03,cen=0)
P,C,I=pick(R,X(3.69),no+('woodbed','canvaslowres'));add('de','opcas',P,C,I,3300,.03,cen=0)
P,C,I=pick(R,X(cs[2]),no+('leather',)) if len(cs)>4 else pick(R,X(-3.5),no);print('T',P.min(0),P.max(0))
P,C,I=pick(R,X(cs[1]),no);add('de','opdap',P,C,I,4300,.03,cen=0)
P,C,I=pick(R,X(cs[0]),no);add('de','opflak',P,C,I,9000,.006,cen=0)
def sx(n,a):
    if n in('Green.001',):return a*np.array([.72,.75,.72])
    return a*({'Light.001':.75,'Material.006':0}.get(n,1))+(np.array([.13,.17,.19]) if n=='Material.006' else 0)
R=bake('sbd.glb',5.16,sx)
bx=lambda x0,x1,z0,z1,y1=9:(lambda g,n:(g[:,0]>x0)&(g[:,0]<x1)&(g[:,2]>z0)&(g[:,2]<z1)&(g[:,1]<y1))
sb=lambda g,n:np.full(len(g),not n.startswith('SBD'))
def bs(*a):
    f=bx(*a);return lambda g,n:f(g,n)&sb(g,n)
P,C,I=pick(R,bs(.3,3.3,.5,7.4))
h=[p for n,p,c,i in R if n=='Light.001'][0];a=h[h[:,0]<h[:,0].mean()].mean(0);b=h[h[:,0]>h[:,0].mean()].mean(0);yw=np.arctan2(b[2]-a[2],b[0]-a[0]);print('serong',np.degrees(yw))
for fac in('us',):
    add(fac,'trak',P,C,I,4200,.02,yaw=yw)
P,C,I=pick(R,bs(-4.0,-1.4,.2,3.6));q=P-P.mean(0);w,v=np.linalg.eigh((q[:,[0,2]].T@q[:,[0,2]]));d=v[:,1];d=d*np.sign(d@np.array([.5,1]));yc=np.arctan2(d[0],d[1])
for fac in('us','de'):add(fac,'kereta',P,C,I,900,.02,yaw=-yc)
P,C,I=pick(R,bs(-.62,1.25,-9.15,-7.25))
for fac in('us','de'):add(fac,'tangga',P,C,I,220,.02)
P,C,I=pick(R,bs(-5.6,-4.1,-2.6,-.3))
for fac in('us','de'):add(fac,'peti',P,C,I,420,.02)
json.dump(JB,open('/tmp/sd.json','w'));s=open('/tmp/sd.mjs').read().replace('[.12,.12,.12,.9,.9,.9,.8,.8,.8]','[.25,.25,.25,.8,.8,.8,0,0,0]');open('/tmp/sd2.mjs','w').write(s);print(subprocess.run(['node','/tmp/sd2.mjs'],capture_output=True,text=True).stdout);RS=json.load(open('/tmp/so.json'))
J={f:json.load(open(K+f'intdr{f}geo.json')) for f in('us','de')}
for (fac,nm,P,C),r in zip(KP,RS):
    I=np.array(r).reshape(-1,3);a,b=np.unique(I,return_inverse=True);J[fac]['b_'+nm]=dict(p=bn(np.round(P[a]*2000).astype('<i2')),c=bn(np.round(C[a].clip(0,1)*255).astype('u1')),i=bn(b.astype('<u4')));print(fac,nm,len(a),len(I),np.round(P[a].min(0),2),np.round(P[a].max(0),2))
for f in J:json.dump(J[f],open(K+f'intdr{f}geo.json','w'),separators=(',',':'))
