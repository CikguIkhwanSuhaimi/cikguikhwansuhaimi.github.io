/* ---------- LUBANG SEBENAR: serpihan besar mengoyak kulit kapal, boleh tengok luar melaluinya ----------
   Kulit luar dan dinding dalam dibuang pada garis koyak yang sama (ripGLSL dalam b17glb.js), jadi langit, sayap dan tanah yang kelihatan ialah yang sebenar.
   Kedudukan ikut arah serpihan: garis dari letupan ke badan kapal. Unit meter (z sudah didarab BZ); n = arah luar. Lubang kekal pada kapal sehingga ditampal di pangkalan. */
const RIP=[],RPA=[],RPX={id:0,cd:0,job:null,gap:0,src:null,q:[],cp:null};
const LO={on:false,w:0,r:null,k:-1,T:null,st:0,go:0};
const ripR=(o,t)=>o.r*(.80+.14*Math.sin(t*2+o.s)+.09*Math.sin(t*5+o.s*1.3)+.055*Math.sin(t*8+o.s*2.1)+.05*Math.sin(t*13+o.s*3.7));
function ripBasis(o){const n=new THREE.Vector3(...o.n),a=new THREE.Vector3(n.y,-n.x,0).normalize(),b=new THREE.Vector3().crossVectors(n,a);return{n,a,b,p:new THREE.Vector3(...o.p)};}
/* segi tiga berdekatan sahaja (sekali imbas), supaya puluhan sinar selepas itu murah */
function ripNear(G,mt,c,R,box){const P=G.attributes.position,I=G.index.array,L=[],x0=c.x-(box?box.x:R),x1=c.x+(box?box.x:R),y0=c.y-(box?box.y:R),y1=c.y+(box?box.y:R),z0=c.z-(box?box.z:R),z1=c.z+(box?box.z:R),A=P.array;
  for(const g of G.groups){const m=Array.isArray(mt)?mt[g.materialIndex]:mt,gl=!!(m&&m.transparent);for(let i=g.start,e=g.start+g.count;i<e;i+=3){const a=I[i]*3,b=I[i+1]*3,d=I[i+2]*3;if(a===b)continue;const za=A[a+2]*BZ,zb=A[b+2]*BZ,zd=A[d+2]*BZ;if(za<z0&&zb<z0&&zd<z0||za>z1&&zb>z1&&zd>z1)continue;const xa=A[a],xb=A[b],xd=A[d];if(xa<x0&&xb<x0&&xd<x0||xa>x1&&xb>x1&&xd>x1)continue;const ya=A[a+1],yb=A[b+1],yd=A[d+1];if(ya<y0&&yb<y0&&yd<y0||ya>y1&&yb>y1&&yd>y1)continue;L.push([xa,ya,za,xb-xa,yb-ya,zb-za,xd-xa,yd-ya,zd-za,gl]);}}return L;}
/* jarak terdekat sepanjang sinar; pulang [t, kaca?] */
function ripRay(L,o,d){let bt=1e9,gl=false;for(const t of L){const px=d.y*t[8]-d.z*t[7],py=d.z*t[6]-d.x*t[8],pz=d.x*t[7]-d.y*t[6],D=t[3]*px+t[4]*py+t[5]*pz;if(Math.abs(D)<1e-9)continue;const k=1/D,sx=o.x-t[0],sy=o.y-t[1],sz=o.z-t[2],u=(sx*px+sy*py+sz*pz)*k;if(u<-1e-5||u>1.00001)continue;const qx=sy*t[5]-sz*t[4],qy=sz*t[3]-sx*t[5],qz=sx*t[4]-sy*t[3],v=(d.x*qx+d.y*qy+d.z*qz)*k;if(v<-1e-5||u+v>1.00001)continue;const s=(t[6]*qx+t[7]*qy+t[8]*qz)*k;if(s>1e-4&&s<bt){bt=s;gl=t[9];}}return bt<1e9?[bt,gl]:null;}
const _rpA=new THREE.Vector3(),_rpB=new THREE.Vector3(),_rpC=new THREE.Vector3(),_rpR=new THREE.Raycaster();
const RPZ=DE?[-3.2,2.7]:[-9.7,10.3];
/* cuba koyakkan badan: a = asal serpihan (dunia), b = titik tujuan di dalam badan (dunia) */
function ripTry(a,b,r,sd){if(!INT.ok||!INT.g||state!=='play'&&!RPX.tst||P.m.userData.split)return null;const body=P.m.children[0];P.m.updateMatrixWorld(true);_rpA.copy(b).sub(a);const D=_rpA.length();_rpR.set(a,_rpA.normalize());_rpR.near=0;_rpR.far=D+1;const h=_rpR.intersectObject(body,false)[0];if(!h||!h.face)return null;
  const mt=body.material,m=Array.isArray(mt)?mt[h.face.materialIndex]:mt;if(m.transparent)return null;const p=P.m.worldToLocal(h.point.clone());p.z*=BZ;
  if(Math.abs(p.x)>1.35||p.z<RPZ[0]||p.z>RPZ[1]||!DE&&p.z>-4.8&&p.z<-1.9||!DE&&p.y<-.7&&Math.abs(p.z+.17)<1.0||!DE&&p.y>.6&&Math.abs(p.z+6)<.95)return null;   /* ruang bom, cincin bola dan kubah atas dikecualikan */
  if(DE&&p.z>-3.4&&p.z<-1.0&&p.y>.45)return null;
  return ripAt(p,r,sd===undefined?Math.random()*6.283:sd);}
/* sahkan tempat itu kulit dan dinding rata, bukan tingkap, sambungan atau peralatan; kemudian pasang */
function ripAt(p,r,s,quiet){if(RIP.length>=6)return null;for(const o of RIP)if(Math.hypot(o.p[0]-p.x,o.p[1]-p.y,o.p[2]-p.z)<o.r+r+.12)return null;const body=P.m.children[0],H=ripNear(body.geometry,body.material,p,r*1.5+.12),N=ripNear(INT.g,null,p,r*1.5+.30);
  /* satah tempatan daripada kulit luar */
  const n=new THREE.Vector3(p.x,p.y*.9,0).normalize();for(let it=0;it<2;it++){const o={n:[n.x,n.y,n.z],p:[0,0,0]},B=ripBasis(o),q=[];for(let i=0;i<8;i++){const t=i/8*6.283;_rpA.copy(p).addScaledVector(B.a,Math.cos(t)*r).addScaledVector(B.b,Math.sin(t)*r).addScaledVector(n,.35);const h=ripRay(H,_rpA,_rpB.copy(n).negate());if(!h||h[1])return null;q.push(_rpA.clone().addScaledVector(n,-h[0]));}const u=q[4].clone().sub(q[0]),v=q[6].clone().sub(q[2]),w=u.cross(v).normalize();if(w.dot(n)<0)w.negate();n.copy(w);}
  const o={p:[p.x,p.y,p.z],r,n:[n.x,n.y,n.z],s,id:++RPX.id},B=ripBasis(o);let dm=0;const ds=[];
  for(let i=0;i<=16;i++){const t=i/16*6.283,k=i===16?0:r*1.12;_rpA.copy(p).addScaledVector(B.a,Math.cos(t)*k).addScaledVector(B.b,Math.sin(t)*k).addScaledVector(n,.30);const h=ripRay(H,_rpA,_rpB.copy(n).negate());if(!h||h[1]||Math.abs(h[0]-.30)>.13)return null;_rpA.addScaledVector(n,-h[0]+.004);const g=ripRay(N,_rpA,_rpB);if(!g||g[0]>.19)return null;ds.push(g[0]);dm=Math.max(dm,g[0]);}
  if(dm-Math.min(...ds)>.12)return null;o.d=dm;ripPut(o,H,N);return o;}
function ripPut(o,H,N){o.H=H;o.N=N;RIP.push(o);ripMesh(o);ripUni();ripReach(o);}
function ripUni(){RIPU.uRc.value=RIP.length;RIP.forEach((o,i)=>{RIPU.uRp.value[i].set(o.p[0],o.p[1],o.p[2],o.r);RIPU.uRn.value[i].set(o.n[0],o.n[1],o.n[2],o.s);});}
let ripMt=null;const ripG=()=>{let g=P.m.userData.ripG;if(!g){g=P.m.userData.ripG=new THREE.Group();g.scale.z=1/BZ;P.m.add(g);}return g;};
/* bibir logam: tebal kulit antara luar dan dalam, cat terkopek, kelopak logam terlipat ke dalam */
function ripMesh(o){if(!ripMt)ripMt=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});const B=ripBasis(o),n=B.n,mn=n.clone().negate(),W=52,ps=[],cs=[],ix=[],H=o.H,N=o.N,rn=(i,k)=>{const v=Math.sin(i*91.7+k*37.3+o.s*13)*43758.5;return v-Math.floor(v);};
  const at=(L,t,k,off)=>{const a=B.p.clone().addScaledVector(B.a,Math.cos(t)*k).addScaledVector(B.b,Math.sin(t)*k).addScaledVector(n,.30),h=ripRay(L,a,mn);if(L===N){const g=ripRay(H,a,mn),b=a.clone().addScaledVector(n,-(g?g[0]:.30)+.004*-1),q=ripRay(N,b,mn);return b.addScaledVector(n,-(q&&q[0]<.24?q[0]:o.d||.06)+off);}return a.addScaledVector(n,-(h?h[0]:.30)+off);};
  const add=(v,c)=>{ps.push(v.x,v.y,v.z);cs.push(...c);return ps.length/3-1;},al=[.62,.64,.62],dk=[.10,.105,.10],md=[.34,.35,.33];const R=[];
  for(let i=0;i<=W;i++){const t=i/W*6.2832,k=ripR(o,t),j=i%W,w=1.07+.13*rn(j,1);R.push([add(at(H,t,k*w,.007),md),add(at(H,t,k*.985,.006),al),add(at(H,t,k*.985,0),dk),add(at(N,t,k*.985,0),dk),add(at(N,t,k*.985,.008),md),add(at(N,t,k*(w+.02),.010),dk)]);}
  for(let i=0;i<W;i++)for(const q of[0,2,4]){const a=R[i],b=R[i+1];ix.push(a[q],a[q+1],b[q],b[q],a[q+1],b[q+1]);}
  /* kelopak */
  for(let i=0;i<W;){const l=2+(rn(i,2)*3|0),e=Math.min(W,i+l),t0=i/W*6.2832,t1=e/W*6.2832,tm=(t0+t1)/2,h=(.16+.34*rn(i,3))*o.r,a=add(at(H,t0,ripR(o,t0)*.985,-.002),md),b=add(at(H,t1,ripR(o,t1)*.985,-.002),md),k=ripR(o,tm),m=at(H,tm,k*.94,0),f=.10+.30*rn(i,4),c=add(m.clone().addScaledVector(n,-h*.55),al),d=add(m.clone().addScaledVector(n,-h).addScaledVector(B.a,Math.cos(tm)*k*f*.35).addScaledVector(B.b,Math.sin(tm)*k*f*.35),[.78,.79,.76]);if(rn(i,5)<.74)ix.push(a,c,b,a,d,c,c,d,b);i=e;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.setIndex(ix);g.computeVertexNormals();o.m=new THREE.Mesh(g,ripMt);ripG().add(o.m);}
/* stesen kru yang boleh sampai ke lubang tanpa menembusi peralatan */
function ripReach(o){const c=new THREE.Vector3(...o.p).addScaledVector(_rpC.set(...o.n),-(o.d+.06));o.at=[];RUTA.forEach(a=>{if(a.k===1&&!DE||a.k>7||a.k===4&&!DE)return;let b=null;for(const st in a.s){const q=a.p[a.s[st]];if(st==='gon'||st==='near')continue;const e=new THREE.Vector3(q[0],q[1],q[2]),d=e.distanceTo(c);if(d>1.30||Math.abs(e.y-c.y)>.95||b&&d>b[0])continue;const L=ripNear(INT.g,null,e.clone().add(c).multiplyScalar(.5),0,{x:Math.abs(e.x-c.x)/2+.1,y:Math.abs(e.y-c.y)/2+.1,z:Math.abs(e.z-c.z)/2+.1}),v=c.clone().sub(e).normalize(),h=ripRay(L,e,v);if(h&&h[0]<d-.02)continue;b=[d,st];}if(b)o.at.push([a.k,b[1],b[0]]);});o.at.sort((x,y)=>x[2]-y[2]);}
function ripClear(){for(const o of RIP){o.m&&ripG().remove(o.m);}RIP.length=0;for(const o of RPA)ripG().remove(o.g);RPA.length=0;RPX.q.length=0;RPX.job=null;loOff();ripUni();}
/* kempen: lubang terbuka dan tampalan lama dibina semula bila geometri siap */
function ripLoad(){ripClear();RPX.q=[...(camp.rips||[]).map(a=>[0,a]),...(camp.ripP||[]).map(a=>[1,a])];}
const ripSave=o=>[...o.p.map(v=>+v.toFixed(3)),+o.r.toFixed(3),...o.n.map(v=>+v.toFixed(4)),+o.s.toFixed(2),+(o.d||.06).toFixed(3)];
function ripLoad1(q){const a=q[1],o={p:[a[0],a[1],a[2]],r:a[3],n:[a[4],a[5],a[6]],s:a[7],d:a[8],id:++RPX.id},c=new THREE.Vector3(...o.p),b=P.m.children[0];o.H=ripNear(b.geometry,b.material,c,o.r*1.7+.15);o.N=ripNear(INT.g,null,c,o.r*1.7+.30);if(!q[0]){if(RIP.length<6)ripPut(o,o.H,o.N);}else ripPatch(o);}
/* tampalan pangkalan: kepingan berivet mengikut lengkung kulit, luar dan dalam */
let ripPm=null,ripPi=null;
function ripPatch(o){if(!ripPm){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=DE?'#7f857f':'#b4b8b1';g.fillRect(0,0,256,256);for(let i=0;i<240;i++){g.fillStyle=`rgba(${i%2?'255,255,255':'40,44,40'},.05)`;g.fillRect((i*53)%256,(i*97)%256,30+i%50,2);}g.strokeStyle='rgba(30,34,30,.8)';g.lineWidth=5;g.strokeRect(3,3,250,250);for(let i=0;i<9;i++)for(const [x,y] of[[18+i*27.5,18],[18+i*27.5,238],[18,18+i*27.5],[238,18+i*27.5]]){g.fillStyle='rgba(20,22,20,.8)';g.beginPath();g.arc(x+1,y+1.5,5,0,7);g.fill();g.fillStyle='rgba(225,228,220,.95)';g.beginPath();g.arc(x,y,3.6,0,7);g.fill();}ripPm=new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide});ripPm.map.encoding=renderer.outputEncoding;ripPm.map.anisotropy=4;ripPi=ripPm.clone();ripPi.color.setScalar(DE?.62:.60);}
  const B=ripBasis(o),n=B.n,mn=n.clone().negate(),G=new THREE.Group(),K=8,h=o.r*1.22;for(const inn of[0,1]){const ps=[],uv=[],ix=[];for(let j=0;j<=K;j++)for(let i=0;i<=K;i++){const u=i/K*2-1,v=j/K*2-1,a=B.p.clone().addScaledVector(B.a,u*h).addScaledVector(B.b,v*h).addScaledVector(n,.30),t=ripRay(o.H,a,mn);let k=t?t[0]:.30;if(inn){const b=a.clone().addScaledVector(n,-k-.004),q=ripRay(o.N,b,mn);k+=(q&&q[0]<.24?q[0]:o.d||.06)+.004+.012;}else k-=.009;a.addScaledVector(n,-k);ps.push(a.x,a.y,a.z);uv.push(i/K,j/K);}
    for(let j=0;j<K;j++)for(let i=0;i<K;i++){const a=j*(K+1)+i;ix.push(a,a+K+1,a+1,a+1,a+K+1,a+K+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();if(g.attributes.normal.getX(40)*n.x+g.attributes.normal.getY(40)*n.y<0===!inn){for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t;}g.setIndex(ix);g.computeVertexNormals();}G.add(new THREE.Mesh(g,inn?ripPi:ripPm));}
  ripG().add(G);RPA.push({g:G,a:ripSave(o)});}
/* pangkalan: berapa yang sempat ditampal ikut taraf hangar */
function ripFix(lost,rp){if(lost){camp.rips=[];camp.ripP=[];return 0;}const L=RIP.map(ripSave);camp.ripP=camp.ripP||[];camp.rips=[];let n=0;for(const a of L)if(Math.random()*100<rp+10){camp.ripP.push(a);n++;}else camp.rips.push(a);while(camp.ripP.length>10)camp.ripP.shift();return n;}
const ripKeep=()=>{if(camp)camp.rips=RIP.map(ripSave);};
/* serpihan 88 mm: serpihan besar jarang, lebih kerap bila letupan rapat */
const RSP=o=>DE?(o.p[2]>-1.4?(o.p[0]<0?'Zeke':'Eddie'):'Dan'):o.p[2]>7?'Walt':o.p[2]>1?(o.p[0]<0?'Zeke':'Eddie'):o.p[2]>-2?'Dan':o.p[2]>-7.6?'Hank':'Ray';
function ripNew(o){if(!o)return;stats.rip=(stats.rip||0)+1;P.m.updateMatrixWorld(true);const w=_rpA.set(o.p[0],o.p[1],o.p[2]/BZ);P.m.localToWorld(w);sparks(w,8,0);for(let i=0;i<4;i++)spawnDebris(w,new V3(rnd(-3,3),rnd(-2,3),SPEED+rnd(4,16)),rnd(.10,.26),.02,rnd(.10,.26),2.4);sfxClunk(1);
  if(NET.role==='host')netFx('r',+o.p[0].toFixed(2),+o.p[1].toFixed(2),+o.p[2].toFixed(2),+o.r.toFixed(2));
  if(mt-RPX.gap>14){RPX.gap=mt;const s=RSP(o);setTimeout(()=>{if(state==='play')radio(s+(o.r>.17?': There is a hole in the skin here I could put my head through!':': That one came right through the wall. I can see daylight.'));},1500);}
  if(o.at.length&&NET.role!=='client')o.lk=mt+rnd(14,30);}
function ripFlak(x,y,z,dd){if(NET.role==='client'||RIP.length>=6)return;const e=dd<9?.92:dd<30?.80*(1-(dd-9)/21)+.12:0;if(Math.random()>e)return;for(let i=0;i<4;i++){const b=new V3(rnd(-.35,.35),rnd(-.5,.45),(DE?rnd(-3.2,2.6):rnd(-9.4,9.8))/BZ);P.m.localToWorld(b);const o=ripTry(new V3(x,y,z),b,(dd<9?rnd(.17,.28):rnd(.10,.21)));if(o){ripNew(o);return;}}}
/* peluru meriam 20 mm meletup di kulit */
function ripShell(p,dmg){if(NET.role==='client'||RIP.length>=5||dmg<1.6||Math.random()>.55)return;const l=P.m.worldToLocal(p.clone());if(Math.abs(l.x)>1.5)return;const k=1/(Math.hypot(l.x,l.y)||1),a=new V3(l.x*k*4,l.y*k*4,l.z),b=new V3(0,l.y*.3,l.z);P.m.localToWorld(a);P.m.localToWorld(b);ripNew(ripTry(a,b,rnd(.075,.125)));}
/* lubang yang ditutup kru dari dalam (kabin.js) */
function ripWall(p){const s=p[0]<0?-1:1;_rpA.set(s*3,p[1],p[2]/BZ);_rpB.set(0,p[1],p[2]/BZ);P.m.updateMatrixWorld(true);P.m.localToWorld(_rpA);P.m.localToWorld(_rpB);const o=ripTry(_rpA.clone(),_rpB.clone(),.095);if(o)o.kb=1;return o;}
/* ---- tengok luar: badan berjalan ke hentian terdekat, kemudian mata dirapatkan ke lubang ---- */
const loFor=k=>{let b=null;for(const o of RIP)if(!o.kb&&o.at)for(const a of o.at)if(a[0]===k&&(!b||a[2]<b[1][2]))b=[o,a];return b;};
const loCan=()=>state==='play'&&RUT.on&&!RUT.tk&&!(RUT.gun&&!RUT.hw)&&!ext&&!LO.on&&!RG.on&&!NV.on&&!JU.on&&!MD.on&&!OV.on&&!CDF.on&&!BS.on&&!BS.wait&&!rutBomb()&&!rutNear()&&!TRN.on&&!(HELP&&HELP.go&&HELP.k===RUT.k)&&!kbFire(RUT.k)&&!!loFor(RUT.k);
function loTask(o,st,s){const e=new THREE.Vector3(...o.p).addScaledVector(_rpC.set(...o.n),4);return[st,'Looking out through the flak hole',[[[e.x,e.y,e.z],s]],''];}
function loOpen(){if(!loCan())return;const b=loFor(RUT.k);LO.on=true;LO.r=b[0];LO.k=RUT.k;LO.w=0;LO.T=loTask(b[0],b[1][1],999);b[0].seen=1;RUT.gun=false;userYaw=userPitch=0;document.body.classList.add('loo');rutNext(RUT);sfxClunk(.15);}
function loOff(){if(!LO.on)return;LO.on=false;document.body.classList.remove('loo');userYaw=userPitch=0;if(RUT.on)rutNext(RUT);}
/* kamera: dipanggil selepas mata sebenar diletakkan (rutStep) */
const _loE=new THREE.Euler(0,0,0,'YXZ'),_loQ=new THREE.Quaternion(),_loP=new THREE.Vector3();
function loCam(dt){if(LO.on&&(!RIP.includes(LO.r)||RUT.k!==LO.k||RUT.gun&&!RUT.hw||RUT.tk||rutBomb()||rutNear()))loOff();const at=LO.on&&RUT.cur===LO.T&&Math.abs(RUT.to-RUT.s)<.05&&Math.abs(RUT.v)<.05;LO.w=clamp(LO.w+(at?dt/1.1:-dt/.7),0,1);if(LO.w<=0||!LO.r)return;
  const o=LO.r,w=LO.w*LO.w*(3-2*LO.w),n=o.n;userYaw=clamp(userYaw,-.95,.95);userPitch=clamp(userPitch,-.8,.8);_loP.set(o.p[0]-n[0]*(o.d+.15),o.p[1]-n[1]*(o.d+.15),(o.p[2]-n[2]*(o.d+.15))/BZ);const tm=performance.now()/1000;_loP.x+=Math.sin(tm*1.3)*.003;_loP.y+=Math.sin(tm*1.7)*.004;P.m.localToWorld(_loP);camera.position.lerp(_loP,w);
  _loQ.setFromEuler(_loE.set(clamp(Math.atan2(n[1],Math.hypot(n[0],n[2]))+userPitch,-1.5,1.5),Math.atan2(-n[0],-n[2])+userYaw,0)).premultiply(P.m.getWorldQuaternion(_rQ));camera.quaternion.slerp(_loQ,w);if(LO.on&&LO.w>.98)LO.st=mt;}
/* ---- setiap bingkai ---- */
function ripStep(dt){const b=$('lobtn'),v=loCan()?'block':'none';if(b.style.display!==v)b.style.display=v;const x=$('lox'),y=LO.on?'block':'none';if(x.style.display!==y)x.style.display=y;if(LO.on&&(!RUT.on||state!=='play'))loOff();
  if(RPX.q.length&&INT.ok&&(GLB.on||HE.on)&&P.m.children[0].geometry.index)ripLoad1(RPX.q.shift());
  const g=P.m.userData.ripG;if(g)g.visible=P.m.visible;
  /* kru pergi tengok sendiri */
  if(state==='play'&&NET.role!=='client'){for(const o of RIP)if(o.lk&&mt>o.lk&&!RPX.job&&!rutBomb()&&!rutNear()&&!TRN.on){const c=o.at.find(a=>a[0]!==cur&&kbFree(a[0])&&!GOFF.has(a[0])&&!(RUT.on&&RUT.k===a[0])&&!RUTA.find(q=>q.k===a[0]).fx);if(c){o.lk=0;const R=krAct(c[0]);RPX.job={k:c[0],o,T:loTask(o,c[1],99),t:0,a:0};if(R)rutNext(R);}else o.lk=mt+12;}
    const J=RPX.job;if(J){const R=krAct(J.k);J.a+=dt;if(R&&R.cur===J.T&&Math.abs(R.to-R.s)<.05)J.t+=dt;if(!R||J.t>6||J.a>30||rutNear()||rutBomb()||RUT.on&&RUT.k===J.k||!kbFree(J.k)){if(J.t>5&&RSN[J.k])radio(RSN[J.k]+': I can see straight out through this hole. The wing is still there.');RPX.job=null;if(R)rutNext(R);}}}else RPX.job=null;
  /* deru angin di lubang: kuat bila dekat */
  if(AC&&!muted&&master){let g2=0;if(state==='play'&&RIP.length&&!ext){const e=RUT.on?_rpA.set(LO.w>.5&&LO.r?LO.r.p[0]*.9:RUT.p.x,LO.w>.5&&LO.r?LO.r.p[1]:RUT.p.y,LO.w>.5&&LO.r?LO.r.p[2]:RUT.p.z):GUNPOS[cur]?_rpA.set(...GUNPOS[cur]):null;if(e)for(const o of RIP)if(!(o.kb&&o.cv)){const d=Math.hypot(e.x-o.p[0],e.y-o.p[1],e.z-o.p[2]);g2+=o.r*1.1/(1+d*d*1.4);}}g2=Math.min(.24,g2);
    if(g2>.004&&!RPX.src){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),k=AC.createGain();s.buffer=noiseBuf;s.loop=true;f.type='bandpass';f.frequency.value=620;f.Q.value=.7;k.gain.value=0;s.connect(f);f.connect(k);k.connect(master);s.start();RPX.src={s,f,k};}if(RPX.src){RPX.src.k.gain.setTargetAtTime(g2,AC.currentTime,.25);RPX.src.f.frequency.setTargetAtTime(560+Math.sin(performance.now()/700)*120+(LO.w>.5?260:0),AC.currentTime,.3);if(g2<=.004&&!RIP.length){try{RPX.src.s.stop();}catch(e){}RPX.src=null;}}}}
const RSN=DE?{0:'Dan',1:'Hank',5:'Frank'}:{7:'Dan',0:'Hank',5:'Frank'};
const ripTk=k=>RPX.job&&RPX.job.k===k?RPX.job.T:null;
/* sejuk: dekat lubang, badan lebih cepat menggigil */
function ripCold(p){let c=0;if(p)for(const o of RIP){if(o.kb&&o.cv)continue;const d=Math.hypot(p.x-o.p[0],p.y-o.p[1],p.z-o.p[2]);c=Math.max(c,clamp(1.6-d,0,1)*o.r*2.2);}return c;}
$('lobtn').addEventListener('click',loOpen);$('lox').addEventListener('click',loOff);
