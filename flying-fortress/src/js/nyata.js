/* ---------- Perincian nyata: tembakan terkena kawan, perlanggaran, bangkai di darat, kiraan payung, kontrail, bekalan elektrik ---------- */
const NY={ffT:-99,ff:0,colT:-99,col:0,colF:0,gT:-99,chT:-99,ctr:0,ch:[],sv:0,el:0,elT:40,elY:0,elP:0,mute:0};
function nyReset(){Object.assign(NY,{ffT:-99,ff:0,colT:-99,col:0,colF:0,gT:-99,chT:-99,ctr:0,ch:[],sv:0,el:0,elT:rnd(20,50),mute:0});WRK.splice(0).forEach(w=>w.g.parent&&w.g.parent.remove(w.g));$('sight').style.opacity='';}
/* bentuk kapal sebenar (bukan kotak): badan, sayap, ekor */
const shipHit=DE?(x,y,z)=>heHit(x,y,z):LBR?(x,y,z)=>{const a=Math.abs(x);return (a<1.25&&y>-1.85&&y<1.45&&z>-10.9&&z<11.3)||(a<16.8&&y>-.1+a*.055&&y<1.15+a*.012&&z>-6.6+a*.11&&z<-1.5)||(Math.abs(a-3.43)<.75&&y>-.35&&y<1.15&&z>-7.3&&z<-2)||(Math.abs(a-7.91)<.75&&y>-.25&&y<1.2&&z>-6.9&&z<-2.5)||(a<4&&y>.85&&y<1.25&&z>6.8&&z<10.5)||(a>3.3&&a<4.15&&y>-.55&&y<3.1&&z>6.4&&z<10.8);}:(x,y,z)=>{const a=Math.abs(x);return (a<1.5&&y>-1.6&&y<1.7&&z>-10.4&&z<12.4)||(a<15.6&&y>-1.2&&y<.9&&z>-5.6+a*.12&&z<1.1-a*.03)||(a<6.6&&y>-.3&&y<1.3&&z>8.6&&z<12.2)||(a<.4&&y>=1&&y<4.6&&z>7.4&&z<12.4);};
const nyShips=()=>wingmen.concat(sqShips);
/* 1. peluru kita sendiri boleh kena kapal kawan */
function ffCheck(b){if(state!=='play')return false;
  for(const T of nyShips()){if(!T.ok||T.state!=='form')continue;const c=T.m.position;if(Math.abs(b.pos.x-c.x)>40||Math.abs(b.pos.y-c.y)>30||Math.abs(b.pos.z-c.z)>40)continue;
    for(let k=1;k<=6;k++){tmp.lerpVectors(b.prev,b.pos,k/6);if(shipHit(tmp.x-c.x,tmp.y-c.y,tmp.z-c.z)){hitFleet(T,tmp.clone(),DE?.8*b.dmg:.55*b.dmg);ffSay(T.sq?null:T);return true;}}}
  for(const e of escorts)if(e.state==='fly'&&segDist2(b.prev,b.pos,e.m.position)<16){hitEscort(e,{dmg:b.dmg*2,pos:b.pos});ffSay(e);return true;}
  return false;}
function ffSay(T){NY.ff++;if(mt-NY.ffT<14)return;NY.ffT=mt;show('CHECK FIRE! FRIENDLY!');vib(60);
  if(T&&T.kind==='escort')radio('Mustang: Watch your fire, big friend! That was me!');else if(T)radio(`${T.name}: Hey! You are hitting us! Check your fire!`);
  setTimeout(()=>{if(state==='play')radio('Pilot: Check your fire! That was one of ours!');},T?2600:200);}
/* gunner AI tak menembak bila kapal kawan ada dalam garisan tembak */
function ffLine(o,t){const dx=t.x-o.x,dy=t.y-o.y,dz=t.z-o.z,l=dx*dx+dy*dy+dz*dz||1;for(const T of [P,...wingmen,...sqShips]){if(!T.isPlayer&&(!T.ok||T.state!=='form'))continue;const c=T.m.position,x=c.x-o.x,y=c.y-o.y,z=c.z-o.z,d2=x*x+y*y+z*z;if(d2<196||d2>l)continue;
    const k=(x*dx+y*dy+z*dz)/l;if(k<=0||k>=1)continue;const ex=x-dx*k,ey=y-dy*k,ez=z-dz*k;if(Math.abs(ey)<3.5&&ex*ex+ez*ez<130)return true;}return false;}
/* juruterbang nampak pengebom di laluannya dan mengelak; yang cedera atau kawalan rosak tak sempat */
const _av=new V3();
function colAvoid(f,dir){if(state!=='play'||(f.dm&&(f.dm.pilot>.45||f.dm.tail>.7)))return;const p=f.m.position,v=f.vel;if(p.lengthSq()>1.6e7)return;const vv=v.lengthSq()||1;let bt=3,b=null;
  for(const T of flkFleet()){if(!T.ok)continue;const c=T.m.position,x=c.x-p.x,y=c.y-p.y,z=c.z-p.z;if(x*x+y*y+z*z>810000)continue;const t=(x*v.x+y*v.y+z*v.z)/vv;if(t<=0||t>=bt)continue;const mx=v.x*t-x,my=v.y*t-y,mz=v.z*t-z;if(Math.abs(mx)>32||Math.abs(my)>17||Math.abs(mz)>32)continue;bt=t;b=[mx,my,mz];}
  if(!b)return;const w=clamp((3-bt)/1.2,.25,1.8);_av.set(b[0]*.35,(b[1]>=0?1:-1)*18,b[2]*.1).normalize();dir.addScaledVector(_av,w).normalize();f.avd=.5;}
/* 2. perlanggaran: pejuang (terbang atau sedang jatuh) dengan pengebom */
const COO={kind:'sq',kills:0,name:''},_cpt=new V3(),_cwg=new V3();
function colStep(dt){if(state!=='play'||NET.role==='client')return;
  for(const f of fighters.slice()){if(f.col||f.net)continue;const p=f.m.position;if(p.lengthSq()>2e7)continue;
    for(const T of flkFleet()){if(!T.ok)continue;const c=T.m.position;if(Math.abs(p.x-c.x)>22||Math.abs(p.y-c.y)>8||Math.abs(p.z-c.z)>22)continue;
      let h=false;_cwg.set(1,0,0).applyQuaternion(f.m.quaternion);for(let k=0;k<3&&!h;k++){_cpt.copy(p).addScaledVector(f.vel||_dv.set(0,0,0),-dt*k/3);for(const s of [0,-3.6,3.6])if(shipHit(_cpt.x+_cwg.x*s-c.x,_cpt.y+_cwg.y*s-c.y,_cpt.z+_cwg.z*s-c.z)){h=true;break;}}
      if(!h)continue;f.col=1;NY.col++;const q=_cpt.clone();hq.copy(q).sub(c);hq.z/=BZ;const lp=hq.clone();
      if(f.state==='fly'){NY.colF=(NY.colF||0)+1;if(f.kind==='escort')downEscort(f,'struct');else killFighter(f,COO,Math.random()<.5?'wing':'struct');}
      explode(q,.9);for(let i=0;i<4;i++)spawnDebris(q,new V3(rnd(-6,6),rnd(-4,4),SPEED*.6),rnd(.6,2.2),.12,rnd(.5,1.4),5);
      if(T.sq)SQ.mute=true;const w=rnd(40,115);damageAt(T,lp,w);if(T.ok&&T.state==='form'&&Math.random()<.5){lp.x+=rnd(-3,3);damageAt(T,lp,w*.6);}SQ.mute=false;
      tlAdd(T.isPlayer?'Collision with a fighter':`Fighter collides with ${T.sq?'a ship in '+T.name:T.name}`);
      if(T.isPlayer){shake=1;bigHit(3);show('COLLISION!');radio('Pilot: Something flew into us! Check the damage!');}else if(mt-NY.colT>20){NY.colT=mt;radio('Walt: Collision! He flew right into one of ours!');}
      break;}}}
/* 3. bangkai sampai ke darat: letupan, asap yang kekal bergerak bersama tanah; laut = cincin putih */
const WRK=[];
const wrkLand=()=>{if(!rpts.length)return true;const q=nvAt();return LAND.some(pl=>pip(q.x,q.y,pl));};
function wrkHit(p,k,ours){if(state!=='play')return;const land=wrkLand(),g=new THREE.Group(),vis=(weather==='fog'?.15:weather==='over'?.35:weather==='haze'?.7:1),L=[];WORLD.updateMatrixWorld(true);_cpt.copy(p);WORLD.worldToLocal(_cpt);g.position.set(_cpt.x,ground.position.y+2,_cpt.z);WORLD.add(g);
  const S=(c,add)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:c,transparent:true,opacity:0,depthWrite:false,fog:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.renderOrder=-5;g.add(s);return s;};
  if(land)for(let i=0;i<5;i++)L.push(S(i<2?0x1d1a17:i<3?0x35312d:0x57534e));else for(let i=0;i<2;i++)L.push(S(0xe8f0f2));
  WRK.push({g,L,f:land?S(0xffb060,true):null,t:0,k,land,vis,wx:(windV&&windV.x||0),wz:(windV&&windV.y||0)});if(WRK.length>8){const w=WRK.shift();WORLD.remove(w.g);}
  if(mt-NY.gT>38&&Math.random()<(ours?.9:.45)&&vis>.3){NY.gT=mt;const W=SQW.low;setTimeout(()=>{if(state==='play')radio(!land?`${W}: He went into the sea. Just a white ring left.`:ours?`${W}: One of ours just hit the ground. I can see the smoke.`:`${W}: He hit the ground. Big fire down there.`);},1200);}}
function wrkStep(dt){for(let i=WRK.length-1;i>=0;i--){const w=WRK[i];w.t+=dt;w.g.position.z+=(GROT.on?0:SPEED)*dt;w.g.position.y=ground.position.y+2;const t=w.t,k=w.k;
    if(w.land){const grow=Math.min(1,t/26);w.L.forEach((s,j)=>{const u=(j+.6)/5,h=u*520*k*grow,z=(58+175*u*grow)*k;s.position.set(w.wx*h*.7+Math.sin(j*2.1+t*.1)*9,20*k+h,w.wz*h*.7);s.scale.set(z,z,1);s.material.opacity=w.vis*(.82-.5*u)*Math.min(1,t/(1+j*2.2));});
      const fl=t<1.2?1+(1-t/1.2)*2.4:.75+.25*Math.sin(t*9+i);w.f.position.set(0,14,0);w.f.scale.set(95*k*fl,75*k*fl,1);w.f.material.opacity=Math.min(1,w.vis*(t<1.2?1:weather==='night'?1:.75))*clamp((150-t)/60,0,1);}
    else w.L.forEach((s,j)=>{const z=(40+Math.min(120,t*(j?14:9)))*k;s.position.set(0,4+j,0);s.scale.set(z,z*.45,1);s.material.opacity=w.vis*(j?.35:.75)*clamp(1-t/(j?34:16),0,1);});
    if(w.g.position.z>8000||(!w.land&&t>36)||state!=='play'){WORLD.remove(w.g);w.g.children.forEach(s=>s.material.dispose());WRK.splice(i,1);}}}
/* 4. payung terjun: kira, tanda, dan nasib setiap krew */
const NUMW=['no','one','two','three','four','five','six','seven','eight','nine','ten'];
function chuteLog(T,ch){if(NET.role==='client')return;NY.ch.push({n:T.sq?`${SQ.nm[T.q]||'another'} squadron`:T.name,ch,w:sgWhere()});
  if(!T.sq||ch<1||mt-NY.chT<16||(T.sq&&T.m.position.length()>1500))return;NY.chT=mt;setTimeout(()=>{if(state!=='play')return;radio(`Walt: I count ${NUMW[ch]} chute${ch>1?'s':''}.`);if(Math.random()<.6)setTimeout(()=>{if(state==='play')radio('Pilot: Mark their position on the chart.');},3400);},5200);}
function chuteHTML(){if(!NY.ch.length)return'';const size=DE?5:10,F={back:'back in friendly hands',rescued:'rescued at sea',lost:'lost at sea',interned:'interned',kia:'killed',evade:DE?'captured':'evaded',pow:'captured'};
  if(!NY.chR)NY.chR=NY.ch;const G=new Map();NY.ch.forEach(c=>{const g=G.get(c.n)||{s:0,ch:0,r:{}};g.s++;g.ch+=c.ch;if(!c.r){c.r=[];for(let i=0;i<c.ch;i++){let f=sgFate(c.w);if(f==='lost'&&c.rep!==undefined&&Math.abs(c.rep-c.ch)<=1){f=sgFate(c.w);if(f!=='lost')NY.sv=(NY.sv||0)+1;}c.r.push(F[f]);}}c.r.forEach(x=>g.r[x]=(g.r[x]||0)+1);G.set(c.n,g);});
  return `<details style="text-align:left;font-size:11.5px;margin-top:8px"><summary>${DE?'MISSING CREWS (Vermisste)':'MISSING CREWS'}</summary>${[...G].map(([n,g])=>`<div style="margin:3px 0"><b>${n[0].toUpperCase()+n.slice(1)}</b>${g.s>1?` (${g.s} ships)`:''}: ${g.ch} of ${g.s*size} got out${g.ch?'. '+Object.entries(g.r).map(([k,v])=>v+' '+k).join(', '):''}.</div>`).join('')}</details>`;}
/* 5. kontrail tebal: formasi nampak dari jauh; mendung menyembunyikan */
const cvK=()=>.8+.32*ctrF();
function ctrSay(){if(JV||NY.ctr||state!=='play'||rstate!=='in'||rs<routeL*.05||AL<5000)return;NY.ctr=1;const c=ctrF();if(Math.random()<.6){if(c>.9)radio('Pilot: We are pulling heavy contrails. They can see us for miles.');else if(c<.4&&weather!=='night')radio('Pilot: Good cloud today. They will have trouble finding us.');}}
/* 6. bekalan elektrik: B-17 turret berkuasa (atas, bola, dagu) kena diputar tangan; He 111 interkom terputus */
const ELP=new Set([0,1,5]);
function elHit(dmg){if(NY.el>0||mt<NY.elT||state!=='play')return;const gen=DE?0:P.e.filter(v=>v<=0).length;if(Math.random()<.025*Math.min(3,dmg)+.03*gen)elOut();}
function elOut(){NY.el=NY.elD=DE?rnd(6,10):rnd(10,18);NY.elT=mt+rnd(80,140);NY.elY=userYaw;NY.elP=userPitch;tlAdd(DE?'Intercom cable cut':'Electrical failure, turrets on hand crank');
  if(DE){show('INTERCOM OUT');NY.mute=NY.el;if(Math.random()<.5)gjStart();}else{if(Math.random()<.5)bbJam();show('TURRET POWER OUT');radio('Hank: Turret power is out! I am cranking her by hand!');}}
function elStep(dt){const s=$('sight');if(!(NY.el>0))return;NY.el-=dt;const t=NY.elD-NY.el;
  if(!DE&&ELP.has(cur)&&!ckOn&&!ext&&!RUT.on){const r=.42*dt;let dy=userYaw-NY.elY;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;if(NY.elC===cur){userYaw=NY.elY+clamp(dy,-r,r);userPitch=NY.elP+clamp(userPitch-NY.elP,-r,r);}
    s.style.opacity=t<1.6||NY.el<1?(Math.random()<.5?.1:.8):.16;}else s.style.opacity='';
  NY.elC=cur;NY.elY=userYaw;NY.elP=userPitch;NY.mute=DE?NY.el:0;
  if(NY.el<=0||state!=='play'){NY.el=0;NY.mute=0;s.style.opacity='';if(state==='play')radio(DE?'Dan: The intercom was dead. It is back now.':'Dan: Power is back. Turrets are running.');}}
/* kelongsong berselerak di lantai waist, ikut bilangan tembakan */
let csgM=null;function csgStep(){const G=bomber.userData.gunGrp;if(!G)return;if(!csgM){csgM=new THREE.InstancedMesh(new THREE.CylinderGeometry(.011,.013,.1,6),brassMat,110);csgM.count=0;csgM.frustumCulled=false;const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),S=new V3(1,1,1);
    for(let i=0;i<110;i++){E.set(Math.PI/2+rnd(-.2,.2),rnd(0,6.28),0);Q.setFromEuler(E);M.compose(new V3(rnd(-.42,.42),(DE?-.86:-1.0)+rnd(0,.04),DE?rnd(-1.6,.4):rnd(1.2,4)),Q,S);csgM.setMatrixAt(i,M);}G.add(csgM);}
  csgM.count=Math.min(110,(stats.shots/6)|0);csgM.visible=csgM.count>0&&(photo||!FPV);}
function nyStep(dt){colStep(dt);wrkStep(dt);elStep(dt);ctrSay();csgStep();}
