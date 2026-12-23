(()=>{
const out=[];P.m.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(P.m.matrixWorld).invert(),M=new THREE.Matrix4();
/* segi tiga dalam meter (z*BZ) bingkai kapal */
const T=[],nm=[];const add=(o,tag)=>{if(!o||!o.geometry||o.isSkinnedMesh)return;const g=o.geometry,p=g.attributes.position;if(!p||o.material&&!Array.isArray(o.material)&&o.material.transparent)return;M.multiplyMatrices(inv,o.matrixWorld);const v=new THREE.Vector3(),L=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);L.push(v.x,v.y,v.z*BZ);}const I=g.index?g.index.array:[...Array(p.count).keys()];const ti=nm.length;nm.push(tag);for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;T.push(L[a],L[a+1],L[a+2],L[b],L[b+1],L[b+2],L[c],L[c+1],L[c+2],ti);}};
if(!P.m.userData.intM){rutStart(0);for(let i=0;i<20;i++)update(1/30);rutEnd();P.m.updateMatrixWorld(true);}
P.m.userData.intM.traverse(o=>o.isMesh&&o.visible!==undefined&&add(o,'int:'+(o.name||o.material.type)));
const N=T.length/10,F=new Float32Array(T);const gz=new Map();for(let i=0;i<N;i++){const z0=Math.floor(Math.min(F[i*10+2],F[i*10+5],F[i*10+8])*4),z1=Math.floor(Math.max(F[i*10+2],F[i*10+5],F[i*10+8])*4);for(let z=z0;z<=z1;z++){let a=gz.get(z);if(!a)gz.set(z,a=[]);a.push(i);}}
const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),tr=new THREE.Triangle(),q=new THREE.Vector3();
const near=(p,r)=>{let bd=r,bi=-1;const sn=new Set();const bp=new THREE.Vector3();for(let z=Math.floor((p.z-r)*4);z<=Math.floor((p.z+r)*4);z++)for(const i of gz.get(z)||[]){if(sn.has(i))continue;sn.add(i);const o=i*10;if(Math.min(F[o],F[o+3],F[o+6])>p.x+r||Math.max(F[o],F[o+3],F[o+6])<p.x-r||Math.min(F[o+1],F[o+4],F[o+7])>p.y+r||Math.max(F[o+1],F[o+4],F[o+7])<p.y-r)continue;tr.a.set(F[o],F[o+1],F[o+2]);tr.b.set(F[o+3],F[o+4],F[o+5]);tr.c.set(F[o+6],F[o+7],F[o+8]);tr.closestPointToPoint(p,q);const d=q.distanceTo(p);if(d<bd){bd=d;bi=i;bp.copy(q);}}return bi<0?null:[bd,bp.toArray().map(v=>+v.toFixed(2))];};
const ray=new THREE.Ray();const cast=(e,t)=>{ray.origin.copy(e);ray.direction.copy(t).sub(e).normalize();let bd=9;for(let i=0;i<N;i++){const o=i*10;A.set(F[o],F[o+1],F[o+2]);B.set(F[o+3],F[o+4],F[o+5]);C.set(F[o+6],F[o+7],F[o+8]);if(ray.intersectTriangle(A,B,C,false,q)){const d=q.distanceTo(e);if(d>.09&&d<bd)bd=d;}}return bd;};
window.__AU={near,cast,N};
const bw=(R,i,off)=>{const v=new THREE.Vector3(...off).applyMatrix4(R.B[i].matrixWorld);R.W.worldToLocal(v);return v;};
const SP=[[2,[0,.10,0],.105,'kepala'],[1,[0,.27,0],.12,'dada'],[1,[0,.05,0],.11,'pinggang'],[8,[0,.02,0],.05,'lututKi'],[10,[0,.02,0],.05,'lututKa'],[4,[0,0,0],.04,'sikuKi'],[6,[0,0,0],.04,'sikuKa']];
const chk=(R,tag)=>{R.G.updateMatrixWorld(true);const s=[];for(const [b,o,r,n] of SP){const p=bw(R,b,o),h=near(p,r*.72);if(h)s.push(n+' '+h[0].toFixed(2)+'@'+h[1]);}
 for(const O of ACT){if(O===R)continue;for(const [b,o,r,n] of SP.slice(0,3)){const p=bw(R,b,o);for(const [b2,o2,r2,n2] of SP.slice(0,3)){const d=p.distanceTo(bw(O,b2,o2));if(d<(r+r2)*.8)s.push('KRU '+O.a.nm+' '+n+'/'+n2+' '+d.toFixed(2));}}}
 if(s.length)out.push(tag+' :: '+s.join(' | '));};
if(RUT.on)rutEnd();for(let i=0;i<30;i++)update(1/30);
const nx=rutNext;for(const R of ACT){const only=window.__AO;if(only&&!only.includes(R.a.nm))continue;const L=rutCv(R.a);
 const go=(T,n)=>{rutTask(T,R);for(let i=0;i<n;i++){R.lt=Math.min(R.lt,.5);R.mv=false;krStat(R,1/30);rutThink(R,1/30);krPose(R,1/30);}};
 for(const T of R.a.T){R.gun=false;rutTask(T,R);let c=0;const seen=new Set();for(let i=0;i<900&&(Math.abs(R.to-R.s)>.02||R.hold||c<60);i++){R.lt=Math.min(R.lt,.3);R.lk=0;krStat(R,1/30);rutThink(R,1/30);krPose(R,1/30);if(Math.abs(R.to-R.s)<=.02&&!R.hold)c++;else if(i%8===0&&Math.abs(R.v)>.2){const kz=R.s.toFixed(1);if(!seen.has(kz)){seen.add(kz);chk(R,'JALAN '+R.a.nm+' z='+R.p.z.toFixed(2)+' ->'+T[0]);}}}
  T[2].forEach((k,j)=>{R.lk=j;for(let i=0;i<60;i++){R.lk=j;R.lt=Math.min(R.lt,.3);krStat(R,1/30);rutThink(R,1/30);krPose(R,1/30);}R.lk=j;chk(R,'TUGAS '+R.a.nm+' '+T[1]+' #'+j);const t=new THREE.Vector3(...k[0]),D=t.distanceTo(R.eye),h=cast(R.eye,t);const bad=D<3?h<D-.22||h>D+.35:h<2.4;if(bad)out.push('MATA '+R.a.nm+' '+T[1]+' #'+j+' sasaran '+k[0]+' jarak '+D.toFixed(2)+' kena '+h.toFixed(2)+' mata '+R.eye.toArray().map(v=>v.toFixed(2)));});}
 R.last='';rutTask(krRest(R.k),R);R.s=R.to;}
out.unshift('tri '+N+' piv '+P.m.userData.gunPiv.map((p,k)=>k+':'+p.position.toArray().map((v,i)=>(i===2?v*BZ:v).toFixed(2))).join('  '));return out.join('\n');})()
