/* ================= SERANGAN DAN AMARAN (SRB) =================
   Setiap serangan dirancang dahulu: lapangan sebenar, arah sebenar, masa tiba. Mesej FIGHTER WARNING ialah mesej tentang serangan itu, bukan hiasan.
   Dibaca: semua orang ke senapang, laras menghala ke arah mereka datang, escort dihantar ke hadapan, jam menunjukkan masa tiba.
   Tidak dibaca: mereka tetap datang, dan orang pertama yang tahu ialah orang yang nampak dahulu. */
const SRB={a:null,tq:0,rd:0,c:12,ang:0,m:0,wm:0,said:0,rb:-99,ur:-99,n:0,tx:'',mk:null,cd:0,near:0};
const srbOn=()=>!tcOld()&&state==='play'&&!TRN.on&&NET.role!=='client';
function srbReset(){Object.assign(SRB,{a:null,tq:0,rd:0,m:0,wm:0,said:0,rb:-99,ur:-99,n:0,cd:0,near:0});}
const srbMin=()=>Math.max(0,(SRB.tq-TC.q)*40*KMU/60);
function srbGeo(a){const p=nvAt(),dx=a.x-p.x,dy=a.y-p.y,f=dx*p.hx+dy*p.hy,r=dx*p.hy-dy*p.hx;return{d:Math.hypot(dx,dy),g:Math.atan2(r,f)};}
/* lapangan yang paling munasabah melancarkan: dekat, dan masih ada pemburu */
function srbPick(){let b=null,bs=1e9;for(const a of afs){if(a.n<=0)continue;const q=srbGeo(a);if(q.d>a.rad*(TDW?2.1:1.6))continue;const s=q.d/a.rad+Math.random()*.5-(a===SRB.last?-.35:0);if(s<bs){bs=s;b=a;}}return b;}
const srbQ=m=>m*1.5/KMU;   /* minit permainan -> saat kemajuan */
const srbNx=()=>srbQ(rnd(9,20)/Math.sqrt(Math.max(.5,dif())));
/* rancang: 13 saat kemajuan sebelum tiba */
function srbPlan(){const a=srbPick();if(!a){TC.nx=Math.max(TC.nx,TC.q+srbQ(1.5)+srbQ(9));return;}SRB.a=a;SRB.tq=Math.max(TC.nx,TC.q+srbQ(rnd(9,13)));SRB.rd=0;SRB.m=0;SRB.said=0;SRB.near=0;const q=srbGeo(a);SRB.ang=q.g;SRB.c=((Math.round(q.g/(Math.PI/6))+12)%12)||12;
  if(!RB.rd&&!(NY.mute>0)&&!(RG.j&&RG.on)){RG.j=null;RG.nx=rnd(.4,1.6);}}
/* mesej dibaca */
function srbRead(q){const a=SRB.a;if(!a)return;SRB.rd=q>.6?2:1;const g=srbGeo(a);SRB.ang=g.g;SRB.c=((Math.round(g.g/(Math.PI/6))+12)%12)||12;SRB.rb=mt+40;plnAlarmS();
  setTimeout(()=>{if(state==='play'&&SRB.a===a)radio(pick(['Pilot: You heard him. Everybody to your guns.','Pilot: That gives us a few minutes. Guns ready, close it up.']));},3400);
  const L=CREW.map((g,k)=>k).filter(k=>wsCan(k)&&!CREW[k].dead&&!CREW[k].hurt);let t=rnd(6.5,8);for(const k of L.sort(()=>Math.random()-.5).slice(0,3)){const g=CREW[k];setTimeout(()=>{if(state==='play'&&SRB.a===a&&!g.dead)radio(`${g.name}: ${TNE[k]}, ready.`);},t*1000);t+=rnd(1.5,2.4);}}
function plnAlarmS(){PLN.ex++;chT=Math.max(chT,14);}
/* laras dan mata menghala ke arah mereka */
function srbMan(){const y=-SRB.ang;for(let k=0;k<8;k++){if(!wsCan(k)||CREW[k].dead||GOFF.has(k))continue;const s=WS.k[k]=WS.k[k]||{on:false,t:0};s.on=true;s.t=Math.max(s.t||0,9);if(SRB.rd<2)continue;
    const c=wsClamp(s,k,y,.05);if(Math.abs(angD(c[0],y))<.5){s.sy=c[0]+(k%3-1)*.10;s.spi=c[1]+(k%2)*.05;s.syT=2;}}}
/* dipanggil sebelum gelung lapangan: pulangkan lapangan yang melancar SEKARANG */
function srbStep(dt){if(!srbOn()){SRB.a=null;return null;}
  if(!SRB.a){if((rstate==='in'||rstate==='out')&&tcFoe()&&TC.q>TC.nx-srbQ(11)&&!PLN.tn&&!RD.on&&!queue.length&&(rstate==='in'||rs<routeL-60/KMU))srbPlan();return null;}
  const a=SRB.a,left=SRB.tq-TC.q;if(rstate==='bomb'){SRB.tq=Math.max(SRB.tq,TC.q+2);return null;}
  if(a.n<=0||!tcFoe()||srbGeo(a).d>a.rad*(TDW?2.7:2.1)){if(SRB.rd&&!SRB.said){SRB.said=1;radio(pick([RGN+': They have turned back. We are out of their reach.',RGN+': Nothing more from them. They gave up on us.']));}SRB.a=null;TC.nx=TC.q+srbNx();return null;}
  {const g=srbGeo(a);SRB.ang=g.g;}
  if(SRB.rd){srbMan();if(left<srbQ(4))tcCap(.3,'FIGHTERS NEAR');if(left<srbQ(1))tcCap(.1,'FIGHTERS NEAR');}
  if(left>0||RB.k>=.25||flakRate>=1.2)return null;
  if(!SRB.rd){SRB.ur=mt+14;czRadio('warn',0,0);}else{SRB.rb=mt+26;const E=escorts.filter(e=>e.state==='fly'&&!e.tgt);SRB.es=E.length?mt+6:0;}
  SRB.a=null;SRB.last=a;SRB.n++;TC.nx=TC.q+srbNx();TC.jn=TC.q+.35;return a;}
/* escort yang tahu arah: sebahagian terus menyambut penyerang pertama */
function srbEsc(){if(!SRB.es||mt<SRB.es-5)return;if(mt>SRB.es+8){SRB.es=0;return;}const F=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort'&&!f.srb);if(!F.length)return;for(const e of escorts){if(e.state!=='fly'||e.tgt||!F.length)continue;const f=F.shift();f.srb=1;e.tgt=f;}
  if(!SRB.eS){SRB.eS=1;tlAdd('Escort met them first');}}
/* kad kecil di bawah jam: dari arah mana, berapa minit lagi */
{const d=document.createElement('div');d.id='srbk';d.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 1.5 14.5 15 9 11.8 3.5 15z" fill="currentColor"/></svg><b></b><em></em>';$('hctx').appendChild(d);
  const s=document.createElement('style');s.textContent=`#srbk{display:none;align-items:center;gap:7px;height:32px;padding:0 13px 0 9px;border-radius:16px;background:rgba(120,30,18,.90);border:1px solid rgba(255,140,110,.55);color:#ffe9df;font-size:12.5px;font-weight:700;letter-spacing:.5px;white-space:nowrap;font-variant-numeric:tabular-nums}#srbk em{font-style:normal;color:#ffc9b5}body.ext #srbk,body.photo #srbk,body.trn #srbk,body.bs #srbk,body.bc #srbk{display:none!important}`;document.head.appendChild(s);}
function srbUi(){const e=$('srbk'),on=srbOn()&&SRB.a&&SRB.rd>0,k=on?SRB.c+'|'+Math.ceil(srbMin())+'|'+Math.round(SRB.ang*30):'';if(k===SRB.tx)return;SRB.tx=k;e.style.display=on?'inline-flex':'none';if(!on)return;const c=((Math.round(SRB.ang/(Math.PI/6))+12)%12)||12,m=Math.ceil(srbMin());e.children[0].style.transform=`rotate(${SRB.ang}rad)`;e.children[0].style.visibility=SRB.rd>1?'':'hidden';e.children[1].textContent=SRB.rd>1?`FIGHTERS ${c} O'CLOCK`:'FIGHTERS COMING';e.children[2].textContent=m<=1?'NOW':m+' MIN';}
/* jam radar: jalur merah pada arah mereka */
function srbRad(g,c,R){if(!SRB.a||SRB.rd<2)return;const p=.55+.45*Math.sin(performance.now()/260),a=SRB.ang-Math.PI/2;g.strokeStyle=`rgba(255,90,60,${p})`;g.lineWidth=6;g.beginPath();g.arc(c,c,R-3,a-.24,a+.24);g.stroke();g.lineWidth=1;}
/* tahu lebih awal atau terkejut: berapa cepat mereka nampak musuh */
const srbSee=()=>mt<SRB.rb?4:mt<SRB.ur?.35:1;

/* ================= HALUAN BARU: kapal betul-betul membelok ================= */
function srbTurn(d){if(state!=='play'||TRN.on||PLN.tn||Math.abs(d)<.03)return;EV.dir=d<0?1:-1;EV.amp=clamp(.07+Math.abs(d)*.25,.08,.20);EV.t=0;EV.dur=clamp(3+Math.abs(d)*22,4,11);}

/* ================= MATA, TANGAN DAN KABIN ================= */
/* mata kru tidak boleh rapat dengan tangan sendiri: kepala ditarik ke belakang dan ke atas, seperti orang membaca */
const PVC={v:new THREE.Vector3(),t:new THREE.Vector3(),q:new THREE.Quaternion()},_pvA=new THREE.Vector3(),_pvB=new THREE.Vector3(),PVT={pen:1,plot:1,knob:1,key:1,val:1,point:1,sw:1,dua:1};
function pvClear(B,dt){const T=B&&B.cur,q=T&&T[2]&&T[2][Math.min(B.lk||0,T[2].length-1)],ac=q&&q[2],on=!RUT.tk&&!B.gun&&PVT[ac],pn=RG.on||NV.on||JU.on;PVC.t.set(0,0,0);
  if(on){const mn=.36+(pn?.04:0);for(const b of[4,6]){B.B[b].getWorldPosition(_pvA);_pvB.copy(HF[b===6?1:0]).multiplyScalar(.36).applyQuaternion(B.B[b].getWorldQuaternion(PVC.q));_pvA.add(_pvB);_pvB.copy(camera.position).sub(_pvA);const d=_pvB.length();if(d>=mn||d<1e-4)continue;_pvB.multiplyScalar(1/d);_pvB.y+=.45;_pvB.normalize().multiplyScalar(mn-d);if(_pvB.lengthSq()>PVC.t.lengthSq())PVC.t.copy(_pvB);}
    if(pn){camera.getWorldDirection(_pvA);PVC.t.addScaledVector(_pvA,-.09);PVC.t.y+=.03;}}
  PVC.v.lerp(PVC.t,Math.min(1,dt*5));if(PVC.v.lengthSq()>.09)PVC.v.setLength(.30);camera.position.add(PVC.v);}
/* tombol dan kekunci Morse dipegang dengan jari sebenar */
const KNB={},_knV=new THREE.Vector3(),_knY=new THREE.Vector3(0,1,0),_knQ=new THREE.Quaternion();
function knSpot(R,H){const k=R.k+'_'+H[0].toFixed(3)+H[2].toFixed(3);let K=KNB[k];if(K)return K;const m=P.m.userData.intM,e=R.eye;K=KNB[k]={p:new THREE.Vector3(H[0],H[1],H[2]),n:new THREE.Vector3(e.x-H[0],0,e.z-H[2]).normalize()};
  if(m){const o=P.m.localToWorld(new THREE.Vector3(H[0]+K.n.x*.18,H[1],(H[2]+K.n.z*.18)/BZ)),d=K.n.clone().negate().transformDirection(P.m.matrixWorld),h=[];m.raycast(new THREE.Raycaster(o,d,0,.42),h);h.sort((a,b)=>a.distance-b.distance);const f=h[0];if(f){const w=P.m.worldToLocal(f.point.clone());w.z*=BZ;K.p.copy(w);const n=f.face.normal.clone();n.z/=BZ;n.normalize();if(n.dot(K.n)<0)n.negate();if(n.dot(K.n)>.5)K.n.copy(n);}}
  const g=K.g=new THREE.Group(),b=new THREE.MeshPhongMaterial({color:0x16171a,specular:0x44464c,shininess:40}),w=new THREE.MeshLambertMaterial({color:0xd8d2bc});const c=new THREE.Mesh(new THREE.CylinderGeometry(.0125,.0145,.020,20),b);c.position.y=.010;const s=new THREE.Mesh(new THREE.CylinderGeometry(.020,.021,.004,24),new THREE.MeshLambertMaterial({color:0x2b2d2f}));s.position.y=.002;const t=new THREE.Mesh(new THREE.BoxGeometry(.0022,.0012,.010),w);t.position.set(0,.0206,-.005);g.add(s,c,t);
  g.position.copy(K.p);K.q0=new THREE.Quaternion().setFromUnitVectors(_knY,K.n);g.quaternion.copy(K.q0);if(R.k===EGK&&!DE)g.visible=false;/* tuil yang ada dalam model */R.W.add(g);return K;}
function knGrip(R,ac,H,o,t,L){const e=ac==='key';penAx(R,!L);R.kT=R.kT||new THREE.Vector3();
  if(e){R.kT.set(H[0],H[1]+.004,H[2]);R.pa.copy(R.pb).multiplyScalar(.30);R.pa.y=.95;R.pa.normalize();o.set(H[0],H[1],H[2]).addScaledVector(R.pb,.050).addScaledVector(R.ps,.012);o.y+=.036+.007*Math.sign(Math.sin(t*17)*Math.sin(t*5.3+1)+.15);return;}
  const K=knSpot(R,H);const a=Math.sin(t*1.7)*.7+(RG.on?RG.f*.012:0);K.g.quaternion.copy(K.q0).multiply(_knQ.setFromAxisAngle(_knY,a));R.pa.copy(K.n);R.kT.copy(K.p).addScaledVector(K.n,-.014);
  o.copy(K.p).addScaledVector(K.n,.066).addScaledVector(R.ps,.014+Math.sin(a)*.006);o.y-=.016-Math.cos(a)*.004;}
/* pandangan COCKPIT ialah kabin model sebenar: berdiri di antara dua juruterbang */
const ckR=()=>!DE&&INT.ok&&KRON.v;
function ckCam(sh,time){const p=_pvA.set(Math.sin(time*1.3)*.004+sh*rnd(-1,1),.845+Math.sin(time*2.1)*.003+sh*rnd(-1,1),-6.46/BZ);P.m.updateMatrixWorld(true);camera.position.copy(P.m.localToWorld(p));camera.quaternion.setFromEuler(_pvE.set(userPitch,userYaw,Math.sin(time*.8)*.004+rnd(-1,1)*sh*.4)).premultiply(P.m.getWorldQuaternion(PVC.q));
  const nf=innerHeight>innerWidth?84:(FOVV[SET.fov]||68)+2;if(camera.fov!==nf||camera.near!==.04){camera.fov=nf;camera.near=.04;camera.updateProjectionMatrix();}}
const _pvE=new THREE.Euler(0,0,0,'YXZ');

/* butang tugas duduk di bawah jam dan kad amaran, tidak menindihnya */
let hcO=-1;/* butang kerja di lajur kiri: dua yang muncul serentak disusun ke bawah, tidak pernah bertindih, dalam apa-apa susunan skrin */
const BTL=['bailbtn','o2btn','bsbtn','rgbtn','nvbtn','egbtn','mdbtn','obbtn','cdbtn','wtbtn','utbtn','lobtn','lox','jobc'];let btC=0;
function btnTier(){if(++btC%6)return;const D=[];for(const i of BTL){const e=$(i);if(!e||!e.offsetHeight){if(e&&e.bt){e.bt=0;e.style.marginTop='';}continue;}const x=e.offsetLeft,w=e.offsetWidth,h=e.offsetHeight;let y=e.offsetTop-(e.bt||0),m=0;for(let n=0;n<8;n++){const q=D.find(q=>x<q.x+q.w&&q.x<x+w&&y+m<q.y+q.h+7&&q.y<y+m+h+7);if(!q)break;m=q.y+q.h+8-y;}
    if(m!==(e.bt||0)){e.bt=m;e.style.marginTop=m?m+'px':'';}D.push({x,w,h,y:y+m});}}
function hcTop(){btnTier();const e=$('hctx'),p=innerHeight>innerWidth,h=p&&e&&e.offsetHeight&&!document.body.classList.contains('rgo')?e.offsetHeight+8:0;if(h===hcO)return;hcO=h;document.documentElement.style.setProperty('--hco',h+'px');}
{const s=document.createElement('style');s.textContent=`@media (orientation:portrait){body.rut #rgbtn,body.rut #nvbtn,#egbtn,#mdbtn,#obbtn,#cdbtn,#wtbtn,#utbtn,#lobtn,#lox,#jobc{transform:translateY(var(--hco,0px))}#rgbtn[style*="block"]~#utbtn,#egbtn[style*="block"]~#utbtn,#nvbtn[style*="block"]~#utbtn{top:calc(154px + var(--st))}#utbtn[style*="block"]~#lobtn{top:calc(208px + var(--st))}body.rgo #jobc{display:none!important}}@media (orientation:landscape) and (max-height:560px){#rgbtn[style*="block"]~#utbtn,#egbtn[style*="block"]~#utbtn,#nvbtn[style*="block"]~#utbtn{bottom:calc(var(--rb) + 60px + var(--sb))}}`;document.head.appendChild(s);}
