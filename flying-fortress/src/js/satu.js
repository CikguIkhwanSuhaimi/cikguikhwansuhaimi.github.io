/* ---------- SATU SENAPANG, SATU TEMPAT ----------
   Pandangan GUNNER / AIM guna senapang, sight, kubah dan dalaman SEBENAR (yang sama dengan pandangan kru dan kamera luar).
   Mata duduk di belakang sight itu. Model pandangan pertama lama hanya dipakai jika kru dan dalaman gagal dimuat. */
const REAL={on:false,m:null};
const _rlA=new THREE.Vector3(),_rlB=new THREE.Vector3(),_rlQ=new THREE.Quaternion(),_rlE=new THREE.Euler(0,0,0,'YXZ');
/* mata tempatan pada senapang k (m, bingkai pivot): paksi pandang melalui pusat sight */
const REYE=DE?{0:[0,.150,.24],1:[0,.150,.24],2:[0,.150,.18],3:[0,.150,.18],5:[0,.150,.40]}:{0:[0,.004,.02],1:[0,-.012,.05],2:[0,.125,.42],3:[0,.125,.42],6:[0,.125,.20],7:[0,.125,.36]};
function realOk(k){const G=P.m.userData.gunPiv,pv=G&&G[k];return KRON.v&&INT.ok&&!!pv&&!pv.userData.off&&!!pv.userData.gp&&(!!REYE[k]||k===4||k===5&&!DE)&&(state==='play'||state==='takeoff'||state==='landing'||state==='down');}
/* pantulan (reflector sight) dikongsi: turret atas dan sight gantung dagu */
let rflT=null;function mkRefl(add){if(!rflT){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const ring=(w,s)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.arc(64,64,48,0,6.283);x.stroke();for(let i=0;i<4;i++){const a=i*1.5708;x.beginPath();x.moveTo(64+Math.cos(a)*48,64+Math.sin(a)*48);x.lineTo(64+Math.cos(a)*34,64+Math.sin(a)*34);x.stroke();}};ring(7,'rgba(30,14,0,.45)');ring(3.4,'rgba(255,176,60,1)');x.fillStyle='rgba(30,14,0,.45)';x.beginPath();x.arc(64,64,6,0,6.283);x.fill();x.fillStyle='#ffc060';x.beginPath();x.arc(64,64,3.8,0,6.283);x.fill();rflT=new THREE.CanvasTexture(c);}
  const gl=add(new THREE.PlaneGeometry(.085,.095),0,.004,-.365,-.62,new THREE.MeshBasicMaterial({color:0xbfe0d8,transparent:true,opacity:.10,side:THREE.DoubleSide,depthWrite:false}));gl.renderOrder=3;const r=add(new THREE.PlaneGeometry(.066,.066),0,.004,-.372,0,new THREE.MeshBasicMaterial({map:rflT,transparent:true,depthWrite:false,fog:false}));r.renderOrder=4;}
/* sight dagu B-17G: tergantung dari bumbung hidung di depan pengebom, berpusing bersama senapang kawalan jauh */
let chS=null;const CHP=[0,.15,-10.0];
function chinSight(){if(DE||!KRON.v||!P.m.userData.gunPiv)return;const pv=P.m.userData.gunPiv[5];if(!chS){const m=new THREE.MeshLambertMaterial({color:0x1b1d1c}),g=chS=new THREE.Group();g.rotation.order='YXZ';const add=(G,x,y,z,rx,mt)=>{const q=new THREE.Mesh(G,mt||m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q);return q;};
    add(new THREE.BoxGeometry(.050,.042,.085),0,-.098,-.385);add(new THREE.CylinderGeometry(.018,.021,.04,14),0,-.058,-.37);for(const s of[-1,1]){add(new THREE.BoxGeometry(.005,.10,.016),s*.044,0,-.365,-.62);}add(new THREE.BoxGeometry(.012,.175,.012),.056,.006,-.385);add(new THREE.BoxGeometry(.070,.012,.012),.028,-.080,-.385);add(new THREE.BoxGeometry(.012,.012,.385),.056,.094,-.195);mkRefl(add);
    g.position.set(...CHP);ACT[0].W.add(g);const p=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,.42,10),m);p.position.set(0,CHP[1]+.31,CHP[2]);ACT[0].W.add(p);const q=new THREE.Mesh(new THREE.BoxGeometry(.13,.014,.03),m);g.add(q);q.position.set(.028,.100,0);}
  chS.rotation.set(pv.userData.pt||0,pv.userData.yw||0,0);}
/* dipanggil dalam applyView selepas kamera turret ditetapkan */
function realStep(hv,dt){const on=hv&&!ckOn&&realOk(cur)&&!(kcT>0)&&!photo;if(on!==REAL.on){REAL.on=on;camera.near=on?.04:.3;camera.updateProjectionMatrix();document.body.classList.toggle('real',on);if(!on)for(const pv of P.m.userData.gunPiv||[])if(pv.userData.gh)pv.userData.gh(0);}
  {const p6=!DE&&P.m.userData.gunPiv&&P.m.userData.gunPiv[6];if(p6&&p6.position.x>0&&!(on&&cur===6)){p6.position.x*=-1;chkSwap(-1);}}
  if(!on)return false;const k=cur,pv=P.m.userData.gunPiv[k],u=pv.userData;if(!DE&&k===1)krBall(pv);
  if(k===6){const x=TURRETS[6].side*Math.abs(pv.position.x);if(pv.position.x!==x){pv.position.x=x;chkSwap(TURRETS[6].side);}}
  /* laras tepat ke arah pandangan (kapal berskala z, jadi arah tempatan dibetulkan) */
  _rlA.set(0,0,-1).applyQuaternion(camera.quaternion).applyQuaternion(P.m.getWorldQuaternion(_rlQ).invert());_rlA.z/=BZ;_rlA.normalize();u.yw=Math.atan2(-_rlA.x,-_rlA.z);u.pt=Math.asin(clamp(_rlA.y,-1,1));pv.quaternion.setFromEuler(_rlE.set(u.pt,u.yw,0));
  const hs=u.hs;if(hs){if(u.hsY)hs.rotation.set(0,u.yw,0);else hs.quaternion.copy(pv.quaternion);}
  if(k===4){_rlB.set(0,.80,10.66);_rlA.z*=BZ;_rlA.normalize();_rlB.addScaledVector(_rlA,-.42);_rlB.z/=BZ;}
  else if(k===5&&!DE){chinSight();chS.updateWorldMatrix(true,false);_rlB.set(0,.004,.03);chS.localToWorld(_rlB);P.m.worldToLocal(_rlB);}
  else{const e=REYE[k];_rlB.set(e[0],e[1],e[2]);pv.updateMatrix();_rlB.applyMatrix4(pv.matrix);}
  if(HPF.ft>0&&HPF.e0){const q=HPF.ft*HPF.ft;_rlB.lerp(HPF.e0,q);}
  camera.position.copy(P.m.localToWorld(_rlB));if(shake>.02)camera.position.y+=rnd(-1,1)*shake*.004;camera.position.y+=CU.y*.35;
  return true;}
/* pipi kanan: senapang hidup beralih ke kanan, salinan statik di kiri */
let chkL=null;function chkSwap(sd){const R=P.m.userData.gunR;if(R)R.visible=sd<0;const pv=P.m.userData.gunPiv[6];if(sd>0&&!chkL&&pv.children[0]){chkL=pv.children[0].clone();chkL.position.set(-Math.abs(pv.position.x),pv.position.y,pv.position.z);chkL.rotation.set(-.07,Math.PI/4,0,'YXZ');P.m.userData.gunGrp.add(chkL);}if(chkL)chkL.visible=sd>0;}
/* tembakan dari muncung sebenar, menumpu pada titik pandang */
function realShoot(){{const n=performance.now();if(n-vibT>95){vibT=n;vib(9);}}const k=cur,pv=P.m.userData.gunPiv[k];gnFire(k);const tw=pv.userData.mx||0;_rlA.set(tw?(GN.n%2?-tw:tw):0,0,(pv.userData.mz||-1)-.1);pv.updateWorldMatrix(true,false);pv.localToWorld(_rlA);
  _rlB.set(0,0,-1).applyQuaternion(camera.quaternion);const s=.004*(1+2*hurtY);_rlB.x+=rnd(-1,1)*s;_rlB.y+=rnd(-1,1)*s;_rlB.normalize();const pg=CREW[k];if(pg){pg.jl=.09;pg.aimV=pg.aimV||new V3();pg.aimV.copy(_rlB);pg.aimT=.5;}
  _rlB.multiplyScalar(420).add(camera.position).sub(_rlA).normalize();spawnBullet(NET.role==='client'?'cp':'p',_rlA,_rlB,720,1.25,1,YOU);stats.shots++;sndShot();shake=Math.max(shake,.13);}
/* laras merah bila panas: bahan senapang sendiri */
function realHeat(){const k=cur,G=P.m.userData.gunPiv;if(!G||!G[k]||!(REAL.on||RUT.tk))return;const pv=G[k],u=pv.userData;if(!u.gm){const m=pv.children.find(c=>c.isMesh&&!c.userData.dr);if(!m)return;const L=(Array.isArray(m.material)?m.material:[m.material]).map(x=>{const y=x.clone();y.onBeforeCompile=x.onBeforeCompile;y.customProgramCacheKey=x.customProgramCacheKey;return y;});m.material=Array.isArray(m.material)?L:L[0];u.gm=L;u.gh=h=>{for(const y of L)if(y.emissive)y.emissive.setRGB(h*.55,h*.10,h*.02);};}
  u.gh(clamp((heat-.35)/.65,0,1));}
