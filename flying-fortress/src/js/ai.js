/* ---------- model penerbangan (bingkai udara) ---------- */
const WUP=new V3(0,1,0),_a=new V3(),_b=new V3(),_c=new V3(),_d=new V3(),_e=new V3(),_f=new V3(),ax=new V3(),_m4=new THREE.Matrix4();
const wp=new V3(),dd=new V3(),uw=new V3(),uu=new V3(),rv=new V3(),fD=new V3();
function initFlyer(F,fw,v){
  F.fw=fw.clone().normalize();F.up=new V3(0,1,0).addScaledVector(F.fw,-F.fw.y);
  if(F.up.lengthSq()<1e-4)F.up.set(0,0,1);F.up.normalize();
  F.v=v;F.va=F.fw.clone().multiplyScalar(v);F.vel=new V3(F.va.x,F.va.y,F.va.z+SPEED);
}
function interceptDir(out,from,to,v){
  _a.copy(to).sub(from);const d=_a.length()||1;_a.multiplyScalar(1/d);
  const rz=_a.z,sp=SPEED*rz+Math.sqrt(Math.max(0,SPEED*SPEED*rz*rz-SPEED*SPEED+v*v));
  out.set(_a.x*sp,_a.y*sp,_a.z*sp-SPEED).normalize();return out;
}
function gunDir(out,relVel,u,M){
  const vu=relVel.dot(u),k=vu+Math.sqrt(Math.max(0,vu*vu-relVel.lengthSq()+M*M));
  out.copy(u).multiplyScalar(k).sub(relVel).multiplyScalar(1/M).normalize();return out;
}
function rotAround(v,axis,ang){
  const c=Math.cos(ang),sn=Math.sin(ang),k=axis.dot(v)*(1-c);
  _c.crossVectors(axis,v);v.multiplyScalar(c).addScaledVector(_c,sn).addScaledVector(axis,k);
}
function flyStep(F,dt,dir,vT,maxG,rollRate,fine,fc){
  const fw=F.fw,up=F.up;if(F.pf){const nl=pfN(F);maxG=Math.min(F.avd>0?maxG:pfHold(F,maxG),Math.max(.3,nl));rollRate*=pfRoll(F);{const my=pfMaxY(F);if(dir.y>my){const h=Math.hypot(dir.x,dir.z)||1e-3,c=Math.sqrt(1-my*my)/h;if(h<.02){dir.x=F.fw.x;dir.z=F.fw.z;dir.y=my;dir.normalize();}else dir.set(dir.x*c,my,dir.z*c);}}if(nl<1.15&&dir.y>-.25){dir.y-=.35*(1.4-nl);dir.normalize();}}
  const cosE=clamp(fw.dot(dir),-1,1),err=Math.acos(cosE);
  _a.copy(dir).addScaledVector(fw,-cosE);const la=_a.length();
  if(la>1e-5)_a.multiplyScalar(1/la);else _a.copy(up);
  _b.copy(WUP).addScaledVector(fw,-WUP.dot(fw));
  if(_b.lengthSq()<1e-3)_b.copy(up);else _b.normalize();
  const beta=Math.min(1,err*5)*1.3;
  _d.copy(_a).multiplyScalar(Math.sin(beta)).addScaledVector(_b,Math.cos(beta)).normalize();
  _e.crossVectors(up,_d);
  rotAround(up,fw,clamp(Math.atan2(fw.dot(_e),up.dot(_d)),-rollRate*dt,rollRate*dt));
  let nEff=1;
  if(err>0.002){
    const facing=clamp(up.dot(_a),-0.25,1);
    const w=Math.min(err*3,maxG*9.81/F.v)*facing;
    const th=clamp(w*dt,-err,err),ct=Math.cos(th),st=Math.sin(th);
    _e.copy(fw).multiplyScalar(ct).addScaledVector(up,st);
    _f.copy(up).multiplyScalar(ct).addScaledVector(fw,-st);
    fw.copy(_e);up.copy(_f);nEff=1+w*F.v/9.81;
  }
  const c2=clamp(fw.dot(dir),-1,1);
  if(fine&&c2<0.999999&&c2>(fc||0.9945)){
    ax.crossVectors(fw,dir);const sn=ax.length();
    if(sn>1e-7){ax.multiplyScalar(1/sn);const ang=Math.min(Math.asin(Math.min(1,sn)),fine*dt);rotAround(fw,ax,ang);rotAround(up,ax,ang);}
  }
  fw.normalize();up.addScaledVector(fw,-up.dot(fw)).normalize();
  if(F.pf){F.nG=nEff;F.v=clamp(F.v+(-9.81*fw.y+pfAcc(F,vT,Math.max(1,Math.abs(nEff))))*dt,F.vmin,F.vmax);}
  else F.v=clamp(F.v+(-9.81*fw.y*0.85+(vT-F.v)*0.4-0.35*(nEff-1)*(nEff-1))*dt,F.vmin,F.vmax);
  F.va.copy(fw).multiplyScalar(F.v);F.vel.set(F.va.x,F.va.y,F.va.z+SPEED);
  F.m.position.addScaledVector(F.vel,dt);
  _e.crossVectors(up,fw);_m4.makeBasis(_e,up,fw);F.m.quaternion.setFromRotationMatrix(_m4);
}
function passSnd(F){
  const d=camera.position.distanceTo(F.m.position);
  if(F.pd!==undefined&&F.pd<130&&d>F.pd&&!F.ws){F.ws=true;sndWhoosh(clamp(110/Math.max(20,F.pd),.2,1));}
  if(d>350)F.ws=false;F.pd=d;
}

/* ---------- musuh ---------- */
let hitstop=0,state='menu';
const stats={shots:0,hits:0,kills:0,lost:0};
function pickTarget(sk){sk=sk===undefined?.5:sk;
  let tot=0;const c=[];
  const add=(T,w)=>{c.push([T,w]);tot+=w;};
  add(P,sgTargetW()*(.85+sk*((P.hp<50?2.2:0)+(P.v<80?2.2:0)))*({low:1.4,high:1.12,lead:.95}[mis&&mis.slot]||1)*({tail:1.3,second:1.05,lead:.9}[mis&&mis.pos]||1));
  for(const x of wingmen){if(!x.ok||x.sep)continue;add(x,1+sk*((x.hp<50?3:0)+(Math.abs(x.base.z)>180?3:0)+(x.e.filter(v=>v<=0).length?1.2:0)));}
  if(state==='play')for(const f of sqShips){const w=sqWeight(f,sk);if(w>0)add(f,w);}
  let r=Math.random()*tot;
  for(const t of c){r-=t[1];if(r<=0)return t[0];}
  return P;
}
const aceGeo=new THREE.TorusGeometry(.33,.09,6,14),aceMat=new THREE.MeshLambertMaterial({color:0xc61a12});
function rollSkill(){const m=camp?Math.min(.12,(camp.m||0)*.008):0;return clamp(Math.pow(Math.random(),1.5)*.85+m+rnd(-.05,.05),0,.92);}
function spawnFighter(type,sOv,af,q){
  const G=q&&q.G,sk=G?clamp(G.sk+rnd(-.18,.18),0,.95):rollSkill();
  const T=G&&G.T&&G.T.ok?G.T:pickTarget(sk);if(G&&!G.T)G.T=T;const tc=T.m.position;
  const s=sOv||(T.isPlayer?(Math.random()<.5?-1:1):(T.base.x>=0?1:-1));
  const head=type==='head';
  const f={ace:false,m:makeFighter('enemy'),state:'fly',mode:'approach',s,type,hp:8,max:8,c:{eng:4,wl:6,wr:6,tail:6,pilot:2.5,fuel:4},leak:false,leakT:0,engOut:false,bailT:0,fire:false,fireT:0,fl:false,r:6.5,tgt:T,t:0,age:0,pass:0,closeSeen:false,fireT:rnd(.2,.7),burst:0,burstT:0,bx:0,by:0,smokeT:0,spin:0,evS:1,vmin:head?85:105,vmax:270,vc:head?100:rnd(140,155),vatk:head?108:rnd(172,190),g:4.5,roll:2.4,off:new V3(),standOff:new V3(),lastHit:null};
  const p=f.m.position;
  if(type==='rear'){p.set(tc.x+s*rnd(3400,4200),tc.y+rnd(250,650),tc.z+rnd(200,1500));f.standOff=new V3(s*rnd(60,260),rnd(70,190),rnd(800,1100));f.off.set(rnd(-14,14),rnd(25,45),0);}
  else if(type==='side'){p.set(tc.x+s*rnd(3400,4200),tc.y+rnd(200,500),tc.z+rnd(-900,500));f.standOff=new V3(s*rnd(450,800),rnd(80,200),rnd(550,850));f.off.set(s*rnd(0,12),rnd(25,45),0);}
  else{p.set(tc.x+s*rnd(300,1200),tc.y+rnd(50,300),tc.z-rnd(4300,5000));f.off.set(s*rnd(5,20),rnd(30,50),0);}
  f.tac=q?q.tac:'single';f.gk=q?q.k:1;f.gid=q?q.gid:0;f.sk=sk;
  /* serang dari arah matahari: hanya juruterbang berpengalaman, hari cerah */
  if(sk>.55&&(!q||q.tac!=='pincer')&&(weather==='clear'||weather==='dawn')&&(G?G.sun:Math.random()<.55)){const sx=Math.sign(sunDir.x)||1;f.s=sx;p.x=tc.x+sx*Math.abs(p.x-tc.x);p.y+=rnd(250,500);f.sun=true;}
  if(q){const ox=q.j-(q.k-1)/2;if(q.tac==='abreast'){p.x+=ox*rnd(70,110);f.off.x+=ox*rnd(10,18);}else if(q.tac==='dive'){p.y+=rnd(500,850);}else if(q.tac==='low'){p.y-=rnd(250,420);}}
  pfSet(f,DE?(f.m.userData.rk==='spit'?'spit':'hurri'):JV?(f.m.userData.fm==='ki43'||!f.m.userData.fm&&jvArmy()?'ki43':'a6m'):'bfG');const v0=f.vL*(f.tac==='dive'?1.12:1.02);if(!head){f.mode='reposition';f.standOff.x=Math.abs(f.standOff.x)*f.s+(q?(q.j-(q.k-1)/2)*70:0);}   /* dipandu memotong dari sisi, kemudian berpusing masuk di belakang (dulu mengejar lurus dari 5 km) */
  wp.copy(tc).add(head?f.off:f.standOff);interceptDir(dd,p,wp,v0);
  initFlyer(f,dd,v0);
  f.G=G||null;if(head)f.fireT=rnd(.03,.25);else f.fireT=rnd(.1,.45);
  f.af=af||null;scene.add(f.m);fighters.push(f);
  if(camp&&Math.random()<Math.min(.03,.004+camp.m*.0007)){
    aceOn=true;f.ace=true;f.sk=Math.max(f.sk,rnd(.88,.98));for(const k in f.c)f.c[k]*=1.5;f.c0=null;f.hp*=1.3;f.max=f.hp;
    [-3.3,-2.7].forEach(z=>{const t=new THREE.Mesh(aceGeo,aceMat);t.position.z=z;f.m.add(t);});
  }
  f.called=false;dfRole(f,G);
  stats.spawned=(stats.spawned||0)+1;
}
function callout(f){
  if(f.gid&&GCALL[f.gid])return;if(f.gid)GCALL[f.gid]=1;
  const p=f.m.position,T=f.tgt;
  const b=((bearingDeg(p)%360)+360)%360;const hr=Math.round(b/30)%12||12;
  const h=p.y>20?'tinggi':p.y<-12?'rendah':'sama aras',hE=p.y>20?'high':p.y<-12?'low':'level';
  if(!tlFirst){tlFirst=1;tlAdd(`First fighters, ${hr} o'clock ${hE}`);}
  stats.clk=stats.clk||{};{const k=hr+' '+hE;stats.clk[k]=(stats.clk[k]||0)+1;}
  if(f.ace||!T||!T.sq)show(f.ace?'ENEMY ACE! Red marks on the tail!':`Bandit at ${hr} o’clock, ${hE}!`+(T&&!T.isPlayer?` Attacking ${T.name}.`:''));
  if(f.ace)radio(pick(['Hank: Ace! Red stripes! Careful, he knows what he is doing.','Hank: Red marks on the tail. That is an experten. Stay sharp.','Zeke: Look at the paint on that one. He is somebody.']));
  if(!T||!T.sq||Math.random()<.35)for(let i=0;i<CREW.length;i++){if(i!==cur&&inArc(i,p)&&Math.random()<0.6){radio(`${CREW[i].full}: ${composeCall(hr,hE,f)}`);break;}}
}
function resolveClaims(f,killed,killer){
  if(!f.hitters||f.claimed)return;f.claimed=true;
  const dmgd=killed||f.hp<f.max*0.75||f.engOut||f.leak||f.fire;
  if(!dmgd)return;
  if(!killed)stats.esc=(stats.esc||0)+1;
  f.hitters.forEach((n,o)=>{
    let pc=clamp(0.1+n*0.07,0.12,0.6);
    if(o===killer)pc=1;else if(!killed)pc*=0.7;
    if(Math.random()<pc){o.claims=(o.claims||0)+1;if(o.kind==='escort')stats.ecl=(stats.ecl||0)+1;}
  });
}
function removeFighter(f){if(f.state==='fly'){resolveClaims(f,false,null);if(f.af)f.af.ret.push(TC.q+rnd(80,140));}scene.remove(f.m);const i=fighters.indexOf(f);if(i>=0)fighters.splice(i,1);}
const FPT=new V3(),_q=new THREE.Quaternion();
const RC={eng:[0,0,3.2],pilot:[0,.4,.7],fuel:[0,-.1,-1.6],wl:[-2.8,0,0],wr:[2.8,0,0],tail:[0,.3,-4],str:[0,0,-.5]};
const RW={eng:.26,pilot:.1,fuel:.14,wl:.12,wr:.12,tail:.08,str:.18};
function hitRegion(f,pos){
  FPT.copy(pos).sub(f.m.position).applyQuaternion(_q.copy(f.m.quaternion).invert());
  let tot=0;const w={};
  for(const k in RC){const c=RC[k],dx=FPT.x-c[0],dy=FPT.y-c[1],dz=FPT.z-c[2];w[k]=RW[k]*Math.exp(-(dx*dx+dy*dy+dz*dz)/14);tot+=w[k];}
  let r=Math.random()*tot;for(const k in w){r-=w[k];if(r<=0)return k;}return 'str';
}
function hitFighter(f,b){
  const amt=b.dmg;
  f.lastHit=b.owner;if(b.owner===YOU)stats.hits++;
  if(b.owner){if(b.owner.kind==='escort')stats.ehit=(stats.ehit||0)+1;b.owner.hit=(b.owner.hit||0)+1;const hm=f.hitters||(f.hitters=new Map());hm.set(b.owner,(hm.get(b.owner)||0)+1);}
  sparks(b.pos,3,SPEED);sndHitF();
  const c=f.c,r=hitRegion(f,b.pos);
  {const dc=camera.position.distanceTo(f.m.position);
   if(dc<700){if(Math.random()<.3*amt)spawnDebris(b.pos,f.vel,rnd(.15,.45),.03,rnd(.15,.4),rnd(1.5,3));
     if(r==='eng'||r==='fuel'||Math.random()<.3)spawnPart('smoke',b.pos.x,b.pos.y,b.pos.z,0,rnd(0,1),0,1.6,3,1.1,SPEED);}
   f.jolt=Math.min(1,(f.jolt||0)+.25*amt);
   if(f.state==='fly'&&f.mode==='approach'&&Math.random()<(1-(f.sk||.5))*.22){f.mode='break';f.t=0;f.pass++;f.burst=0;}}
  f.hp-=amt*(r==='str'?1:0.35);
  if(r==='eng'){
    c.eng-=amt;
    if(!f.leak&&!f.engOut&&Math.random()<0.2*amt){f.leak=true;f.leakT=rnd(12,30);}
    if(!f.fire&&Math.random()<0.05*amt){f.fire=true;f.fireT=rnd(4,9);}
    if(c.eng<=0&&!f.engOut){f.engOut=true;f.leak=false;f.bailT=rnd(6,16);}
  }else if(r==='fuel'){
    c.fuel-=amt;f.fl=true;
    if(!f.fire&&Math.random()<(JV?.26:.09)*amt){f.fire=true;f.fireT=rnd(4,9);}
  }else if(r==='pilot'){
    c.pilot-=amt*(Math.random()<0.35?0.3:1);
    if(c.pilot<=0){killFighter(f,b.owner,'pilot');return;}
  }else if(r==='wl'||r==='wr'){
    c[r]-=amt;if(c[r]<=0){f.brk=r;killFighter(f,b.owner,'wing');return;}
  }else if(r==='tail'){
    c.tail-=amt;if(c.tail<=0){killFighter(f,b.owner,'tail');return;}
  }
  if(f.hp<=0)killFighter(f,b.owner,'struct');
}
function killFighter(f,owner,cause){
  cause=cause||'struct';if(f.af)f.af.L=(f.af.L||0)+1;
  if(owner&&owner.kind==='sq')stats.sk=(stats.sk||0)+1;else{stats.kills++;hitstop=0.1;}if(SET.killcam&&owner===YOU&&state==='play'&&!ext){kcT=2.8;kcF=f;kcA=rnd(0,6.28);}if(f.ace){stats.aceK=(stats.aceK||0)+1;show('ACE DOWN!');radio(pick(['Hank: That ace is down! We did it!','Hank: The red-tail is gone! I do not believe it.','Zeke: We got the ace! Somebody write that down!']));}stats.cs=stats.cs||{};stats.cs[cause]=(stats.cs[cause]||0)+1;
  resolveClaims(f,true,owner);
  if(f.gid)for(const o of fighters)if(o!==f&&o.gid===f.gid&&o.state==='fly'&&o.mode!=='egress'&&Math.random()<(1-(o.sk||.5))*.55){o.mode='egress';o.t=0;o.burst=0;}
  const MSGE={pilot:['Pilot hit!','Cockpit hit, he is done!','Right in the canopy!'],wing:['Wing is off!','His wing folded!','Wing came right off!'],tail:['Tail is gone!','Took his tail clean off!','Tail shot away!'],struct:['Blown apart!','He is coming apart!','Splashed one!','Fighter down!'],fire:['He is burning!','Smoking! He is on fire!','Flames from the engine!'],bail:['He is bailing out!','Chute! I see a chute!','Pilot is out!'],explode:['He exploded!','Whoa, that one blew up!','Fireball! He is gone!']};
  const MSG={pilot:'Pilot hit!',wing:'Wing off!',tail:'Tail gone!',struct:'Destroyed!',fire:'Burning!',bail:'He bailed out!',explode:'Exploded!'};
  if(owner){owner.kills++;
    if(owner===YOU){vib([25,40,25]);gcKill(cause);youKillBeat();show('Kill! '+MSG[cause]);if(Math.random()<.4){const gg=CREW[(Math.random()*CREW.length)|0];if(gg&&!gg.dead&&CREW.indexOf(gg)!==cur)radio(`${gg.name}: ${pick(['Nice shooting!','Got him!','That one is going down!','Beautiful shot!','You hit him square on!','Good kill!','One less to worry about.','Keep them coming!','Right on the money!'])}`);}}
    else if(owner.kind==='crew')radio(`${owner.full}: ${pick(MSGE[cause])}`);
    else if(owner.kind==='wing')radio(`${owner.name}: ${pick(MSGE[cause])}`);
    else if(owner.kind==='escort'){stats.ek=(stats.ek||0)+1;radio('Mustang: '+pick(MSGE[cause]));}
  }
  const p=f.m.position;f.cause=cause;
  if(cause==='explode'){explode(p,1);removeFighter(f);return;}
  f.state='dead';f.t=rnd(5,8);f.smokeT=0;f.va.multiplyScalar(0.9);f.vel.set(f.va.x,f.va.y,f.va.z+SPEED);
  f.spin=cause==='wing'?rnd(6,9)*(Math.random()<.5?-1:1):(cause==='bail'?rnd(-1,1):rnd(-3,3));f.ra=0;
  if(cause==='wing'||cause==='tail')fmSplit(f,cause==='tail'?'tail':(f.brk||(Math.random()<.5?'wl':'wr')));
  if(cause==='wing'){spawnDebris(p,f.vel,4.6,.18,1.3,5);sparks(p,8,SPEED);}
  else if(cause==='tail'){spawnDebris(p,f.vel,3.2,.5,1.2,5);sparks(p,6,SPEED);}
  else if(cause!=='pilot'){sparks(p,5,SPEED);}
  if(cause==='bail'||(cause==='fire'&&Math.random()<.6)||(cause==='struct'&&Math.random()<.3))spawnChutes(p,1);
}
const _fe=new V3();
function fEmit(f,x,y,z){return _fe.set(x,y,z).applyQuaternion(f.m.quaternion).add(f.m.position);}
function fDmg(f){const c=f.c,M=f.c0||(f.c0=Object.assign({},c));
  return{eng:1-c.eng/M.eng,wl:1-c.wl/M.wl,wr:1-c.wr/M.wr,tail:1-c.tail/M.tail,pilot:1-c.pilot/M.pilot,fuel:1-c.fuel/M.fuel};}
function fighterStatus(f,dt){
  const p=f.m.position;
  {const D=f.dm=fDmg(f),near=camera.position.distanceTo(p)<1500;
   if(near){
    if(D.eng>.3&&!f.engOut&&Math.random()<dt*(6+22*D.eng)){const e=fEmit(f,rnd(-.3,.3),.2,3.4);spawnPart('smoke',e.x,e.y,e.z,0,rnd(0,1),0,1.4+2*D.eng,4+5*D.eng,1.2+D.eng,SPEED);}
    if(D.eng>.55&&!f.engOut&&Math.random()<dt*4){const e=fEmit(f,0,0,4);sparks(e,1,SPEED);}
    for(const [k,sx] of [['wl',-1],['wr',1]])if(D[k]>.35&&Math.random()<dt*(5+18*D[k])){const e=fEmit(f,sx*rnd(1.5,3.5),0,-.2);spawnPart('trail',e.x,e.y,e.z,0,0,0,1+1.2*D[k],5,1.6,SPEED);}
    if(D.tail>.45&&Math.random()<dt*5){const e=fEmit(f,0,.5,-4);spawnPart('smoke',e.x,e.y,e.z,0,0,0,1.1,3,.9,SPEED);}
   }
   /* prestasi menurun ikut kerosakan sebenar */
   f.roll=f.pf.r*(1-.5*Math.max(D.wl,D.wr))*(1-.4*D.pilot);
   f.g=6.5*(1-.35*D.tail)*(1-.3*Math.max(D.wl,D.wr));
   if(!f.ace&&f.mode==='approach'&&(D.pilot>.4||f.hp<f.max*.45||D.eng>.6)&&Math.random()<dt*.6){f.mode='egress';f.t=0;f.burst=0;}
   f.jolt=Math.max(0,(f.jolt||0)-dt*2.5);}
  if(f.leak){
    if(Math.random()<dt*14)spawnPart('trail',p.x,p.y,p.z-1,0,0,0,1.8,7,2.2,SPEED);
    f.leakT-=dt;if(f.leakT<=0){f.leak=false;f.engOut=true;f.bailT=rnd(6,16);}
  }
  if(f.fl&&Math.random()<dt*10)spawnPart('trail',p.x,p.y-.4,p.z,0,-1,0,1.2,5,1.8,SPEED);
  if(f.engOut){
    if(Math.random()<dt*20)spawnPart('smoke',p.x,p.y,p.z+2,0,rnd(0,1.5),0,2.6,7,2,SPEED);
    f.vc=Math.min(f.vc,120);
    if(f.mode!=='egress')f.mode='egress';
    f.bailT-=dt;if(f.bailT<=0){killFighter(f,f.lastHit,'bail');return false;}
  }
  if(f.fire){
    if(Math.random()<dt*30){spawnPart('fire',p.x,p.y,p.z+1,0,rnd(0,2),0,2.6,2,.3,SPEED);spawnPart('smoke',p.x,p.y,p.z,0,rnd(1,3),0,3,9,2,SPEED);}
    f.fireT-=dt;if(f.fireT<=0){killFighter(f,f.lastHit,Math.random()<(f.fl?0.18:0.04)?'explode':'fire');return false;}
  }
  return true;
}
function hitEscort(e,b){
  e.hp-=Math.min(b.dmg,9)*.2;sparks(b.pos,3,SPEED);sndHitF();
  if(!e.leak&&Math.random()<(e.pf&&e.pf.k==='p47'?.06:.3)){   /* P-47: enjin sejukan udara, tiada radiator */e.leak=true;e.leakT=rnd(25,60);radio('Mustang: Glycol leak! I will not last long.');}
  if(e.hp<=0)downEscort(e,'struct');
}
function downEscort(e,cause){
  const i=escorts.indexOf(e);if(i<0)return;escorts.splice(i,1);
  e.state='dead';e.cause=cause;e.t=rnd(5,8);e.spin=rnd(-3,3);e.smokeT=0;e.tgt=null;e.ra=0;
  fighters.push(e);stats.elost=(stats.elost||0)+1;
  radio('Mustang: I am hit! Bailing out!');spawnChutes(e.m.position,1);
}
/* kumpulan memutuskan bersama: ketua berpusing untuk serangan lagi atau pulang, dan orang lain ikut. Dulu setiap orang membaling dadu sendiri, jadi daripada empat hanya satu berpatah balik */
function fgBack(f){const G=f.G||(f.G={sk:f.sk||.5}),n=f.pass;if(n>=(f.sk>.7?4:3))return false;G.rt=G.rt||{};
  if(G.rt[n]===undefined){const L=fighters.filter(o=>o.G===G&&o.state==='fly').length,lost=1-L/Math.max(1,f.gk||1);G.rt[n]=lost<.5&&Math.random()<clamp(.62+.45*(G.sk===undefined?.5:G.sk)-.26*(n-1)-.5*lost-(DE?.12:0),0,.93);}
  return G.rt[n]&&Math.random()<.92;}
function updateFighter(f,dt){
  const p=f.m.position;
  f.m.userData.prop.rotation.z+=(f.engOut?(f.state==='dead'?0:6):40*(1-.45*(f.dm?f.dm.eng:0)))*dt;
  if(f.m.userData.pblade){const st=f.engOut;f.m.userData.pblade.visible=st;f.m.userData.prop.children[0].visible=!st;}fmP2(f.m);
  if(f.state==='dead'){
    const c=f.cause;
    if(c==='pilot'){f.va.y-=7*dt;f.va.multiplyScalar(1-0.02*dt);}
    else if(c==='wing'){f.va.y-=40*dt;f.va.multiplyScalar(1-0.35*dt);}
    else{f.va.y-=26*dt;f.va.multiplyScalar(1-0.1*dt);}
    f.vel.set(f.va.x,f.va.y,f.va.z+SPEED);p.addScaledVector(f.vel,dt);
    if(c==='pilot'||c==='bail'){tmp.copy(p).add(f.vel);f.m.lookAt(tmp);f.ra+=f.spin*dt*0.4;f.m.rotateZ(f.ra);}
    else{f.m.rotateZ(f.spin*dt);f.m.rotateX(0.7*dt);}
    f.smokeT-=dt;
    if(f.smokeT<=0&&c!=='pilot'){
      f.smokeT=(c==='fire'?0.03:0.06)*(p.y<-2200?9:p.y<-900?4:1);
      if(c==='fire'||c==='struct')spawnPart('fire',p.x,p.y,p.z,rnd(-2,2),rnd(-2,2),rnd(-2,2),3.2,2,.4,SPEED);
      spawnPart('smoke',p.x,p.y,p.z,rnd(-1,1),rnd(0,2),rnd(-1,1),3.6,9,1.9,SPEED);
    }
    f.t-=dt;if(state==='play'&&p.y<-AL+12){wrkHit(p,.7,f.kind==='escort');removeFighter(f);}else if(state!=='play'?(f.t<=-25||p.y<-2400||p.length()>6500):(f.t<=-60||p.length()>11000))removeFighter(f);
    return;
  }
  if(!fighterStatus(f,dt))return;
  if(!f.tgt.ok)f.tgt=pickTarget(f.sk);
  if(f.mode==='dog'&&dfFighter(f,dt))return;
  if(f.tr&&spFly(f,dt))return;
  if(!f.called&&!f.duel&&p.length()<2700){f.called=true;callout(f);}
  const tc=f.tgt.m.position;
  uu.copy(tc).sub(p);const d=uu.length()||1;uu.multiplyScalar(1/d);
  f.t+=dt;f.age+=dt;
  if(f.age>330&&f.mode!=='egress'&&f.mode!=='evade'){f.mode='egress';f.t=0;}
  if(f.mode!=='evade'&&f.mode!=='egress'){
    for(const e of escorts){
      wp.copy(p).sub(e.m.position);const de=wp.length();
      if(de<380+220*(f.sk||.5)&&de>20){wp.multiplyScalar(1/de);if(e.fw.dot(wp)>0.93-.05*(f.sk||.5)){f.mode='evade';f.t=0;f.evS=Math.random()<.5?-1:1;f.burst=0;dfReact(f,e);break;}}
    }
  }
  let vT=f.vc,g=Math.min(f.g,4.5);const gk=f.g/6.5;
  if(f.mode==='approach'){
    const sc=f.type==='head'?clamp((d-1500)/600,0,1):clamp((d-1050)/450,0,1);   /* titik laluan di atas sasaran hanya masa menghampiri; dalam jarak tembak hidung mesti ke sasaran (dulu peluru lalu ~15-20 m di atas) */
    wp.copy(tc).addScaledVector(f.off,sc);
    uw.copy(wp).sub(p);const dw=uw.length()||1;uw.multiplyScalar(1/dw);
    if(dw>(f.type==='head'?1750:1150))interceptDir(dd,p,wp,pfV(f,dw>1700?235:f.vatk));else gunDir(dd,f.vel,uw,520);
    vT=dw>1700?235:f.vatk;
    if(d<330)f.closeSeen=true;
    const away=-f.vel.dot(uu);
    const rk=1-(f.sk===undefined?.5:f.sk),aligned=dw<Math.min(930,(f.type==='head'?700:DE?400:520)*(1+.7*rk+.35*rk*boxF))&&dw>60&&f.fw.dot(dd)>(f.type==='head'?0.9984:0.9994)-(DE?.0008:.003)*rk;
    f.dw=dw;if(f.burst>0){f.burstT-=dt;if(f.burstT<=0){f.burstT=DE?.04:.07;f.burst--;enemyShot(f);}}
    else if(aligned){f.fireT-=dt;if(f.fireT<=0){f.burst=(DE?rnd(TUN.db,TUN.db*2):rnd(6,12))|0;f.fireT=rnd(.5,1.1);f.burstT=0;const bq=.006*TUN.dq;f.bx=rnd(-bq,bq);f.by=rnd(-bq,bq);}}
    const cl=Math.max(0,f.vel.dot(uu));   /* jarak pecah ikut laju rapat dan kadar guling pesawat */
    if(d<(f.type==='head'?190+.62*cl+130*rk:170+1.7*cl+200*rk+110*rk*boxF)||(f.closeSeen&&away>0&&d<500)){f.mode='break';f.t=0;f.pass++;f.closeSeen=false;f.burst=0;}
  }else if(f.mode==='break'){
    const ox=Math.abs(p.x-tc.x)>4?Math.sign(p.x-tc.x):f.s;
    dd.copy(f.fw).multiplyScalar(0.2);wp.set(ox*0.75,(p.y>tc.y+6?-0.65:0.65),0);dd.add(wp).normalize();
    vT=250;g=6.5;if(f.t>3){f.mode='extend';f.t=0;}
  }else if(f.mode==='extend'){
    dd.set(f.fw.x,Math.min(f.fw.y,0.05)*0.5-0.02,f.fw.z).normalize();vT=225;
    if(d>950||f.t>9){
      f.t=0;
      if(f.hp<f.max*(.35+.3*(1-(f.sk||.5)))||!fgBack(f))f.mode='egress';
      else{f.mode='reposition';f.standOff.set(f.s*rnd(100,350),rnd(40,200),f.type==='head'?-1300:1000);}
    }
  }else if(f.mode==='reposition'){
    wp.copy(tc).add(f.standOff);interceptDir(dd,p,wp,pfV(f,235));vT=235;g=5.5;
    if(p.distanceTo(wp)<280||f.t>70){f.mode='approach';f.t=0;f.closeSeen=false;f.off.set(rnd(-14,14),rnd(25,45),0);}
  }else if(f.mode==='egress'){
    wp.copy(p).sub(tc);wp.y=0;const h=Math.hypot(wp.x,wp.z)||1;dd.set(wp.x,-0.25*h,wp.z).normalize();vT=225;
  }else{
    dd.copy(f.fw).multiplyScalar(0.3);wp.set(f.evS*0.9,-0.55,0);dd.add(wp).normalize();vT=250;g=6.5;
    if(f.t>2.4){f.mode='extend';f.t=0;}
  }
  {const D=f.dm;if(D){const asy=D.wr-D.wl,tw=D.tail,pw=D.pilot,tt=f.age;
    if(Math.abs(asy)>.15)dd.addScaledVector(f.up,0).addScaledVector(_fe.crossVectors(f.up,f.fw),-asy*.12);
    if(tw>.25||pw>.3){const a=.05*tw+.04*pw;dd.x+=Math.sin(tt*2.3+f.s)*a;dd.y+=Math.sin(tt*3.1)*a*.7;}
    if(D.eng>.5&&Math.sin(tt*5.7)>.85)vT*=.8;
    dd.normalize();}}
  if(f.mode!=='approach'||d<420)colAvoid(f,dd);
  flyStep(f,dt,dd,vT,(f.avd>0?Math.max(g,7):g)*gk,f.roll,f.mode==='approach'?0.2:0);if(f.avd>0)f.avd-=dt;
  {const D=f.dm;if(D){const asy=D.wr-D.wl;f.m.rotateZ(asy*.35+(f.jolt||0)*Math.sin(f.age*40)*.12);if(f.jolt)f.m.rotateX((f.jolt||0)*Math.sin(f.age*33)*.05);}}
  if(f.hp<f.max*0.55){f.smokeT-=dt;if(f.smokeT<=0){f.smokeT=0.05;spawnPart('smoke',p.x,p.y,p.z,0,rnd(0,1.5),0,2.8,6,1.7,SPEED);}}
  passSnd(f);
  if(p.length()>(f.mode==='egress'?5600:7000))removeFighter(f);
}
/* satu "tembakan" = 0.07 s salvo. Luftwaffe: sebahagian ialah peluru meriam 20 mm (~20 kena dari belakang atau ~5 dari depan menjatuhkan B-17); RAF 1940: lapan .303, tiada meriam.
   Ditala dengan bal2.py ke kadar hilang sebenar (Eighth AF 1943 ~5% setiap sorti, 1944 ~2-3.5%; Black Thursday ~20%). */
const TUN={op:1.25,bl:1.1,ps:.65,ab:.065,rf:.080,jm:.0004,tw:.6,cn:.35,dc:2.3,mg:.5,hd:1.3,de:3.2,db:10,sq:.5,sqn:.8,bb:1.45,ef:DE?.02:.02,dq:DE?1.2:2.6,cr:DE?.09:.013};
/* cr: jarang, tembakan kena tempat genting (tangki, kabel kawalan, tiang utama): boleh melumpuhkan dengan satu salvo, sebab itu sasaran mudah pun tak pernah 100% selamat */
/* atas pucuk pokok: tiada serangan dari bawah dan pemburu mesti tarik naik awal */
/* FDMG: pemburu kini betul-betul menembak dan berpatah balik (v232), jadi setiap tembakan dikecilkan supaya kadar hilang kekal macam sebenar. Ukur dengan dev/int/ls5.py */
let FDMG=.55;
function shotDmg(f){return shotDm0(f)*FDMG*(TDW&&RD.on&&AL<400?.72:1);}
function shotDm0(f){if(JV)return jvDmg(f);if(Math.random()<TUN.cr*(DE?1:TUN.cn/.35))return rnd(10,26);
  if(DE)return .6*TUN.de*rnd(.6,1.4);const c=Math.random()<TUN.cn;return(c?TUN.dc*rnd(.7,1.3):TUN.mg)*(f.type==='head'?TUN.hd:1);}
function enemyShot(f){
  const p=f.m.position;
  const D=f.dm||{pilot:0,tail:0};const q=(f.ace?.006:.011)*TUN.dq*(1+1.3*(1-(f.sk===undefined?.5:f.sk)))*(1+1.6*D.pilot+.8*D.tail+(f.jolt||0)*1.5);_a.copy(f.fw);_a.x+=rnd(-1,1)*q+f.bx;_a.y+=rnd(-1,1)*q+f.by;_a.z+=rnd(-1,1)*q;
  /* sight diharmonikan: juruterbang angkat bidikan untuk jatuhan peluru (veteran lebih tepat) */
  {const d=f.dw||0,t=d/480;_a.y+=d>1?4.9*t*t/d*(.6+.4*(f.sk===undefined?.5:f.sk)):0;}_a.normalize();
  _b.copy(f.vel).addScaledVector(_a,520);
  fD.copy(p).addScaledVector(f.fw,4);
  if(fD.length()<2600)mzFtr(f);
  spawnBulletV('e',fD,_b,1.5,shotDmg(f),null);stats.enf=(stats.enf||0)+1;f.nf=(f.nf||0)+1;
}
function initComp(T){T.e=[100,100,100,100];T.fire=[false,false,false,false];T.fireT=[0,0,0,0];T.spread=[false,false,false,false];T.wl=100;T.wr=100;T.hull=100;T.tail=100;T.leak=[false,false];T.v=90;T.sink=0;T.hp=100;}
function recomputeHp(T){T.hp=0.30*T.hull+0.10*T.tail+0.12*T.wl+0.12*T.wr+0.09*(T.e[0]+T.e[1]+T.e[2]+T.e[3]);}
function engStatus(T,dt){const s=T.st;for(let i=0;i<4;i++)s[i]=T.fire[i]?2:plnSmk(T,i,dt||0);}
const EX=ENGX,hq=new V3(),fq=new V3();
function ignite(T,i){
  if(T.fire[i])return;
  T.fire[i]=true;T.fireT[i]=rnd(7,14);T.spread[i]=false;if(T.isPlayer)JU.bc[i]=0;
  if(T.isPlayer){tlAdd(`${ENGU(i)} on fire`);show(`${ENGU(i)} on fire!`);radio(`Pilot: ${ENGN(i)} is on fire! Hit the extinguisher!`);}
  else radio(`${T.name}: ${ENGN(i)} is on fire!`);
}
function damageAt(T,q,amt){
  if(state==='menu')return;
  const pl=T.isPlayer;let ei=-1,bd=9;if(pl)kbHit(amt);
  for(let i=0;i<4;i++){const dx=Math.abs(q.x-EX[i]);if(dx<(DE?.95:1.7)&&q.z<(DE?-2.6:1)&&q.z>(DE?-8.4:-5.2)&&q.y>-2.3&&q.y<0.9&&dx<bd){bd=dx;ei=i;}}
  if(ei>=0){
    const was=T.e[ei];T.e[ei]=Math.max(0,was-amt);if(T.e[ei]>0&&Math.random()<amt*TUN.ef)T.e[ei]=0;   /* minyak, kawalan kipas atau penyejuk kena: enjin mati terus */
    
    if(was>0&&T.e[ei]<=0){if(pl){show(`${ENGU(ei)} out!`);radio(`Pilot: ${ENGN(ei)} is out. ${DE?'We cannot hold height on one engine.':'We are slowing down.'}`);}else radio(`${T.name}: ${ENGN(ei)} is out!`);}
    if(was>0&&T.e[ei]<=0&&!TRN.on&&Math.random()<(amt>=2?.16:.05)){if(pl){T.e[ei]=1;ebBlow(ei,'hit');}else{ebShow(T,ei);if(Math.random()<.5)ebTear(T,ei);}}if(pl)juHit(ei,amt);if(!T.fire[ei]&&T.e[ei]<60&&Math.random()<0.12*Math.min(2.5,amt/3))ignite(T,ei);
  }else if(Math.abs(q.x)>(DE?1.05:2.1)){
    const k=q.x<0?'wl':'wr',li=q.x<0?0:1,was=T[k];
    T[k]=Math.max(0,was-amt*0.8);
    if(was>=70&&T[k]<70){T.leak[li]=true;radio(pl?'Pilot: Wing tank is leaking!':`${T.name}: Tank is leaking!`);}
    if(T[k]<=0&&T.state==='form'){T.brk=k;if(pl)loseP('sayap');else{radio(`${T.name}: ${pick(['Wing is gone!','Lost a wing! Going down!','Wing folded!'])}`);loseWingman(T,'sayap');}}
  }else if(q.z>(DE?5.2:6.5)){
    const was=T.tail;T.tail=Math.max(0,was-amt*0.8);
    if(was>=60&&T.tail<60&&pl)radio('Walt: Tail is hit bad!');
    if(T.tail<=0&&T.state==='form'){T.brk='tail';if(pl)loseP('ekor');else{radio(`${T.name}: ${pick(['Tail is gone!','Lost the tail! No control!','Tail shot off!'])}`);loseWingman(T,'ekor');}}
  }else{
    const was=T.hull;T.hull=Math.max(0,was-amt*0.7);
    if(T.hull<=0&&T.state==='form'){if(pl)loseP('badan');else{radio(`${T.name}: Fuselage is breaking up!`);loseWingman(T,'badan');}}
  }
  recomputeHp(T);
}
const holes=[],holeS=[],patchS=[];
const patchMat=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#b9bdb6';g.fillRect(6,6,52,52);g.strokeStyle='rgba(40,44,38,.8)';g.lineWidth=3;g.strokeRect(6,6,52,52);g.fillStyle='rgba(40,44,38,.9)';for(let x=12;x<=52;x+=10){g.fillRect(x,10,3,3);g.fillRect(x,51,3,3);g.fillRect(10,x,3,3);g.fillRect(51,x,3,3);}g.fillStyle='rgba(255,255,255,.25)';g.fillRect(14,14,22,10);return new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});})();
const holeMat=new THREE.SpriteMaterial({map:texSoft,color:0x040404,transparent:true,opacity:.92,depthTest:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const rcH=new THREE.Raycaster();
function surfPt(p){
  bomber.updateMatrixWorld(true);const body=bomber.children[0];let best=null,bd=3;
  for(const d of [-1,1]){const o=p.clone();o.y+=4*-d;rcH.set(o,new V3(0,d,0));rcH.far=8;const h=rcH.intersectObject(body,false);for(const x of h){const dd=x.point.distanceTo(p);if(dd<bd){bd=dd;best=x.point.clone();}}}
  return best;
}
const holeBigMat=new THREE.SpriteMaterial({map:texSoft,color:0x070707,transparent:true,opacity:.96,depthTest:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const rimMat=new THREE.SpriteMaterial({map:texSoft,color:0x9a9a92,transparent:true,opacity:.55,depthTest:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
const flapGeo=new THREE.PlaneGeometry(.55,.38).translate(0,.19,0),flapMat=new THREE.MeshLambertMaterial({color:0x8a8f80,side:THREE.DoubleSide});const flaps=[];
function addFlak(m,local,big){const z=big?rnd(.9,1.6):rnd(.5,.8);const r=new THREE.Sprite(rimMat);r.scale.set(z*1.35,z*1.35,1);r.position.copy(local);r.renderOrder=4;m.add(r);
  const h=new THREE.Sprite(holeBigMat);h.scale.set(z,z*rnd(.7,1),1);h.position.copy(local);h.renderOrder=5;m.add(h);(m.userData.flk||(m.userData.flk=[])).push(r,h);
  if(m===bomber&&big&&flaps.length<6&&Math.random()<.55){const f=new THREE.Mesh(flapGeo,flapMat);f.position.copy(local);f.rotation.set(rnd(-1,1),rnd(0,6.28),0);f.userData.ph=rnd(0,6.28);f.userData.b=f.rotation.x;m.add(f);flaps.push(f);}}
function flapStep(t){for(const f of flaps)f.rotation.x=f.userData.b+Math.sin(t*23+f.userData.ph)*.35+Math.sin(t*37+f.userData.ph*2)*.15;}
function clearFlak(){for(const m of [bomber,...wingmen.map(w=>w.m)]){(m.userData.flk||[]).forEach(o=>m.remove(o));m.userData.flk=[];(m.userData.soot||[]).forEach(o=>m.remove(o));m.userData.soot=[];}flaps.splice(0).forEach(f=>bomber.remove(f));}
const sootMat=new THREE.SpriteMaterial({map:texSoft,color:0x0b0a09,transparent:true,opacity:.75,depthWrite:false});
function addSoot(T,i){const m=T.m;const s=new THREE.Sprite(sootMat);s.scale.set(2.2,1.4,1);s.position.set(ENGX[i],.15,(Math.abs(ENGX[i])>5.5?-2.2:-2.8)+1.6);m.add(s);(m.userData.soot||(m.userData.soot=[])).push(s);}
function addHole(local,store){
  const sp=new THREE.Sprite(holeMat);const z=rnd(.28,.5);sp.scale.set(z,z,1);sp.position.copy(local);sp.renderOrder=5;bomber.add(sp);holeS.push(sp);
  if(store){camp.holes=camp.holes||[];camp.holes.push([local.x,local.y,local.z]);if(camp.holes.length>90){camp.holes.shift();const o=holeS.shift();bomber.remove(o);}}
}
function holesClear(){holeS.splice(0).forEach(o=>bomber.remove(o));patchS.splice(0).forEach(o=>bomber.remove(o));ripClear();}
function holesLoad(){holesClear();ripLoad();(camp.holes||[]).forEach(h=>addHole(new V3(h[0],h[1],h[2]),false));(camp.patches||[]).forEach(h=>{const sp=new THREE.Sprite(patchMat);const z=.34+((h[3]*7)%1)*.26;sp.scale.set(z,z,1);sp.material.rotation=0;sp.position.set(h[0],h[1],h[2]);sp.renderOrder=4;bomber.add(sp);patchS.push(sp);});}
let sndWh=0;
function sndInside(hull){
  if(!AC||muted)return;
  noiseBurst(rnd(.14,.22),'lowpass',rnd(450,650),90,hull?.5:.22);tone(hull?rnd(68,92):rnd(105,140),42,.16,hull?.2:.09,'sine');metalPing(hull?.05:.03);
  if(Math.random()<.5)setTimeout(()=>{noiseBurst(.25,'bandpass',rnd(2800,3600),1400,.045);},rnd(80,160));
  sndWh=Math.min(1,sndWh+.12);
}
function hitFleet(T,p,dmg){
  if(T.sq){sqHit(T,p,dmg);return;}
  if(!T.isPlayer&&dmg>=2&&state!=='menu'&&Math.random()<.5&&(T.m.userData.flk||[]).length<16){const lp=T.m.worldToLocal(p.clone());lp.y=clamp(lp.y,-1.1,1.2);addFlak(T.m,lp,dmg>=2.4);}
  if(state==='menu'){sparks(p,3,0);return;}
  if(T.isPlayer&&NET.role==='host')netFx('h',p.x,p.y,p.z,dmg);
  sparks(p,3,0);
  if(T.isPlayer||camera.position.distanceTo(p)<260){const n=2+(dmg>1.3?3:0);for(let i=0;i<n;i++)spawnPart('spark',p.x,p.y,p.z,rnd(-6,6),rnd(1,8),rnd(12,34),rnd(1.1,2.4),0,rnd(.5,1.2),SPEED);if(dmg>1.3||Math.random()<.2)spawnDebris(p,new V3(0,0,SPEED+rnd(8,20)),rnd(.18,.4),.03,rnd(.18,.4),2.8);}
  hq.copy(p).sub(T.m.position);hq.z/=BZ;
  if(T.isPlayer){
    vib(dmg>=1.3?[70,30,50]:30);
    sndHitMe(1);shake=Math.max(shake,0.35);cgKick(0,1);rutHit(dmg);if(dmg>=1.3)bigHit(dmg);
    CREW.forEach(g=>{g.gugup=Math.max(g.gugup,2.5*g.sk.nerve);});
    crewHit(hq,dmg);
    {const sp=surfPt(p);if(sp&&Math.random()<.8){const lp=bomber.worldToLocal(sp);lp.y+=lp.y>0?.04:-.04;if(dmg>=1.6)addFlak(bomber,lp,dmg>=2.2);else addHole(lp,true);}if(!FLK.in)ripShell(p,dmg);sndInside(Math.abs(hq.x)<2.1&&hq.z<6.5);}
    if(Math.random()<0.25)try{navigator.vibrate&&navigator.vibrate(12);}catch(e){}
  }else sndHitMe(clamp(90/camera.position.distanceTo(p),0.05,0.6));
  damageAt(T,hq,dmg*6);
}
function ditchWingman(w){
  const r=Math.random(),near=rs>routeL-110;let k,txt,rd;
  if(near){k='base';txt=`${w.name}: Emergency airfield ahead. Landing!`;rd='emergency landing, all safe';}
  else if(r<.5){k='ditch';txt=`${w.name}: Engines are done! Ditching at sea! Send the rescue boats!`;rd='ditched at sea';}
  else if(r<.75){k='neut';txt=`${w.name}: We will not make it. Heading for a neutral field!`;rd='landed in a neutral country, crew interned';}
  else{k='pow';txt=`${w.name}: We cannot go on! Landing in enemy territory!`;rd='landed in enemy territory';}
  w.endk=k;w.cause=rd;w.ok=false;w.state='lost';w.soft=true;w.t=0;w.vel.set(rnd(-2,2),-5,12);w.spin=rnd(-.15,.15);
  if(k!=='base')stats.lost++;tlAdd(`${w.name} ${rd}`);
  if(k==='ditch'){ssNew(w);const bad=weather==='fog'||weather==='night';if(DE&&!bad)setTimeout(()=>radio('Pilot: They are in the water. I can see the yellow dye in the sea.'),6000);}
  radio(txt);show(`${w.name} ${rd}.`);
}
function loseWingman(w,cause){
  if(w.sq){sqLose(w,cause||'badan');return;}
  if(w.state!=='form')return;
  cause=cause||'badan';w.cause=cause;w.endk='shot';
  const p=w.m.position;stats.lost++;tlAdd(`${w.name} shot down`);
  if(!bombDropped&&(cause==='badan'||cause==='api')&&Math.random()<0.3){
    w.ok=false;w.state='gone';
    radio(`${w.name}: Bomb hit! Aaa-`);show(`${w.name} exploded! No chutes.`);
    explode(p,3.2);chuteLog(w,0);
    for(let i=0;i<4;i++)spawnDebris(p,w.vel,rnd(4,9),.5,rnd(1.5,3),6);
    scene.remove(w.m);return;
  }
  w.ok=false;w.state='lost';w.t=0;
  w.vel.set(rnd(-4,4),-3,10);
  const sg=Math.random()<.5?-1:1;
  w.spin=cause==='sayap'?rnd(.8,1.5)*sg:(cause==='ekor'?rnd(.5,1)*sg:rnd(-.4,.4));
  const ch=cause==='sayap'?(rnd(0,3)|0):cause==='ekor'?2+(rnd(0,3)|0):cause==='badan'?3+(rnd(0,4)|0):3+(rnd(0,5)|0);
  radio(`${w.name}: ${pick(['We are hit bad!','We are going down!','Losing control!'])} ${ch?'Crew bailing out!':'Spinning! Cannot get out!'}`);setTimeout(()=>{if(state==='play')radio(pick(['Pilot: Close it up. Fill the hole in the formation.','Pilot: Another one gone. Keep the formation tight.','Pilot: We are a smaller formation now. Stay sharp, everyone.','Pilot: Eyes on the sky. They will come for the stragglers next.']));},5200);setTimeout(()=>{if(state==='play'){const gg=CREW[(Math.random()*CREW.length)|0];if(gg&&!gg.dead)radio(`${gg.name}: ${pick(['Anyone see chutes?','Poor devils...','Close up the formation.','Keep your eyes open, the fighters are not done.','Count the chutes. Somebody count the chutes.'])}`);}},2600);
  show(`${w.name} is going down! ${ch?'Chutes are out.':'No one got out.'}`);
  spawnChutes(p,ch);chuteLog(w,ch);
  if(cause==='sayap')spawnDebris(p,w.vel,9,.5,2.8,6);else if(cause==='ekor')spawnDebris(p,w.vel,5,.5,1.6,6);
  if(cause==='sayap'||cause==='ekor')glbSplit(w.m,w.brk||(cause==='ekor'?'tail':(Math.random()<.5?'wl':'wr')),w.vel);
}
function updateFleet(dt,time,vis){
  fleet.forEach((T,idx)=>{
    if(!vis&&!T.isPlayer&&T.ok&&T.state==='form'&&!T.sayT&&!T.jn&&T.fd>110){T.sayT=1;radio(`${T.name}: Engines are failing, I am falling behind! Do not leave me!`);}
    if(T.state==='gone')return;
    const m=T.m;
    if(vis&&!T.isPlayer&&(!m.visible||!m.parent))return;
    if(!T.isPlayer&&T.pg&&T.state==='lost')return;
    if(!T.isPlayer&&T.state==='lost'){
      if(vis){if(!T.soft){m.updateMatrixWorld(true);for(let k=0;k<4;k++){const e=m.userData.eng[k];tmp.copy(e).applyMatrix4(m.matrixWorld);
        if(Math.random()<dt*30){spawnPart('fire',tmp.x,tmp.y,tmp.z,0,rnd(0,2),0,2.8,2,.35,SPEED);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,rnd(1,3),0,3.2,9,2.4,SPEED);}}}return;}
      T.vel.y=Math.max(T.soft?-30:-125,T.vel.y-(T.soft?1.2:14)*dt);T.vel.z+=4*dt;m.position.addScaledVector(T.vel,dt);m.rotation.z+=T.spin*dt;m.rotation.x+=(T.soft?.02:0.12)*dt;T.t+=dt;
      if(T.soft){if(T.t>100||m.position.length()>5200){scene.remove(m);T.state='gone';}return;}
      for(let k=0;k<4;k++){const e=m.userData.eng[k];tmp.copy(e).applyMatrix4(m.matrixWorld);
        if(Math.random()<dt*(T.t<20?30:7)){spawnPart('fire',tmp.x,tmp.y,tmp.z,0,rnd(0,2),0,2.8,2,.35,SPEED);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,rnd(1,3),0,3.2,9,2.4,SPEED);}}
      if(state==='play'&&m.position.y<-AL+12){wrkHit(m.position,1.5,true);scene.remove(m);T.state='gone';}else if(T.t>(state==='play'?80:45)){scene.remove(m);T.state='gone';}
      return;
    }
    const work=T.e.filter(v=>v>0).length;
    if(!vis){const cp=.62+.38*juPow(T)/4;T.v+=(90*(FRM.on?Math.min(cp+(work===4?.05:0),FRM.p+clamp((T.fd||0)/250,-.03,.06)):cp)-T.v)*Math.min(1,dt*0.25);if(FRM.on)T.fd=(T.fd||0)+(90*FRM.p-T.v)*dt;
    T.sink=work>=3?0:(work===2?2.5:work===1?5:8);if(T.isPlayer)T.sink*=wtK();
    if(climbV>0)T.sink-=climbV*(work/4);
    else if(FRM.on){if(work>=3)T.sink+=FRM.s;T.fy=(T.fy||0)+(T.sink-FRM.s)*dt;if(work>=3){if(T.fy>3&&(!T.isPlayer||AL<CRZ()-10)){T.sink-=1.6;T.fy-=1.6*dt;}else if(T.fy<-3){T.sink+=1.2;T.fy+=1.2*dt;}}}}
    if(!T.isPlayer){if(!vis){
      if(state==='takeoff')T.v=P.v;
      T.base.z=clamp(T.base.z+(P.v-T.v)*dt,-900,900);
      if(T.state==='form'&&!T.dtch&&T.base.z>=860&&(work<=1||(bombDropped&&work<=2))){T.dtT+=dt;if(T.dtT>25){T.dtch=true;ditchWingman(T);}}
      T.base.y=clamp(T.base.y+((P.sink||0)-T.sink)*dt,-500,500);
      m.position.set(T.base.x+Math.sin(time*.5+T.ph)*1.5,T.base.y+Math.sin(time*.7+T.ph)*1.2,T.base.z+Math.sin(time*.3+T.ph)*2);
      T.jbk=T.mv?-Math.sign(T.mv.d.x)*Math.min(.2,Math.abs(T.mv.d.x)/260)*Math.sin(Math.PI*2*T.mv.t/T.mv.T):0;if(T.jn&&state==='play'){const j=T.jn;j.t+=dt;
        if(j.out){const k=Math.min(1,(j.t-j.t0)/34);m.position.addScaledVector(j.o0,1).add(tmp.set(k*k*-260*Math.sign(T.base.x||1),-k*k*240,k*k*1150));T.jbk=-.25*Math.sin(Math.PI*k)*Math.sign(T.base.x||1);if(k>=1){scene.remove(m);T.state='gone';T.jn=null;}}
        else{const k=Math.min(1,j.t/j.T),r=(1-k)*(1-k);m.position.addScaledVector(j.o,r);T.jbk=.26*Math.sign(-j.o.x)*Math.sin(Math.PI*k)*(Math.abs(j.o.x)>60?1:.3);if(k>=1){T.jn=null;if(!j.ah&&Math.random()<.6)radio(`${T.name}: ${pick(['In position.','Tucked in on your wing.','Closed up. Good to see you.'])}`);}}}
      {const L=(T.e[0]>0)+(T.e[1]>0),R=(T.e[2]>0)+(T.e[3]>0),bz=(L-R)*.035+(T.wl-T.wr)*.0012,tw=(100-T.tail)/100,hw=(100-T.hull)/100;
       m.rotation.z=Math.sin(time*.45+T.ph)*(0.04+.05*tw)+bz+(T.jbk||0);m.rotation.x=Math.sin(time*1.3+T.ph)*.03*tw;m.rotation.y=(L-R)*.02+Math.sin(time*.9+T.ph)*.02*tw;
       if(hw>.4)m.position.y+=Math.sin(time*6+T.ph)*hw*.4;}
      if(T.bk)plnShip(T);}
    }else{const L=(T.e[0]>0)+(T.e[1]>0),R=(T.e[2]>0)+(T.e[3]>0),tw=(100-T.tail)/100,hw=(100-T.hull)/100;
      m.rotation.z=Math.sin(time*.6)*(0.015+.02*tw)+clamp((L-R)*.01+(T.wl-T.wr)*.0003,-.03,.03);
      if(!vis&&state==='play'){const bf=Math.max(tw,hw,(4-L-R)*.12);if(bf>.3)shake=Math.max(shake,bf*.04*(.6+.4*Math.sin(time*7)));}}
    // api: pemadam atau merebak ke sayap
    if(!vis)for(let i=0;i<4;i++){
      if(!T.fire[i])continue;
      T.fireT[i]-=dt;
      if(T.fireT[i]<=0&&!T.spread[i]){
        if(T.isPlayer)juFire(i);
        else if(Math.random()<.65){T.fire[i]=false;try{addSoot(T,i);}catch(e){}radio(T.isPlayer?`Pilot: Fire is out. Feathering ${DE?'the '+(i<2?'left':'right')+' engine':'number '+(i+1)}.`:`${T.name}: Fire is out.`);}
        else if(T.isPlayer&&P.xb>0){P.xb--;T.fireT[i]=rnd(4,7);radio('Pilot: First bottle did not hold it. Firing the next one.');}
        else{T.spread[i]=true;radio(T.isPlayer?'Pilot: Fire is spreading to the wing!':`${T.name}: Fire is spreading to the wing!`);}
      }
      if(T.spread[i]){
        const k=i<2?'wl':'wr';T[k]=Math.max(0,T[k]-3*dt);recomputeHp(T);
        if(T[k]<=0&&T.state==='form'){if(T.isPlayer)loseP('api');else{radio(`${T.name}: The wing burned through!`);loseWingman(T,'api');}}
      }
    }
    engStatus(T,dt);
    if(m.userData.crew){const near=m.position.distanceToSquared(camera.position)<140*140&&!(m===bomber&&FPV&&!(DE&&ckOn));m.userData.crew.visible=near;if(m.userData.crewT)m.userData.crewT.visible=near;if(m.userData.crewB)m.userData.crewB.visible=near;if(m.userData.navF){m.userData.navF.visible=near;navSide(m,m===bomber?TURRETS[6].side:-1);}}
    m.userData.props.forEach((pg,i)=>{const run=T.e[i]>0&&!T.cut&&!(T.cutE&&T.cutE[i]);let sp=pg.userData.sp;if(sp===undefined)sp=run?40:0;
      const tg=run?40:T.isPlayer&&JU.wm[i]&&!T.cut?13+26*EB.rp[i]:0;sp+=(tg-sp)*Math.min(1,dt*(tg>sp?3:(T.cut?.55:1.6)));if(!run&&sp<.4)sp=0;pg.userData.sp=sp;pg.rotation.z+=sp*dt;   /* cakera kabur bila laju; perlahan = bilah nampak */
      const on=sp>14;pg.children.forEach(c=>{c.visible=c.userData.hub||(c.material.isDisc?on:!on);});});
    m.updateMatrixWorld(true);
    if(Math.random()<dt*20){
      for(let i=0;i<4;i++){const s=T.st[i];if(!s)continue;
        tmp.copy(m.userData.eng[i]).applyMatrix4(m.matrixWorld);
        spawnPart('smoke',tmp.x,tmp.y+.3,tmp.z+1,0,rnd(.5,2),0,2.4,7,2.2,SPEED);
        if(s===2)spawnPart('fire',tmp.x,tmp.y,tmp.z+.6,0,rnd(0,2),0,2.1,1.5,.3,SPEED);
        else if(T.e[i]<40&&T.e[i]>0&&Math.random()<.6)spawnPart('oil',tmp.x,tmp.y-.2,tmp.z+1.2,0,-.6,0,1.5,4,1.8,SPEED);}
    }
    // kulit terkopek bila rosak teruk
    {const dm=Math.max(0,70-Math.min(T.hull,T.wl,T.wr,T.tail));if(dm>0&&Math.random()<dt*dm*.012){const pts=[[rnd(-9,9),rnd(-.4,.2),rnd(-1,2)],[rnd(-.8,.8),rnd(.8,1.6),rnd(0,8)],[0,rnd(.4,1.2),rnd(9,12)]],q=pts[(Math.random()*3)|0];tmp.set(q[0],q[1],q[2]).applyMatrix4(m.matrixWorld);spawnDebris(tmp,new V3(0,0,SPEED+rnd(6,18)),rnd(.35,.9),.03,rnd(.3,.7),3.5);}}
    // bocor sayap, badan dan ekor berasap
    for(let li=0;li<2;li++)if(T.leak[li]&&Math.random()<dt*12){
      tmp.set((li?1:-1)*rnd(5,9),-0.6,rnd(0,1.5)).applyMatrix4(m.matrixWorld);spawnPart('trail',tmp.x,tmp.y,tmp.z,0,-1,0,1.1,5,2.2,SPEED);}
    if(T.hull<45&&Math.random()<dt*10){tmp.set(rnd(-.5,.5),.8,rnd(0,4)).applyMatrix4(m.matrixWorld);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,1,0,2.2,6,2,SPEED);}
    if(T.tail<45&&Math.random()<dt*10){tmp.set(0,2,11).applyMatrix4(m.matrixWorld);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,1,0,2.2,6,2,SPEED);}
    if(!JK.m&&(idx<=2&&qual>=1||idx===0)){   /* sandaran tanpa WebGL2; jejak sebenar dalam jejak.js */
      for(let i=0;i<4;i++){if(T.e[i]<=0)continue;if(Math.random()<dt*4.2){tmp.copy(m.userData.eng[i]).applyMatrix4(m.matrixWorld);spawnPart('ctr',tmp.x,tmp.y,tmp.z+1.5,0,0,0,2.2,11,2.6,SPEED);}
        if(ctrF()>0&&Math.random()<dt*1.5*ctrF()){tmp.copy(m.userData.eng[i]).applyMatrix4(m.matrixWorld);spawnPart('ctr',tmp.x,tmp.y,tmp.z+3,0,0,0,2.4,10,12,SPEED);}}
    }
  });
}

/* ---------- kru AI ---------- */
/* keep = sasaran yang sedang diikut: gunner kekal padanya kecuali ada yang jauh lebih dekat (atau rakan minta lindung) */
function nearestFor(i,range,keep){
  let best=null,bd=range;
  for(const f of fighters){if(f.state!=='fly'||f.tr||!inArc(i,f.m.position))continue;{const q=f.m.position,o=TV[i];if(!wArc(i,q.x-o.x,q.y-o.y,q.z-o.z))continue;}const d=f.m.position.distanceTo(TV[i]);if(d>range)continue;const e=d*btPri(i,f)*(f===keep?.6:1);if(e<bd){bd=e;best=f;}}
  return best||(RD.on?rdFind(TV[i],range,i,keep):null);
}
function nearestAround(pos,range,k,keep){
  let best=null,bd=range;
  for(const f of fighters){if(f.state!=='fly'||f.tr)continue;const q=f.m.position,d0=q.distanceTo(pos),d=d0*(f===keep?.6:1);if(d0<range&&d<bd&&(k===undefined||wArc(k,q.x-pos.x,q.y-pos.y,q.z-pos.z))){bd=d;best=f;}}
  return best||(RD.on&&k!==undefined?rdFind(pos,range,k,keep):null);
}
const gA=new V3(),gD=new V3(),gM=new V3();
/* dorsal He 111: sirip ekor sendiri tepat di belakang (+-0.6 darjah). Senapang tidak ditembak bila laras melintasinya */
const finLine=(x,y,z)=>DE&&z>0&&Math.abs(x)<.0105*z&&y<.36*z&&y>-.14*z;
let finN=0,finT=-9;const _fnD=new V3(),_fnQ=new THREE.Quaternion();
function finBlk(){if(!DE)return false;const tk=RUT.on&&RUT.tk;if((tk?RUT.k:cur)!==0||!tk&&(RUT.on||ext||walk||ckOn))return false;
  if(tk)_fnD.set(0,0,-1).applyQuaternion(P.m.userData.gunPiv[0].quaternion);else _fnD.set(0,0,-1).applyQuaternion(camera.getWorldQuaternion(_fnQ)).applyQuaternion(P.m.getWorldQuaternion(_fnQ).invert());
  if(!finLine(_fnD.x,_fnD.y,_fnD.z)){finN=0;return false;}
  if(++finN>12&&mt-finT>4){finT=mt;show('OWN TAIL IN THE WAY');}return true;}
/* jarak mula menembak: disiplin ikut orangnya. Yang gugup membuka tembakan terlalu jauh, yang tenang menunggu */
const opR=g=>Math.min(760,g.sk.range*(TUN.op+.45*Math.min(1,g.sk.nerve)+.25*Math.min(1,g.gugup||0)));
function gunnerTick(g,o,dt,find){
  if(g.dead)return;if(g.ox>0){g.ox-=dt;g.burst=0;return;}
  const S=g.stn||(g.stn={ammo:DE?DRUM:700,jam:0,jamT:0,rl:0});
  g.gugup=Math.max(0,g.gugup-dt);
  if(S.jam){S.jamT-=dt;g.burst=0;if(S.jamT<=0){S.jam=0;if(g.kind==='crew'&&Math.random()<.5)radio(`${g.name}: ${pick(['Gun is clear.','Back in business.','Cleared. Firing again.','Okay, she is shooting again.','Jam is cleared. Thank God.'])}`);}return;}
  if(S.rl>0){S.rl-=dt;g.burst=0;if(S.rl<=0){S.rl=0;if(DE)S.ammo=DRUM;}return;}
  if(S.ammo<=0){g.burst=0;if(DE){S.rl=rnd(2.7,4)*(g.hurt===1?1.5:1);if(g.kind==='crew')S.rl=btLoad(g.ti,S.rl);}return;}
  const hm=g.hurt===1?1.5:1;
  if(g.burst>0){
    g.t-=dt;
    if(g.t<=0){
      g.t=DE?.061:TUN.rf;g.burst--;
      const f=find(opR(g)*1.1);if(!f||g.aimE>.14){g.burst=0;return;}
      if(g.kind==='crew'&&P.m.userData.gunPiv){const k=CREW.indexOf(g),pv=P.m.userData.gunPiv[k];if(pv&&!pv.userData.off){g.sd=-(g.sd||1);const tw=pv.userData.mx||0;gM.set(g.sd*tw,0,pv.userData.mz||-1);pv.updateWorldMatrix(true,false);o=pv.localToWorld(gM);}}   /* peluru keluar dari muncung sebenar */
      const d=o.distanceTo(f.m.position);
      {const tf=d/650;gA.copy(f.m.position).addScaledVector(f.vel,tf*g.sk.lead*(1+rnd(-.3,.3)));gA.z-=SPEED*BDRAG*tf*tf*.5*g.sk.lead;gA.y+=4.9*tf*tf*g.sk.lead;}
      gD.copy(gA).sub(o).normalize();
      /* salah agak setiap burst: seluruh burst tersasar ke satu arah; besarnya ikut skill, gugup dan laju lintang sasaran. Tracer membetulkannya sedikit demi sedikit (g.wk) */
      if(g.eF!==f){g.eF=f;g.ex=undefined;}if(g.ex===undefined){const q=Math.random()*6.283,h=gA.copy(f.vel).addScaledVector(gD,-f.vel.dot(gD)).length()/230,e=TUN.ab*(1.35-g.sk.lead)*(.35+Math.min(1.2,h))*(1+.5*Math.min(1.5,g.gugup))*Math.sqrt(-2*Math.log(Math.random()+1e-6));g.ex=Math.cos(q)*e;g.ey=Math.sin(q)*e*.6;}
      {const c=1-Math.min(.8,.85*g.sk.lead*g.sk.lead*Math.min(1,(g.wk||0)/1.6)*(1-.5*Math.min(1,g.gugup)));gA.set(-gD.z,0,gD.x).normalize();gD.addScaledVector(gA,g.ex*c);gD.y+=g.ey*c;gD.normalize();}
      /* tracer: gunner nampak peluru sendiri dan membetulkan bidikan sepanjang burst. Berapa banyak ikut skill (lead), dan gugup merosakkannya */
      if(g.wkF!==f){g.wkF=f;g.wk=0;}g.wk=(g.wk||0)+g.t;g.sh=(g.sh||0)+1;
      const sc=g.sk.scatter*2.1*hm*(1+1.3*Math.min(1.5,g.gugup))*(1-TUN.tw*g.sk.lead*g.sk.lead*Math.min(1,g.wk/.7)*(1-.6*Math.min(1,g.gugup)));
      gD.x+=rnd(-1,1)*sc;gD.y+=rnd(-1,1)*sc;gD.z+=rnd(-1,1)*sc;gD.normalize();if((g.ti===0||g.gk===0)&&finLine(gD.x,gD.y,gD.z))return;
      spawnBullet('a',o,gD,650,Math.min(1.35,Math.max(.95,d/650+.25)),0.6,g);{const dd=o.length();if(dd<2600&&!(g.kind==='crew'&&RUT.on&&RUT.k===g.ti))mzGun(g.kind==='crew'?P.m:g.kind==='wing'?wingmen[g.wi]&&wingmen[g.wi].m:g.sm,g.kind==='crew'?CREW.indexOf(g):g.gk,gD,o);}if(NET.role==='host'&&g.kind==='wing'&&NET.wf.length<12)NET.wf.push([g.wi,g.gk,q2(gD.x),q2(gD.y),q2(gD.z)]);g.aimV=g.aimV||new V3();g.aimV.copy(gD);g.aimT=.5;g.jl=.09;g.fired=(g.fired||0)+1;S.ammo--;if(g.kind==='crew'){const gk=SUB&&CREW[SUB.k]===g?SUB.v:g.ti;gnFire(gk);if(!DE&&(gk===2||gk===3||gk===6||gk===7)&&(S.bl=(S.bl||0)+1)>=TLB){S.bl=0;S.r0=undefined;S.rl=btLoad(gk,rnd(4.5,6));g.burst=0;}}
      if(Math.random()<TUN.jm*jamMul(g.kind==='crew'?g.ti:-1)*kjJam(S)){S.jam=1;S.jamT=rnd(4,9);g.burst=0;const gj=DE&&g.kind==='crew'&&g.ti===1&&gjStart();if(g.kind==='crew')BT.cv[g.ti]=mt+(gj?20:S.jamT);if(!gj&&g.kind==='crew'&&Math.random()<.6)radio(`${g.name}: ${pick(['Gun jammed! Clearing it!','Jam! Give me a second!','Stoppage on my gun!','My fifties just quit on me!','Gun is stuck! Cover my sector!'])}`);}
    }
  }else{
    g.wait-=dt;
    /* jejak sasaran sebelum menembak: gunner ikut pejuang dalam sektornya sejak ~1.5 km, dengan masa reaksi sendiri */
    g.tk=(g.tk||0)-dt;if(g.tk<=0){g.tk=rnd(.25,.45);const tf=find(Math.min(1600,g.sk.range*2));
      if(tf){if(!g.tgt||g.tgt!==tf){g.tgt=tf;g.tkd=rnd(g.sk.react[0],g.sk.react[1])*.6*hm*(Math.abs(mt-(g.lt||-99))<6?.4:1);   /* sudah berjaga dalam pertempuran: beralih sasaran lebih cepat daripada terkejut kali pertama */
      }if(g.tkd<=0)g.lt=mt;}else g.tgt=null;}
    if(g.tgt&&g.tgt.state==='fly'){if(g.tkd>0)g.tkd-=dt;else{const d=o.distanceTo(g.tgt.m.position),tf=d/650;gA.copy(g.tgt.m.position).addScaledVector(g.tgt.vel,tf*g.sk.lead);gD.copy(gA).sub(o).normalize();g.aimV=g.aimV||new V3();g.aimV.copy(gD);g.aimT=Math.max(g.aimT||0,.3);}}
    if(g.wait<=0&&g.aimE>.07)g.wait=.12;   /* tunggu laras sampai ke sasaran dahulu */
    if(g.wait<=0){g.wait=.25;const bt=find(opR(g));if(bt&&!ffLine(o,bt.m.position)){const d=bt.m.position.distanceTo(o),cl=clamp((g.sk.range*1.15-d)/(g.sk.range*.6),0,1);g.wait=rnd(g.sk.react[0],g.sk.react[1])*hm*TUN.ps;g.lF=bt;   /* rehat antara burst sahaja; masa reaksi kepada sasaran baru dikira dalam tkd. Belum cukup dekat = jari kekal di picu, cuba lagi segera */
          g.burst=rnd(g.sk.burst[0],g.sk.burst[1])*(DE?1.35:1.45)*(1+TUN.bl*cl+.35*Math.min(1,g.gugup))|0;g.wk=(g.wk||0)*.55;if(g.wk<.1)g.ex=undefined;}}
  }
}
const GRDE=[[0,.25,1],[0,-.35,1],[-1,.05,.3],[1,.05,.3],[0,.05,1],[0,-.2,-1],[-1,-.1,-1],[0,.75,.65]];
const GREST=[[0,.15,-1],[0,-.5,-.85],[-1,.1,.25],[1,.1,.25],[0,.05,1],[0,-.25,-1],[-1,-.1,-1],[0,.75,.65]];
const gq=new THREE.Quaternion(),gdv=new V3(),gzv=new V3(0,0,-1),giq=new THREE.Quaternion();
/* [yaw asas, had yaw +-, dongak min, maks, laju rad/s] ikut pelekap sebenar: atas dan bola 360 darjah, ekor +-30, dagu +-86 */
const GLIM=DE?[[Math.PI,.66,-.17,.50,1.9],[Math.PI,.34,-.36,.05,1.9],[Math.PI/2,.63,-.49,.42,2.2],[-Math.PI/2,.63,-.49,.42,2.2],[Math.PI,.5,-.5,.5,2],[0,.38,-.26,.31,2],[Math.PI/4,.6,-.4,.4,2],[Math.PI,.6,-.1,1,2]]
 :[[0,9,-.3,1.48,1.15],[0,9,-1.5,-.05,1.15],[Math.PI/2,.66,-.49,.50,2.2],[-Math.PI/2,.66,-.49,.52,2.2],LB4?[Math.PI,.60,-.38,.62,1.7]:[Math.PI,.41,-.28,.42,1.5],NCH?[0,.50,-.36,.24,2.1]:[0,.62,-.62,.11,1.15],[1.36,.30,-.38,.42,2.0],[Math.PI,.55,.66,1.0,1.8]];
/* had kamera gunner = had senapang yang sama: pandangan tidak boleh pergi ke tempat yang laras tidak boleh ikut */
if(!DE)TURRETS[1].pl=[-86,-3];
GLIM.forEach((L,k)=>{if(L[1]<3){const T=TURRETS[k];if(k!==6)T.b=L[0];T.yl=L[1];T.pl=[L[2]/D,L[3]/D];}});setCheek(TURRETS[6].side);
const gE=new THREE.Euler();
/* dongak minimum ikut arah: sayap, enjin dan bumbung sendiri tidak boleh berada dalam garis tembakan */
const GTOP=LB4?[[0,-4],[46,-5],[53,8],[60,15],[72,17],[79,9],[86,5],[92,2],[108,2],[120,0],[132,-4],[150,-5],[156,1],[162,9],[168,4],[180,2]]:[[0,-4],[10,-5],[18,-8],[38,-8],[46,-3],[60,-3],[70,1.5],[84,3],[94,4],[102,0],[112,-2],[120,-7],[150,-7],[158,0],[174,1],[180,14]];   /* turret atas: diukur pada model (hidung, kipas, sayap, ekor) */
function gPmin(k,y){const L=GLIM[k];if(!DE&&k===0){const a=Math.abs(Math.atan2(Math.sin(y),Math.cos(y)))/D;for(let i=1;i<GTOP.length;i++)if(a<=GTOP[i][0]||i===GTOP.length-1){const p=GTOP[i-1],q=GTOP[i];return(p[1]+(q[1]-p[1])*clamp((a-p[0])/(q[0]-p[0]),0,1))*D;}}
  if(DE&&k===0){const a=Math.abs(Math.atan2(Math.sin(y-L[0]),Math.cos(y-L[0])));return a<.35?-.04+.20*a:.03+.60*(a-.35);}   /* kepala Willi mesti kekal di bawah kaca kubah */
  if(DE&&(k===2||k===3)){const r=(k===2?1:-1)*Math.atan2(Math.sin(y-L[0]),Math.cos(y-L[0]));return r>-.05?-.19:r<-.13?.06:-.19+.25*(-.05-r)/.08;}
  return L[2];}
/* dongak maksimum ikut arah: dagu B-17, bucu atas tingkap hidung menghalang mata */
const GBOL=[[0,0],[24,2],[48,2],[60,5],[180,5]];   /* bola B-24 selepas diturunkan keluar .44 m (bola.js bolLow; diukur dengan dev/int/clear_lb.py) */
function gPmax(k,y){const L=GLIM[k];if(LB4&&k===1){const a=Math.abs(Math.atan2(Math.sin(y),Math.cos(y)))/D;for(let i=1;i<GBOL.length;i++)if(a<=GBOL[i][0]){const p=GBOL[i-1],q=GBOL[i];return(p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0]))*D;}}if(!DE&&!NCH&&k===5){const a=Math.abs(Math.atan2(Math.sin(y-L[0]),Math.cos(y-L[0])));return L[3]-1.3*Math.max(0,a-.39);}return L[3];}
/* sasaran dalam sektor senapang itu sahaja (kapal lain) */
function wArc(k,dx,dy,dz){const L=GLIM[k],h=Math.hypot(dx,dz),b=L[0],y=Math.atan2(-dx,-dz)-b,p=Math.atan2(dy,h);if(L[1]<3&&Math.abs(Math.atan2(Math.sin(y),Math.cos(y)))>L[1]+.03)return false;return p>=gPmin(k,y+b)-.03&&p<=gPmax(k,y+b)+.03;}
function aimGuns(m,gunners,dt){
  const piv=m.userData.gunPiv;if(!piv||!m.visible){for(const g of gunners)if(g)g.aimE=undefined;return;}
  giq.copy(m.quaternion).invert();
  for(let k=0;k<piv.length;k++){
    const g=gunners[k],pv=piv[k];if(!g)continue;if(REAL.on&&k===cur&&m===P.m){g.aimE=0;continue;}   /* pemain memegang senapang ini */
    if(k===6&&!GLB.on){const sd=GUNPOS[6][0]<0?-1:1;pv.position.x=sd*.9;}
    if(g.aimT>0&&g.aimV){g.aimT-=dt;gdv.copy(g.aimV).applyQuaternion(giq);if(k===6&&GLB.on&&gdv.x*(m===P.m?RY.sd:-1)<0)gdv.set((m===P.m?-RY.sd:1)*GREST[6][0],GREST[6][1],GREST[6][2]);}
    else if(m===P.m&&wsAim(k)){gdv.copy(_wsD);}
    else{const GR=DE?GRDE:GREST;gdv.set(GR[k][0],GR[k][1],GR[k][2]);if(state==='play'&&(k===0||k===1||k===4||k===5)){const w=mt*.23+k*1.7+(m.id%7);gdv.x+=Math.sin(w)*.55;gdv.y+=Math.sin(w*.61)*.12;}if(k===6)gdv.x=pv.position.x<0?-1:1;if((k<2)&&(state==='takeoff'||state==='landing'))gdv.set(0,.02,1);}
    gdv.normalize();if(k===7&&GLB.on){let el=Math.asin(clamp(gdv.y,-1,1)),yw=Math.atan2(gdv.x,gdv.z);el=clamp(el,.66,1.0);yw=clamp(yw,-.55,.55);gdv.set(Math.sin(yw)*Math.cos(el),Math.sin(el),Math.cos(yw)*Math.cos(el));}   /* laras kekal dalam bukaan hatch */
    /* pelekap sebenar: pusing (yaw) + dongak (pitch) sahaja, tiada guling; ada penyekat dan had laju pusing */
    const L=GLIM[k],u=pv.userData,h=Math.hypot(gdv.x,gdv.z);let ty=h<.08&&u.yw!==undefined?u.yw:Math.atan2(-gdv.x,-gdv.z),tp=Math.asin(clamp(gdv.y,-1,1));const ry=ty,rp=tp;
    const base=k===6?(pv.position.x<0?1:-1)*L[0]:L[0];if(L[1]<3)ty=base+clamp(Math.atan2(Math.sin(ty-base),Math.cos(ty-base)),-L[1],L[1]);
    tp=clamp(tp,gPmin(k,ty),gPmax(k,ty));
    if(u.yw===undefined){u.yw=ty;u.pt=tp;}
    if(m===P.m&&krLeaving(k)){ty=u.yw;tp=u.pt;}   /* gunner baru melepaskan senapang: laras diam sampai kepalanya sudah jauh */
    if(k===1&&!DE&&m===P.m&&BO.dn){ty=0;tp=-1.5708;}if(k===1&&DE&&m===P.m&&GJ.on){ty=L[0];tp=-.26;}   /* pintu bola hanya boleh dibuka bila laras tepat ke bawah */
    let ey=ty-u.yw;if(L[1]>=3)ey=Math.atan2(Math.sin(ey),Math.cos(ey));const mr=(k===1&&!DE&&m===P.m&&BB.jam?bbRate():L[4])*dt;
    u.yw+=clamp(ey*Math.min(1,dt*12),-mr,mr);u.pt+=clamp((tp-u.pt)*Math.min(1,dt*12),-mr,mr);
    g.aimE=Math.hypot(Math.atan2(Math.sin(ry-u.yw),Math.cos(ry-u.yw))*Math.cos(u.pt),rp-u.pt);
    pv.quaternion.setFromEuler(gE.set(u.pt,u.yw,0,'YXZ'));
    const hs=pv.userData.hs;if(hs&&!(m===bomber&&FPV&&k===cur)){if(pv.userData.hsY){gdv.set(0,0,-1).applyQuaternion(pv.quaternion);hs.rotation.set(0,Math.atan2(-gdv.x,-gdv.z),0);}else hs.quaternion.copy(pv.quaternion);}
  }
}
const oTmp=new V3();
function updateCrew(dt){
  aimGuns(P.m,CREW,dt);wingmen.forEach(w=>aimGuns(w.m,w.gunners,dt));crewFollowStep(P.m,dt);wingmen.forEach(w=>crewFollowStep(w.m,dt));
  CREW.forEach((g,i)=>{if((i===cur&&!ckOn&&!RUT.on)||krAway(i)||NET.occ.has(i)||GOFF.has(i))return;gunnerTick(g,TV[i],dt,r=>nearestFor(i,r,g.tgt));});
  /* kawan yang mengambil alih senapang penembak yang cedera parah */
  if(SUB&&!(cur===SUB.v&&!ckOn&&!RUT.on)){const R=hdBrain(SUB.k),h=CREW[SUB.k];if(R&&R.gun&&R.cur===SUB.T&&Math.abs(R.s-R.to)<.3&&R.w>.6){gunnerTick(h,TV[SUB.v],dt,r=>nearestFor(SUB.v,r,h.tgt));if(h.aimT>0){const v=CREW[SUB.v];v.aimV=v.aimV||new V3();v.aimV.copy(h.aimV);v.aimT=h.aimT;h.aimT=0;}}}
  for(const w of wingmen){
    if(!w.ok)continue;
    w.gunners.forEach((g,k)=>{
      if(GOFF.has(k))return;const s=GUNPOS[k];oTmp.set(s[0],s[1],s[2]).add(w.m.position);
      g.wi=wingmen.indexOf(w);g.gk=k;
      gunnerTick(g,oTmp,dt,r=>nearestAround(w.m.position,r,k,g.tgt));
    });
  }
}

/* ---------- pengiring Mustang ---------- */
const RACE=[[-450,0,-500],[-450,0,450],[450,0,450],[450,0,-500]];
function pickWp(e){
  const p=e.m.position;let best=-1,bd=1e9;
  const C=egC(e),sc=e.gd?.55:1;for(let k=0;k<4;k++){wp.set(RACE[k][0]*sc,e.alt,RACE[k][2]*sc).add(C).sub(p);const dl=wp.length();if(wp.dot(e.fw)>0.2*dl&&dl<bd){bd=dl;best=k;}}
  if(best>=0)e.wi=best;
}
function spawnEscorts(n,near){
  if(escorts.length)return;
  for(let i=0;i<(n||2);i++){
    const e={m:makeFighter('escort'),state:'fly',kind:'escort',name:'Mustang',hp:14,leak:false,leakT:0,kills:0,claims:0,tgt:null,retarget:0,cool:0,engT:0,ft:0,wi:[0,2,1,3][i%4],alt:[120,175,235,290][i%4],vmin:95,vmax:285,vc:150,g:4,roll:1.8,wpv:new V3()};
    e.m.position.set((i%2?1:-1)*((near?450:900)+(i>1?130:0)),e.alt,(near?950:4800)+(i>1?160:0));scene.add(e.m);
    pfSet(e,DE?(e.m.userData.rk==='zE'?'zE':'bfE'):LBR?'p38':escP47()?'p47':'p51');initFlyer(e,new V3(0,0,-1),near?e.vc:e.vL);
    escorts.push(e);
  }
  radio('Mustang: Little Friends are here! We have your high cover.');
}
function updateEscort(e,dt,time){
  const p=e.m.position;e.m.userData.prop.rotation.z+=(e.state==='dead'?4:40)*dt;if(e.m.userData.pblade){const dd=e.state==='dead';e.m.userData.pblade.visible=dd;e.m.userData.prop.children[0].visible=!dd;}fmP2(e.m);
  if(e.state==='bye'){e.byeT+=dt;dd.set(p.x>=0?.5:-.5,.35,.8).normalize();flyStep(e,dt,dd,270,3,e.roll);if(e.byeT>28){scene.remove(e.m);const bi=escorts.indexOf(e);if(bi>=0)escorts.splice(bi,1);}return;}
  e.retarget-=dt;e.cool-=dt;
  if(e.leak){if(Math.random()<dt*14)spawnPart('trail',p.x,p.y,p.z-1,0,0,0,1.8,7,2.2,SPEED);e.leakT-=dt;if(e.leakT<=0){downEscort(e,'bail');return;}}
  if(e.tgt){e.engT+=dt;const C=egC(e),lim=e.tgt.duel&&!e.gd?2700:1450,far=p.distanceTo(C)>lim||e.tgt.m.position.distanceTo(C)>lim+100;if(e.tgt.state!=='fly'||e.engT>28||far){if(e.engT>28||far)e.cool=far?10:8;e.tgt=null;e.engT=0;pickWp(e);}}
  if(!e.tgt&&e.retarget<=0&&e.cool<=0){
    e.retarget=1;let bd=1e9;
    for(const f of fighters){if(f.state!=='fly')continue;const dl=f.m.position.distanceTo(egC(e));if(dl>(f.duel&&!e.gd?2500:1300))continue;const sc=p.distanceTo(f.m.position)+(f.mode==='approach'?0:f.duel?-250:500);if(sc<bd){bd=sc;e.tgt=f;}}
  }
  if(dfEscort(e,dt))return;
  if(e.state!=='fly')return;
  let vT=e.vc,g=4;const eC=egC(e),eS=e.gd?.55:1;if(p.distanceTo(eC)>1500)vT=270;
  if(e.tgt){
    const tp=e.tgt.m.position;
    wp.copy(tp).addScaledVector(e.tgt.vel,Math.min(1.2,p.distanceTo(tp)/300));
    uw.copy(wp).sub(p);const dw=uw.length()||1;uw.multiplyScalar(1/dw);
    rv.copy(e.vel).sub(e.tgt.vel);
    if(dw>500)interceptDir(dd,p,wp,pfV(e,250));else{uw.copy(tp).sub(p).normalize();gunDir(dd,rv,uw,600);}   /* gunDir sudah kira gerakan relatif: jangan tambah pendahulu dua kali (dulu escort hampir tak pernah kena) */
    vT=dw>600?260:clamp(e.tgt.v+(dw-120)*0.12,e.tgt.v-15,260);g=6.5;
    e.ft-=dt;
    if(dw<380&&dw>35&&e.fw.dot(dd)>0.9965&&e.ft<=0){
      e.ft=0.09;
      _a.copy(e.fw);const jq=.009+.02*(1-(e.sk||.6));if(!(e.jt>0)){e.jt=.5;e.jx=rnd(-jq,jq);e.jy=rnd(-jq,jq);}e.jt-=.09;_a.x+=e.jx+rnd(-1,1)*.007;_a.y+=e.jy+rnd(-1,1)*.007;_a.z+=e.jx*.5+rnd(-1,1)*.007;_a.normalize();
      _b.copy(e.vel).addScaledVector(_a,600);
      fD.copy(p).addScaledVector(e.fw,3);
      e.firedAt=time;if(fD.length()<2600)mzFtr(e);spawnBulletV('a',fD,_b,1.4,e.pf?e.pf.dm:1.7,e);e.fired=(e.fired||0)+1;stats.efired=(stats.efired||0)+1;
    }
  }else{
    e.wpv.set(RACE[e.wi][0]*eS,e.alt*(e.gd?.7:1),RACE[e.wi][2]*eS).add(eC);
    uw.copy(e.wpv).sub(p);const dl=uw.length();
    if(dl<320||(uw.dot(e.vel)<0&&dl<900)){e.wi=(e.wi+1)%4;e.wpv.set(RACE[e.wi][0]*eS,e.alt*(e.gd?.7:1),RACE[e.wi][2]*eS).add(eC);}
    interceptDir(dd,p,e.wpv,e.vc);
  }
  for(const T of flkFleet()){
    if(!T.ok)continue;
    wp.copy(p).sub(T.m.position);const db=wp.length();
    if(db<80){dd.copy(wp).multiplyScalar(1/db);dd.y+=0.25;dd.normalize();vT=e.vc;g=5;}
  }
  flyStep(e,dt,dd,vT,g,e.roll,e.tgt?0.55:0,0.96);
  passSnd(e);
}

/* ---------- flak & suasana ---------- */
let flakRate=0.12,flakAcc=0,ambT=3;
const flk={lock:0,turnT:60,chaff:0,box:0};const EV={b:0,bt:0,t:0,dur:0,dir:1,rate:0};
function flakStep(dt){
  if(flakRate>.3&&state==='play'){flk.lock=Math.min(1,flk.lock+dt*(rstate==='bomb'?1/22:1/50));
    if(rstate!=='bomb'){flk.turnT-=dt;if(flk.turnT<=0){flk.turnT=rnd(35,70);if(flk.lock>.4){flk.lock*=.3;EV.dir=-EV.dir;EV.t=0;EV.dur=rnd(12,18);EV.amp=rnd(8,12)*D*(P.hp<50?.7:1);if(Math.random()<.6)radio(pick(['Pilot: Turning a few degrees. Throw their gunners off.','Pilot: Slight turn left, make them work for it.','Pilot: Changing altitude a little. They are getting our range.']));}}}
    const ch=(endless&&!DE)||!!(camp&&camp.date&&camp.date>=Date.UTC(1943,11,20));
    if(ch&&!flk.chaff&&flakRate>.8){flk.chaff=1;radio(pick(['Dan: Throwing chaff out the chute. Let their radar chew on that.','Dan: Chaff going out. Bundles of foil, every few seconds.']));}}
  else flk.lock=Math.max(0,flk.lock-dt*.15);
}
const _zAx=new V3(0,0,1),_yAx=new V3(0,1,0),_qY=new THREE.Quaternion();
function evStep(dt){plnStep(dt);
  const on=state==='play'&&rstate!=='bomb'&&rstate!=='finish';EV.t+=dt;
  if(RD.on)EV.t=1e3;sunHome(on);EV.bt=on&&EV.t<EV.dur?EV.dir*(EV.amp||0):0;
  const pb=EV.b;EV.b+=(EV.bt-EV.b)*Math.min(1,dt*.42);if(!on&&state!=='play')EV.b=0;EV.rate=(EV.b-pb)/Math.max(dt,1e-4);
  if(state==='landing'){const pb2=EV.b;EV.b=LB.b;EV.rate=(EV.b-pb2)/Math.max(dt,1e-4);WORLD.rotation.set(0,0,0);}else if(ASM.on){const p2=EV.b;EV.b=ASM.b||0;EV.rate=(EV.b-pb)/Math.max(dt,1e-4);EV.t=1e3;WORLD.quaternion.setFromAxisAngle(_zAx,-EV.b).multiply(_qY.setFromAxisAngle(_yAx,-ASM.psi));}else if(ASM.psi)WORLD.quaternion.setFromAxisAngle(_zAx,-EV.b-CU.r).multiply(_qY.setFromAxisAngle(_yAx,-ASM.psi));else WORLD.rotation.set(0,0,-EV.b-CU.r);
  sunTurn(dt);
  // kapal rosak: pusingan buat kapal tak stabil, bidikan bergoyang
  if(P.hp<60&&Math.abs(EV.rate)>.01)shake=Math.max(shake,Math.min(.18,Math.abs(EV.rate)*2.2));
}
function flakNear(){const wx=weather==='over'||weather==='fog'?.7:weather==='night'?.75:1,ch=flk.chaff?.72:1;return Math.random()<clamp(.1+.55*flk.lock,0,.7)*wx*ch;}
/* asap flak kumpulan di hadapan: kita terbang menembusinya */
function flakCloud(n){for(let k=0;k<n;k++){const x=rnd(-450,450),y=rnd(-60,90),z=rnd(-3200,-300);spawnPart('flak',x,y,z,(windV.x||0)*30,rnd(.2,1),0,rnd(12,20),14,rnd(22,32),SPEED);}}
function flakBurst(x,y,z,real){
  const d=Math.hypot(x,y,z),near=d<260;if(d<420)dlAdd(_dlB.set(x,y,z),2.0,26,2400,.30);
  if(near&&state==='play')vib(22);
  spawnPart('flash',x,y,z,0,0,0,d<1200?16:30,6,0.16,SPEED);
  spawnPart('flak',x,y,z,rnd(-1,1)+(windV.x||0)*30,rnd(1,3),0,rnd(10,16),13,rnd(12,18),SPEED);
  if(d<1400){spawnPart('fire',x,y,z,0,0,0,near?10:14,9,.32,SPEED);spawnPart('fire',x+rnd(-2,2),y+rnd(-2,2),z,0,1,0,near?6:9,7,.5,SPEED);
    for(let k=0;k<(near?14:5);k++)spawnPart('spark',x,y,z,rnd(-70,70),rnd(-70,70),rnd(-70,70),1.1,0,rnd(.25,.5),SPEED);}
  if(near)spawnPart('flak',x+rnd(-4,4),y+rnd(-3,3),z+rnd(-4,4),0,1,0,rnd(7,11),9,rnd(3.5,5),SPEED);
  if(near){shake=Math.max(shake,clamp(60/d,0,.5));cgKick(d,0);rutFlak(d);}
  let hitP=false;
  if(real){FLK.nb=(FLK.nb||0)+1;if(FLK.md){let m=1e9;for(const T of fleet)if(T.ok)m=Math.min(m,Math.hypot(x-T.m.position.x,y-T.m.position.y,z-T.m.position.z));FLK.md.push(Math.round(m));}
    for(const T of flkFleet()){
      if(!T.ok)continue;
      const dd=Math.hypot(x-T.m.position.x,y-T.m.position.y,z-T.m.position.z);
      if(dd>=60)continue;
      /* serpihan 88 mm / 3.7 in (kajian AAF: radius maut ~9 m / 30 ft): <9 m kerosakan teruk (sayap, enjin, api),
         9-30 m lubang serpihan sederhana, 30-60 m jarang satu serpihan kecil */
      FLK.nh=(FLK.nh||0)+(dd<30?1:0);const n=dd<9?7:dd<30?Math.ceil((30-dd)/7):(Math.random()<(1-(dd-30)/30)*.12?1:0);
      if(n>0){T.fkm=mt;(FLK.dS||(FLK.dS=new Set())).add(T.m);}
      FLK.in=1;for(let k=0;k<n;k++)if(dd<9||Math.random()<.85){fq.set(rnd(-14,14),rnd(-1.5,1.5),rnd(-8,12)).add(T.m.position);hitFleet(T,fq,dd<9?rnd(4,7):dd<30?rnd(1.5,3):rnd(.8,1.4));if(T===P)hitP=true;}FLK.in=0;if(T===P&&dd<30)ripFlak(x,y,z,dd);
    }
    for(const e of escorts){const de=Math.hypot(x-e.m.position.x,y-e.m.position.y,z-e.m.position.z);if(de<60&&Math.random()<(1-de/60)*0.7)hitEscort(e,{dmg:rnd(1.5,3),pos:e.m.position});}
    if(d<1200&&mt-FLK.msgT>25&&state==='play'){FLK.msgT=mt;show('Flak! Hold her steady!');radio(pickQ(['Hank: Thick flak ahead! Brace yourselves!','Zeke: Look at that sky. Black with flak.','Pilot: Flak ahead. Stay in formation!','Walt: Here it comes. Flak, all around.','Ray: Heavy flak over the zone. Hold your course.'].filter(plnTrue)));}
  }
  if(hitP)radio(`Walt: ${pick(['Flak fragments! Check for damage!','That one rattled the whole airframe!','Close one! Anyone hit?','Flak! Right on top of us!','Feel that? Shrapnel on the skin!'])}`);
  if(d<5000)sndFlak(clamp(160/d,0.04,.9),d);
  if(AC&&!muted&&d<340)for(let k=0;k<(d<160?3:1);k++)setTimeout(()=>noiseBurst(.2,'bandpass',5600,1500,.025+.05*(1-d/340)),70+rnd(0,260));
}

