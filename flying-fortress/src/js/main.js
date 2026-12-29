/* ---------- input ---------- */
const view=$('view');let aimId=null,lx=0,ly=0;
const SENS=()=>(camera.fov*D/innerHeight)*2.4*({low:.6,normal:1,high:1.6}[SET.sens]||1);
view.addEventListener('pointerdown',e=>{if(aimId!==null)return;aimId=e.pointerId;lx=e.clientX;ly=e.clientY;try{view.setPointerCapture(e.pointerId);}catch(_){}});
view.addEventListener('pointermove',e=>{if(e.pointerId!==aimId)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;if(photo&&PH.free)phLook(dx,dy);else if(ext||garageOn){extYaw-=dx*.007;extPitch=clamp(extPitch+dy*.005,-1.3,1.3);}else{userYaw-=dx*SENS();userPitch-=dy*SENS();}});
['pointerup','pointercancel'].forEach(ev=>view.addEventListener(ev,e=>{if(e.pointerId===aimId)aimId=null;}));
view.addEventListener('contextmenu',e=>e.preventDefault());
$('clr').addEventListener('pointerdown',e=>{e.preventDefault();const S=STN[cur];if(state==='play'&&S.jam>0){S.jam--;sndClick();if(S.jam<=0)radio('You: Gun is clear. Ready!');}});
const fb=$('fire');
fb.addEventListener('pointerdown',e=>{firing=true;fb.classList.add('on');try{fb.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>fb.addEventListener(ev,()=>{firing=false;fb.classList.remove('on');}));
document.querySelectorAll('#turrets button').forEach(b=>b.addEventListener('click',()=>{if(state!=='play')return;const i=+b.dataset.i;if(i===6&&cur===6){setCheek(-TURRETS[6].side);cheekHold=true;}goTurret(i,true);}));
const keys={};
addEventListener('keydown',e=>{
  keys[e.key]=true;
  if(e.key===' '){firing=true;e.preventDefault();}
  if((e.key==='r'||e.key==='R')&&state==='play'){const S=STN[cur];if(S.jam>0){S.jam--;sndClick();}else deReload();}
  if(state==='play'&&e.key.length===1&&'12345678'.includes(e.key))goTurret(+e.key-1,true);
});
addEventListener('keyup',e=>{keys[e.key]=false;if(e.key===' ')firing=false;});

/* ---------- gelung utama ---------- */
function washAt(){
  let w=0;
  for(const T of wingmen){if(!T.ok)continue;const q=T.m.position;
    if(q.z<-5&&Math.abs(q.x)<90){const d=Math.hypot(q.x,q.y,q.z);if(d<150)w=Math.max(w,1-d/150);}}
  for(const f of fighters){if(f.state!=='fly')continue;const d=f.m.position.length();if(d<70)w=Math.max(w,1-d/70);}
  for(const e of escorts){const d=e.m.position.length();if(d<70)w=Math.max(w,1-d/70);}
  return w;
}
function updateDrone(dt){
  droneT-=dt;if(droneT>0||!AC)return;droneT=.2;
  const work=P.e.filter(v=>v>0).length;const r=0.72+0.28*work/4;
  drone.forEach(d=>d[0].frequency.setTargetAtTime(d[1]*r,AC.currentTime,.4));
  if(!ENG.g)return;const t=AC.currentTime;ENG.lastPw=0;const fly=state==='play'||state==='takeoff'||state==='landing'||state==='down';
  let pw=fly?1:state==='menu'&&!garageOn&&!PB.on?.35:0;
  if(state==='takeoff')pw=tkPh==='park'?(tkT<2.6?0:.25):tkPh==='taxi'?.34:tkPh==='runup'?.3:tkPh==='roll'?Math.min(1.1,.5+tkT*.25):tkPh==='climb'?1.05:.95;
  else if(state==='play')pw=rstate==='form'?.95:.82;
  if(state==='landing')pw=landPh==='approach'||landPh==='peel'?.75:landPh==='rollout'?.5:landPh==='taxi'?(LC.pk?.05:.22):landPh==='stop'||landPh==='done'||landPh==='fadeout'?.15:.6;
  const ins=RUT.on?1.05:ckOn?1.15:(cur===4)?.85:1;  /* ekor jauh dari enjin */
  ENG.g.gain.setTargetAtTime(muted?0:(.1+.24*pw)*ins*(pw>0?1:0),t,.35);if(droneG)droneG.gain.setTargetAtTime(.11*(fly?.35+.5*pw:state==='menu'?.5:.2),t,.5);
  ENG.lp.frequency.setTargetAtTime(200+120*pw,t,.5);
  ENG.e.forEach((E,i)=>{const al=(DE&&(i===1||i===3))?false:(fly?P.e[i]>0:true)&&!(state==='takeoff'&&tkPh==='park'&&tkT<2.6+i*1.4);let pe=pw;
    if(state==='takeoff'&&tkPh==='runup'){const a=.8+i*1.5;if(tkT>a&&tkT<a+1.2)pe=.72;}   /* run-up: satu-satu enjin dinaikkan untuk cek magneto */
    const k=al?1:0,f=E.b*(.5+.55*pe)*(1+Math.sin(time*.13+i*1.7)*.004);
    E.og.gain.setTargetAtTime(al?(.14+.14*pe)*(DE?1.4:1):0,t,al?.3:1.6);E.o.frequency.setTargetAtTime(f*k||E.b*.3,t,al?.45:2.5);E.s.frequency.setTargetAtTime(f*3*k||1,t,.6);E.am.frequency.setTargetAtTime(f*.5,t,.6);});
  const spd=state==='play'?1:state==='takeoff'||state==='landing'?Math.min(1.1,(P.v||0)/75):0;
  ENG.r.gain.setTargetAtTime(muted?0:(.05+.06*spd)*(fly?1:0),t,.5);ENG.rl.gain.setTargetAtTime(muted?0:.025*spd*(fly?1:0),t,.5);
}
let last=performance.now(),time=0,ema=0.016,qT=0;
function update(dt){
  time+=dt;deStep(dt);netTick(dt);const CL=NET.role==='client'&&NET.started;
  if(state==='menu'||state==='end'){userYaw+=dt*0.12;}
  if(keys.ArrowLeft)userYaw+=1.3*dt;if(keys.ArrowRight)userYaw-=1.3*dt;if(keys.ArrowUp)userPitch+=1.0*dt;if(keys.ArrowDown)userPitch-=1.0*dt;
  const wash=state==='play'?washAt():0;applyView(dt,time,wash);casStep(dt);
  if(state==='play'){
    const S=STN[cur];dryT-=dt;if(!DE&&S.rl>0&&(!RUT.on||RUT.tk)&&!ckOn){S.rl-=dt;if(S.rl<=0){S.rl=0;sndClick();}}
    if(firing&&!over&&!S.jam&&S.ammo>0&&!(S.rl>0)&&!(RUT.on&&!(RUT.tk&&HPF.rdy))&&!finBlk()){
      fireTimer-=dt;
      while(fireTimer<=0){
        playerShoot();S.ammo--;fireTimer+=1/ROF;if(!DE&&HH(cur)&&(S.bl=(S.bl||0)+1)>=TLB){S.bl=0;S.rl=btLoad(cur,6.4,1);S.r0=undefined;firing=false;$('fire').classList.remove('on');show('LAST ROUND · LOADING A FRESH BELT');break;}if(NET.role!=='client')heat+=HEAT_SHOT;
        const fr=S.ammo/AMCAP[cur];
        if(S.ammo<=0){S.ammo=0;if(DE)show('DRUM EMPTY · RELOAD');else{radio('You: Out of ammo on this turret! Switch turrets.');show('OUT OF AMMO');}break;}
        if(!DE&&fr<.2&&ammoWarn[cur]>0){ammoWarn[cur]=0;radio(`You: ${TNE[cur]} ammo is down to 20%.`);}
        if(heat>=1){heat=1;over=true;break;}
        if(NET.role!=='client'&&(rwFire(cur)||Math.random()<jamP(heat)*kjJam(S))){S.jam=3;BT.cv[cur]=mt+4;sndJam();czJam(heat);show('GUN JAMMED! Press CLEAR JAM');radio('You: Gun jammed!');break;}
      }
    }else{fireTimer=Math.min(fireTimer,0);if(firing&&S.ammo<=0&&!(S.rl>0)&&dryT<=0){dryT=.4;sndClick();}}
    heat=Math.max(0,heat-(firing&&!over?0.1:0.32)*dt);
    if(over&&heat<0.45)over=false;
  }else{heat=0;over=false;}
  flashT-=dt;if(flashT<=0)flashes.forEach(f=>f.visible=false);
  for(let i=0;i<2;i++){rec[i]=Math.max(0,rec[i]-dt*9);{const gg=gunGroups[i];gg.position.z=-1.0+rec[i]*0.012;gg.userData.fore.position.z=rec[i]*0.012;gg.userData.rear.position.z=rec[i]*0.052;gg.userData.rear.position.y=rec[i]*0.004*(i?1:-1);gg.userData.fore.rotation.x=rec[i]*0.006;}hands[i].position.z=(single&&i===0?-.85:-.95)+rec[i]*0.04;}
  tpStep(dt);rbStep(dt);cuStep(dt);lampStep(dt);dlStep(dt);effects(dt);tcTick(dt);ogStep(dt);ksStep(dt);udStep(dt);
  if(CL){netClientApply(dt);updateFleet(dt,time,true);}else{
  updateRoute(dt);chatter(dt);
  if(state==='play'||state==='end'||state==='menu')updateCrew(dt);
  if(state==='menu')menuBattle(dt);
  for(const f of fighters.slice())updateFighter(f,dt);
  for(const e of escorts.slice())updateEscort(e,dt,time);
  updateFleet(dt,time);}
  hfUI();hfZoom(dt);hudStep();if(!RUT.on&&$('hip').style.display!=='none')$('hip').style.display='none';
  chinSight();tailSight();realHeat();
  intStep(dt);hdStep(dt);krStep(dt);krOff();suStep(dt);pbStep(dt);trStep(dt);   /* juga masa takeoff/landing: dulu dalaman tertinggal terpapar dalam kokpit */
  if(state==='landing'){P.v=landV;P.sink=0;updateLanding(dt);}
  if(state==='takeoff'&&!CL){P.v=tkV;P.sink=0;updateTakeoff(dt);}
  if(state==='takeoff'||state==='landing'){const ae=$('altl');const tx=`ALT ${DE?Math.max(0,Math.round(AL/10)*10).toLocaleString('en-US')+' m':Math.max(0,Math.round(AL*3.2808/10)*10).toLocaleString('en-US')+' ft'} · ${DE?Math.round((state==='takeoff'?tkV:landV)*3.6)+' km/h':Math.round((state==='takeoff'?tkV:landV)*2.237)+' mph'}`;if(ae.textContent!==tx)ae.textContent=tx;}
  if(state==='down'&&RM.on)rmStep(dt);else if(state==='down'&&(WD.on||WD.pend)){if(WD.on)wdStep(dt);}else if(state==='down'){downT+=dt;downRoll+=downSign*dt*(0.5+downT*0.4);P.v=40;P.sink=35;shake=Math.max(shake,.4);if(!(RD.on?rdDown():sgDownStep(dt))){if(downT>2.2)$('fade').style.opacity=1;if(downT>4.2)endMission('down');}}
  if(state==='play'&&rstate==='finish'&&!CL){AL-=saSink(dt);if(cruiseGround)ground.position.y=-Math.max(300,AL);}
  if(state==='play'&&rstate!=='finish'&&!CL){
    if(!RD.on)AL-=P.sink*dt*4+saSink(dt);
    if(!tdLow()&&AL<3300&&alWarn<1&&(P.sink>1.5||SG.on)){alWarn=1;radio('Pilot: We are losing altitude too fast. Passing eleven thousand.');}
    if(!tdLow()&&AL<1800&&alWarn<2&&P.sink>.5&&!DTS.w&&NET.role){alWarn=2;radio('Pilot: We will never make the field like this. Prepare to ditch.');show('CRITICAL ALTITUDE');}
    if(AL<(tdLow()?120:400)&&!RD.on)dtDown();
    if(climbV>0&&AL>=CRZ()){AL=CRZ();climbV=0;alWarn=0;if(tdLow()){if(!TGT[mis.t].prac)rdSay('level',1);}else radio(pick(['Pilot: Level at eighteen thousand. Oxygen check, everyone.','Pilot: Bombing altitude. Leveling off. Check your oxygen.']));}
    if(cruiseGround)ground.position.y=-Math.max(tdLow()?8:300,AL);
  }
  GALT.value=Math.max(0,AL*.8);evStep(dt);frmStep(dt);sgStep(dt);nyStep(dt);vgStep(dt);egStep(dt);sqStep(dt);sqCrew(dt);rdStep(dt);s3Step(dt);p51Lod();debrStep(dt);updateDrone(dt);k13Step(dt);if(state==='takeoff'||state==='landing')afStep(dt,time);
  updateBullets(dt);plStep(dt);mfStep(dt);wrStep(dt);
  updateParts(dt);flapStep(time);o2Step(dt);updateChutes(dt);updBay(dt);updWet(dt);updateBombs(dt);updateDebris(dt);
  SPEED+=(P.v-SPEED)*Math.min(1,dt*0.15);
  if(state==='landing')SPEED=landV;
  if(state==='takeoff')SPEED=tkV;
  if(cruiseGround){seaMesh.position.y=ground.position.y-3;lightsMesh.position.y=ground.position.y+2;}
  if(P.sink){for(const c of clouds)c.position.y+=P.sink*dt;if(P.sink>0)for(const f of fars)if(!(f.sq&&(FRM.on||f.state!=='form')))f.m.position.y+=P.sink*dt;}   /* masa memanjat, skuadron lain memanjat bersama (dulu mereka tenggelam ~780 m di bawah) */
  ambient(dt);
  for(const c of clouds)cloudMove(c,(GROT.on?0:SPEED)*dt);cloudSync();
  groundStep(dt);gxStep(dt);jkStep(dt);ctStep(dt);targetStep(dt);
  bumiStep();bsDrift(dt);bsStep(dt);bsView(dt);rgStep(dt);nvStep(dt);juStep(dt);ebStep(dt);wtStep(dt);hbStep(dt);anStep(dt);utStep(dt);ripStep(dt);kitStep();mdStep(dt);obStep(dt);czStep(dt);cdStep(dt);pilStep(dt);pnView(dt);obTags();jbStep(dt);trnStep(dt);updateHud();drawRadar();drawCompass();drawDmg(time);
}
