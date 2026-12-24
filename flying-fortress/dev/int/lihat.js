(()=>{const o=[];renderer.render=()=>{};flakRate=0;const V=THREE.Vector3,ray=new THREE.Ray(),A=new V(),B=new V(),C=new V(),q=new V();
/* segi tiga dalaman + hull tak lutsinar dalam bingkai P.m */
const F=[];const add=(m,gl)=>{const G=m.geometry,P0=G.attributes.position,I=G.index,gr=G.groups.length?G.groups:[{start:0,count:I?I.count:P0.count,materialIndex:0}];for(const g of gr){const mt=[].concat(m.material)[g.materialIndex]||m.material;if(mt.transparent)continue;for(let i=g.start;i<g.start+g.count;i+=3){const t=[];for(let k=0;k<3;k++){const j=I?I.getX(i+k):i+k;A.fromBufferAttribute(P0,j);t.push(A.x,A.y,A.z);}F.push(t);}}};
add(P.m.userData.intM);
const hit=(e,d)=>{ray.origin.copy(e);ray.direction.copy(d);let b=99;for(const t of F){A.set(t[0],t[1],t[2]);B.set(t[3],t[4],t[5]);C.set(t[6],t[7],t[8]);const h=ray.intersectTriangle(A,B,C,false,q);if(h){const D=q.distanceTo(e);if(D<b)b=D;}}return b;};
const inv=new THREE.Quaternion();
const run=st=>{for(const i of (window.__ord||RUTA.map((_,q)=>q))){rs=Math.min(rs,routeL*.2);rutStart(i);if(!RUT.on){o.push(st+' '+RUTA[i].nm+' TAK BUKA');continue;}const S={};for(let t=0;t<1800;t++){update(1/30);if(t<60||t%20||!RUT.on)continue;const nm=(document.querySelector('#rutlb')||{}).textContent||(RUT.cur&&RUT.cur[0]);const lab=(RUT.cur&&(RUT.cur[1]||RUT.cur[0]))||'?';if(Math.abs(RUT.s-RUT.to)>.02)continue;
  const e=P.m.worldToLocal(camera.getWorldPosition(new V()));inv.copy(P.m.getWorldQuaternion(new THREE.Quaternion())).invert();let out=0;for(const [x,y] of [[0,0],[.16,0],[-.16,0],[0,.2],[0,-.2]]){const d=new V(x,y,-1).normalize().applyQuaternion(camera.quaternion).applyQuaternion(inv);if(hit(e,d)>90)out++;}
  const s=S[lab]=S[lab]||{n:0,o:0,w:''};s.n++;s.o+=out/5;if(out<1&&!s.w)s.w='@'+[e.x,e.y,e.z*BZ].map(v=>v.toFixed(2))+' yaw '+(RUT.yaw%6.283).toFixed(2)+' pit '+RUT.pit.toFixed(2);}
 o.push(st+' '+RUTA[i].nm+'\n'+Object.keys(S).map(n=>'   '+String(Math.round(S[n].o/S[n].n*100)).padStart(3)+'%  '+n+' ('+S[n].n+') '+S[n].w).join('\n'));}};
run('TERBANG');startLanding();for(let k=0;k<2500&&landPh!=='peel'&&landPh!=='approach';k++)update(1/30);run('LANDING');return o.join('\n');})()
