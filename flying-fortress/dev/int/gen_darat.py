# kru darat: pose dibekukan daripada orang sebenar (tangkap_darat.py us|de), diringkaskan sekali, satu set indeks untuk semua pose -> intdrusgeo.json / intdrdegeo.json
import json,base64,subprocess,numpy as np
bn=lambda x:base64.b64encode(np.ascontiguousarray(x).tobytes()).decode();K='/home/claude/kubu/'
open('/tmp/sd.mjs','w').write('''import {MeshoptSimplifier as S} from '/home/claude/mo/node_modules/meshoptimizer/index.js';import fs from 'fs';await S.ready;
const J=JSON.parse(fs.readFileSync('/tmp/sd.json')),R=[];for(const j of J){const P=new Float32Array(j.p),n=P.length/3,A=new Float32Array(j.a);const [r,e]=S.simplifyWithAttributes(new Uint32Array(j.i),P,3,A,9,[.12,.12,.12,.9,.9,.9,.8,.8,.8],null,j.t*3,j.e,['Permissive','Prune']);console.log(j.i.length/3,'->',r.length/3,e.toFixed(4));R.push(Array.from(r));}fs.writeFileSync('/tmp/so.json',JSON.stringify(R));''')
def nor(P,I):
    n=np.zeros_like(P);f=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);[np.add.at(n,I[:,k],f) for k in range(3)];return n/(np.linalg.norm(n,axis=1)[:,None]+1e-12)
for fac in('us','de'):
    D=json.load(open(f'/home/claude/m6/pose_{fac}.json'));OUT={};JB=[];KP=[]
    for k,o in D.items():
        P=np.array(o['P']).reshape(len(o['P']),-1,3);C=np.array(o['C']).reshape(-1,3);I=np.array(o['I']).reshape(-1,3)
        w0=o['names'].index('w1');key=np.c_[np.round(P[0]*2500),np.round(P[w0]*2500),np.round(C*24)].astype(int);_,a,b=np.unique(key,axis=0,return_index=True,return_inverse=True);b=b.reshape(-1);P=P[:,a];C=C[a];I=b[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
        # normal licin ikut kedudukan sahaja (sempadan warna tidak memecahkan cahaya)
        _,q=np.unique(np.round(P[0]*2500).astype(int),axis=0,return_inverse=True);q=q.reshape(-1);N=[]
        for p in P:
            n=np.zeros((q.max()+1,3));f=np.cross(p[I[:,1]]-p[I[:,0]],p[I[:,2]]-p[I[:,0]]);[np.add.at(n,q[I[:,j]],f) for j in range(3)];n/=np.linalg.norm(n,axis=1)[:,None]+1e-12;N.append(n[q])
        N=np.array(N);kn=o['names'].index('kneelA');A=np.c_[N[0],C,P[kn]*.6]
        for t,e in((1500,.05),(300,.2)):JB.append(dict(p=P[0].ravel().tolist(),a=A.ravel().tolist(),i=I.ravel().tolist(),t=t,e=e))
        KP.append((k,P,N,C,o['names']))
    json.dump(JB,open('/tmp/sd.json','w'));print(subprocess.run(['node','/tmp/sd.mjs'],capture_output=True,text=True).stdout);R=json.load(open('/tmp/so.json'))
    for j,(k,P,N,C,nm) in enumerate(KP):
        for l in(0,1):
            I=np.array(R[j*2+l]).reshape(-1,3);a,b=np.unique(I,return_inverse=True);b=b.reshape(-1,3);p=P[:,a].copy();n=N[:,a].copy()
            for v in(p,n):v[...,0]*=-1;v[...,2]*=-1   # hadapan = +z, sama dengan matriks base.js
            # baju kerja kru darat: Jerman drill kelabu gelap (bukan hitam pekat), Amerika tiada jaket keselamatan kuning
            c=C[a].copy();mx=c.max(1);sk=(c[:,0]>.45)&(c[:,2]>.25)
            if fac=='de':c[~sk]=c[~sk]*.95+np.array([.13,.137,.15])
            else:
                y=(c[:,2]<c[:,0]*.55)&(c[:,1]>c[:,0]*.72)&(mx>.17);c[y]=np.array([.27,.26,.17])*(.8+.6*(mx[y]-.17))[:,None];c[~sk]=c[~sk]*1.22+np.array([.03,.032,.02])
            OUT[f'k{j}{"nf"[l]}']=dict(p=bn(np.round(p.reshape(-1,3)*8000).astype('<i2')),n=bn(np.round(n.reshape(-1,3)*127).astype('i1')),c=bn(np.round(c.clip(0,1)*255).astype('u1')),i=bn(b.astype('<u4')));print(fac,k,'nf'[l],len(a),len(b),p[0].min(0).round(2),p[0].max(0).round(2))
    OUT['names']=KP[0][4];json.dump(OUT,open(K+f'intdr{fac}geo.json','w'),separators=(',',':'))
