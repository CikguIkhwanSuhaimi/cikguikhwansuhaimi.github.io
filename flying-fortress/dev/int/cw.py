import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
R="renderer.render=_rr;"
G="renderer.render=()=>{};"
V="window.CAMV=(p,l,f)=>{window.__cam=()=>{const m=P.m;m.updateMatrixWorld(true);camera.near=.03;camera.fov=f||62;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(m.localToWorld(new V3(p[0],p[1],p[2]/BZ)));camera.lookAt(m.localToWorld(new V3(l[0],l[1],l[2]/BZ)));};};"
C=[["s",S],
["p8",B+V+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===8));STPX(4,CLRX);"+R+"const c=camera.position.clone();P.m.worldToLocal(c);return [c.x,c.y,c.z*BZ].map(v=>v.toFixed(2))+' '+JSON.stringify(RUTA.find(a=>a.k===8).s)+JSON.stringify([KRST[8],KRST[9]])"],
["belakang",G+"RUT.tk;CAMV([0,.98,(KRST[8].seat.p[2])+1.0],[0,.72,KRST[8].seat.p[2]-1.2],72);"+R+"return 1"],
["sisi",G+"CAMV([.42,1.0,(KRST[8].seat.p[2])+.55],[-.1,.70,KRST[8].seat.p[2]-1.2],72);"+R+"return 1"]]
json.dump(C,open('/tmp/cw.json','w'))
