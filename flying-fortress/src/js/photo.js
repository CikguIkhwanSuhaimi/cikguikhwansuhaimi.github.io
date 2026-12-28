/* ---------- MOD FOTO (gaya kamera bebas Arma 3) ----------
   ORBIT: berpusing keliling pesawat pilihan. FREE: terbang bebas (kayu bedik = gerak, seret = pandang, UP/DOWN = tinggi).
   Dunia dibekukan (pause). Zoom = panjang fokus sebenar (12-200 mm), roll, cahaya, rupa filem, grid 1/3, cubit untuk zoom. PC: WASD, Q/E, Shift laju, roda tetikus zoom. */
let photo=false;
const PH={free:false,p:new THREE.Vector3(),yaw:0,pitch:0,roll:0,mm:28,lt:1,sp:1,look:0,jx:0,jy:0,up:0,t:0,f0:0,q:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ'),w:new THREE.Vector3(),v:new THREE.Vector3()};
const PHL=[['NATURAL',''],['WARM','sepia(.22) saturate(1.25)'],['KODACHROME','contrast(1.14) saturate(1.45) sepia(.08)'],['FADED','contrast(.88) saturate(.7) brightness(1.05) sepia(.12)'],['B&W 1943','grayscale(1) contrast(1.16)'],['SEPIA','sepia(.8) contrast(1.05)']];
const phFov=()=>2*Math.atan(12/PH.mm)*180/Math.PI*(innerHeight>innerWidth?1.45:1);   /* bingkai 24 mm; potret dilebarkan supaya kapal muat */
const phCss=()=>{const a=PHL[PH.look][1],b=PH.lt!==1?`brightness(${PH.lt})`:'';return(b+' '+a).trim();};
const phLow=()=>state==='takeoff'||state==='landing'||AL<900;
function phSync(){$('phui').classList.toggle('fr',PH.free);$('phm').textContent=PH.free?'ORBIT CAMERA':'FREE CAMERA';$('phm').classList.toggle('on',PH.free);$('phf').textContent='LOOK: '+PHL[PH.look][0];$('phsp').textContent='SPEED '+PH.sp+'×';$('phsp').style.display=PH.free?'':'none';
  $('phz').value=Math.round(Math.log(PH.mm/12)/Math.log(200/12)*100);$('phzv').textContent=Math.round(PH.mm)+'mm';$('phr').value=PH.roll;$('phrv').textContent=Math.round(PH.roll)+'°';$('phl').value=Math.round(PH.lt*100);$('phlv').textContent=Math.round(PH.lt*100)+'%';$('view').style.filter=phCss();}
function phOpen(){photo=true;phHide();ext=true;PH.free=false;PH.mm=28;PH.roll=0;PH.lt=1;PH.jx=PH.jy=PH.up=0;PH.f0=camera.fov;PH.flt=$('view').style.filter;extI=0;PH.t=performance.now();$('pause').classList.remove('on');document.body.classList.add('photo');$('phui').classList.remove('hid');
  $('phm').style.display=paused?'':'none';phSync();}   /* co-op: pertempuran tak beku, jadi orbit sahaja */
/* sorok semua yang dipasang pada kamera/gunner (teropong bidik, senapang, bingkai, kokpit), dan pulangkan tepat seperti asal bila selesai */
const PHH=[];
function phHide(){const u=bomber.userData;PHH.length=0;const S=(o,v)=>{if(o){PHH.push([o,o.visible]);o.visible=v;}};camera.children.forEach(o=>S(o,false));S(rig,false);S(ckpt,false);S(ckDE,false);S(u.gunGrp,true);S(u.heP,true);u.props.forEach(p=>S(p,!p.userData.gone&&!p.userData.heOff));
  PH.uf=[NEARU.value,NEARB.value,GLFP.value];NEARU.value=NEARB.value=GLFP.value=0;discPhoto(true);}
function phShow(){PHH.splice(0).reverse().forEach(([o,v])=>{o.visible=v;});if(PH.uf)[NEARU.value,NEARB.value,GLFP.value]=PH.uf;discPhoto(false);}
function phClose(){photo=false;phShow();ext=false;PH.free=false;document.body.classList.remove('photo');$('view').style.filter=PH.flt||'';camera.up.set(0,1,0);camera.fov=PH.f0;camera.near=.3;camera.updateProjectionMatrix();$('pause').classList.add('on');}
function phLook(dx,dy){const k=camera.fov/innerHeight*Math.PI/180*1.25;PH.yaw+=dx*k;PH.pitch=clamp(PH.pitch+dy*k,-1.54,1.54);}
$('pphoto').addEventListener('click',phOpen);$('phx').addEventListener('click',phClose);
$('phm').addEventListener('click',()=>{PH.free=!PH.free;if(PH.free){PH.p.copy(camera.position);{const q=phLow()?gndQ():PH.q.set(0,0,0,1);PH.e.setFromQuaternion(q.clone().invert().multiply(camera.quaternion),'YXZ');}PH.yaw=PH.e.y;PH.pitch=PH.e.x;}phSync();});
/* pilih pesawat: dalam FREE, lompat ke pesawat itu dan pandang ke arahnya */
$('phn').addEventListener('click',()=>{extI=(extI+1)%extList().length;if(PH.free&&extList()[extI].in){PH.free=false;PH.inI=-1;phSync();}if(PH.free){const it=extList()[extI],w=it.o.getWorldPosition(PH.w);PH.p.set(w.x+it.k*.75,w.y+it.k*.28,w.z-it.k*.75);const d=PH.v.copy(w).sub(PH.p).normalize();if(phLow())d.applyQuaternion(gndQ().clone().invert());PH.pitch=Math.asin(d.y);PH.yaw=Math.atan2(-d.x,-d.z);}});
$('phf').addEventListener('click',()=>{PH.look=(PH.look+1)%PHL.length;phSync();});
$('phg').addEventListener('click',()=>{const g=$('phgrid'),on=g.style.display!=='block';g.style.display=on?'block':'none';$('phg').classList.toggle('on',on);});
$('phsp').addEventListener('click',()=>{PH.sp={1:4,4:12,12:.25,.25:1}[PH.sp];phSync();});
$('phz').addEventListener('input',e=>{PH.mm=12*Math.pow(200/12,e.target.value/100);phSync();});
$('phr').addEventListener('input',e=>{const v=+e.target.value;PH.roll=Math.abs(v)<3?0:v;phSync();});
$('phl').addEventListener('input',e=>{PH.lt=e.target.value/100;phSync();});
$('phh').addEventListener('click',()=>{$('phui').classList.add('hid');PH.hid=performance.now();});
view.addEventListener('pointerup',()=>{if(photo&&$('phui').classList.contains('hid')&&performance.now()-PH.dn<260&&PH.dn>PH.hid)$('phui').classList.remove('hid');});
{const T=new Map();let d0=0,m0=0;view.addEventListener('pointerdown',e=>{if(!photo)return;PH.dn=performance.now();T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size===2){const a=[...T.values()];d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);m0=PH.mm;aimId=-1;}});
  view.addEventListener('pointermove',e=>{if(!photo||!T.has(e.pointerId))return;T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size===2&&d0>10){const a=[...T.values()];PH.mm=clamp(m0*Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])/d0,12,200);phSync();}});
  ['pointerup','pointercancel'].forEach(n=>view.addEventListener(n,e=>{T.delete(e.pointerId);if(aimId===-1&&!T.size)aimId=null;}));
  view.addEventListener('wheel',e=>{if(photo){PH.mm=clamp(PH.mm*Math.exp(-e.deltaY*.0012),12,200);phSync();}},{passive:true});}
{const J=$('phjoy'),K=J.firstElementChild;let id=null;const mv=e=>{const r=J.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/44,y=(e.clientY-r.top-r.height/2)/44;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}PH.jx=x;PH.jy=y;K.style.transform=`translate(${x*44}px,${y*44}px)`;};
  J.addEventListener('pointerdown',e=>{id=e.pointerId;try{J.setPointerCapture(id);}catch(_){}mv(e);e.preventDefault();});J.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e);});
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>J.addEventListener(n,()=>{id=null;PH.jx=PH.jy=0;K.style.transform='';}));
  [['phup',1],['phdn',-1]].forEach(([b,s])=>{$(b).addEventListener('pointerdown',e=>{PH.up=s;try{$(b).setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});['pointerup','pointercancel','lostpointercapture'].forEach(n=>$(b).addEventListener(n,()=>{PH.up=0;}));});}
/* gambar: render semula pada resolusi lebih tinggi, rupa filem dibakar masuk, kemudian simpan */
$('phs').addEventListener('click',()=>{try{photoView();const k=Math.min(3,Math.max(pr*1.5,2));renderer.setPixelRatio(k);gxVapCam();renderer.render(scene,camera);gxPost(true);const s=renderer.domElement,c=document.createElement('canvas');c.width=s.width;c.height=s.height;const g=c.getContext('2d'),f=phCss();if(f)g.filter=f;g.drawImage(s,0,0);resize();camera.fov=phFov();camera.updateProjectionMatrix();
  PH.img=c;$('phimg').src=c.toDataURL('image/jpeg',.93);$('phnote').textContent='Long-press the photo, or tap SAVE.';$('phout').style.display='flex';}catch(e){resize();show('Photo failed');}});
$('phdl').addEventListener('click',()=>{if(PH.img)PH.img.toBlob(b=>gcSaveFile(b,'flying-fortress-'+Date.now()+'.jpg',$('phnote')),'image/jpeg',.93);});
$('phclose').addEventListener('click',()=>{$('phout').style.display='none';});
function photoView(){const now=performance.now(),dt=Math.min(.1,(now-PH.t)/1000);PH.t=now;const L=extList();if(extI>=L.length)extI=0;const it=L[extI],low=phLow(),gq=gndQ();if(!low){gq.set(0,0,0,1);_gN.set(0,1,0);}camera.up.copy(_gN);
  if(PH.free){const key=k=>keys[k]||keys[k.toUpperCase()],x=PH.jx+(key('d')?1:0)-(key('a')?1:0),y=PH.jy+(key('s')?1:0)-(key('w')?1:0),u=PH.up+(key('e')?1:0)-(key('q')?1:0),V=16*PH.sp*(keys.Shift?4:1)*dt;
    PH.e.set(PH.pitch,PH.yaw,0,'YXZ');PH.q.setFromEuler(PH.e).premultiply(gq);PH.p.add(PH.v.set(x*V,0,y*V).applyQuaternion(PH.q));PH.p.addScaledVector(_gN,u*V);if(PH.p.length()>4000)PH.p.setLength(4000);if(low)gndLift(PH.p,1);camera.position.copy(PH.p);camera.quaternion.copy(PH.q);}
  else if(it.in){if(PH.inI!==extI){PH.inI=extI;PH.iy=PH.ip=0;PH.ey=extYaw;PH.ep=extPitch;const d=PH.v.set(it.in[2][0]-it.in[1][0],it.in[2][1]-it.in[1][1],it.in[2][2]-it.in[1][2]);PH.iy=Math.atan2(-d.x,-d.z);PH.ip=Math.asin(d.normalize().y);}
    PH.iy+=extYaw-PH.ey;PH.ip=clamp(PH.ip-(extPitch-PH.ep),-1.4,1.4);PH.ey=extYaw;extPitch=PH.ep=.2;   /* berdiri di dalam: seret = toleh */
    P.m.updateMatrixWorld(true);camera.position.set(it.in[1][0],it.in[1][1],it.in[1][2]);P.m.localToWorld(camera.position);PH.e.set(PH.ip,PH.iy,0,'YXZ');camera.quaternion.setFromEuler(PH.e).premultiply(P.m.getWorldQuaternion(PH.q));}
  else{const o=it.o.getWorldPosition(PH.w),R=it.k;camera.position.set(R*Math.sin(extYaw)*Math.cos(extPitch),R*Math.sin(extPitch),R*Math.cos(extYaw)*Math.cos(extPitch)).applyQuaternion(gq).add(o);if(low)gndLift(camera.position,1);else if(RD.on)rdLift(camera.position);camera.lookAt(o);}
  camera.up.set(0,1,0);
  if(PH.roll)camera.rotateZ(PH.roll*Math.PI/180);const fv=phFov();{if(!it.in)PH.inI=-1;const nr=camera.position.distanceToSquared(P.m.getWorldPosition(PH.w))<100?.06:.3;if(Math.abs(camera.fov-fv)>.01||camera.near!==nr){camera.fov=fv;camera.near=nr;camera.updateProjectionMatrix();}}camera.updateMatrixWorld(true);
  $('phn').textContent=it.n.toUpperCase()+' ›';const o=it.o.getWorldPosition(PH.w);$('phinf').textContent=`${Math.round(PH.mm)}mm · ${it.n}`+(it.in?'':` ${Math.round(o.distanceTo(camera.position))} m`)+(low?` · height ${Math.max(0,Math.round(gndH(camera.position)))} m`:'');
  /* semua yang wujud dalam permainan kelihatan (kru, housing turret, senapang, dalaman), ikut jarak kamera foto */
  B17S.forEach(m=>{const near=m.visible&&m.getWorldPosition(PH.v).distanceToSquared(camera.position)<260*260;['crew','crewT','crewB','navF','heInt'].forEach(k=>{if(m.userData[k])m.userData[k].visible=near;});
    if(m.userData.gunPiv)m.userData.gunPiv.forEach(pv=>{pv.visible=!pv.userData.off;if(pv.userData.hs)pv.userData.hs.visible=!pv.userData.offS;});});
  if(typeof p51Lod==='function')p51Lod();intStep();}
