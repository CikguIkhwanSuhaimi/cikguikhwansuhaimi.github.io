/* ---------- DUA SKUADRON LAIN (12 kapal): kapal betul, bukan hiasan ----------
   Setiap kapal ada enjin, sayap, badan, ekor, api, kelajuan sendiri dan 3 gunner yang menembak peluru sebenar.
   Pejuang dan flak memilih mereka sama seperti kapal kita; jatuh hanya bila rosak. Kerosakan guna damageAt yang sama.
   f.q = skuadron (0/1), f.sl = slot SQSLOT, f.fd = meter tertinggal, f.v laju, f.sink turun. */
const SQ={mute:false,nm:['high','low'],lost:0,strag:0,t:0,close:[0,0],leg:-1,dead:new Set(),ship:0,wT:0,say:{}};
const SQG=DE?[0,1,2]:[0,1,4];
const sqSkill=()=>({scatter:rnd(.05,.12),react:[rnd(1.8,3),rnd(3.4,5.4)],burst:[3,rnd(5,8)|0],range:rnd(300,420),nerve:rnd(0,1),lead:rnd(.3,.9)});
function sqGeo(f){f.m.geometry=(DE?HE.on&&HE.lo&&HE.lo.g:GLB.on&&GLB.lo&&GLB.lo.g)||B17GEO;f.cutw=null;}
function sqInit(){const sl=(mis&&mis.slot)||'lead';SQ.nm=['lead','high','low'].filter(x=>x!==sl);SQ.lost=SQ.strag=SQ.late=SQ.sea=0;SQ.close=[0,0];SQ.say={};SQ.wT=0;
  /* shuttle run: kapal yang hilang kekal hilang, separuh diganti */
  const L=endless?endLeg|0:0;if(L!==SQ.leg){SQ.leg=L;const D=new Set();if(L>0)sqShips.forEach((f,i)=>{if(i<12&&(f.gone||SQ.dead.has(i))&&Math.random()<.5)D.add(i);});SQ.dead=D;}
  sqShips.forEach((f,i)=>{initComp(f);f.st=f.st||[0,0,0,0];f.st.fill(0);f.q=i/6|0;f.sl=i%6;f.state='form';f.ok=true;f.gone=false;f.fd=0;f.mv=null;f.t=0;f.spin=0;f.vel=f.vel||new V3();f.vel.set(0,0,0);f.base=f.base||{x:0,z:0,y:0};f.said=0;f.avo=f.avs=0;f.brk=null;f.dy=0;
    f.name=`the ${SQ.nm[f.q]} squadron`;f.gunners=SQG.map(()=>({name:'',full:'',kind:'sq',sk:sqSkill(),kills:0,wait:rnd(.5,3),burst:0,t:0,gugup:0}));sqGeo(f);if(!f.m.parent)scene.add(f.m);
    if(JV&&!LBR||SQ.dead.has(i)||i>=12){f.ok=false;f.state='gone';f.gone=i<12&&!(JV&&!LBR);scene.remove(f.m);}});vgReset();
  for(let q=0;q<2;q++)sqCompact(q);}
/* kapal yang tiada sejak awal (shuttle): rapatkan terus sebelum terbang */
function sqCompact(q){const M=sqShips.filter(f=>f.q===q&&f.ok).sort((a,b)=>a.sl-b.sl);M.forEach((f,k)=>{if(f.sl!==k){const a=SQSLOT[f.sl],b=SQSLOT[k];f.bx+=b[0]-a[0];f.bz+=b[2]-a[2];f.m.position.x+=b[0]-a[0];f.m.position.y+=b[1]-a[1];f.m.position.z+=b[2]-a[2];f.oy+=b[1]-a[1];f.sl=k;}});}
const sqLive=()=>sqShips.filter(f=>f.ok&&f.state==='form'&&f.fd<900);
const sqNear=q=>sqShips.filter(f=>f.q===q&&f.ok&&f.state==='form'&&f.fd<520);
/* berat sasaran pejuang: kapal skuadron rendah dan yang tercicir lebih menarik */
function sqWeight(f,sk){if(!f.ok||f.state!=='form')return 0;return TUN.sq*(SG.on&&f.q<2?.3:1)*({low:1.4,high:1.12,lead:.95}[SQ.nm[f.q]]||1)*(1+sk*((f.hp<50?3:0)+(f.fd>180?3:0)+(f.e.some(v=>v<=0)?1.2:0)));}
const sqMul=()=>state==='play'&&!SG.sep?1+TUN.sqn*Math.sqrt(sqLive().length/12):1;
const flkFleet=()=>fleet.concat(sqLive());
const SQW=DE?{high:'Walt',lead:'Walt',low:'Hank'}:{high:'Hank',lead:'Hank',low:'Jack'};   /* DE: deTx tukar Walt->Willi, Hank->Otto */
function sqSay(k,gap,msg){if(SG.sep||mt<(SQ.say[k]||0)||mt<(SQ.say.all||0))return;SQ.say[k]=mt+gap;SQ.say.all=mt+7;radio(msg);}
function sqHit(f,p,dmg){sparks(p,2,0);const near=camera.position.distanceTo(p)<500;if(near&&(dmg>1.3||Math.random()<.2))spawnDebris(p,new V3(0,0,SPEED+rnd(8,20)),rnd(.25,.6),.03,rnd(.2,.5),2.8);
  hq.copy(p).sub(f.m.position);hq.z/=BZ;f.gunners.forEach(g=>{g.gugup=Math.max(g.gugup,1.5*g.sk.nerve);});SQ.mute=true;damageAt(f,hq,dmg*6);SQ.mute=false;}
function sqSplit(f,kind){const m=f.m,g0=m.geometry;if(!(GLB.on||HE.on)||!g0.index||!g0.groups.length||f.cutw)return;
  const cut=DE?(kind==='tail'?4.5/BZ:3.9):kind==='tail'?5.6:4.8,[rest,piece]=glbPieces(g0,kind+':'+cut.toFixed(1));f.cutw=kind;m.geometry=rest;m.updateMatrixWorld(true);
  const d=new THREE.Mesh(piece,m.material),sd=kind==='wl'?-1:kind==='wr'?1:0;m.matrixWorld.decompose(d.position,d.quaternion,d.scale);scene.add(d);
  d.userData.v=new V3(sd*rnd(2,5),rnd(-1,2),rnd(4,10));d.userData.w=new V3(rnd(-1.5,1.5),rnd(-1,1),sd?sd*rnd(1.5,3):rnd(-1,1));d.userData.t=0;DEBR.push(d);}
function sqLose(f,cause){if(f.state!=='form')return;const n=SQ.nm[f.q],p=f.m.position,W=SQW[n];f.ok=false;f.gone=true;f.t=0;if(f.q<2)SQ.lost++;SQ.mute=false;f.mv=null;
  if(NET.role!=='client'&&f.q<2)tlAdd(`Ship lost in the ${n} squadron`);
  if(!bombDropped&&(cause==='badan'||cause==='api')&&Math.random()<.3){f.state='gone';chuteLog(f,0);explode(p,3.2);for(let i=0;i<3;i++)spawnDebris(p,new V3(0,-2,10),rnd(4,9),.5,rnd(1.5,3),6);scene.remove(f.m);
    if(f.q<2)sqSay('lost',9,`${W}: Bomb load went up in the ${n} squadron. Nobody got out of that one.`);return;}
  f.state='lost';f.vel.set(rnd(-4,4),-3,10);const sg=Math.random()<.5?-1:1;f.spin=cause==='sayap'?rnd(.8,1.5)*(f.brk==='wl'?1:f.brk==='wr'?-1:sg):cause==='ekor'?rnd(.5,1)*sg:rnd(-.4,.4);
  const ch=cause==='sayap'?rnd(0,3)|0:cause==='ekor'?2+(rnd(0,3)|0):3+(rnd(0,4)|0);if(p.length()<2200)spawnChutes(p,ch);chuteLog(f,ch);
  if(cause==='sayap'||cause==='ekor')sqSplit(f,f.brk||(cause==='ekor'?'tail':sg<0?'wl':'wr'));
  if(NET.role==='client'||f.q>1)return;
  sqSay('lost',9,Math.random()<.45?`Pilot: There goes one from the ${n} squadron.`:ch?`${W}: The ${n} squadron just lost a ship! I see chutes.`:`${W}: The ${n} squadron just lost a ship! No chutes.`);
  const left=sqNear(f.q).length;if(left<=3&&!SQ.say['h'+f.q]){SQ.say['h'+f.q]=1e9;setTimeout(()=>{if(state==='play'&&!SG.sep)radio(`Pilot: Half of the ${n} squadron is gone.`);},8200);}}
/* kapal rosak: asap dan api ikut enjin yang kena */
function sqSmoke(f,dt){const d=f.m.position.distanceTo(camera.position);if(d>3200)return;const r=d<900?16:7,b=d<900?1:1.5;
  for(let i=0;i<4;i++){if(DE&&i%2)continue;const bad=f.fire[i]||(f.e[i]<65&&f.e[i]>0);if(!bad||Math.random()>dt*r)continue;tmp.set(ENGX[i],-.2,-2.5).applyQuaternion(f.m.quaternion).add(f.m.position);
    spawnPart('smoke',tmp.x,tmp.y,tmp.z+1,0,rnd(.5,2),0,2.6*b,8*b,2.2,SPEED);if(f.fire[i])spawnPart('fire',tmp.x,tmp.y,tmp.z+.6,0,rnd(0,2),0,2.3*b,1.6,.32,SPEED);}
  if((f.hull<45||f.tail<45)&&Math.random()<dt*r*.6){tmp.set(0,.8,f.tail<45?8:2).applyQuaternion(f.m.quaternion).add(f.m.position);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,1,0,2.4*b,6*b,2,SPEED);}}
function sqFall(f,dt){f.vel.y=Math.max(-125,f.vel.y-14*dt);f.vel.z+=4*dt;f.m.position.addScaledVector(f.vel,dt);f.m.rotation.z+=f.spin*dt;f.m.rotation.x+=.12*dt;f.t+=dt;
  if(Math.random()<dt*(f.t<20?34:6)){const i=DE?(Math.random()<.5?0:2):(Math.random()*4)|0;tmp.set(ENGX[i],0,-2).applyQuaternion(f.m.quaternion).add(f.m.position);spawnPart('fire',tmp.x,tmp.y,tmp.z,0,rnd(0,2),0,3,2,.35,SPEED);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,rnd(1,3),0,3.6,10,2.6,SPEED);}
  const g=f.m.position.y<-AL+12;if(g)wrkHit(f.m.position,1.5,true);if(g||f.t>80){scene.remove(f.m);f.state='gone';}}
function sqMoveTo(f,to){const a=SQSLOT[f.sl],b=SQSLOT[to],d=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const h=frmArc(f.sl,to,sqShips.filter(o=>o!==f&&o.q===f.q&&o.ok&&o.state==='form').map(o=>o.sl).concat(f.q===3?[P,...wingmen].filter(o=>o.isPlayer||o.ok).map(o=>o.sl):[]));f.sl=to;f.mv={d,h,t:0,T:clamp(d.length()/5,9,20)};}
function sqSlide(f,dt){const m=f.mv;if(!m)return;const k0=m.t/m.T,a=frmEase(k0);m.t=Math.min(m.T,m.t+dt);const k=frmEase(m.t/m.T)-a;f.m.position.y+=(frmDip(m.t/m.T)-frmDip(k0))*m.h;f.bx+=m.d.x*k;f.bz+=m.d.z*k;f.m.position.y+=m.d.y*k;f.oy+=m.d.y*k;if(m.t>=m.T)f.mv=null;}
/* isi slot kosong dalam setiap skuadron, satu demi satu */
function sqClose(q,dt){const M=sqNear(q);{const occ=new Set(M.map(f=>f.sl));for(const f of sqShips)if(f.q===q&&f.ok&&f.state==='form'&&!f.mv&&f.fd>=520&&occ.has(f.sl)){let n=M.length;const all=new Set(sqShips.filter(o=>o!==f&&o.q===q&&o.ok).map(o=>o.sl));while(all.has(n))n++;if(n<6)sqMoveTo(f,n);}}   /* tercicir: slotnya diisi, dia balik ke hujung */
  if(M.length<1||M.some(f=>f.mv))return;const occ=new Set(M.map(f=>f.sl));let e=-1;for(let i=0;i<M.length;i++)if(!occ.has(i)){e=i;break;}
  if(e<0){SQ.close[q]=0;return;}if(!SQ.close[q]){SQ.close[q]=e===0?rnd(6,10):rnd(10,22);return;}
  SQ.close[q]-=dt;if(SQ.close[q]>0)return;SQ.close[q]=0;
  const c=e===0?[2,1,3,4,5].map(i=>M.find(f=>f.sl===i&&f.fd<150&&f.e.every(v=>v>0))).find(Boolean)||M.slice().sort((a,b)=>a.sl-b.sl)[0]:M.filter(f=>f.sl>e).sort((a,b)=>b.sl-a.sl)[0];
  if(c){sqMoveTo(c,e);if(Math.random()<.5)sqSay('close',60,`Pilot: The ${SQ.nm[q]} squadron is closing up.`);}}
function sqStep(dt){
  if(state!=='play')return;const cl=NET.role==='client';
  for(const f of sqShips){
    if(f.state==='lost'){sqFall(f,dt);continue;}if(f.state!=='form')continue;
    if(DE){f.e[1]=f.e[0];f.e[3]=f.e[2];f.fire[1]=f.fire[3]=false;f.spread[1]=f.spread[3]=false;}
    sqSlide(f,dt);sqSmoke(f,dt);if(cl||!FRM.on)continue;
    const work=f.e.filter(v=>v>0).length,cp=.62+.38*work/4;
    if(f.bk){if(f.gone2){f.state='gone';scene.remove(f.m);}else plnShip(f);continue;}if(SG.sep&&f.q<2){f.bz-=46*dt;f.bx+=(f.q?-14:14)*dt;if(f.bz<-6000){f.state='gone';scene.remove(f.m);}continue;}   /* kita berpatah balik sendiri: mereka terus ke depan */
    if(f.q>=2)vgShip(f,dt,cp,work);else{f.v+=(90*Math.min(cp+(work===4?.05:0),FRM.p+clamp(f.fd/250,-.03,.06))-f.v)*Math.min(1,dt*.25);f.fd+=(90*FRM.p-f.v)*dt;f.bz+=(P.v-f.v)*dt;
    f.sink=work>=3?FRM.s:work===2?2.5:work===1?5:8;f.dy+=(f.sink-FRM.s)*dt;if(work>=3&&f.dy>3){f.sink-=1.6;f.dy-=1.6*dt;}}
    f.m.position.y+=((P.sink||0)-f.sink)*dt;
    for(let i=0;i<4;i++){if(!f.fire[i])continue;f.fireT[i]-=dt;if(f.fireT[i]<=0&&!f.spread[i]){if(Math.random()<.65)f.fire[i]=false;else f.spread[i]=true;}
      if(f.spread[i]){const k=i<2?'wl':'wr';f[k]=Math.max(0,f[k]-3*dt);recomputeHp(f);if(f[k]<=0){f.brk=k;sqLose(f,'api');break;}}}
    if(f.state!=='form')continue;
    if(!f.said&&f.fd>110){f.said=1;tlAdd(`Straggler from the ${SQ.nm[f.q]} squadron`);sqSay('strag',30,`${SQW[SQ.nm[f.q]]}: Straggler! One from the ${SQ.nm[f.q]} squadron is dropping back.`);}
    if(f.bz>4200||f.m.position.y<-3400){f.ok=false;f.gone=true;f.state='gone';scene.remove(f.m);if(f.q<2)sqFate(f);}}
  if(cl||!FRM.on||SG.sep)return;
  if(rstate==='in'||rstate==='out'){sqClose(0,dt);sqClose(1,dt);if(VG.k==='grp')sqClose(2,dt);}
  SQ.wT-=dt;if(SQ.wT<=0){SQ.wT=2;for(let q=0;q<2;q++){const n=fighters.filter(f=>f.state==='fly'&&f.mode==='approach'&&f.tgt&&f.tgt.sq&&f.tgt.q===q&&f.m.position.distanceTo(f.tgt.m.position)<1500).length;
    if(n>=2)sqSay('att'+q,95,`${SQW[SQ.nm[q]]}: Fighters going after the ${SQ.nm[q]} squadron!`);}}}
const sqO=new V3();
function sqCrew(dt){if(state!=='play'||NET.role==='client'||bpool.length<170)return;let any=false;for(const f of fighters)if(f.state==='fly'&&f.m.position.lengthSq()<9e6){any=true;break;}if(!any)return;
  for(const f of sqShips){if(!f.ok||f.state!=='form')continue;for(let k=0;k<3;k++){const s=GUNPOS[SQG[k]];sqO.set(s[0],s[1],s[2]).add(f.m.position);f.gunners[k].sm=f.m;f.gunners[k].gk=SQG[k];gunnerTick(f.gunners[k],sqO,dt,r=>nearestAround(f.m.position,r,SQG[k],f.gunners[k].tgt));}}}
/* kedudukan setiap frame (dipanggil dari ambient): goyang, condong pindah slot, kerosakan */
function sqPose(f,tt){if(f.state!=='form')return;const m=f.m,L=f.e?(f.e[0]>0)+(f.e[1]>0):2,R=f.e?(f.e[2]>0)+(f.e[3]>0):2,tw=(100-(f.tail||100))/100;
  m.position.x=f.bx+Math.sin(tt*.21+f.ph)*3;m.position.z=f.bz+Math.sin(tt*.17+f.ph*1.3)*4;f.base.x=m.position.x;f.base.z=f.bz;
  m.rotation.z=Math.sin(tt*.31+f.ph)*(.03+.05*tw)+(L-R)*.035+((f.wl||0)-(f.wr||0))*.0012+(f.mv?-Math.sign(f.mv.d.x)*Math.min(.2,Math.abs(f.mv.d.x)/260)*Math.sin(Math.PI*2*f.mv.t/f.mv.T):0);
  m.rotation.x=Math.sin(tt*.27+f.ph)*.01;m.rotation.y=(L-R)*.02;}
/* co-op: 4 aksara setiap kapal (keadaan, slot, tertinggal/40 m, enjin mati) */
function sqPack(){return sqShips.map(f=>(f.state==='gone'?3:!f.ok?2:f.fire.some(Boolean)?4:f.hp<78?1:0)+''+f.sl+clamp(Math.round(f.fd/40),0,35).toString(36)+f.e.reduce((a,v,i)=>a|(v<=0?1<<i:0),0).toString(16)).join('');}
const sqPack2=()=>vgShips().map(f=>[sqShips.indexOf(f),Math.round(f.bx),Math.round(f.m.position.y),Math.round(f.bz)]);
function sqUnpack2(L,dt){const on=new Set();for(const a of L||[]){const f=sqShips[a[0]];if(!f)continue;on.add(f);if(f.state!=='form'){if(f.state==='lost')continue;vgWake(f,0);vgPut(f,a[1],a[2],a[3]);}
  const k=Math.min(1,dt*3);f.bx+=(a[1]-f.bx)*k;f.bz+=(a[3]-f.bz)*k;f.m.position.y+=(a[2]-f.m.position.y)*k;}}
function sqUnpack(s,dt){if(!s||s.length<72)return;sqShips.forEach((f,i)=>{const a=+s[i*4],sl=+s[i*4+1],fd=parseInt(s[i*4+2],36)*40,eb=parseInt(s[i*4+3],16);
  if(f.state==='form'){if(a===2){sqLose(f,'badan');return;}if(a===3){f.ok=false;f.gone=true;f.state='gone';scene.remove(f.m);return;}
    for(let k=0;k<4;k++){f.e[k]=eb&(1<<k)?0:a===1||a===4?(k===1?50:100):100;f.fire[k]=a===4&&k===1;}
    if(i>=12)return;if(sl!==f.sl&&!f.mv)sqMoveTo(f,sl);const nf=f.fd+(fd-f.fd)*Math.min(1,dt*1.5);f.bz+=nf-f.fd;f.fd=nf;}});}
