/* ---------- SATU SENAPANG, SATU TEMPAT ----------
   Pandangan GUNNER / AIM guna senapang, sight, kubah dan dalaman SEBENAR (yang sama dengan pandangan kru dan kamera luar).
   Mata duduk di belakang sight itu. Model pandangan pertama lama hanya dipakai jika kru dan dalaman gagal dimuat. */
const REAL={on:false,m:null,rw:0};
const _rlA=new THREE.Vector3(),_rlB=new THREE.Vector3(),_rlQ=new THREE.Quaternion(),_rlE=new THREE.Euler(0,0,0,'YXZ');
/* mata tempatan pada senapang k (m, bingkai pivot): paksi pandang melalui pusat sight */
const REYE=DE?{0:[0,.105,.24],1:[0,.150,.24],2:[0,.150,.18],3:[0,.150,.18],5:[0,.150,.40]}:{0:[0,.004,.02],1:[0,.024,.05],2:[0,.125,.42],3:[0,.125,.42],...(NCH?{5:[0,.125,.36]}:{}),6:[0,.125,.20],7:[0,.125,.36]};
function realOk(k){const G=P.m.userData.gunPiv,pv=G&&G[k];return KRON.v&&INT.ok&&!!pv&&!pv.userData.off&&!!pv.userData.gp&&(!!REYE[k]||k===4||k===5&&!DE)&&(state==='play'||state==='takeoff'||state==='landing'||state==='down');}
/* pantulan (reflector sight) dikongsi: turret atas dan sight gantung dagu */
let rflT=null;function mkRefl(add){if(!rflT){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const ring=(w,s)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.arc(64,64,48,0,6.283);x.stroke();for(let i=0;i<4;i++){const a=i*1.5708;x.beginPath();x.moveTo(64+Math.cos(a)*48,64+Math.sin(a)*48);x.lineTo(64+Math.cos(a)*34,64+Math.sin(a)*34);x.stroke();}};ring(7,'rgba(30,14,0,.45)');ring(3.4,'rgba(255,176,60,1)');x.fillStyle='rgba(30,14,0,.45)';x.beginPath();x.arc(64,64,6,0,6.283);x.fill();x.fillStyle='#ffc060';x.beginPath();x.arc(64,64,3.8,0,6.283);x.fill();rflT=new THREE.CanvasTexture(c);}
  const gl=add(new THREE.PlaneGeometry(.085,.095),0,.004,-.365,-.62,new THREE.MeshBasicMaterial({color:0xbfe0d8,transparent:true,opacity:.10,side:THREE.DoubleSide,depthWrite:false}));gl.renderOrder=3;const r=add(new THREE.PlaneGeometry(.066,.066),0,.004,-.372,0,new THREE.MeshBasicMaterial({map:rflT,transparent:true,depthWrite:false,fog:false}));r.renderOrder=4;}
/* sight dagu B-17G: tergantung dari bumbung hidung di depan pengebom, berpusing bersama senapang kawalan jauh */
let chS=null;const CHP=[0,.15,-10.0];
function chinSight(){if(DE||NCH||!KRON.v||!P.m.userData.gunPiv)return;const pv=P.m.userData.gunPiv[5];if(!chS){const m=new THREE.MeshLambertMaterial({color:0x1b1d1c}),g=chS=new THREE.Group();g.rotation.order='YXZ';const add=(G,x,y,z,rx,mt)=>{const q=new THREE.Mesh(G,mt||m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q);return q;};
    add(new THREE.BoxGeometry(.050,.042,.085),0,-.098,-.385);add(new THREE.CylinderGeometry(.018,.021,.04,14),0,-.058,-.37);for(const s of[-1,1]){add(new THREE.BoxGeometry(.005,.10,.016),s*.044,0,-.365,-.62);}add(new THREE.BoxGeometry(.012,.175,.012),.056,.006,-.385);add(new THREE.BoxGeometry(.070,.012,.012),.028,-.080,-.385);add(new THREE.BoxGeometry(.012,.012,.385),.056,.094,-.195);mkRefl(add);
    g.position.set(...CHP);ACT[0].W.add(g);const p=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,.42,10),m);p.position.set(0,CHP[1]+.31,CHP[2]);ACT[0].W.add(p);const q=new THREE.Mesh(new THREE.BoxGeometry(.13,.014,.03),m);g.add(q);q.position.set(.028,.100,0);}
  chS.rotation.set(pv.userData.pt||0,pv.userData.yw||0,0);}
/* sight gelang ekor B-17: tergantung pada penyambung dua batang dan bergerak bersama senapang, jadi mata, gelang dan laras sentiasa segaris */
let tlS=null;const T4Y=LB4?.145:0,T4Z=LB4?.26:0,TLE=[0,.785+T4Y,10.32+T4Z];const _tl1=new THREE.Vector3(),_tl2=new THREE.Vector3(),_tl3=new THREE.Vector3();
function tailSight(){if(DE||!KRON.v||!P.m.userData.gunPiv)return;const pv=P.m.userData.gunPiv[4];if(!tlS){const m=new THREE.MeshLambertMaterial({color:0x23261f}),W=ACT[0].W,A=(G,p,x,y,z,rz)=>{const q=new THREE.Mesh(G,m);q.position.set(x||0,y||0,z||0);if(rz)q.rotation.z=rz;p.add(q);return q;},g=new THREE.Group();g.rotation.order='YXZ';
    A(new THREE.TorusGeometry(.050,.0036,8,40),g);A(new THREE.TorusGeometry(.020,.0022,6,28),g);A(new THREE.CylinderGeometry(.0017,.0017,.10,6),g);A(new THREE.CylinderGeometry(.0017,.0017,.10,6),g,0,0,0,Math.PI/2);A(new THREE.SphereGeometry(.0032,10,8),g);A(new THREE.CylinderGeometry(.0065,.0065,.026,10),g,0,-.062,0);A(new THREE.CylinderGeometry(.009,.009,.026,12),g,0,-.076,0,Math.PI/2);
    const rod=()=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.0052,.0052,1,8).translate(0,.5,0),m);W.add(q);return q;},kn=()=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(.0095,.0095,.024,12).rotateZ(Math.PI/2),m);W.add(q);return q;};
    const b=new THREE.Mesh(new THREE.BoxGeometry(.045,.030,.040),m);b.position.set(0,.575+T4Y,10.60+T4Z);W.add(b);W.add(g);tlS={g,a:rod(),b:rod(),k:kn(),h:kn()};tlS.h.position.set(0,.592+T4Y,10.60+T4Z);}
  const u=pv.userData,hid=!!u.off||!!P.m.userData.split&&!pv.visible;for(const o of[tlS.g,tlS.a,tlS.b,tlS.k,tlS.h])o.visible=!hid;if(hid)return;
  const y=u.yw===undefined?Math.PI:u.yw,p=u.pt||0,D=.30;TLE[1]=.785+T4Y-(LB4?0:.30*p);if(LB4){TLE[0]=Math.sin(y)*.24;TLE[2]=10.82+Math.cos(y)*.24;}tlS.g.rotation.set(p,y,0);_tl1.set(0,0,-D).applyEuler(tlS.g.rotation);tlS.g.position.set(TLE[0]+_tl1.x,TLE[1]+_tl1.y,TLE[2]+_tl1.z);
  /* batang bawah dan atas: dua tulang dari tapak ke engsel gelang, siku ke arah ekor */
  _tl1.set(0,.592+T4Y,10.60+T4Z);_tl2.set(0,-.076,0).applyEuler(tlS.g.rotation).add(tlS.g.position);const L=.215,d=Math.max(.01,Math.min(L*1.98,_tl1.distanceTo(_tl2))),h=Math.sqrt(Math.max(0,L*L-d*d/4));_tl3.subVectors(_tl2,_tl1).normalize();const kz=_tl3.z,ky=_tl3.y;_hD.set(-_tl3.x*kz,-ky*kz,1-kz*kz);if(_hD.lengthSq()<1e-4)_hD.set(0,-1,0);_hD.normalize();_tl3.addVectors(_tl1,_tl2).multiplyScalar(.5).addScaledVector(_hD,h);
  const lay=(q,A,B)=>{q.position.copy(A);_hP.subVectors(B,A);q.scale.set(1,_hP.length(),1);q.quaternion.setFromUnitVectors(_hU.set(0,1,0),_hP.normalize());};lay(tlS.a,_tl1,_tl3);lay(tlS.b,_tl3,_tl2);tlS.k.position.copy(_tl3);}
/* dipanggil dalam applyView selepas kamera turret ditetapkan */
function realStep(hv,dt){chkStep(dt);const on=hv&&!ckOn&&realOk(cur)&&!(kcT>0)&&!photo;if(on!==REAL.on){REAL.on=on;camera.near=on?.04:.3;camera.updateProjectionMatrix();document.body.classList.toggle('real',on);if(!on)for(const pv of P.m.userData.gunPiv||[])if(pv.userData.gh)pv.userData.gh(0);}
  {const p6=!DE&&P.m.userData.gunPiv&&P.m.userData.gunPiv[6];if(p6&&p6.position.x*RY.sd<0&&!(on&&cur===6)){p6.position.x*=-1;chkSwap(RY.sd);}}
  if(!on){REAL.rw=0;return false;}{const s=gnS(cur);if(s.p||s.q){camera.rotateX(s.p);camera.rotateY(s.q);}}const k=cur,pv=P.m.userData.gunPiv[k],u=pv.userData;if(!DE&&k===1)krBall(pv);
  if(k===6){const x=TURRETS[6].side*Math.abs(pv.position.x);if(pv.position.x!==x){pv.position.x=x;chkSwap(TURRETS[6].side);}}
  /* laras tepat ke arah pandangan (kapal berskala z, jadi arah tempatan dibetulkan) */
  _rlA.set(0,0,-1).applyQuaternion(camera.quaternion).applyQuaternion(P.m.getWorldQuaternion(_rlQ).invert());_rlA.z/=BZ;_rlA.normalize();u.yw=Math.atan2(-_rlA.x,-_rlA.z);u.pt=Math.asin(clamp(_rlA.y,-1,1));pv.quaternion.setFromEuler(_rlE.set(u.pt,u.yw,0));
  const hs=u.hs;if(hs){if(u.hsY)hs.rotation.set(0,u.yw,0);else hs.quaternion.copy(pv.quaternion);}
  if(k===4){tailSight();_rlB.set(TLE[0],TLE[1],TLE[2]/BZ);}
  else if(k===5&&!DE&&!NCH){chinSight();chS.updateWorldMatrix(true,false);_rlB.set(0,.004,.03);chS.localToWorld(_rlB);P.m.worldToLocal(_rlB);}
  else{const e=REYE[k];_rlB.set(e[0],e[1],e[2]);pv.updateMatrix();_rlB.applyMatrix4(pv.matrix);}
  if(HPF.ft>0&&HPF.e0){const q=HPF.ft*HPF.ft;_rlB.lerp(HPF.e0,q);}
  /* tukar tali atau dram: mata meninggalkan sight dan naik ke kedudukan kepala sebenar, jadi tangan, penutup dan kotak kelihatan */
  {const S=STN[k],Q=krAct(k),nr=Q&&Q.eyeOk&&Math.hypot(Q.eye.x-pv.position.x,Q.eye.y-pv.position.y,Q.eye.z-pv.position.z*BZ)<.66&&(!Q.st||Q.w>.95),to=S&&(S.rl>.35||S.jam>0)&&HH(k)&&nr?1:0;REAL.rw=clamp(REAL.rw+clamp(to-REAL.rw,-dt*3.2,dt*3.0),0,1);const A=krAct(k);if(REAL.rw>.002&&A&&A.eyeOk){const w=REAL.rw*REAL.rw*(3-2*REAL.rw);_rlA.copy(A.eye);_rlA.z/=BZ;_rlB.lerp(_rlA,w);camera.rotateX(-.34*w);}}
  camera.position.copy(P.m.localToWorld(_rlB));if(shake>.02)camera.position.y+=rnd(-1,1)*shake*.004;camera.position.y+=CU.y*.35;{const s=gnS(k);if(s.r)camera.position.addScaledVector(_rlA.set(0,0,1).applyQuaternion(camera.quaternion),s.r*.0035);}
  return true;}
/* dua senapang pipi: yang digunakan Ray (gunPiv[6]) dan yang ditinggalkan di tingkap sebelah lagi, model yang sama, terkulai perlahan ke kedudukan rehat */
const CHO={g:null,q:new THREE.Quaternion(),k:0};
function chkRest(sd,o){return o.setFromEuler(_rlE.set(-.10,-sd*.80,0));}
function chkSwap(sd){const pv=P.m.userData.gunPiv[6];if(CHO.g){CHO.g.quaternion.copy(pv.quaternion);TL.key='';}}
function chkStep(dt){if(DE)return;const pv=P.m&&P.m.userData.gunPiv&&P.m.userData.gunPiv[6];if(!pv||!pv.children[0])return;
  if(!CHO.g||CHO.g.parent!==pv.parent||CHO.n!==pv.children.filter(c=>!c.userData.mfl).length){if(CHO.g&&CHO.g.parent)CHO.g.parent.remove(CHO.g);const g=CHO.g=new THREE.Group();CHO.n=pv.children.filter(c=>!c.userData.mfl).length;for(const c of pv.children)if(!c.userData.mfl)g.add(c.clone());g.scale.copy(pv.scale);g.quaternion.copy(chkRest(pv.position.x<0?1:-1,CHO.q));pv.parent.add(g);if(P.m.userData.chk0)P.m.userData.chk0.visible=false;TL.key='';}
  const g=CHO.g,sd=pv.position.x<0?1:-1;g.position.set(-pv.position.x,pv.position.y,pv.position.z);g.visible=pv.visible&&!pv.userData.off;g.quaternion.slerp(chkRest(sd,CHO.q),1-Math.exp(-dt*2.2));}
/* tembakan dari muncung sebenar, menumpu pada titik pandang */
function realShoot(){{const n=performance.now();if(n-vibT>95){vibT=n;vib(9);}}const k=cur,pv=P.m.userData.gunPiv[k];gnFire(k);const tw=pv.userData.mx||0;_rlA.set(tw?(GN.n%2?-tw:tw):0,pv.userData.my||0,(pv.userData.mz||-1)-.1);pv.updateWorldMatrix(true,false);pv.localToWorld(_rlA);
  _rlB.set(0,0,-1).applyQuaternion(camera.quaternion);const s=.0032*(1+2*hurtY);_rlB.x+=rnd(-1,1)*s;_rlB.y+=rnd(-1,1)*s;_rlB.normalize();const pg=CREW[k];if(pg){pg.jl=.09;pg.aimV=pg.aimV||new V3();pg.aimV.copy(_rlB);pg.aimT=.5;}
  _rlB.multiplyScalar(420).add(camera.position).sub(_rlA).normalize();spawnBullet(NET.role==='client'?'cp':'p',_rlA,_rlB,720,1.25,1,YOU);stats.shots++;sndShot();shake=Math.max(shake,.13);}
/* laras merah bila panas: bahan senapang sendiri */
function realHeat(){const k=cur,G=P.m.userData.gunPiv;if(!G||!G[k]||!(REAL.on||RUT.tk))return;const pv=G[k],u=pv.userData;if(!u.gm){const m=pv.children.find(c=>c.isMesh&&!c.userData.dr);if(!m)return;const L=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const y=x.clone();const kx=x.customProgramCacheKey();const mz=(u.mz||-1)-m.position.z;y.onBeforeCompile=s=>{x.onBeforeCompile(s);s.uniforms.uMz={value:mz};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vHz;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHz=position.z;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vHz;uniform float uMz;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=smoothstep(.36,.62,vHz/uMz);');};y.customProgramCacheKey=()=>kx+'hb';/* hanya laras yang berpijar, bukan badan senapang atau peluru */return y;});m.material=Array.isArray(m.material)?L:L[0];u.gm=L;u.gh=h=>{for(const y of L)if(y.emissive){klCol(740+h*560,y.emissive).multiplyScalar(h*h*(.25+.55*h));}};}
  u.gh(clamp((heat-.35)/.65,0,1));}
