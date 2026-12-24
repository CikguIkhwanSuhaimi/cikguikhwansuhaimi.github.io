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

if(walk)endWalk();let n=0;
RUTA.forEach((a,i)=>{const k=a.k;if(!(k<8)||GOFF.has(k)||!GLIM[k]||n<0)return;const L=GLIM[k],b=L[0],w=L[1]>3?1.5:L[1],m=(L[2]+L[3])/2;rutStart(i);
 for(const [y,p] of [[b,m],[b+w,L[2]],[b-w,L[2]],[b+w,L[3]],[b-w,L[3]]]){const g=hfLim(k,y,p);hfTake(g);if(!RUT.tk){out.push(a.nm+' tak dapat ambil');break;}for(let q=0;q<75;q++){HPF.y=g[0];HPF.p=g[1];update(1/30);}
  const R=krAct(k),pv=P.m.userData.gunPiv[k],d=new THREE.Vector3(0,0,-1).applyQuaternion(pv.quaternion),e=RUT.eye;P.m.updateMatrixWorld(true);chk(R,'SENAPANG '+a.nm+' y'+((g[0]-b)*57.3).toFixed(0)+' p'+(g[1]*57.3).toFixed(0));
  const far=(R.far||[]).map(v=>+v.toFixed(2)),h=cast(e,e.clone().addScaledVector(d,5));if(Math.max(...far)>.02)out.push('  TANGAN '+a.nm+' y'+((g[0]-b)*57.3).toFixed(0)+' p'+(g[1]*57.3).toFixed(0)+' '+far);if(h<2)out.push('  MATA '+a.nm+' y'+((g[0]-b)*57.3).toFixed(0)+' p'+(g[1]*57.3).toFixed(0)+' terhalang '+h.toFixed(2)+' mata '+e.toArray().map(v=>v.toFixed(2)));}
 rutEnd();if(walk)endWalk();});
return out.join('\n');})()