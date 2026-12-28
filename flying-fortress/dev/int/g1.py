import json
C=json.load(open('/tmp/j2.json'))[:2]
# ukur: gelincir kaki semasa memijak, lompatan sudut
M="""window.UK=(s,f)=>{const m=RM.me,N=()=>m.nk,b=i=>new THREE.Vector3().setFromMatrixPosition(m.B[i?12:11].matrixWorld);let sl=0,sn=0,ex=0,jr=0,pq=m.B.map(q=>q.quaternion.clone()),pv=m.B.map(()=>0),mj=0,L=[null,null],pen=0;const r=renderer.render;renderer.render=()=>{};for(let i=0;i<s*30;i++){f&&f(i);update(1/30);m.G.updateMatrixWorld(true);for(const k of[0,1]){const F=N().f[k],p=b(k);if(F.t<0&&F.p>=-.02&&F.p<=.02){if(L[k]){const d=Math.hypot(p.x-L[k].x,p.z-L[k].z);sl=Math.max(sl,d);sn+=d;}L[k]=p;ex=Math.max(ex,Math.hypot(p.x-F.x,p.z-F.z));pen=Math.max(pen,Math.abs(p.y-F.y-NKAH*m.S));}else L[k]=null;}m.B.forEach((q,k)=>{const a=q.quaternion.angleTo(pq[k])*30;mj=Math.max(mj,Math.abs(a-pv[k]));pv[k]=a;pq[k].copy(q.quaternion);});}renderer.render=r;return 'gelincir maks '+(sl*100).toFixed(1)+' cm, sasaran '+(ex*100).toFixed(1)+' cm, tinggi '+(pen*100).toFixed(1)+' cm, hentak '+mj.toFixed(1)+' v'+JL.v.toFixed(2);};"""
C[0][1]+=M
def sh(n,setup,a=1.5,d=2.6,h=1.0,ly=.85,steps=6,dt=5):
    C.append([n,setup+f";SC({a},{d},{h},{ly});"])
    for i in range(steps-1):C.append([n+str(i),f"for(let i=0;i<{dt};i++)update(1/30);"])
C.append(['ukurjalan',"for(const S of JL.S)S.A.p.z=-600;JL.auto=[0,1];return UK(3)"])
sh('jalan',"")
C.append(['ukurlari',"JL.run=1;JL.sta=1;return UK(2)"])
sh('lari',"JL.run=1",steps=5,dt=3)
C.append(['ukurhenti',"JL.run=0;JL.auto=null;return UK(2)"])
sh('henti',"",a=2.6,steps=2)
C.append(['ukurtunduk',"jlPo('crouch');JL.auto=[0,1];return UK(2.5)"])
sh('tunduk',"",steps=4)
json.dump(C,open('/tmp/g1.json','w'));print(len(C))
