/* ---------- Pelakon pangkalan: kawan berlepas dan mendarat bersama kita (bingkai airfield, dirawak setiap misi) ----------
   Takeoff: 1-3 kapal berlepas dahulu (selang ~30 s: satu sedang roll, satu sudah naik), selebihnya menunggu di
   tempat menunggu tepi landasan, taxi masuk landasan selepas kita, kemudian roll dan naik.
   Landing: kapal rosak tembak flare merah dan mendarat dahulu, yang lain ikut giliran dengan jarak ~15-18 s di laluan
   luncur yang sama; yang belum giliran berlegar dalam circuit di atas padang (bank). Selepas berhenti: belok ke taxiway. */
const CAST={on:false,L:[],t:0};const _kq=new THREE.Quaternion(),_kv=new THREE.Vector3(),_kx=new THREE.Vector3(1,0,0),_ky=new THREE.Vector3(0,1,0),_kq2=new THREE.Quaternion();
function castGear(w,on){let g=w.m.userData.castG;if(!g&&on&&AFX.gear){g=new THREE.Mesh(AFX.gear.geometry,AFX.gear.material);w.m.add(g);w.m.userData.castG=g;}if(g)g.visible=!!on;}
function castPut(w,x,y,z,yaw,att,bank){const m=w.m;if(m.parent!==airfield)airfield.add(m);
  _kq.setFromAxisAngle(_ky,yaw);_kq2.setFromAxisAngle(_kx,att);_kq.multiply(_kq2);if(bank){_kq2.setFromAxisAngle(new THREE.Vector3(0,0,1),bank);_kq.multiply(_kq2);}
  _kv.copy(WPIV);const off=_kv.clone().sub(_kv.clone().applyQuaternion(_kq));m.position.set(x+off.x,y+off.y,z+off.z);m.quaternion.copy(_kq);}
function castHome(){for(const w of wingmen){if(w.m.parent===airfield)scene.attach(w.m);w.m.rotation.set(0,0,0);castGear(w,false);w.cst=null;}CAST.on=false;CAST.L.length=0;}
function castDust(w,v){if(state!=='takeoff'&&state!=='landing')return;if(v<8||Math.random()>v/60)return;const p=w.m.getWorldPosition(_kv);
  spawnPart('smoke',p.x+rnd(-4,4),p.y-2.6,p.z+rnd(2,8),rnd(-1,1),rnd(.3,1.4),rnd(1,3),DE?5:3.2,DE?10:6,DE?2.6:1.4,state==='takeoff'?tkV:landV);}
/* ---- takeoff ---- */
function castTakeoff(){castHome();const W=wingmen.filter(w=>w.ok);if(!W.length)return;CAST.on=true;CAST.t=0;
  const pos=mis&&mis.pos||'tail',nA=Math.min(W.length,pos==='lead'?(Math.random()<.7?0:1):pos==='second'?1+(Math.random()<.4?1:0):2+(Math.random()<.35?1:0));
  const order=W.slice().sort(()=>Math.random()-.5);
  order.forEach((w,i)=>{const z0=-airfield.position.z;   // kedudukan kita dalam bingkai airfield
    if(i<nA){const k=nA-1-i;   // k=0 paling dekat (sedang roll), k=1 sudah naik
      w.cst=k===0?{ph:'roll',x:rnd(-1,1),z:z0-rnd(480,620),v:rnd(34,44),y:0,yaw:0}:{ph:'air',x:rnd(-30,30),z:z0-rnd(1700,2300),v:66,y:rnd(35,70),yaw:rnd(-.05,.05)};}
    else{const j=i-nA;w.cst={ph:'wait',x:-34-rnd(0,4),z:z0+52+j*rnd(34,42),v:0,y:0,yaw:-Math.PI/2+rnd(-.15,.15),go:rnd(3,6)+j*rnd(24,32),j};}
    castGear(w,w.cst.ph!=='air');w.m.visible=true;});
  CAST.L=order;}
function castTakeStep(dt){if(!CAST.on)return;CAST.t+=dt;if(tkPh!=='runup')CAST.rt=(CAST.rt||0)+dt;
  for(const w of CAST.L){const c=w.cst;if(!c)continue;
    if(c.ph==='roll'){c.v=Math.min(72,c.v+2.6*dt);c.z-=c.v*dt;if(c.v>TK_ROT){c.y+=Math.min(9,(c.v-TK_ROT)*.55)*dt;if(c.y>8)castGear(w,false);}if(c.y>2)c.ph=c.y>40?'air':'roll';castDust(w,c.v);}
    else if(c.ph==='air'){c.v=Math.min(78,c.v+1.2*dt);c.z-=c.v*dt;c.y+=4.2*dt;c.yaw+=(-.25-c.yaw)*dt*.05;}
    else if(c.ph==='wait'){if(tkPh!=='runup'&&(CAST.rt||0)>c.go){c.ph='taxi';c.tt=0;c.sx=c.x;c.sz=c.z;}}
    else if(c.ph==='taxi'){c.tt+=dt;const u=Math.min(1,c.tt/11),e=u*u*(3-2*u);c.x=c.sx+(0-c.sx)*e;c.z=c.sz-14*Math.sin(e*1.5708);c.yaw=-Math.PI/2*(1-e);c.v=3;
      if(u>=1){c.ph='hold';c.ht=rnd(2,5);c.v=0;}}
    else if(c.ph==='hold'){c.ht-=dt;if(c.ht<=0){c.ph='roll';c.v=0;}}
    const att=c.ph==='air'?.07:tkAtt(c.v);castPut(w,c.x,3.4+c.y,c.z,c.yaw,att,c.ph==='air'?c.yaw*-.6:0);
    if(c.ph==='air'&&c.z<-airfield.position.z-4500)w.m.visible=false;}}
/* ---- landing ---- */
function ldProf(tau){   // laluan yang sama dengan kita: z dalam bingkai airfield, ketinggian, laju
  const Z0=67*TA-280;
  if(tau<0)return{z:Z0-67*tau,y:101.6+(-tau)*3.3,v:67,ph:'app'};
  if(tau<TA)return{z:Z0-67*tau,y:3.4+101.6*Math.pow(1-tau/TA,1.35)-3.4,v:67,ph:'app'};
  const u=tau-TA,us=Math.min(u,67/6),v=Math.max(0,67-6*u);return{z:-280-(67*us-3*us*us),y:0,v,ph:v>0?'roll':'stop',u};}
function castLanding(){castHome();const W=wingmen.filter(w=>w.ok);if(!W.length)return;CAST.on=true;CAST.t=0;
  const dmg=w=>w.hp<55||(w.e&&w.e.some(v=>v<=0))||(w.fire&&w.fire.some(Boolean));
  const meD=afDamaged();const bad=W.filter(dmg),good=W.filter(w=>!dmg(w)).sort(()=>Math.random()-.5);
  /* giliran: yang rosak dahulu (kecuali kita yang paling teruk), kemudian ikut rawak; kita di tengah-tengah */
  const pos=mis&&mis.pos||'tail',myIdx=meD?0:Math.min(good.length,pos==='lead'?0:pos==='second'?1:Math.min(2,good.length));
  const seq=[...bad,...good.slice(0,myIdx),'ME',...good.slice(myIdx)];if(meD){seq.splice(seq.indexOf('ME'),1);seq.unshift('ME');}
  const me=seq.indexOf('ME');let off=0;const gap=()=>rnd(15,19);
  const ahead=[];for(let i=me-1;i>=0;i--){off+=gap();ahead.push([seq[i],off]);}
  off=0;const behind=[];for(let i=me+1;i<seq.length;i++){off-=gap();behind.push([seq[i],off]);}
  [...ahead,...behind].forEach(([w,d])=>{if(d>-40){w.cst={mode:'fin',d,fl:dmg(w)&&d>0?0:-1};castGear(w,true);}
    else{w.cst={mode:'circ',d,a:rnd(0,6.283),R:rnd(600,760),y:rnd(280,420),cx:-rnd(550,750),cz:-rnd(700,1100)};castGear(w,false);}w.m.visible=true;});
  CAST.L=[...ahead,...behind].map(x=>x[0]);}
function castLandStep(dt){if(!CAST.on)return;const tauMe=landPh==='approach'?landT:landPh==='rollout'||landPh==='stop'?TA+landT+(landPh==='stop'?11:0):0;
  for(const w of CAST.L){const c=w.cst;if(!c)continue;
    if(c.mode==='fin'){const p=ldProf(tauMe+c.d);let x=0,z=p.z,yaw=0;
      if(p.ph==='stop'){c.st=(c.st||0)+dt;const e=Math.min(1,c.st/9);x=44*e*e*(3-2*e);yaw=-1.2*Math.sin(e*3.1416)*.9;z=p.z-c.st*4;c.vv=4;}
      const att=p.ph==='app'?.035:tkAtt(p.ph==='stop'?0:p.v);castPut(w,x,3.4+p.y,z,yaw,att,0);
      if(p.ph==='roll'){castDust(w,p.v);if(!c.td){c.td=1;for(let i=0;i<6;i++){const q=w.m.getWorldPosition(_kv);spawnPart('smoke',q.x+rnd(-5,5),q.y-2.6,q.z,rnd(-2,2),rnd(.5,2),0,5,11,1.6,landV);}}}
      if(c.fl===0&&p.ph==='app'&&p.z<Z0f()-200){c.fl=1;castFlare(w);}}
    else{c.a+=dt*75/c.R;const x=c.cx+Math.cos(c.a)*c.R,z=c.cz+Math.sin(c.a)*c.R;castPut(w,x,c.y,z,Math.atan2(Math.sin(c.a),-Math.cos(c.a)),.02,-.42);}}}
const Z0f=()=>67*TA-280;
function castFlare(w){const q=w.m.getWorldPosition(new THREE.Vector3());for(let k=0;k<2;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xff2a1a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));s.scale.set(5,5,1);s.position.copy(q).add(new THREE.Vector3(-1,2,-6));scene.add(s);AFX.flares.push({s,v:new THREE.Vector3(rnd(-3,-1)-k*2,rnd(20,26),rnd(2,6)),t:0});}
}
