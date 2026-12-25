import json,sys;sys.path.insert(0,'/tmp');from cv import *
TB=open('/tmp/tembus.js').read();b=SET[:]
C1=cam([0.05,.45,-8.25],[0.05,-.55,-9.5],92);C2=cam([-.1,.30,-9.95],[.35,-.25,-9.0],90);C3=cam([.1,.30,-9.95],[-.35,-.25,-9.0],90)
b.append(['s',TB+";"+PIL+"""window.TK=[5,6];window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;KB.sg=99;RY.q=99;DK.T[6]=null;const Q=krAct(6);if(window.FF&&Q.cur!==krGt(6))rutTask(krGt(6),Q);};window.FF=1;
window.go=n=>{for(let i=0;i<n;i++){LW();for(const A of ACT){A.sst=state+rutBrace()+false;A.bb=rutBomb();A.gun=A.k===6?!!window.GN:false;}krStep(1/30);aimGuns(P.m,CREW,1/30);dkStep(1/30);saStep(1/30);bolStep(1/30);pjStep(1/30);}};
window.INF=()=>{const R=krAct(6);return 'sd'+RY.sd+' to'+RY.to+' side'+TURRETS[6].side+' s'+R.s.toFixed(2)+'/'+R.to.toFixed(2)+' w'+R.w.toFixed(2)+' '+R.cur[0]+' away'+krAway(6)+' eye'+R.eye.toArray().map(v=>v.toFixed(2))+' far'+(R.far||[]).map(v=>v.toFixed(2))+' sit'+(()=>{const pv=P.m.userData.gunPiv[6],d=new THREE.Vector3(0,0,-1).applyQuaternion(pv.quaternion),s=new THREE.Vector3(0,.13,0).applyQuaternion(pv.quaternion);const e=new THREE.Vector3(R.eye.x-pv.position.x-s.x,R.eye.y-pv.position.y-s.y,R.eye.z-pv.position.z*BZ-s.z);const t=e.dot(d);e.addScaledVector(d,-t);return e.toArray().map(v=>v.toFixed(2))+' t'+t.toFixed(2)})()+' pvx'+P.m.userData.gunPiv[6].position.x.toFixed(2)+TMB();};
window.G6=()=>{rutTask(krGt(6),krAct(6));};return 's'"""])
def st(nm,c,js,n):b.append([nm,c+js+f"go({n});window.__n=1;return INF()"])
st('L',C1,"G6();",60);st('Lg',C3,"G6();",60)
st('p1',C1,"ryGo(1);",18);st('p2',C1,"",18);st('p3',C1,"",18);st('p4',C1,"",30);st('Rg',C1,"",60);st('Rg2',C2,"",40)
st('Rc',C2,"window.GN=0;G6();",60);st('p5',C1,"ryGo(-1);",22);st('p6',C1,"",30);st('p7',C3,"",70)
json.dump(b,open('/tmp/ray.json','w'))
