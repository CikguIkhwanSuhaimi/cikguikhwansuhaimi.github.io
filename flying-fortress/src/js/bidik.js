/* ---------- TAKE GUN / AIM: pemain pegang senapang dari mata kru (hip fire), AIM = mata ke sight (pandangan turret) ----------
   TENGOK (AI jaga)  -> TAKE GUN -> hip fire (badan, tangan, laras nampak; laras mengejar pandangan ikut laju pelekap)
   hip fire <-> AIM (tekan sekali masuk, sekali keluar) ; RELEASE -> AI sambung */
const HPF={y:0,p:0,rdy:false,ads:false,i:-1,k:-1,ft:0,cl:''};
const _hfD=new THREE.Vector3(),_hfP=new THREE.Vector3(),_hfE=new THREE.Euler(0,0,0,'YXZ'),_hfQ=new THREE.Quaternion();
const hfPv=()=>P.m.userData.gunPiv&&P.m.userData.gunPiv[RUT.k];
/* kru ini ada senapang yang boleh dipegang sekarang? */
function hfCan(){if(!RUT.on||RUT.k>7||state!=='play'||ext||GOFF.has(RUT.k)||NET.role==='client'||!KRON.v)return false;const g=crw(RUT.k),pv=hfPv();return !!pv&&!pv.userData.off&&!g.dead&&!(g.ox>0)&&g.hurt!==2&&!(RUT.k===5&&rutBomb())&&!(HELP&&HELP.go&&HELP.k===RUT.k)&&!kbFire(RUT.k);}
/* arah laras sebenar di dunia (termasuk skala z kapal), jadi peluru, tanda dan laras segaris */
const _hfA=new THREE.Vector3();function hfDir(pv,o){o.set(0,0,-100);pv.localToWorld(o);_hfA.set(0,0,0);pv.localToWorld(_hfA);return o.sub(_hfA).normalize();}
/* had pelekap senapang k; pulangkan [yaw, dongak] yang dibenarkan */
function hfLim(k,y,p){const L=GLIM[k],b=k===6?Math.PI/4:L[0];if(L[1]<3)y=b+clamp(angD(y,b),-L[1],L[1]);
  if(!DE&&k===0){const a=Math.abs(Math.atan2(Math.sin(y),Math.cos(y)));p=clamp(p,a<1.57?-.02-.28*a/1.57:-.30+.22*(a-1.57)/1.57,L[3]);}else p=clamp(p,L[2],L[3]);return [y,p];}
function hfTake(from){if(!hfCan())return;const k=RUT.k;if(k===6&&TURRETS[6].side>0&&!from)setCheek(-1);const uy=userYaw,up=userPitch;cheekHold=true;setTurret(k,false);userYaw=userPitch=RUT.uy=RUT.up=0;
  const u=hfPv().userData;if(from){const q=hfLim(k,from[0],from[1]);HPF.y=u.yw=q[0];HPF.p=u.pt=q[1];hfPv().quaternion.setFromEuler(_hfE.set(u.pt,u.yw,0));}else{HPF.y=u.yw||0;HPF.p=u.pt||0;}
  RUT.tk=true;HPF.rdy=false;RUT.gun=true;RUT.hold=false;firing=false;heat=0;over=false;if(!DE)STN[k].rl=0;rutTask(krGt(k),RUT);hfUI();if(!from)sfxClunk(.3);}
function hfDrop(){if(!RUT.tk&&!HPF.ads)return;RUT.tk=false;HPF.ads=false;firing=false;$('fire').classList.remove('on');hfUI();}
/* AIM: ke pandangan turret dengan arah yang sama, dan balik */
function hfAim(){if(HPF.ads){const i=HPF.i,y=TURRETS[cur].b+userYaw,p=userPitch,f=firing;HPF.ads=false;rutStart(i);if(RUT.on&&!hfCan()){rutEnd();return;}if(RUT.on){const A=krAct(RUT.k);RUT.s=RUT.to=rutCv(RUT.a).d[RUT.a.s[krGt(RUT.k)[0]]];hfTake([y,p]);if(A){A.w=1;A.st=KRST[RUT.k]&&KRST[RUT.k][krGt(RUT.k)[0]]||A.st;}RUT.yaw=y;RUT.pit=p;HPF.rdy=true;firing=f&&HPB.has('fire');}hfFade();return;}
  if(!RUT.tk||!HPF.rdy)return;const i=RUT.i,k=RUT.k,y=HPF.y,p=HPF.p,f=firing;krBack();RUT.tk=false;RUT.on=false;document.body.classList.remove('rut','walk');rutUI();camera.near=.3;ckView=false;cheekHold=true;setTurret(k,false);HPF.ads=true;HPF.i=i;HPF.k=k;HPF.ft=1;
  userYaw=angD(y,TURRETS[k].b);userPitch=p;camera.updateProjectionMatrix();firing=f;HPF.e0=P.m.worldToLocal(camera.position.clone());if(!realOk(k))hfFade();hfUI();}
const HPB=new Set();
function hfFade(){const f=$('tfade');if(!f)return;f.style.transition='none';f.style.opacity='.55';void f.offsetWidth;f.style.transition='opacity .16s ease-out';f.style.opacity='0';}
/* setiap bingkai dalam rutStep, selepas otak kru: pandangan pemain mengatasi pandangan kru */
function hfThink(R,dt){if(!R.tk)return;if(!hfCan()){hfDrop();if(R.k===5&&rutBomb())show('BOMB RUN · '+R.a.nm+' IS ON THE SIGHT');return;}
  R.gun=true;const G=krGt(R.k),A=krAct(R.k),u=hfPv().userData;HPF.rdy=Math.abs(R.s-R.to)<.3&&(!A||A.w>.6)&&!rutCurBusy(R,G);
  HPF.y+=userYaw-R.uy;HPF.p+=userPitch-R.up;userYaw=userPitch=R.uy=R.up=0;R.ut=0;
  /* kepala tidak boleh lari jauh dari senapang */
  const mx=GLIM[R.k][4]<1.5?.42:.55;HPF.y=u.yw+clamp(angD(HPF.y,u.yw),-mx,mx);HPF.p=u.pt+clamp(HPF.p-u.pt,-mx,mx);const q=hfLim(R.k,HPF.y,HPF.p);HPF.y=q[0];HPF.p=q[1];
  if(!HPF.rdy)return;R.yaw=HPF.y;R.pit=HPF.p;
  const g=CREW[R.k];g.aimV=g.aimV||new V3();g.aimV.set(0,0,-1).applyEuler(_hfE.set(HPF.p,HPF.y,0)).applyQuaternion(P.m.getWorldQuaternion(_hfQ));g.aimT=.5;g.burst=0;}
const rutCurBusy=(R,G)=>R.cur!==G;
/* satu butir dari laras sebenar (bukan dari tengah skrin): serakan lebih besar daripada sight */
function hfShoot(){if(!HPF.rdy)return;const pv=hfPv();if(!pv)return;{const n=performance.now();if(n-vibT>95){vibT=n;vib(9);}}
  const k=RUT.k;gnFire(k);const tw=pv.userData.mx||0,x=tw?(GN.n%2?-tw:tw):0;pv.updateWorldMatrix(true,false);_hfP.set(x,0,(pv.userData.mz||-1)-.1);pv.localToWorld(_hfP);
  hfDir(pv,_hfD);const s=(GLIM[k][4]<1.5?.008:.013)*(1+.9*heat+hurtY);_hfD.x+=rnd(-1,1)*s;_hfD.y+=rnd(-1,1)*s;_hfD.z+=rnd(-1,1)*s;_hfD.normalize();
  spawnBullet('p',_hfP,_hfD,720,1.25,1,YOU);stats.shots++;sndShot();shake=Math.max(shake,.10);}
/* kurungan longgar: tunjuk ke mana LARAS menghala, bukan sight */
function hfMark(){const h=$('hip');const on=RUT.on&&RUT.tk&&HPF.rdy&&!paused;if(h.style.display!==(on?'block':'none'))h.style.display=on?'block':'none';if(!on)return;const pv=hfPv();pv.updateWorldMatrix(true,false);camera.updateMatrixWorld(true);hfDir(pv,_hfD);pv.getWorldPosition(_hfP).addScaledVector(_hfD,350).project(camera);   /* matriks kamera mesti segar: dulu tanda guna kamera bingkai turret, jadi lari dari laras */
  const g=13+heat*16+(firing?7:0);h.style.transform=`translate(${((_hfP.x+1)*50).toFixed(2)}vw,${((1-_hfP.y)*.5*innerHeight).toFixed(1)}px)`;h.style.setProperty('--g',g.toFixed(0)+'px');h.style.opacity=_hfP.z<1?.85:0;}
/* butang dan susunan HUD */
/* pandangan GUNNER biasa = keadaan AIM: boleh terus UN-AIM ke mata kru atau lepaskan kepada AI */
function hfGun(){if(RUT.on||state!=='play'||ckOn||ext||walk||GOFF.has(cur)||NET.role==='client'||!KRON.v||(cur===5&&rutBomb())||(cur===6&&TURRETS[6].side>0))return false;const g=CREW[cur],pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[cur];return !!g&&!g.dead&&g.hurt!==2&&!!pv&&!pv.userData.off&&!(HELP&&HELP.go&&HELP.k===cur)&&!kbFire(cur);}
function hfUI(){HPF.ads=hfGun();if(HPF.ads&&HPF.k!==cur){HPF.k=cur;HPF.i=RUTA.findIndex(a=>a.k===cur);}if(HPF.i<0)HPF.ads=false;const tk=RUT.on&&!!RUT.tk,can=RUT.on&&!tk&&hfCan(),c=(tk?'t':'')+(can?'c':'')+(HPF.ads?'a':'')+(tk&&!HPF.rdy?'w':'');if(c===HPF.cl)return;HPF.cl=c;const b=document.body.classList;b.toggle('tk',tk);b.toggle('cantk',can);b.toggle('ads',HPF.ads);b.toggle('tkw',tk&&!HPF.rdy);
  $('hfaim').textContent=HPF.ads?'UN-AIM':'AIM';$('hfaim').classList.toggle('act',HPF.ads);}
$('hftake').addEventListener('click',()=>hfTake());$('hfrel').addEventListener('click',()=>{if(HPF.ads){HPF.ads=false;const i=HPF.i;rutStart(i);hfUI();}else hfDrop();});
$('hfaim').addEventListener('pointerdown',e=>{e.preventDefault();hfAim();});
$('fire').addEventListener('pointerdown',()=>HPB.add('fire'));['pointerup','pointercancel','lostpointercapture'].forEach(v=>$('fire').addEventListener(v,()=>HPB.delete('fire')));
addEventListener('keydown',e=>{if(e.repeat||state!=='play')return;if(e.key==='f'||e.key==='F'){if(RUT.tk||HPF.ads)$('hfrel').click();else hfTake();}else if(e.key==='z'||e.key==='Z')hfAim();});
/* mata bergerak rapat ke sight: medan pandang mengecil dalam .18 s */
function hfZoom(dt){if(!(HPF.ft>0))return;if(HPF.ft===1)HPF.f0=camera.fov;HPF.ft=Math.max(0,HPF.ft-dt/.22);if(!HPF.ads||RUT.on){HPF.ft=0;return;}camera.fov=HPF.f0+(HPF.ft?(REAL.on?Math.max(0,92-HPF.f0):20)*HPF.ft*HPF.ft:0);camera.updateProjectionMatrix();}
