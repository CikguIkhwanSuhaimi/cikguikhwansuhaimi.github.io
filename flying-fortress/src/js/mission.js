/* ---------- pemain ---------- */
let firing=false,fireTimer=0,heat=0,over=false,gunSide=0;
const ROF=DE?16.5:13,HEAT_SHOT=1/(ROF*5);   /* MG 15: ~1000 butir/min, satu laras */
/* oksigen, suhu, sut berpemanas: prosedur sebenar B-17 di atas 10,000 ft */
let o2T=60,hyp=0,o2Busy=0,suitOff=0;
function oat(){return Math.round((JV?28:15)-6.5*Math.max(0,AL)/1000+(weather==='night'?-5:weather==='dawn'?-3:0));}
function o2Step(dt){
  if(state!=='play'||NET.role==='client'){hyp=0;return;}
  if(AL>3050){o2T-=dt;if(o2T<=0&&!o2Busy&&!smCall(dt)){o2T=rnd(95,150);o2Check();}}
  const cold=clamp((-oat()-20)/25,0,1);
  if(hyp>0){hyp=Math.min(1,hyp+dt*.028);if(hyp>=1){hyp=0;$('o2btn').style.display='none';$('fade').style.opacity=1;setTimeout(()=>{$('fade').style.opacity=0;},2600);radio('Walt: Gunner is out cold! His hose is iced up. Plugging him into a walk-around bottle!');setTimeout(()=>radio('You: ...I am okay. I am okay. Thanks, Walt.'),3200);}}
  else if(AL>4200&&!TRN.on&&Math.random()<dt*.0011*(.4+cold)){hyp=.05;$('o2btn').style.display='block';radio(pick(['You: Mask feels... funny. Can not get my breath.','You: Something is wrong with my oxygen...']));}
  if(!suitOff&&!JV&&!TRN.on&&AL>4200&&Math.random()<dt*.00025*(.5+cold)){suitOff=rnd(50,80);radio("You: My heated suit just died. It is freezing back here.");}
  if(suitOff>0){suitOff-=dt;if(suitOff<=0){suitOff=0;radio(pick(['Dan: Found the bad plug on your suit. Try it now.','Dan: Swapped your suit lead. You should feel it warming up.']));}}
  {const v=$('view');const f=hyp>0?`brightness(${(1-hyp*.55).toFixed(2)}) saturate(${(1-hyp*.7).toFixed(2)}) blur(${(hyp*1.6).toFixed(1)}px)`:'';if(v.style.filter!==f)v.style.filter=f;}
}
function o2Check(){o2Busy=1;radio('Pilot: Oxygen check. Call in.');let t=1300;const miss=RWT.ov;
  CREW.forEach((g,i)=>{if(i===cur||g.sub&&Math.random()<.2){}const ok=i!==miss;setTimeout(()=>{if(state!=='play'||g.off)return;if(i===cur){radio(`You: ${TNE[i]}, oxygen okay.`);return;}
    if(ok)radio(`${g.name}: ${TNE[i]}, ${pick(['oxygen okay.','okay.','oxygen fine.','check.'])}`);
    else{radio(`Pilot: ${g.name}, check in! ${g.name}!`);if(RWT.ov===i){smFound(false);return;}g.ox=14;setTimeout(()=>{if(state==='play')radio(`Walt: ${g.name} passed out, his mask is frozen solid. Breaking the ice off now.`);},2600);setTimeout(()=>{if(state==='play'){g.ox=0;radio(`${g.name}: ...what happened? I am back. I am back.`);}},12000);}},t);t+=900;});
  setTimeout(()=>{o2Busy=0;},t+500);}
function playerShoot(){
  if(RUT.on&&RUT.tk&&!ext){hfShoot();return;}
  if(REAL.on&&!RUT.on&&!ext&&!walk&&!ckOn){realShoot();return;}
  if(ext||walk||ckOn||RUT.on)return;
  {const n=performance.now();if(n-vibT>95){vibT=n;vib(9);}}
  const side=single?1:((gunSide^=1)?1:-1);
  tmp.set(single?MZ.x1:side*MZ.xd,MZ.y,MZ.z-.1);camera.localToWorld(tmp);
  tmp2.set(0,0,-1).applyQuaternion(camera.quaternion);
  tmp2.x+=rnd(-1,1)*0.004*(1+2*hurtY);tmp2.y+=rnd(-1,1)*0.004*(1+2*hurtY);tmp2.normalize();
  spawnBullet(NET.role==='client'?'cp':'p',tmp,tmp2,720,1.25,1,YOU);{const pg=CREW[cur];if(pg){pg.jl=.09;pg.aimV=pg.aimV||new V3();pg.aimV.copy(tmp2);pg.aimT=.5;}}
  flashes[side>0?1:0].visible=true;flashT=0.045;
  rec[side>0?1:0]=1;
  tmp3.set(single?.08:side*.3*fovK,MZ.y-.05,-0.95);camera.localToWorld(tmp3);spawnPart('spark',tmp3.x,tmp3.y,tmp3.z,side*1.4+rnd(-.4,.4),rnd(-1.6,-.6),rnd(-.4,.4),0.07,0,0.5,0);
  ejectCasing(single?.06:side*.3*fovK,MZ.y+.04);
  stats.shots++;sndShot();shake=Math.max(shake,0.16);
}

/* ---------- pendaratan ---------- */
const gMat=new THREE.MeshLambertMaterial({color:0x2a2c28}),tireMat=new THREE.MeshLambertMaterial({color:0x151515});
function makeGear(){
  const g=new THREE.Group();
  [-3.4,3.4].forEach(x=>{
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1.9,8),gMat);st.position.set(x,-1.45,-1.0);g.add(st);
    const wh=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.55,14).rotateZ(Math.PI/2),tireMat);wh.position.set(x,-2.5,-1.0);g.add(wh);
  });
  const ts=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,2.6,6),gMat);ts.position.set(0,-1.9,11.3);g.add(ts);
  const tw=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.25,10).rotateZ(Math.PI/2),tireMat);tw.position.set(0,-3.05,11.3);g.add(tw);
  return g;
}
const gearGroup=makeGear();gearGroup.visible=false;bomber.add(gearGroup);
const airfield=new THREE.Group();airfield.visible=false;scene.add(airfield);
/* sikap pesawat di darat: B-17 taildragger. Dunia (WORLD + airfield) dicondongkan pada roda utama supaya roda ekor cecah tanah */
const TILT=new THREE.Group();scene.add(TILT);TILT.add(WORLD);TILT.add(airfield);
let TAIL0=.126;const WPIV=new THREE.Vector3(0,-3.125,-5.45),_tq=new THREE.Quaternion(),_tv=new THREE.Vector3(),_tx=new THREE.Vector3(1,0,0);let tiltA=0;
/* tinggi asal kapal di atas tanah: tayar betul-betul mencecah permukaan (landasan y .12), ikut model yang dimuat. Dahulu tetap 3.4 dan semua kapal terapung 0.2-0.6 m */
const AGH=()=>GLB.on||HE.on?.115-WPIV.y:3.4,BLH=()=>DE?1.78:2.17;
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const _tz=new THREE.Vector3(0,0,1),_tyv=new THREE.Vector3(0,1,0),_tq2=new THREE.Quaternion();
function setTilt(th,bank,yaw){if(!GLB.on&&!HE.on)th=0;tiltA=th;_tq.setFromAxisAngle(_tx,-th);if(yaw){_tq2.setFromAxisAngle(_tyv,-yaw);_tq.multiply(_tq2);}if(bank){_tq2.setFromAxisAngle(_tz,-bank);_tq.premultiply(_tq2);}TILT.quaternion.copy(_tq);_tv.copy(WPIV).applyQuaternion(_tq);TILT.position.copy(WPIV).sub(_tv);}
const tkAtt=v=>TAIL0*(1-sstep(24,38,v))+.06*sstep(48,TK_ROT+4,v);const rwLights=[];
(function(){
  const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d');
  g.fillStyle='#3b3d3f';g.fillRect(0,0,64,256);g.fillStyle='rgba(255,255,255,.85)';g.fillRect(30,20,4,110);g.fillRect(2,0,2,256);g.fillRect(60,0,2,256);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,18);
  const pm=o=>Object.assign(o,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const mk=(w,l,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(pm({color:col})));m.position.set(x,y,z);airfield.add(m);return m;};
  const rw=new THREE.Mesh(new THREE.PlaneGeometry(45,1800).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(pm({map:t})));rw.position.set(0,0.12,-900);airfield.add(rw);
  mk(220,320,0x4a4c4e,-170,0.1,-760);mk(18,500,0x4a4c4e,-60,0.1,-760);
  for(let i=0;i<9;i++)mk(1.6,22,0xe8e8e8,-17+i*4.3,0.14,-14);
  const hm=new THREE.MeshLambertMaterial({color:0x7d7f6a}),rm=new THREE.MeshLambertMaterial({color:0x58594a});
  [[-250,-600],[-250,-820],[-250,-1040],[230,-700]].forEach(a=>{const h=new THREE.Mesh(new THREE.BoxGeometry(60,18,90),hm);h.position.set(a[0],9,a[1]);airfield.add(h);const r=new THREE.Mesh(new THREE.BoxGeometry(62,2,92),rm);r.position.set(a[0],19,a[1]);airfield.add(r);});
  for(let i=0;i<36;i++)[-24,24].forEach(x=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:i<4?0xff5a3c:0xfff0b0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));sp.scale.set(5,5,1);sp.position.set(x,0.8,-8-i*50);sp.visible=false;airfield.add(sp);rwLights.push(sp);});
  const tw=new THREE.Mesh(new THREE.BoxGeometry(7,26,7),hm);tw.position.set(70,13,-820);airfield.add(tw);
  const tcb=new THREE.Mesh(new THREE.BoxGeometry(10,5,10),new THREE.MeshLambertMaterial({color:0x9ccbe0}));tcb.position.set(70,28,-820);airfield.add(tcb);
  [[-175,-640,.2],[-175,-760,-.15],[-175,-880,.1]].forEach(a=>{const m=new THREE.Mesh(B17GEO,B17MAT);m.scale.z=BZ;m.position.set(a[0],3.4,a[1]);m.rotation.y=a[2];m.add(makeGear());airfield.add(m);});
})();
const TA=34;
let landPh='',landT=0,landV=67,landGear=true,landQ='lembut',landMsg=0,bounce=0,landSpT=0;
/* ---- berlepas dan berkumpul (berskrip: urutan; dinamik: enjin, cuaca, wingman lambat/abort) ---- */
let tkTx=null,tkPh='',tkT=0,tkV=0,tkMsg=0,tkLead=null,climbV=0,formT=0;
const TK_ROT=52;
let endSlotV=-1;
function startTakeoff(){
  fleet.forEach(T=>{T.cut=false;T.cutE=null;});
  tlAdd('Takeoff'+(JV?'':mis&&mis.slot?` (${mis.slot} squadron, ${({lead:'lead element',second:'second element',tail:'tail-end'})[mis.pos]||''})`:''));
  state='takeoff';tkPh='runup';tkT=0;tkV=0;tkMsg=0;firing=false;climbV=0;
  $('fire').style.display='none';$('sight').style.display='none';$('heatw').style.display='none';$('tkskip').textContent='SKIP TAKEOFF';$('tkskip').style.display='';
  flakRate=0;AL=0;P.v=0;SPEED=0;CLG=1;clouds.forEach(c=>placeCloud(c,false));
  wingmen.forEach(w=>{w.m.visible=false;});fars.forEach(f=>{f.m.visible=false;});
  gearGroup.visible=true;airfield.visible=true;useCruiseGround(false);groundTex.repeat.set(62.5,62.5);groundTile=960;
  ground.position.y=-AGH();airfield.position.set(0,-AGH(),TK0);tkLead=null;tkTx=null;AFX.rsv=tkPlan();afSetup('take');
  if(TQ.me>=0){const q=tkMe(),p=tkPose(q);tkTx={T:q.T,si:q.si,q};
    tkPh='park';GROT.on=true;GROT.ox=groundTex.offset.x;GROT.oy=groundTex.offset.y;GROT.x0=GROT.x=p.x;GROT.z0=GROT.z=p.z;
    airfield.position.set(-p.x,-AGH(),-p.z);setTilt(TAIL0,0,p.psi);afCrewTo(q.si);tkParkStage(AFX.slots[q.si],p.psi);}
  castTakeoff();
  setTurret(0,false);userPitch=-3*D;userYaw=0;$('fade').style.opacity=0;$('frost').style.opacity=0;
}
function updateTakeoff(dt){
  tkT+=dt;P.cutE=tkPh==='park'?[0,1,2,3].map(i=>tkT<2.6+(DE?i>>1:i)*1.4):null;const pw=P.e.reduce((a,v)=>a+Math.min(100,Math.max(0,v)),0)/400;
  const say=(n,t,m)=>{if(tkMsg<n&&tkT>t){tkMsg=n;radio(m);}};
  if(tkPh==='park'||tkPh==='taxi'){
    shake=Math.max(shake,tkPh==='taxi'&&tkV>.5?.035:.015);const Q=tkTx.q;
    if(tkPh==='park'){
      say(1,.8,'Pilot: Crew chief says the bombs are loaded and the pins are in.');
      say(2,3,DE?'Pilot: Starting engines. Left, right.':'Pilot: Starting engines. One, two, three, four.');
      if(tkT>17){tkPh='taxi';tkT=0;tkMsg=0;tkTx.ts=0;Q.t0=0;AFX.mv.forEach(o=>{if(o.m===AFX.mvT&&o.v0===undefined)o.v=4.2;});
        radio(DE?'Control: Anton, Control. Taxi to the runway and hold.':'Control: Fortress 1, Control. Taxi to the runway and hold.');setTimeout(()=>{if(state==='takeoff'&&tkPh==='taxi')radio('Pilot: Chocks away. Rolling.');},2600);}
    }else{
      tkTx.ts+=dt;const q=tkPose(Q);tkV=q.v;P.v=q.v;
      airfield.position.set(-q.x,-AGH(),-q.z);GROT.x=q.x;GROT.z=q.z;setTilt(TAIL0*(1-sstep(24,36,q.v)),0,q.psi);
      if(Q.st==='line'){tkPh='runup';tkT=0;tkV=0;P.v=0;tkMsg=0;GROT.on=false;airfield.position.set(0,-AGH(),TK0);setTilt(tkAtt(0));}
    }
    castTakeStep(dt);return;}
  castTakeStep(dt);
  if(tkLead&&tkLead.tk){const L=tkLead.tk;L.v=Math.min(72,L.v+2.4*dt);L.z+=(tkV-L.v)*dt;if(L.v>TK_ROT)L.y+=Math.min(9,(L.v-TK_ROT)*.6)*dt;
    if(tkLead.m.parent!==TILT)TILT.add(tkLead.m);
    tkLead.m.position.set(-2,L.y-(ground.position.y+AGH()),L.z);tkLead.m.rotation.set(GLB.on||HE.on?tkAtt(L.v):(L.v>TK_ROT?.06:0),0,0);
    if(L.z<-2600)tkLead.m.visible=false;}
  if(tkPh==='runup'){
    shake=Math.max(shake,.08);
    say(1,.4,'Control: Fortress 1, Control. You are cleared for takeoff, runway two-seven.');
    say(2,3,'Pilot: Cleared for takeoff. Brakes set, running them up.');
    if(tkMsg<3&&tkT>5.5){tkMsg=3;const bad=P.e.findIndex(v=>v<50);if(bad>=0)radio(`Pilot: ${ENGN(bad)} is running rough. She will have to do.`);}
    if(tkT>7){tkPh='roll';tkT=0;tkMsg=0;radio('Pilot: Brakes off. Here we go.');}
  }else if(tkPh==='roll'){
    tkV+=3.2*(.35+.65*pw)*dt*(1+Math.max(0,-windV.x)*.3);
    const bump=Math.abs(Math.sin(tkT*9))*.05*Math.min(1,tkV/30);
    ground.position.y=-(AGH()+bump);airfield.position.set(0,-(AGH()+bump),airfield.position.z+tkV*dt);
    shake=Math.max(shake,.05+tkV/500);
    if(tkMsg<1&&tkV>27){tkMsg=1;radio('Pilot: Sixty.');}
    if(tkMsg<2&&tkV>37){tkMsg=2;radio('Pilot: Eighty.');}
    if(tkMsg<3&&tkV>46){tkMsg=3;radio('Pilot: One hundred. Coming up.');}
    if(tkV>=TK_ROT){tkPh='climb';tkT=0;tkMsg=0;radio('Pilot: Rotate. We are flying.');}
  }else if(tkPh==='climb'){
    tkV+=(70-tkV)*Math.min(1,dt*.3);
    const alt=AGH()+(3+2.2*pw)*tkT+.18*tkT*tkT;
    ground.position.y=-alt;AL=alt;airfield.position.set(0,-alt,airfield.position.z+tkV*dt);
    if(tkMsg<1&&tkT>3.5){tkMsg=1;gearGroup.visible=false;radio('Pilot: Gear up.');}
    if(tkMsg<2&&tkT>9){tkMsg=2;radio(pick(['Pilot: Climbing out. Heading for the buncher beacon to assemble.','Pilot: Positive climb. Turning for the assembly point.']));}
    if(tkMsg<3&&tkT>13&&(weather==='over'||weather==='fog')){tkMsg=3;radio('Pilot: Into the overcast. Instruments only now.');}
    if(tkT>17){tkPh='fade';tkT=0;$('fade').style.opacity=1;}
  }else if(tkPh==='fade'){if(tkT>1.5)beginForm(false);}
  setTilt(tkPh==='climb'||tkPh==='fade'?.06*Math.max(.6,1-tkT/20):tkAtt(tkV));
}
/* ---- BERKUMPUL (assembly) ---- giliran takeoff menentukan siapa sudah berada di beacon dan siapa masih memanjat.
   Formasi betul-betul berpusing (dunia dipusing, condong ~15 darjah) dan menghala ke laluan tepat bila semua sudah masuk.
   Kapal depan kita: kita yang mengejar dan masuk slot. Kapal belakang: datang satu-satu dari bawah belakang ikut giliran. ---- */
const ASM={on:false,psi:0,T:0,W:.03,msg:0,ord:[],ahead:0,late:null,fl:[],ft:0,me:0};
function asmPlan(){const wx=weather==='over'||weather==='fog'||weather==='night'?1.25:1,ok=wingmen.filter(w=>w.ok);
  let L=typeof TQ!=='undefined'&&TQ.L.length?TQ.L.map(q=>q.w||'ME'):[];if(L.length)L=[...TQ.sp,...L];
  L=L.filter(w=>w==='ME'||w.ok);if(!L.includes('ME'))L=[...ok.slice().sort(()=>Math.random()-.5),'ME'];ok.forEach(w=>{if(!L.includes(w))L.push(w);});
  const me=L.indexOf('ME'),sd=Math.random()<.75?-1:1;ASM.ord=L;ASM.ahead=me;ASM.late=null;ASM.msg=0;ASM.ft=rnd(3,6);
  /* di depan: sudah dalam pusingan, lebih tinggi; mereka satu kumpulan dari pandangan kita */
  const TA0=rnd(34,48)*wx,oA=new V3(sd*rnd(180,380),rnd(90,170),-rnd(480,720));let tm=me?TA0:0;
  L.forEach((w,k)=>{if(w==='ME')return;const sick=w.e&&w.e.some(v=>v<70),pab=sick?.16:.045;
    if(k<me){w.jn={o:oA.clone().add(new V3(rnd(-25,25),rnd(-12,12),rnd(-30,30)-(me-1-k)*18)),T:TA0+rnd(0,4),t:0,ah:1};}
    else{const n=k-me;let T=(20+n*rnd(14,18))*wx*(sick?1.12:1),z=380+n*rnd(270,340);const lt=Math.random()<.1*wx*wx;if(lt){T+=rnd(18,34);z+=rnd(400,700);ASM.late=w;}
      w.jn={o:new V3(-sd*rnd(120,420)*(Math.random()<.75?1:-1),-rnd(130,230)-n*28,z),T,t:0,lt};}
    if(Math.random()<pab)w.jn.ab=w.jn.T*rnd(.3,.75);tm=Math.max(tm,w.jn.T);});
  ASM.T=clamp(tm+rnd(5,9),42,104);ASM.psi=-ASM.W*(ASM.T-7);ASM.on=true;
  /* skuadron lain dalam kumpulan pun masih berkumpul: masing-masing datang dari arah dan masa sendiri */
  const ot=['lead','high','low'].filter(x=>x!==((mis&&mis.slot)||'lead'));
  [0,1].forEach(q=>{const nm=ot[q],up=nm==='lead'?1:nm==='high'?.8:-.9,s2=nm==='low'?-1:nm==='high'?1:(Math.random()<.5?-1:1),a=rnd(-.9,.9),R=rnd(1300,2300),o=[s2*R*Math.cos(a),up*rnd(120,300),nm==='lead'?-Math.abs(R*Math.sin(a))-300:R*Math.sin(a)],T=ASM.T*rnd(.62,1.12);
    for(let i=0;i<6;i++){const f=sqShips[q*6+i];if(!f)continue;const lg=i===5&&Math.random()<.4?rnd(12,30):rnd(0,5);f.jo={o,T:T+lg,t:0,y:0,k:i};}});
}
function asmFlare(o){if(!o)return;for(let k=0;k<2;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0x46ff6a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));s.scale.set(2.4,2.4,1);o.getWorldPosition(s.position);s.position.y+=2.5;s.position.z-=4;scene.add(s);ASM.fl.push({s,v:new V3(rnd(-3,3)+(k?4:-4),rnd(17,22),rnd(16,24)),t:0});}}
function asmFx(dt){for(let i=ASM.fl.length-1;i>=0;i--){const f=ASM.fl[i];f.t+=dt;f.v.y-=9.8*dt*.8;f.v.z+=(38-f.v.z)*dt*.5;f.s.position.addScaledVector(f.v,dt);{const q=2.2+Math.sin(f.t*31)*.35+Math.sin(f.t*47)*.25;f.s.scale.set(q,q,1);}f.s.material.opacity=Math.max(0,1-f.t/6);if(f.t>6||state!=='play'){scene.remove(f.s);f.s.material.dispose();ASM.fl.splice(i,1);}}
  for(const f of sqShips){const j=f.jo;if(!j)continue;j.t+=dt;const k=Math.min(1,j.t/j.T),r=(1-k)*(1-k),y=j.o[1]*r;f.m.position.x+=j.o[0]*r;f.m.position.z+=j.o[2]*r;f.m.position.y+=y-j.y;j.y=y;f.m.rotation.z+=-Math.sign(j.o[0])*.22*Math.sin(Math.PI*Math.min(1,k*1.05))*(k<1?1:0);if(k>=1)f.jo=null;}}
function asmEnd(){ASM.on=false;ASM.psi=0;$('tkskip').style.display='none';}
function beginForm(skip){
  GROT.on=false;castHome();fleet.forEach(T=>{T.cut=false;T.cutE=null;});setTilt(0);if(tkLead&&tkLead.m.parent===TILT)scene.attach(tkLead.m);
  groundTex.repeat.set(16,16);groundTile=3750;useCruiseGround(true);airfield.visible=false;gearGroup.visible=false;fars.forEach(f=>{f.m.visible=true;});
  $('fire').style.display='';$('sight').style.display='';$('heatw').style.display='';$('tkskip').style.display='none';
  if(tkLead){tkLead.tk=null;}tkLead=null;tkPh='';
  P.v=90;SPEED=90;state='play';formT=0;
  frmInit();wingmen.forEach(w=>{w.v=90;w.dtT=0;});placeSquadrons();
  sqShips.forEach(f=>{f.jo=null;});ASM.on=false;ASM.psi=0;
  if(skip){AL=CRZ();climbV=0;rstate='in';wingmen.forEach(w=>{w.jn=null;if(w.ok)w.m.visible=true;});}
  else{AL=tdLow()?CRZ()*.5:2400;climbV=tdLow()?CRZ()/190:6;rstate='form';alWarn=9;asmPlan();wingmen.forEach(w=>{if(w.ok)w.m.visible=true;});
    $('tkskip').textContent='SKIP ASSEMBLY';$('tkskip').style.display='';
    const nb=ASM.ord.length-1-ASM.ahead;
    radio(ASM.ahead===0?pick(['Pilot: Over the buncher beacon. Circling to assemble. Gunners, watch for our ships.','Pilot: Assembly point. The others are climbing up to us. Call them out when you see them.','Pilot: First one up. We circle and wait for the others.']):nb===0&&Math.random()<.6?'Pilot: We are the last ones up. Everyone is waiting on us.':pick(['Pilot: There they are, ahead and above. Cutting inside the turn to catch them.','Pilot: Our lead is already circling. Closing on him, nice and easy.']));
    if(mis&&mis.slot)setTimeout(()=>radio(mis.slot==='low'&&mis.pos==='tail'?'Pilot: We are in the low squadron today. Purple Heart Corner. Keep your eyes peeled.':mis.pos==='tail'?'Pilot: Tail-end Charlie today. They always go for the last ship. Eyes open.':mis.slot==='lead'&&mis.pos==='lead'?'Pilot: We are leading the group today. Everyone is watching us, fly it clean.':'Pilot: High squadron today. Watch out above, they like to dive on us.'),5000);}
  CLG=0;ground.position.y=-AL;clouds.forEach(c=>{placeCloud(c,false);cloudTurn(c);});
  setTurret(NET.role==='host'&&NET.seat>=0?NET.seat:0,false);$('fade').style.opacity=0;$('frost').style.opacity=.9;
  CREW.forEach((g,i)=>setTimeout(()=>{if(state==='play'&&!g.off)radio(`${g.name}: ${TNE[i]}, ${pick(['clear.','eyes open.','ready.','nothing yet.','all quiet.'])}`);},(skip?1500:9000)+i*1000));
}
function formStep(dt){
  formT+=dt;tlMin+=dt*.7;const left0=ASM.T-formT;
  /* pusingan: masuk dan keluar perlahan, tamat tepat pada haluan laluan */
  {const e=Math.min(1,Math.max(0,formT/7),Math.max(0,left0/7));ASM.w=ASM.W*e;ASM.psi=Math.min(0,ASM.psi+ASM.w*dt);ASM.b=Math.atan(90*ASM.W/9.8)*e;}
  const say=(n,t,c,s)=>{if(!(ASM.msg&n)&&formT>t&&c){ASM.msg|=n;if(s)radio(s);}};
  /* ketua tembak flare hijau supaya yang lain nampak */
  const ld=P.sl===0?P:wingmen.find(w=>w.sl===0&&w.ok&&!(w.jn&&w.jn.out))||null,here=ld===P||(ld&&(!ld.jn||ld.jn.ah));
  ASM.ft-=dt;if(ASM.ft<=0&&here&&left0>8){ASM.ft=rnd(11,17);asmFlare(ld.m);say(1,0,true,Math.random()<.75?(ld===P?'Pilot: Green flares. Form up on me.':'Pilot: Green flares ahead. That is our lead.'):'');}
  say(2,20,weather==='over'||weather==='fog','Pilot: Nothing but soup down here. We join up on top.');
  const ah=wingmen.filter(w=>w.jn&&w.jn.ah&&!w.jn.out).length;if(ASM.ahead>0)say(4,8,ah===0,'Pilot: Sliding into our slot. Hold her steady.');
  for(const w of wingmen){if(!w.jn)continue;const j=w.jn;
    if(!j.ah&&!j.hi&&!j.ab&&j.t>j.T*.3){j.hi=1;if(Math.random()<.7)radio(`${w.name}: ${j.lt?'Sorry we are late. Closing up.':pick(['Got your flares in sight. Coming up.','Climbing up to you now. Hold that turn.'])}`);}
    if(j.ab&&j.t>j.ab&&!j.out){j.out=true;w.ok=false;w.abs=true;w.abt=true;let k=w.e.findIndex(v=>v<70);if(k<0)k=DE?(Math.random()<.5?0:2):(Math.random()*4)|0;radio(`${w.name}: Aborting. ${ENGN(k)} is running rough. Returning to base.`);j.o0=j.o.clone().multiplyScalar(Math.pow(1-Math.min(1,j.t/j.T),2));j.t0=j.t;}}
  const left=wingmen.filter(w=>w.jn&&!w.jn.out),one=left.length===1&&!left[0].jn.ah&&left[0].jn.T-left[0].jn.t>9;
  say(8,30,one,'Pilot: Still one missing. We give him one more turn.');
  if(left.length===0&&left0>12){/* semua sudah masuk awal (ada yang berpatah balik): habiskan pusingan lebih cepat */const c=ASM.psi;ASM.T=formT+Math.max(8,-c/ASM.W+3.5);}
  if(formT>=ASM.T){rstate='in';asmEnd();
    const n=wingmen.filter(w=>w.ok).length;
    tlAdd(`Group assembled, ${n+1-left.length} ships`);
    radio(left.length?'Pilot: We cannot wait any longer. He will have to catch up.':n>=4?'Pilot: Group assembled. Departing on course for the coast.':n>0?`Pilot: ${n+1} ships in the box. That will have to do. Departing on course.`:'Pilot: Nobody made it up with us. We go alone.');}
}
function startLanding(){
  state='landing';landPh='fadeout';landT=0;landMsg=0;firing=false;sqSettle();
  $('fade').style.opacity=1;$('fire').style.display='none';$('sight').style.display='none';$('heatw').style.display='none';
  radio(SG.res&&SG.res.kind==='neut'?(SG.res.to==='Turkey'?'Pilot: Turkish field ahead. Gear down. For us the war is over.':SG.res.to==='Switzerland'?'Pilot: Swiss field ahead. Gear down. For us the war is over.':'Pilot: Swedish field ahead. Gear down. We made it, boys.'):rbAway()?'Pilot: Strange field, but it has a runway. Gear down soon.':'Pilot: Field in sight. We are going home.');
  flakRate=0;
}
let landEng=0;
function beginApproach(){landEng=0;
  fighters.slice().forEach(removeFighter);escorts.forEach(e=>scene.remove(e.m));escorts.length=0;
  plnLand();fleet.forEach(T=>{T.cut=false;T.cutE=null;});landT=0;bounce=0;landV=67;landMsg=0;LC.pk=0;LC.hMsg=0;LC.fmT=0;LC.sMsg=0;LC.brk=(plnBrk()&&Math.random()<.45)?rnd(.5,.7):1;LC.brkMsg=0;LC.hyd=(plnBrk()&&(P.hull<45||LB4&&P.e[2]<=0&&P.hull<80)&&Math.random()<.4)?rnd(.75,1.3):0;LC.over=0;LC.cw=clamp((windV&&windV.y||0)*5+rnd(-.05,.05),-.11,.11);
  landGear=P.hull>25&&P.wl>25&&P.wr>25;
  const work=P.e.filter(v=>v>0).length;landQ=!landGear?'perut':(work<=2?'kasar':'lembut');
  wingmen.forEach(w=>{w.m.visible=false;});fars.forEach(f=>{f.m.visible=false;});
  airfield.visible=true;
  useCruiseGround(false);groundTex.repeat.set(62.5,62.5);groundTile=960;
  ground.position.y=-105;airfield.position.set(0,-105,-(67*TA-280));AFX.rsv=null;CLG=1;clouds.forEach(c=>placeCloud(c,false));afSetup("land");castLanding();
  landPh=LC.peel?'peel':'approach';gearGroup.visible=landGear&&!LC.peel;
  if(LC.peel){GROT.on=true;GROT.ox=groundTex.offset.x;GROT.oy=groundTex.offset.y;{const p=lcMe();GROT.x0=GROT.x=p.x;GROT.z0=GROT.z=p.z;}landV=LC.vin;lcApplyMe(0);lcRadio.i=0;$('tkskip').textContent='SKIP TO FINAL';$('tkskip').style.display='';}
  rbArrive();trArrive();
  LC.dusk=(weather==='clear'||weather==='haze')&&Math.random()<.25;if(LC.dusk){applyWeather('dawn');radio('Control: Sun is low, Fortress group. Runway lights are on.');}
  setTurret(2,false);userPitch=-10*D;$('fade').style.opacity=0;$('frost').style.opacity=0;
  bullets.splice(0).forEach(b=>{b.mesh.visible=false;bpool.push(b);});
}
function touchdown(){
  afServe(LC.slotMe);
  tlKm+=0;tlAdd(rbAway()?(landQ==='perut'?'Belly landing at ':'Landed at ')+RB.C.nm+', home was closed':landQ==='lembut'?'Landed':landQ==='kasar'?'Hard landing':'Belly landing');
  const pw=landQ==='perut'?1:landQ==='kasar'?.8:.4;
  shake=Math.max(shake,pw);sndBoom(.25);noiseBurst(.5,'lowpass',500,60,.5*pw);
  radio(landQ==='lembut'?'Pilot: Touchdown. Good landing.':landQ==='kasar'?'Pilot: Hard! Hold on!':'Pilot: Belly landing! Brace!');
  const a=-(landGear?AGH():BLH())+0.5;
  afTouchdown();
  for(let i=0;i<14;i++)spawnPart('smoke',rnd(-6,6),a,rnd(-3,6),rnd(-3,3),rnd(1,4),0,7,15,rnd(1.4,2.4),landV);
}
/* pose kita dalam litar: bingkai airfield dipusing/dicondongkan melalui TILT (yaw, bank), kamera kekal di asal */
const lcRadio={i:0};
function lcApplyMe(dt){const p=lcMe();LC.v_=p.v;landV=p.v;if(LC.fly&&p.sec==='in'){if(LC.flyMsg===0&&p.tb<17){LC.flyMsg=1;radio('Pilot: Low pass over the field. Let them see us.');}else if(LC.flyMsg===1&&p.tb<7){LC.flyMsg=2;radio('Control: Nice and low, Fortress group. Welcome home.');}}const alt=p.y+AGH();ground.position.y=-alt;AL=alt;
  airfield.position.set(-p.x,-alt,-p.z);LB.b=p.bank;
  setTilt(.035*(p.sec==='in'||p.sec==='t1'?0:1)*(1-Math.min(1,p.bank/Math.atan(p.v*p.v/(9.8*LC.R)))),p.bank,p.psi);
  if(GROT.on){GROT.x=p.x;GROT.z=p.z;}
  return p;}
function updateLanding(dt){
  landT+=dt;
  if(landPh==='fadeout'){if(landT>1.5)beginApproach();return;}
  LCK+=dt;castLandStep(dt);
  const altT=landGear?AGH():BLH();
  if(landPh==='peel'){
    const p=lcApplyMe(dt),u=LCK-(LC.Dp+TA);
    const R=lcRadio;
    if(R.i===0&&LCK>.8){R.i=1;radio(DE?'Control: Gruppe, field in sight. You are cleared to break over the field. Left-hand circuit.':'Control: Fortress group, field in sight. You are cleared to break over the field. Left-hand pattern.');}
    if(R.i===1&&p.sec==='t1'){R.i=2;radio(pick(['Pilot: Breaking left. Spacing six seconds.','Pilot: Peeling off. Keep your interval.']));}
    if(R.i===2&&p.sec==='t2'){R.i=3;landMsg=1;gearGroup.visible=landGear;radio('Pilot: Gear down. Three greens.');}
    if(u>=-TA){gearGroup.visible=landGear;if(R.i<3){R.i=3;if(landGear)radio('Pilot: Gear down. Three greens.');}landPh='approach';landT=0;landMsg=Math.max(landMsg,1);landV=67;GROT.on=false;$('tkskip').style.display='none';airfield.position.set(0,-105,-(67*TA-280));ground.position.y=-105;AL=105;LB.b=0;setTilt(.035,0,0);}
    return;}
  if(landPh==='approach'){
    const sp=Math.min(1,landT/TA);
    const alt=altT+(105-altT)*Math.pow(1-sp,1.35);
    ground.position.y=-alt;AL=alt;airfield.position.set(0,-alt,airfield.position.z+landV*dt);
    if(landMsg<1&&landT>3){landMsg=1;radio(landGear?'Pilot: Gear down. Three greens.':'Pilot: Gear will not come down! Belly landing!');}
    if(!AFX.fired&&landT>8&&afDamaged()){AFX.fired=true;afFlare();radio(plnFl());}
    else if(!AFX.fired&&landT>8&&plnBad()&&!landEng){landEng=1;radio(pick(['Pilot: One engine is out, but she will land fine on the rest.','Pilot: Three engines are plenty for this. Normal landing.']));}
    if(landMsg<2&&landT>14){landMsg=2;radio('Pilot: Full flaps. Speed 67.');}
    if(landMsg<3&&landT>25){landMsg=3;radio('Pilot: Runway threshold. Standby!');}
    if(sp>=1){landPh='rollout';landT=0;landSpT=0;touchdown();}
  }else if(landPh==='rollout'){
    const gras=airfield.position.z>1815;
    landV=Math.max(0,landV-((landGear?(LC.hyd||6*(LC.brk||1)):9)+(gras?2.6:0))*dt*(landQ==='kasar'?1.15:1));
    if(gras){if(!LC.over){LC.over=1;radio('Pilot: We\'re off the end! Hold on!');}shake=Math.max(shake,.25+Math.min(.5,landV/60));if(landV>4&&Math.random()<dt*40)spawnPart('smoke',(Math.random()<.5?-3.4:3.4),-altT+.4,rnd(-2,3),rnd(-1.5,1.5),rnd(1,3),0,4,9,1.4,landV);}
    if(LC.hyd&&!LC.hMsg&&landT>1){LC.hMsg=1;radio('Pilot: No hydraulics! No brakes at all!');}
    if(LC.hyd&&LC.hMsg===1&&landT>3.6){LC.hMsg=2;radio('Control: Copy, no brakes. Crash crews, runway end, go!');}
    bounce=landQ==='kasar'?Math.abs(Math.sin(landT*6))*0.9*Math.exp(-landT*2.2):(landQ==='lembut'?Math.abs(Math.sin(landT*5))*0.25*Math.exp(-landT*3):0);
    ground.position.y=-(altT+bounce);airfield.position.set(0,-(altT+bounce),airfield.position.z+landV*dt);
    if(LC.brk<1&&!LC.hyd&&!LC.brkMsg&&landT>1.2){LC.brkMsg=1;radio(LB4&&P.e[2]<=0&&P.hull>=70?'Pilot: Number three ran the brakes. We need more runway.':'Pilot: Brakes are weak! We need more runway.');}
    if(LC.brk<1&&!LC.hyd&&LC.brkMsg===1&&landT>4.5){LC.brkMsg=2;radio('Control: Roger, crash crews are rolling. Stay on the centreline.');}
    if(landV>6&&Math.random()<dt*30)spawnPart('smoke',(Math.random()<.5?-3.4:3.4),-altT+.4,rnd(-2,3),rnd(-1,1),rnd(.5,2),0,5,11,1.6,landV);
    landSpT-=dt;
    if(!landGear&&landV>3){
      if(Math.random()<dt*60){tmp.set(rnd(-1,1),-altT+0.2,rnd(-4,4));sparks(tmp,2,landV);}
      if(landSpT<=0){landSpT=0.18;noiseBurst(.2,'bandpass',900,300,.25);shake=Math.max(shake,.35);}
    }
    if(landV<1.5){landPh='stop';landT=0;}
  }else if(landPh==='stop'){
    if(LC.over){
      if(landT>2&&!LC.sMsg){LC.sMsg=1;radio('Control: Fortress 1, stay put. The crews are with you.');afRescue();}
      if(landT>9&&LC.sMsg===1){LC.sMsg=2;radio('Pilot: Everybody okay? Sound off.');}
      afFoam(dt);
      if(landT>24&&LCK>=LC.endT){landPh='done';endMission();}
    }else if(landT>1){landPh='taxi';landT=0;LC.tsMe=LCK;LC.cutD=0;const zs=-airfield.position.z;LC.txMe=taxiPlan(zs,LC.slotMe);endSlotV=LC.slotMe;LC.endMe=LCK+LC.txMe.Ttot;
      GROT.on=true;GROT.ox=groundTex.offset.x;GROT.oy=groundTex.offset.y;GROT.x0=GROT.x=0;GROT.z0=GROT.z=zs;
      $('tkskip').textContent='SKIP TO DEBRIEF';$('tkskip').style.display='';
      sqNews();radio(DE?'Control: Anton, clear the runway. Taxi to your dispersal.':'Control: Fortress 1, clear the runway. Taxi to your hardstand.');}
  }else if(landPh==='taxi'){
    const ts=LCK-LC.tsMe,T=LC.txMe,q=taxiPose(T,ts);landV=q.v;
    ground.position.y=-altT;AL=altT;airfield.position.set(-q.x,-altT,-q.z);GROT.x=q.x;GROT.z=q.z;
    if(landGear)setTilt(TAIL0*(1-sstep(24,36,q.v)),0,q.psi);else setTilt(0,0,q.psi);
    if(!LC.pk&&q.park){LC.pk=1;P.cut=true;afCrewTo(LC.slotMe);radio(pick(['Pilot: Brakes set. Cutting engines.','Pilot: Brakes set. Cutting engines. Home again.']));}
    if(q.park&&LCK>=Math.min(Math.max(LC.endT,LC.endMe)+2.5,LC.endMe+7)||ts>420){if(ts>420||!trStart()){landPh='done';endMission();}}
  }
  if(landPh==='taxi'||landPh==='peel'||landPh==='turun'){}else if(landGear){const cw=LC.cw||0,cr=landPh==='approach'?cw*(1-sstep(.86,1,landT/TA)):landPh==='rollout'?cw*.15*Math.exp(-landT*1.2):0;setTilt(landPh==='approach'?.035+.03*sstep(.8,1,landT/TA):landPh==='rollout'||landPh==='stop'?TAIL0*(1-sstep(24,36,landV))+.06*sstep(40,60,landV):0,-cr*.5,cr);}else setTilt(0);
}
/* ---------- cuaca ---------- */
const stars=new THREE.Points((()=>{const g=new THREE.BufferGeometry();const a=new Float32Array(2100);for(let i=0;i<700;i++){const u=Math.random()*2-1,t=Math.random()*6.283,r=Math.sqrt(1-u*u);a[i*3]=Math.cos(t)*r*5500;a[i*3+1]=Math.abs(u)*5200+200;a[i*3+2]=Math.sin(t)*r*5500;}g.setAttribute('position',new THREE.BufferAttribute(a,3));return g;})(),new THREE.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,fog:false,transparent:true,depthWrite:false}));
stars.visible=false;scene.add(stars);
const SD=[.45,.5,-.7];
const WX={
  clear:{fog:.0002,fogc:0xcfe0ee,hemi:.8,sun:1.0,sunS:1500,cm:1,co:.92,cc:0xffffff,gl:1,sd:SD,sky:['#27589f','#5f98d4','#cfe0ee','#dfe8ef','#b9c8d6']},
  over:{fog:.00042,fogc:0xb9c4cc,hemi:.65,sun:.45,sunS:700,cm:1.7,co:1,cc:0xaab4be,gl:.25,sd:SD,sky:['#5b6b7c','#8d9aa7','#b9c2ca','#c5cdd3','#a9b4bd']},
  fog:{fog:.0012,fogc:0xc9d2d6,hemi:.6,sun:.25,sunS:480,cm:1.5,co:1,cc:0xbcc6cc,gl:.12,sd:SD,sky:['#8d99a3','#a9b3ba','#c4ccd1','#ccd3d7','#b7c0c6']},
  haze:{fog:.0006,fogc:0xd5dde2,hemi:.75,sun:.6,sunS:900,cm:1.2,co:.95,cc:0xe6ecf0,gl:.5,sd:SD,sky:['#7d93aa','#a8bacb','#d3dde4','#dfe5e9','#c4ced6']},
  dawn:{fog:.0004,fogc:0xe0b090,hemi:.55,hc:0xf0c8a8,hg:0x5a4a48,sun:.9,sc:0xffa868,spc:0xffb070,sunS:2600,cm:1.2,co:.95,cc:0xffc8a0,gl:1,sd:[.25,.06,-.95],gnd:0xd8a888,rl:1,sky:['#1b2a52','#6a5d86','#f2a068','#f7c98e','#c9a186']},
  night:{fog:.00032,fogc:0x0b1224,hemi:.25,hc:0x6f86b8,hg:0x141a28,sun:.38,sc:0x7f95c8,spc:0xcfe0ff,sunS:420,cm:1.3,co:.85,cc:0x3d4a66,gl:.12,sd:[-.4,.55,-.6],gnd:0x161e2c,star:1,glow:1,rl:1,sky:['#02040b','#050a1a','#0c1630','#101b38','#0a1224']}
};
let weather='clear';
/* musim & cahaya ikut tarikh kempen (Eropah). Endless / tiada tarikh = musim panas neutral */
function seasonNow(){
  if(TDW)return{snow:0,tint:mis&&TGT[mis.t]&&TGT[mis.t].prac?[1,1,1]:[1.08,1.02,.82],sy:1.12};
  if(JV)return{snow:0,tint:[1,1,1],sy:1.22};   /* khatulistiwa: matahari tinggi, tiada musim sejuk */
  if(endless||!camp||!camp.date||(curTh!=='eur'&&curTh!=='bob'))return{snow:0,tint:[1,1,1],sy:1};
  const mo=new Date(camp.date).getUTCMonth(),d=new Date(camp.date).getUTCDate(),f=mo+(d-1)/31;
  const T=[[0,.9,[.92,.96,1],.72],[1,.8,[.93,.96,1],.8],[2,.22,[.97,.95,.88],.92],[3,0,[.97,1,.9],1.02],[4,0,[.95,1.05,.88],1.12],[5,0,[.96,1.06,.88],1.18],[6,0,[.98,1.05,.88],1.16],[7,0,[1,1.04,.9],1.08],[8,0,[1.06,1,.84],.98],[9,0,[1.1,.94,.78],.86],[10,.14,[1.02,.9,.82],.76],[11,.7,[.93,.96,1],.7],[12,.9,[.92,.96,1],.72]];
  let a=T[Math.floor(f)],b=T[Math.floor(f)+1],k=f-Math.floor(f);
  const L=(x,y)=>x+(y-x)*k;
  return{snow:L(a[1],b[1]),tint:[L(a[2][0],b[2][0]),L(a[2][1],b[2][1]),L(a[2][2],b[2][2])],sy:L(a[3],b[3])};}
var wxN=0;function applyWeather(k){wxN=(wxN||0)+1;
  const w=WX[k];
  scene.fog.density=w.fog;scene.fog.color.setHex(w.fogc);
  hemi.intensity=w.hemi;hemi.color.setHex(w.hc||0xdfeeff);hemi.groundColor.setHex(w.hg||0x6b7a62);
  const SN=seasonNow(),dayW=!w.star&&!w.rl;
  sunDir.set(w.sd[0],w.sd[1]*(dayW?SN.sy:1),w.sd[2]).normalize();sunL.position.copy(sunDir);SX.b.copy(sunDir);SX.day=dayW;SX.dawn=k==='dawn';SX.c.setHex(w.sc||0xfff0d0);SX.i=w.sun;SX.night=!!w.star;
  GSN.s.value=w.star?SN.snow*.55:SN.snow;GSN.t.value.setRGB(SN.tint[0],SN.tint[1],SN.tint[2]);sunL.color.setHex(w.sc||0xfff0d0);sunL.intensity=w.sun;
  sun.position.copy(sunDir).multiplyScalar(5000);sun.material.color.setHex(w.spc||0xffffff);sun.scale.set(w.sunS*LGT.ss,w.sunS*LGT.ss,1);
  cloudMul=w.cm;wxGlare=w.gl;drawSky(w.sky,w.fogc);
  ground.material.color.setHex(w.gnd||0xffffff);
  stars.visible=!!w.star;nightGlow=false;
  [bomber,...wingmen.map(T=>T.m),...fighters.map(f=>f.m),...escorts.map(e=>e.m)].forEach(m=>{if(m.userData.glows)m.userData.glows.forEach(g=>{g.visible=nightGlow;});});
  rwLights.forEach(l=>{l.visible=!!w.rl;});
  clouds.forEach(c=>{c.material.opacity=w.co;c.material.color.setHex(w.cc);placeCloud(c,false);});
}

/* ---------- kempen: peta, laluan, gelombang emergent ---------- */
let BASE={x:250,y:300};const CAMPKEY=DE?'kubuTerbangKempenDE1':LBR?'kubuTerbangKempenBOR1':TDW?'kubuTerbangKempenTDW1':JV?'kubuTerbangKempenMAL1':'kubuTerbangKempen1',tourN=()=>(camp&&camp.tour)||25;let MW=1000,MH=720,KMU=1,ESCB=450,ESCK=130,COR=55,ARA=105,ARB=22,curTh='fic';
let LAND=[
 [[20,60],[60,35],[170,70],[262,135],[302,232],[322,330],[292,440],[240,545],[160,605],[92,520],[62,380],[30,240]],
 [[520,0],[640,35],[780,18],[1000,0],[1000,720],[560,720],[538,640],[598,560],[566,470],[604,380],[560,300],[592,220],[538,130],[498,62]]
];
let TGT=[
 {n:'Tiram Fort Rail Yard',x:640,y:330,flak:1.9,d:1},
 {n:'Coral Harbour Shipyard',x:700,y:540,flak:2.2,d:1.25},
 {n:'Black River Oil Depot',x:770,y:120,flak:2.1,d:1.3},
 {n:'Iron Chain Bearing Works',x:900,y:230,flak:2.6,d:1.65},
 {n:'Black Eagle Aircraft Works',x:930,y:430,flak:2.8,d:1.85}
];
let AFS=[
 {nm:'Crow Field',x:610,y:250,s:2},{nm:'Wolf Field',x:640,y:430,s:2},{nm:'Sea Eagle Field',x:690,y:140,s:2},
 {nm:'Black Rock Field',x:780,y:300,s:3},{nm:'Fang Field',x:720,y:560,s:2},{nm:'Mist Field',x:860,y:420,s:3},
 {nm:'Slope Field',x:840,y:100,s:2},{nm:'Grey Coast Field',x:602,y:525,s:1},{nm:'Shoreline Field',x:578,y:130,s:1}
];
let COAST=[{nm:'NORTH',x:540,y:170},{nm:'CENTRE',x:545,y:340},{nm:'SOUTH',x:550,y:500}];
const THF={BASE,LAND,TGT,AFS,COAST,MW:1000,MH:720,KMU:1,ESCB:450,ESCK:130,COR:55,ARA:105,ARB:22,nm:'Fictional theatre'};
const GLX=lon=>TDW?(lon-8)*28.4:JV?(lon-(LBR?107:97))*37.1:(lon+5)*34.3,GLY=lat=>TDW?(lat-29.6)*37.1:JV?(lat+(LBR?5.2:10.5))*37.1:(lat-47)*55.6,GLP=(lon,lat)=>[Math.round(GLX(lon)),Math.round(GLY(lat))];
const EURLAND=[
 [[-5.7,50.05],[-4.2,50.35],[-3.4,50.6],[-2.0,50.6],[-1.1,50.75],[0.3,50.78],[1.4,51.15],[1.0,51.4],[0.6,51.5],[1.7,52.5],[1.3,52.95],[0.3,52.95],[0.1,53.5],[-0.3,54.0],[-1.2,54.6],[-1.6,55.3],[-2.1,55.9],[-3.0,56.2],[-5.5,56.2],[-5.5,54.0],[-3.2,53.4],[-4.6,53.3],[-4.3,52.6],[-5.0,52.0],[-3.2,51.4],[-4.2,51.1]].map(a=>GLP(a[0],a[1])),
 [[-1.8,47.0],[-2.2,47.28],[-3.0,47.55],[-3.9,47.75],[-4.7,48.0],[-4.7,48.5],[-3.5,48.85],[-2.0,48.65],[-1.6,48.65],[-1.9,49.05],[-1.6,49.65],[-1.2,49.35],[-0.2,49.3],[0.2,49.5],[1.1,50.05],[1.6,50.9],[2.5,51.05],[3.4,51.4],[3.9,51.7],[4.1,52.0],[4.6,52.6],[4.8,53.0],[5.7,53.3],[7.0,53.4],[8.0,53.65],[8.45,53.55],[8.6,53.95],[8.9,53.9],[8.8,54.3],[8.6,54.9],[8.1,55.5],[8.2,56.2],[10.4,56.2],[10.3,55.6],[9.9,55.0],[9.8,54.8],[10.1,54.4],[10.9,54.1],[11.3,54.0],[12.0,54.2],[12.4,54.4],[13.0,54.4],[13.7,54.7],[14.2,53.9],[15.0,54.0],[15.0,47.0]].map(a=>GLP(a[0],a[1]))
];
const GLT=(n,lon,lat,flak,d,date,note)=>Object.assign({n,flak,d,date,note},{x:GLX(lon),y:GLY(lat)});
const EURTGT=[
 GLT('St-Nazaire U-boat Yards',-2.2,47.28,1.8,1.0,'Nov 1942 - 1943','German submarine base on the Atlantic. One of the earliest Eighth Air Force targets, heavy coastal flak.'),
 GLT('Lorient U-boat Base',-3.37,47.75,1.8,1.0,'Jan 1943','Thick concrete pens that ordinary bombs barely scratch. Few Luftwaffe fighters here, heavy flak.'),
 GLT('Emden Harbour',7.2,53.37,2.0,1.15,'Dec 1943','Early-tour target on the north German coast, at the edge of P-47 escort range.'),
 GLT('Wilhelmshaven Harbour',8.13,53.53,2.1,1.2,'27 Jan 1943','First Eighth Air Force strike on German soil. Luftwaffe fighters hit as soon as the escorts turn back.'),
 GLT('Bremen Harbour',8.8,53.08,2.4,1.4,'26 Nov 1943','Focke-Wulf aircraft plant and shipyards. Heavy flak along the Weser river.'),
 GLT('Kiel Shipyards',10.14,54.32,2.5,1.45,'13 Jun 1943','Submarine yards on the Baltic. A long way north, a long flight without escort.'),
 GLT('Hamburg Harbour',10.0,53.55,2.7,1.5,'25 Jul 1943','Target of Operation Gomorrah. B-17s by day, RAF by night, the city burned for days.'),
 GLT('Gelsenkirchen Oil Refinery',7.1,51.5,3.0,1.6,'5 Nov 1943','Known as the Ruhr "Flak Alley": among the densest flak belts in Europe.'),
 GLT('Cologne Industrial Centre',6.96,50.94,2.6,1.4,'Oct 1943','Rhine city, chemical works and rail network. Medium distance from base.'),
 GLT('Schweinfurt Ball-Bearing Works',10.23,50.05,3.4,2.3,'14 Okt 1943','"Black Thursday": 60 of 291 B-17s lost. No escort for half the route.'),
 GLT('Regensburg Messerschmitt Plant',12.1,49.02,3.0,2.1,'17 Aug 1943','Struck together with Schweinfurt, the bombers flew on to North Africa afterwards.'),
 GLT('Leuna-Merseburg (synthetic oil)',11.98,51.35,3.2,2.0,'12 May 1944','Synthetic fuel works. The thickest flak and fighters in central Germany.'),
 GLT('Berlin',13.4,52.52,3.4,2.2,'6 Mar 1944','First large-scale daylight raid on the capital. P-51s escorted all the way to the target.'),
 Object.assign(GLT('Normandy Coastal Defences',-0.4,49.3,1.2,.9,'6 Jun 1944','D-Day. Bombing the beach defences minutes before the landings, through overcast. Few fighters, the sky is full of Allied aircraft.'),{from:Date.UTC(1944,4,25)})
];
const GLA=(nm,lon,lat,s)=>({nm,x:GLX(lon),y:GLY(lat),s});
const EURAFS=[GLA('Abbeville-Drucat',1.85,50.13,3),GLA('St-Omer',2.25,50.75,3),GLA('Lille-Nord',3.1,50.57,2),GLA('Schiphol',4.76,52.31,2),GLA('Woensdrecht',4.34,51.45,1),GLA('Leeuwarden',5.76,53.23,2),GLA('Deelen',5.88,52.06,1),GLA('Venlo',6.17,51.37,2),
 GLA('Jever',7.9,53.53,2),GLA('Rheine',7.38,52.28,2),GLA('Gutersloh',8.3,51.92,2),GLA('Hannover',9.69,52.46,2),GLA('Wiesbaden',8.33,50.05,2),GLA('Nuremberg',11.0,49.47,2),GLA('Merseburg-Leuna',11.9,51.4,2),GLA('Berlin-Gatow',13.14,52.48,3),GLA('Reims',4.0,49.3,2),GLA('Evreux',1.22,49.03,1),GLA('Lann-Bihoue',-3.44,47.76,1)];
const THE={BASE:{x:GLX(-0.5),y:GLY(52.2)},LAND:EURLAND,TGT:EURTGT,AFS:EURAFS,COAST:[{nm:'DUTCH COAST',x:GLX(4.5),y:GLY(52.4)},{nm:'DOVER-CALAIS',x:GLX(1.6),y:GLY(51.0)},{nm:'NORMANDY',x:GLX(-1.0),y:GLY(49.4)}],MW:690,MH:500,KMU:2,ESCB:260,ESCK:75,COR:28,ARA:62,ARB:16,nm:'Europe 1943-44'};
function applyTheatre(id){
  const T=id==='eur'?THE:id==='bob'?THB:id==='plo'?THP:id==='mal'||id==='bor'?THJ:THF;curTh=id==='eur'||id==='plo'||id==='bob'||id==='mal'||id==='bor'?id:'fic';
  BASE=T.BASE;LAND=T.LAND;TGT=T.TGT;AFS=id==='mal'||id==='bor'?T.AFS.filter(a=>(!a.from||jvDate()>=a.from)&&(!LBR||lbWhere((a.x)/37.1+107,a.y/37.1-5.2,jvDate())==="occ")):T.AFS;COAST=T.COAST;MW=T.MW;MH=T.MH;KMU=T.KMU;ESCB=T.ESCB;ESCK=T.ESCK;COR=T.COR;ARA=T.ARA;ARB=T.ARB;
}
const AR=s=>ARA+ARB*s;
const VET=DE?[['Uffz. Willi','Willi'],['Fw. Otto','Otto'],['Gefr. Hans','Hans'],['Gefr. Heinz','Heinz'],['Uffz. Ernst','Ernst'],['Lt. Karl','Karl'],['Gefr. Fritz','Fritz'],['Uffz. Paul','Paul']]:[['Sgt. Hank','Hank'],['Cpl. Jack','Jack'],['Cpl. Zeke','Zeke'],['Pvt. Eddie','Eddie'],['Sgt. Walt','Walt'],['Lt. Frank','Frank'],['Lt. Ray','Ray'],['Sgt. Dan','Dan']];
const TN=DE?['DORSAL','VENTRAL','LEFT BEAM','RIGHT BEAM','-','NOSE','-','-']:['TOP','BALL','LEFT WAIST','RIGHT WAIST','TAIL',NCH?'NOSE':'CHIN','CHEEK','RADIO ROOM'];
const TNE=DE?['Dorsal','Ventral','Left beam','Right beam','Tail','Nose','Cheek','Radio']:['Top','Ball','Left waist','Right waist','Tail',NCH?'Nose':'Chin','Cheek','Radio room'];
const ROOKSK={scatter:.09,react:[1.9,4],burst:[3,6],range:320,nerve:.85,lead:.35};
const ROOKNM=DE?['Kurt','Werner','Helmut','Gerhard','Gunter','Rolf','Horst','Dieter','Erich','Franz','Josef','Rudi','Bruno','Walter']:['Danny','Ricky','Tommy','Sam','Leo','Teddy','Buck','Charlie','Ralph','Oscar','Fred','Nate','Cal','Joey'];
const NMAP={Hamid:'Hank',Jai:'Jack',Zul:'Zeke',Ali:'Eddie',Wong:'Walt',Faiz:'Frank',Raju:'Ray',Danial:'Dan',Helang:'Eagle',Enggang:'Falcon',Layang:'Swallow',Rajawali:'Hawk',Daud:'Danny',Rizal:'Ricky',Hakim:'Tommy',Sani:'Sam',Lokman:'Leo',Taha:'Teddy',Bakar:'Buck',Zaki:'Charlie',Ramli:'Ralph',Osman:'Oscar',Fuad:'Fred',Nazri:'Nate',Kamal:'Cal',Yusri:'Joey'};
const fixNm=t=>typeof t==='string'?t.replace(/\b(Hamid|Jai|Zul|Ali|Wong|Faiz|Raju|Danial|Helang|Enggang|Layang|Rajawali|Daud|Rizal|Hakim|Sani|Lokman|Taha|Bakar|Zaki|Ramli|Osman|Fuad|Nazri|Kamal|Yusri)\b/g,m=>NMAP[m]):t;
const BASESK=CREW.map(g=>JSON.parse(JSON.stringify(g.sk)));
const COLD={clear:1,over:1.3,haze:1.1,dawn:1.4,night:1.5};
const WXN={clear:'clear',over:'overcast',haze:'haze',fog:'dense fog (enemies seen late)',dawn:'dawn takeoff, daylight over the target',night:DE?'night':'takeoff before sunrise, daylight over the target'};
const rookNm=()=>{const used=new Set([...camp.crew.map(c=>c.nm),...CREW.map(g=>g.name)]);const pool=ROOKNM.filter(n=>!used.has(n));const a=pool.length?pool:ROOKNM;return a[(Math.random()*a.length)|0];};
const newRook=()=>{const n=rookNm();return{full:(DE?'Gefr. ':'Pvt. ')+n,nm:n,kind:'rook',base:-1,xp:0,out:0,msn:0};};
function newCamp(){
  return{th:curTh,m:0,cr:50,up:{curt:0,armr:0,ext:0,arm:0,hang:0,hosp:0,tank:0},kills:0,lost:0,yk:0,med:[],fort:WNAMES.map(n=>({n,out:0,gen:1})),mem:[],log:[],tg:{},
    crew:VET.map((v,i)=>({full:v[0],nm:v[1],kind:'vet',base:i,xp:0,out:0,msn:0})),
    P:{e:[100,100,100,100],wl:100,wr:100,hull:100,tail:100},offers:null,offersM:-1};
}
function loadCamp(){try{const o=JSON.parse(localStorage.getItem(CAMPKEY));if(o&&o.crew&&(o.crew.length===6||o.crew.length===8)&&o.up){o.crew.forEach(c=>{c.full=fixNm(c.full);c.nm=fixNm(c.nm);});if(o.fort)o.fort.forEach(f=>{f.n=fixNm(f.n);});if(o.mem)o.mem.forEach(m=>{m.n=fixNm(m.n);});o.crew.forEach(c=>{c.full=c.full.replace(/^Sjn\./,'Sgt.').replace(/^Kpl\./,'Cpl.').replace(/^Pbt\./,'Pvt.');});if(o.crew.length===6)[6,7].forEach(k=>o.crew.push({full:VET[k][0],nm:VET[k][1],kind:'vet',base:k,xp:0,out:0,msn:0}));return o;}}catch(e){}return null;}
function saveCamp(){if(endless)return;try{localStorage.setItem(CAMPKEY,JSON.stringify(camp));}catch(e){}}
let camp=newCamp(),saved=loadCamp();
/* kempen baharu selepas tukar fraksi: bina semula kru/nama ikut fraksi semasa boot */
if(saved&&saved.fresh){const t=saved;curTh=t.th;camp=newCamp();camp.th=t.th;if(t.date)camp.date=t.date;if(t.tour)camp.tour=t.tour;try{localStorage.setItem(CAMPKEY,JSON.stringify(camp));}catch(e){}saved=camp;}
let mis=null,afs=[],flz=[],rpts=[],rcum=[],routeL=1,sT=0;
let mt=0,rs=0,rstate='idle',queue=[],ff=1,escOn=false,AL=5500,alWarn=0,hudT=0,downT=0,downRoll=0,downSign=1,dnCause='',hurtY=0,hurtFlash=0,dryT=0,ammoWarn=[1,1,1,1,1,1,1,1];
let windX=0,bsA=0,bsT=0,liveMap=false,aceOn=false,chSeen=0;
let wave=0,wstate='idle',bombT=0,bombDropped=false,bombPct=0,straggle=false,sinkOn=false;
const AMCAP=[1000,900,850,850,1000,600,500,500];
const STN=AMCAP.map(()=>({ammo:0,jam:0,jamT:0}));
CREW.forEach((g,i)=>{g.stn=STN[i];g.ti=i;});
const lvl=k=>camp.up[k]||0;
function loadAmmo(){btReset();STN.forEach((s,i)=>{s.ammo=DE?DRUM:1e9;s.ck=undefined;s.bl=0;s.rl=0;s.jam=0;s.jamT=0;});ammoWarn=[1,1,1,1,1,1,1,1];}
const jamMul=k=>kitHot(k)?1+((COLD[weather]||1)-1)*.25-.40:(COLD[weather]||1);   /* pemanas: hanya senapang yang ada pad */
const jamP=h=>(0.00022+0.0011*h*h)*jamMul(cur)*1.5;
const sndClick=()=>{noiseBurst(.03,'highpass',3000,3000,.12);tone(900,600,.03,.06,'square');};
const sndJam=()=>{noiseBurst(.14,'bandpass',900,300,.3);tone(240,90,.1,.15,'sawtooth');};
function skOf(r){
  const b=r.kind==='rook'?ROOKSK:BASESK[r.base],x=r.xp||0,ks=1-Math.min(.3,x*.03),kr=1-Math.min(.25,x*.025),st=(r.st||0)/100,cg=Math.min(.15,(r.k||0)*.012);
  return{scatter:b.scatter*ks*(1+.6*st)*(1-cg),react:[b.react[0]*kr*(1+.4*st),b.react[1]*kr*(1+.4*st)],burst:b.burst,range:b.range,nerve:clamp(Math.max(0,b.nerve-Math.min(.4,x*.04))+.5*st-cg,0,1.2),lead:Math.min(1,b.lead+Math.min(.25,x*.025))};
}
const STN_=s=>s>=70?'FLAK HAPPY':s>=45?'shaken':s>=25?'tired':'steady';
function stressUpdate(notes,lostP){
  if(endless||!camp||!camp.crew)return;
  const rough=stats.lost*6+(P.hp<50?10:P.hp<75?4:0)+Math.min(8,(holeS.length||0)/4)+(mis&&mis.ty==='max'?5:0)+(mis&&mis.pos==='tail'?3:0),quiet=stats.kills===0&&stats.lost===0;
  CREW.forEach((g,i)=>{const r=camp.crew[i];if(!r||g.sub||g.off||r.out>0)return;const was=r.st||0;
    let d=(quiet?-4:6)+rough-3*Math.min(3,g.kills||0)-(mis&&mis.ty==='milk'?4:0)+rnd(-2,3);r.st=clamp(Math.round(was+d),0,100);
    if(r.st>=90){r.out=1;r.st=35;notes.push(`${r.full} grounded by the flight surgeon: combat fatigue. One week at the rest home.`);}
    else if(was<70&&r.st>=70)notes.push(`${r.full} is flak happy. Consider the rest home.`);});
}
function applyRoster(){
  CREW.forEach((g,i)=>{
    const r=camp.crew[i];const e=r.out>0?newRook():r;
    g.full=r.out>0?e.full+' (replacement)':e.full;g.name=e.nm;g.sk=skOf(e);g.sub=r.out>0;ksInit();ksSk(g,r);
    g.kills=0;g.claims=0;g.hurt=0;g.dead=false;g.burst=0;g.gugup=0;g.fired=0;g.hit=0;g.sh=0;g.stn=STN[i];g.off=GOFF.has(i);
  });
}
function applyP(){
  const c=camp.P;P.e=c.e.slice();P.wl=c.wl;P.wr=c.wr;P.hull=c.hull;P.tail=c.tail;
  P.ok=true;P.state='form';recomputeHp(P);juReset();obReset();P.xb=lvl('ext');
}
/* ---- laluan ---- */
/* pangkat (XP = misi + kill): USAAF Pvt. > Cpl. > Sgt. > S/Sgt. > T/Sgt.; Luftwaffe Gefr. > Ogefr. > Uffz. > Fw. > Ofw. (pegawai tidak dinaikkan) */
const RK=DE?[[0,'Gefr.'],[4,'Ogefr.'],[9,'Uffz.'],[16,'Fw.'],[25,'Ofw.']]:[[0,'Pvt.'],[5,'Cpl.'],[11,'Sgt.'],[18,'S/Sgt.'],[27,'T/Sgt.']];
function promote(r,notes){
  const cur=RK.findIndex(a=>a[1]===r.full.split(' ')[0]);if(cur<0)return;
  let want=0;RK.forEach((a,i)=>{if(r.xp>=a[0])want=i;});
  if(want>cur){r.full=RK[want][1]+' '+(r.nm||r.full.split(' ').slice(1).join(' '));notes.push(`${r.full} promoted`);}
}
function ensureCamp(){
  if(!camp.fort)camp.fort=WNAMES.map(n=>({n,out:0,gen:1}));
  if(!camp.mem)camp.mem=[];if(!camp.log)camp.log=[];if(!camp.tg)camp.tg={};
  if(!camp.af)camp.af={};if(!camp.date)camp.date=TDW?TDDAY[0]:JV?Date.UTC(1941,11,29):Date.UTC(1943,0,20);if(!camp.ru)camp.ru={in:[0,0,0],out:[0,0,0]};
}
/* ---- perisikan: susut tenaga, kemahiran ikut lapangan, musuh ikut laluan kita ---- */
function intelUpdate(notes){
  if(!mis||endless)return;
  let hv=null;
  for(const a of afs){const I=afInfo(a.nm),S=a.S||0,L=a.L||0;
    I.str=clamp(I.str+(1-I.str)*.12*wrRep()-L*.045,.45,1.5);
    I.sk=clamp(I.sk+(.3-I.sk)*.05+(S-L)*.006-L*.018,.12,.78);I.l+=L;
    if(S>0&&(!hv||S>hv.S))hv={nm:a.nm,S,L};}
  for(const k of ['in','out'])camp.ru[k]=camp.ru[k].map((v,i)=>+(v*.6+(i===(k==='in'?mis.vi:mis.vo)?1:0)).toFixed(2));
  const ck=Object.entries(stats.clk||{}).sort((a,b)=>b[1]-a[1]).slice(0,2);
  const parts=[];
  if(ck.length)parts.push('attacks mostly from '+ck.map(x=>`${x[0]} (${x[1]})`).join(' and '));
  if(hv)parts.push(`heaviest opposition from ${hv.nm}: ${hv.S} up, ${hv.L} lost`);
  const ci=mis.vi===mis.vo?mis.vi:-1;
  if(ci>=0&&camp.ru.in[ci]+camp.ru.out[ci]>=2.4)parts.push(`the enemy is reinforcing the ${COAST[ci].nm} route`);
  if(parts.length)notes.push('S-2 intelligence: '+parts.join('; '));
}
function afInfo(nm){ensureCamp();return camp.af[nm]||(camp.af[nm]={str:1,sk:.3,l:0});}
function coastNear(a){let bi=0,bd=1e9;COAST.forEach((c,i)=>{const d=Math.hypot(c.x-a.x,c.y-a.y);if(d<bd){bd=d;bi=i;}});return{i:bi,d:bd};}
function reinf(a){const c=coastNear(a);if(c.d>AR(a.s)*1.8)return 1;const u=(camp.ru.in[c.i]||0)+(camp.ru.out[c.i]||0);return 1+.1*Math.min(4,u);}
function afStrength(a){return afInfo(a.nm).str*reinf(a)*wrMul(a.nm);}
const ROM=['','','II','III','IV','V','VI','VII'];
const fname=f=>f.n+(f.gen>1?' '+(ROM[f.gen]||f.gen):'');
function buildRoute(t,vi,vo){
  if(JV&&curTh===THID)jvRoute(t);if(TDW&&curTh===THID)tdRoute(t);
  rpts=[BASE,COAST[vi],TGT[t],COAST[vo],BASE];rcum=[0];
  for(let i=1;i<5;i++)rcum.push(rcum[i-1]+Math.hypot(rpts[i].x-rpts[i-1].x,rpts[i].y-rpts[i-1].y));
  routeL=rcum[4];sT=rcum[2];
}
function routeAt(s){
  let i=1;while(i<4&&s>rcum[i])i++;
  const a=rpts[i-1],b=rpts[i],l=(rcum[i]-rcum[i-1])||1,u=clamp((s-rcum[i-1])/l,0,1);
  return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,hx:(b.x-a.x)/l,hy:(b.y-a.y)/l};
}
/* 15 Sep 1940: Big Wing dari Duxford + semua skuadron 11 Group; satu-satunya hari London dipertahankan sekuat ini */
const bbK=()=>DE&&mis&&mis.ev==='Battle of Britain Day'?TUN.bb:1;
const dif=()=>{const d=mis?TGT[mis.t].d:1;if(curTh==='fic'||endless)return 1+0.04*camp.m+(d-1)*(curTh!=='fic'?(d>=1.85?1.3:.75):.35);
  return (1.3+.01*camp.m+(d-1)*(d>=1.85?.85:.25))*lwK();};
/* tenaga pemburu musuh ikut tarikh: Luftwaffe memuncak musim luruh 1943, patah selepas Big Week (Feb 1944), hampir hilang selepas D-Day */
function lwK(){if(JV)return .72;if(curTh==='bob'||!camp||!camp.date)return 1;const T=[[D43(1943,1,1),1],[D43(1943,10,1),1.15],[D43(1944,1,15),1],[D43(1944,3,15),.42],[D43(1944,5,15),.33],[D43(1944,7,15),.25],[D43(1945,1,1),.2]];
  const x=camp.date;if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const a=T[i-1],b=T[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return .2;}
const bFlak=()=>wrFlk()*2.8*(1+(mis&&!endless?Math.max(0,TGT[mis.t].d-1.5)*.7:0));
const D43=(y,m,d)=>Date.UTC(y,m-1,d);
function eraK(){if(JV)return 0;if(curTh!=='eur'||!camp||!camp.date||endless)return 1;return camp.date<D43(1943,8,1)?.55:camp.date<D43(1943,12,1)?.8:1;}
function escName(){if(TDW)return'No';if(JV)return lbLit()?'P-38 Lightning':'No';return DE?'Bf 109E':eraK()<1?'P-47 Thunderbolt':'P-51 Mustang';}
const EVENTS=[{nm:'Blitz Week',d:D43(1943,7,24),tg:['Hamburg','Kiel','Wilhelmshaven'],k:1.1},{nm:'Schweinfurt-Regensburg',d:D43(1943,8,17),tg:['Schweinfurt','Regensburg'],k:1.2},
 {nm:'Black Thursday',d:D43(1943,10,14),tg:['Schweinfurt'],k:1.4},{nm:'Big Week',d:D43(1944,2,20),tg:['Leuna','Regensburg'],k:1.15},{nm:'Big B',d:D43(1944,3,6),tg:['Berlin'],k:1.25},{nm:'D-Day',d:D43(1944,6,6),tg:['Normandy'],k:.6}];
function dueEvent(){if(curTh==='fic'||!camp||endless)return null;camp.evDone=camp.evDone||{};
  for(const e of (curTh==='bob'?BEVENTS:TDW?TDEV:JV?JVEV:EVENTS)){if(camp.evDone[e.nm])continue;if(camp.date>=e.d&&camp.date-e.d<30*864e5){const t=TGT.findIndex(x=>e.tg.some(n=>x.n.startsWith(n)));if(t>=0)return{e,t};}}return null;}
const escRange=()=>(ESCB+ESCK*lvl('tank'))*eraK();
function activeE(){let n=queue.length;for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.mode!=='egress'&&!f.duel)n++;return n;}
const bombLine=()=>{};
/* ---- bom (berskrip) ---- */
const BOMB_DROP=22;
const bombs=[];
const bombGeo=new THREE.CylinderGeometry(0.22,0.22,1.3,8).rotateX(Math.PI/2),bombMat=new THREE.MeshLambertMaterial({color:0x3e4430});
function dropBombs(){
  const _h=NET.role==='host';
  if(RD.on)bombPct=rdPct();else{const pr=bsResult();bombPct=rwBomb(pr===null?BS.G=bsAI():pr);}const usr=BS.res;tlAdd(`Bombs away, ${bombPct}% on target${mis&&mis.sec?' (secondary)':''}`);
  const wx=windX*.3,sc=(100-bombPct)*.10,nb=BAY.tot||8,hang=hbHang();BAY.left=nb;BAY.close=9;
  for(let i=0;i<nb;i++)if(hang&&i===HBI)continue;else if(usr)bayBomb(P.m,i,i*BSI[BS.tr][2],true,rnd(-1.4,1.4));else bayBomb(P.m,i,i*(DE?.20:.17),true,wx+rnd(-1,1)*sc);
  /* kawan melepaskan bom bila nampak bom ketua jatuh: lewat sedikit, tak serentak */
  if(!BS.oth&&(!usr||usr.lead))dropOthers();
  if(NET.role!=='client'&&state==='play'){const say=(t,f)=>setTimeout(()=>{if(state==='play'&&bombDropped)f();},t*1000);
    if(hang){BAY.hung={t:1e9};say(3.4,hbStart);}
    else{say(4.0,()=>radio('Dan: Bomb bay clear. All of them are gone.'));say(6.8,()=>radio('Pilot: Roger, bay clear. Closing the doors.'));}}
  if(_h)netFx('b',0,0,0,bombPct);
}
function dropOthers(){if(BS.oth)return;BS.oth=true;const u=BS.res,iv=u&&u.lead?BSI[BS.tr][2]:DE?.20:.17,wx=windX*.3,nb=BAY.tot||8;for(const w of wingmen)if(w.ok&&w.state==='form'&&w.m.visible){const d0=rnd(.25,1.1);for(let i=0;i<nb;i++)bayBomb(w.m,i,d0+i*iv,false,(u?0:wx)+rnd(-2,2));}}
let bayOpen=0;
function updBay(dt){
  bayStep(dt);
}
function updateBombs(dt){
  for(let i=bombs.length-1;i>=0;i--){
    const b=bombs[i];
    if(!b.rel){b.delay-=dt;if(b.delay>0)continue;b.rel=1;b.m.visible=true;bayRel(b);}
    b.t+=dt;b.vel.y-=(9.8+(RD.on?0:18.2)*clamp((b.t-1.2)/1.6,0,1))*dt;{const o=clamp((b.t-.6)/1.4,0,1);if(b.t>.6)b.vel.z+=2.5*dt;b.pos.y+=b.vel.y*dt;b.pos.z+=b.vel.z*dt;b.pos.x+=b.vel.x*o*dt;}   /* dalam ruang bom udara tenang: hanyut bermula selepas keluar dari badan */
    b.m.position.copy(b.pos);if(b.t>2.5&&b.m.parent===scene)WORLD.add(b.m);   /* sudah jauh di bawah: bom milik dunia, tidak ikut condong bila formasi membelok */
    {const th=Math.atan2(-b.vel.y,75);b.m.rotation.x=DE?-(1.571+th)*(t=>1-Math.exp(-1.5*t)*Math.cos(3.1*t))(Math.max(0,b.t-.55)):-th;}   /* sirip menegakkan bom ke arah angin; SC 250 keluar ekor dulu lalu berpusing */
    if(rdLowOn()){if(b.pos.y<-AL+rdH(b.pos.x,RD.S-b.pos.z)+.6){rdBombLand(b);b.m.parent&&b.m.parent.remove(b.m);bombs.splice(i,1);}continue;}
    if(b.pos.y<ground.position.y+120){
      if(b.own===false||b.junk){if(b.dud){spawnPart('smoke',b.pos.x,ground.position.y+50,b.pos.z,0,9,0,120,220,3,SPEED);b.m.parent&&b.m.parent.remove(b.m);bombs.splice(i,1);continue;}spawnPart('flash',b.pos.x,ground.position.y+60,b.pos.z,0,0,0,420,300,.5,SPEED);if(b.k%2===0)spawnPart('smoke',b.pos.x,ground.position.y+70,b.pos.z,0,18,0,560,420,5,SPEED);b.m.parent&&b.m.parent.remove(b.m);bombs.splice(i,1);continue;}
      if(tgtG){tgtGroupBombs(b.pos.x-tgtG.position.x,b.pos.z-tgtG.position.z);bsLand(b);}
      if(BC.on){if(!BS.res&&tgtG)tgtImpact(b.pos.x-tgtG.position.x,b.pos.z-tgtG.position.z,b.k===2);}   /* dilihat dari dekat: letupan milik sasaran, bukan bebola gergasi di udara */
      else{spawnPart('flash',b.pos.x,ground.position.y+60,b.pos.z,0,0,0,520,380,.5,SPEED);
      spawnPart('fire',b.pos.x,ground.position.y+60,b.pos.z,0,8,0,380,260,1.6,SPEED);
      spawnPart('smoke',b.pos.x,ground.position.y+70,b.pos.z,0,18,0,700,520,6,SPEED);}
      b.m.parent&&b.m.parent.remove(b.m);bombs.splice(i,1);
      if(!bombs.some(q=>q.own&&!q.junk)&&bombDropped){if(!bsEnd()){radio(bombPct>=62?`Bombardier: Good hits on the target! ${bombPct}% on the mark.`:bombPct>=38?'Frank: Some hits. The rest went wide.':'Frank: We missed. Most of it fell in the fields.');show(`Target bombed! ${bombPct}% accurate`);}}
    }
  }
}

/* peluang recall selepas berlepas: musim (kabus dan awan rendah musim sejuk di England), cuaca hari itu, jarak; jarang dua kali berturut-turut */
function recallP(o){if(endless)return 0;const mo=camp&&camp.date?new Date(camp.date).getUTCMonth():5;
  let p=[.10,.10,.07,.06,.035,.03,.03,.03,.04,.07,.11,.11][mo];
  p*=({clear:.45,haze:.8,dawn:.7,night:.8,over:1.7,fog:2.1})[o.wx||weather]||1;if((TGT[o.t]||{d:1}).d>=1.85)p*=1.2;
  if(o.ev==='Adlertag')p=.3;else if(o.ev)p*=.4;   /* Adlertag: perintah tangguh sampai lewat, sebahagian kumpulan dipanggil balik di udara */
  const L=camp&&camp.log;if(L&&L.length&&L[L.length-1].rc)p*=.3;return Math.min(.25,p);}
function doRecall(){
  mis.recalled=1;
  plnHome(false);
  if(weather!=='fog'&&weather!=='over')mis.fr=[{f:.5,wx:'over'}];
  tlAdd('RECALL: weather closing at base');show('RECALL! Return to base');
  radio('Control: All Fortress groups, Control. Recall, recall, recall. Weather is closing in at base.');
  setTimeout(()=>radio(pick(['Pilot: Recall. Turning back. Keep your eyes open, they will still come for us.','Pilot: Recall. All that way for nothing. Stay sharp, we are not home yet.'])),2600);
}
function beginBomb(){
  if(mis&&mis.ty==='div'&&!mis.divDone){mis.divDone=1;rstate='out';wstate='fight';tlAdd('Diversion turn point');
    radio(pick(['Pilot: Turn point. Diversion complete, the main force should be on the real target now. Heading home.','Pilot: That is far enough. We pulled them away. Turning for home.']));return;}
  if(RD.on){bsA=0;bsT=0;rstate='bomb';wstate='bomb';bombT=0;bombDropped=false;show(RD.prac?'PRACTICE RUN':'BOMB RUN! Straight at it!');radio('Bombardier: Target in sight! Bomb bay doors open!');RUTSAY(6.5,'Dan: Doors are open. I have eyes on the racks.');return;}
  if(mis&&mis.udc==='sec'&&!mis.sec)mis.sec=1;else if(mis&&mis.udc==='home'){mis.home=1;mis.udc='';rstate='out';wstate='fight';tlAdd('Target covered, bombs brought home');return;}
  if(mis&&!mis.obs){mis.obs=1;const ob=weather==='fog'?.85:weather==='over'?.6:weather==='haze'?.2:0;
    if(Math.random()<ob){const pf=camp&&camp.m>=8?.7:.25;
      if(!JV&&Math.random()<pf){mis.radar=1;tlAdd('Target covered, radar bombing');radio('Frank: Target is socked in. Pathfinder has it on radar. We bomb on their smoke markers.');}
      else if(Math.random()<.6){mis.sec=1;tlAdd('Primary covered, secondary target');radio('Pilot: Primary is covered solid. Lead is taking us to the secondary.');}
      else{mis.home=1;rstate='out';wstate='fight';tlAdd('Target covered, bombs brought home');radio('Pilot: Cannot see a thing down there. Lead says bring the bombs home.');return;}}}
  if(NET.role==='host')netFx('t',0,0,0,0);
  bsA=0;bsT=0;rstate='bomb';wstate='bomb';bombT=0;bombDropped=false;placeTarget();bsBegin();if(FLK.tgH>0)flakCloud(Math.min(70,Math.round(FLK.tgH*.35)));
  show('BOMB RUN! Hold it straight and level!');radio('Bombardier: Target in sight! Bomb bay doors open!');RUTSAY(6.5,'Dan: Doors are open. I have eyes on the racks.');radio(pick(['Hank: Heaviest flak yet! Hold her steady!','Hank: You could walk on this flak! Straight and level!','Zeke: Whole sky is exploding! Keep her steady!']));
}
function updateRoute(dt){
  if(state!=='play')return;
  mt+=dt;if(rstate==='bomb'&&!bombDropped){bsA+=shake*dt;bsT+=dt;}
  const fl=fighters.some(f=>f.state==='fly'&&f.kind!=='escort');
  const quiet=!queue.length&&!fl&&flakRate<.35&&(rstate==='in'||rstate==='out');
  tcStep(dt,fl,quiet);
  const pos0=routeAt(rs),gs=clamp(1+windV.x*pos0.hx+windV.y*pos0.hy,.6,1.4);
  if(rstate==='form')formStep(dt);
  if(rstate==='in'||rstate==='out'||rstate==='bomb'||rstate==='form'){
    const dead=P.e.filter(v=>v<=0).length,adv=3.6*(SPEED/90)*ff*dt*rdMap();
    let burn=rstate==='form'?.0012*dt:adv*KMU/(LB4?4700:JV?3220:2900)*(bombDropped||rstate==='out'?.86:1)*(fl?1.12:1)*(1+.05*dead)*(fuelShort?.93:1);
    if(NET.role!=='client')juFuel(burn,ff*dt);
    const rem=Math.max(0,routeL-rs)*KMU/(LB4?4700:JV?3220:2900)*.86/Math.max(.65,1-Math.hypot(windV.x,windV.y)*.6);
    if(!fuelShort&&rs>routeL*.2&&rem>fuel*.97&&fuel>0){fuelShort=true;radio(pick(['Ray: Fuel check. At this burn we will be short getting home.','Pilot: We are burning too much. Leaning out the mixture, every gallon counts.','Ray: Numbers do not add up. We may not make the coast with this fuel.']));}
    for(const [th,msg] of [[50,'Pilot: Half the fuel gone.'],[25,'Pilot: Fuel is down to a quarter. Watch the gauges.'],[10,'Pilot: Fuel is critical. Ten percent left.']])if(fuel*100<=th&&fuelSaid>th){fuelSaid=th;radio(msg);}
    if(fuel<=0&&NET.role!=='client'){fuelOutT+=dt;if(fuelOutT>6){fuelOutT=0;const live=(DE?[0,2]:[0,1,2,3]).filter(i=>P.e[i]>0);if(live.length){const i=pick(live);P.e[i]=0;radio(`Pilot: ${ENGN(i)} is starving! Out of fuel!`);show(`${ENGU(i)}: out of fuel`);}}}
  }
  if(rstate==='in'||rstate==='out'){
    {const r0=rs;if(!PLN.tn)rs=Math.min(routeL,rs+nvMove(3.6*(SPEED/90)*ff*dt*gs*rdMap()));tlKm+=(rs-r0)*KMU;}
    if(!mis.recalled&&!mis.abortAlone){if(!tlCi&&rs>=rcum[1]){tlCi=1;tlAdd(JV?'Past the turning point':`Crossed the ${tdCo(mis.vi)}`);}if(!tlCo&&rs>=rcum[3]&&rstate==='out'){tlCo=1;tlAdd(JV?'Half way home':`Out over the ${tdCo(mis.vo)}`);}}
    if(rstate==='in'&&mis.rcl&&!mis.recalled&&rs>=mis.rcl*sT&&NET.role!=='client')doRecall();
    if(rstate==='in'&&rs>=sT-tcBom()){rs=sT;beginBomb();}
    else if(rstate==='out'&&rs>=routeL-tcPad()){rstate='finish';wstate='finish';rTmr=0;if(rbAway()){show(RB.C.nm+' in sight.');radio('Navigator: That is the field they gave us. Lights ahead.');}else{show('Home field in sight.');radio('Navigator: Home field ahead. Almost there.');}
      fighters.forEach(f=>{if(f.state==='fly'&&f.kind!=='escort'){f.mode='egress';f.age=99;}});}
  }
  beats();
  rwtStep(dt);const pos=nvAt();
  if(mis&&mis.fr&&mis.fr.length&&!wxTr&&rs>=mis.fr[0].f*routeL&&rstate!=='finish'&&NET.role!=='client'){const fr=mis.fr.shift();wxTr={t:0,to:fr.wx,f0:scene.fog.density,done:false};
    radio(pick(['Pilot: Cloud bank ahead. Close it up, stay on the lead.','Pilot: Weather front coming. Hold formation in the soup.','Ray: Wall of cloud on the nose. Here we go.']));}
  if(wxTr){wxTr.t+=dt;const T=wxTr.t,PK=.0024;
    if(T<4)scene.fog.density=wxTr.f0+(PK-wxTr.f0)*(T/4);
    else{if(!wxTr.done){wxTr.done=true;weather=wxTr.to;applyWeather(weather);tlFront(weather);wxTr.f1=scene.fog.density;}
      const k=Math.min(1,(T-4)/5);scene.fog.density=PK+(wxTr.f1-PK)*k;
      if(k>=1){const w=weather;wxTr=null;radio(w==='clear'?'Pilot: We are out of it. Clear sky. Watch the sun.':w==='fog'?'Pilot: Socked in now. Keep the wingtips in sight.':w==='over'?'Hank: Overcast up there. They can hide in it.':'Ray: Haze is getting thicker. Visibility going down.');}}}
  {const nf=wingmen.filter(w=>w.ok&&w.state==='form'&&Math.abs(w.base.z)<180).length;boxF=(1+nf+(VG.in?Math.min(4,sqNear(2).length):0))/5;
   if(rstate!=='form'&&!SG.sep&&(P.fd||0)<60&&nf<boxSaid-1&&nf<=2&&state==='play'){boxSaid=nf;radio(nf===0?'Pilot: We are all alone up here. Every fighter in the sky will pick on us.':`Pilot: Only ${nf+1} ships left in the box. Tighten up, they will come for the weak spot.`);}}
  // flak ikut zon
  /* flak dari bateri sebenar sahaja (flak.js): tiada flak atas wilayah sendiri */
  flakRate=rstate==='form'||TRN.on?0:flakSys(dt,pos)*(1-.7*RB.k);
  // musuh dari lapangan terbang
  if(rstate!=='finish'&&rstate!=='form'){
    const capE=Math.max(2,Math.round((5+Math.min(4,(camp.m/5)|0))*Math.min(1,lwK()+.2)));
    const sr=srbStep(dt);srbEsc();
    for(const a of afs){
      const dx=a.x-pos.x,dy=a.y-pos.y,d=Math.hypot(dx,dy);
      for(let i=a.ret.length-1;i>=0;i--)if(a.ret[i]<=TC.q){a.ret.splice(i,1);a.n++;}
      if(d>a.rad&&a!==sr){a.on=false;continue;}
      if(!a.on){a.on=true;a.t=Math.max(a.t,rnd(5,12));if(!a.said){a.said=true;const n=a.nm,sp=pick(TDW?['Navigator','Ray']:['Navigator','Ray','Dan','Pilot']);radio(`${sp}: `+pick([`Entering the ${n} zone. Enemy radar is active.`,`We are over the ${n} sector now. They know we are here.`,`${n} area ahead. Their fighter field is close.`,`Crossing into ${n}. Expect company.`,`Radar has us by now. ${n} fighters will be climbing.`,`${n} zone. That is a fighter base down there.`,`Coming up on ${n}. Keep your eyes open, they will scramble.`,`Over ${n}. Their controllers are counting us right now.`,`This is ${n} territory. Guns ready.`,`Passing ${n}. Last time they came up fast here.`,`${n} below us. Somebody down there is already on the phone.`,`Entering ${n} airspace. Watch high and low.`].filter(q=>!JV||!/[Rr]adar|controllers|on the phone/.test(q))));}}
      a.t-=dt*(tcOld()?1:ff);
      if((tcOld()?a.t<=0:a===sr||TC.q<TC.jn&&Math.random()<dt*.6)&&a.n>0&&tcFoe()&&RB.k<.25&&activeE()<Math.round(capE*sqMul()*bbK())&&flakRate<1.2){
        const k=Math.min(a.n,1+(Math.random()<.5?1:0)+(Math.random()<.2?1:0)+(camp&&camp.m>8&&Math.random()<.12?1:0)+tcGrp(a,capE));a.n-=k;
        a.t=rnd(14,28)*(.55+d/a.rad)/dif()*(.65+.45*boxF)/sqMul()/bbK()/cvK()*(DE&&weather==='night'?6:1)*(tcOld()?1:TCG);   // 1940: pemintasan malam RAF hampir mustahil tanpa radar udara
        const f=dx*pos.hx+dy*pos.hy,r=dx*pos.hy-dy*pos.hx,ang=Math.abs(Math.atan2(r,f))/D;
        let type=ang<65?'head':ang>115?'rear':'side';const sg=r>=0?1:-1;if(DE&&type==='head'&&Math.random()<.75)type=Math.random()<.65?'rear':'side';   /* RAF 1940: kebanyakan serangan dari belakang atau sukuan, head-on jarang */
        if(!tcOld())TC.jn=0;
        const tac=pickTac(type,k),gid=++gidN,G={sk:a.sk!==undefined?clamp(a.sk+rnd(-.15,.15)+(camp?Math.min(.1,(camp.m||0)*.006):0)+(bbK()>1?.2:0),0,.95):rollSkill(),T:null,sun:Math.random()<.55};a.S=(a.S||0)+k;
        for(let j=0;j<k;j++){const dly=tac==='abreast'?1.5+j*rnd(.2,.5):(tac==='string'?1.5+j*rnd(3,6.5):1.5+j*rnd(2,4.5));queue.push({t:mt+dly,type,s:tac==='pincer'?(j%2?-1:1):(type==='side'?sg:0),af:a,tac,j,k,gid,G});}
        queue.sort((p,q)=>p.t-q.t);
      }
    }
  }
  while(queue.length&&queue[0].t<=mt){const q=queue.shift();spawnFighter(q.type,q.s,q.af,q);}
  // pengiring Mustang ikut julat bahan api
  const dB=Math.hypot(pos.x-BASE.x,pos.y-BASE.y),want=LBR?lbEscWant(pos):dB<escRange()&&rstate!=='finish'&&rstate!=='form'&&!(DE&&weather==='night');   /* serangan malam Blitz: tiada escort */
  if(want&&!escOn&&escPlan){const ph=rstate==='out'?escPlan.out:escPlan.in;
    if(ph.miss){if(!ph.said){ph.said=1;tlAdd('Escort missed the rendezvous');setTimeout(()=>radio(pick(['Pilot: Rendezvous point and no little friends. We are on our own.','Ray: Escort never showed. They must have lost us in the weather.'])),20000);}}
    else{escWait+=dt*(tcOld()?1:Math.max(ff,.12));if(escWait>=ph.d){escOn=true;escWait=0;if(mt>5)tlAdd(ph.d>20?'Mustangs arrive late':'Mustangs join');const n=ESN-(stats.elost||0);if(n>0){spawnEscorts(n,mt<3&&ph.d<1);if(ph.d>20)radio(pick(['Mustang: Sorry we are late, big friends. We are here now.','Mustang: Little friends on station. Took the long way around.']));}}
      else if(escWait>25&&!ph.w&&ph.d>25){ph.w=1;radio(pick(['Pilot: Where are our little friends? They should be here by now.','Ray: Rendezvous time. No escort in sight.']));}}}
  else if(want&&!escOn&&!escPlan){escOn=true;const n=ESN-(stats.elost||0);if(n>0)spawnEscorts(n,mt<3);}
  if(!want&&!escOn)escWait=0;
  else if(!want&&escOn){escOn=false;escorts.forEach(e=>{if(e.state==='fly'){e.state='bye';e.byeT=0;e.tgt=null;}});
    if(rstate!=='finish'&&escorts.length){tlAdd('Mustangs turned back');radio('Mustang: Fuel is low. We are heading home. Good luck!');show('Mustang escort turning back');}}
  // bomb run
  if(rstate==='bomb'){
    bombT+=dt;
    $('bombinfo').textContent=bombDropped?'BOMBS AWAY':`BOMB RUN ${Math.ceil(Math.max(0,RD.on&&RD.aim?(RD.aim.s-rdImp(.6))/SPEED:BOMB_DROP-bombT))}s`;
    if(BS.on&&!bombDropped&&!bsLead()&&bombT>=BOMB_DROP&&!BS.oth){dropOthers();radio('Pilot: Lead is dropping. Take your time, bombardier.');}
    if(!bombDropped&&(RD.on?rdRel():bombT>=BOMB_DROP+(BS.on?9:0))){if(BS.on){bsRelease();}else{BS.rt=bombT;bombDropped=true;dropBombs();radio('Bombardier: BOMBS AWAY!');show('Bombs away!');if(SET.bcam==='on'&&!rutNear()&&!RUT.tk&&!ckOn&&!ext)BS.bc=.9;}}
    if(BS.bc>0&&(BS.bc-=dt)<=0)bcStart(false);
    if(bombDropped&&bombT>=BS.rt+3){rstate='out';wstate='fight';$('bombinfo').textContent='';show('Bomb run complete. Heading home!');}
  }
  if(rstate==='finish'){rTmr+=dt;if(hbHome(dt)){}else if((!fl&&!queue.length&&!escorts.length&&rTmr>3)||rTmr>32)startLanding();}
  hudT-=dt;
  if(hudT<=0){hudT=.4;
    const w=PLN.tn?'TURNING FOR HOME':rstate==='in'?`TO TARGET ${Math.round((sT-rs)*KMU)} km`:rstate==='bomb'?'BOMB RUN':rstate==='out'?`RETURN ${Math.round((routeL-rs)*KMU)} km`:'BASE';
    $('wave').innerHTML=`${NET.role?"CO-OP":TRN.on?"BOOT CAMP":"MISSION "+(camp.m+1)}<br><small>${w}</small>`;
    $('altl').textContent=`ALT ${DE?Math.max(0,Math.round(AL/50)*50).toLocaleString('en-US')+' m':Math.max(0,RD.on&&AL<400?Math.round((AL-rdH(0,RD.S))*3.2808/10)*10:Math.round(AL*3.2808/100)*100).toLocaleString('en-US')+' ft'} · ${oat()}°C`+(hyp>0?' · O2!':'');
  }
}
/* masa sebenar: pemburu datang sebagai kumpulan besar dengan jarak masa yang panjang, bukan satu demi satu tanpa henti */
const TCG=4;function tcGrp(a,cap){if(tcOld())return 0;return Math.max(0,Math.min(Math.round(a.n*.5),Math.round(rnd(3,8)),cap+3-activeE()));}
let rTmr=0,flakMsg=-99;
function resetFleet(){
  if(PB.up&&TR.on)trStop();
  castHome();fleet.forEach(T=>{T.cut=false;T.cutE=null;});
  try{clearFlak();}catch(e){}
  fighters.slice().forEach(removeFighter);
  escorts.forEach(e=>scene.remove(e.m));escorts.length=0;
  bullets.splice(0).forEach(b=>{b.mesh.visible=false;bpool.push(b);});
  chutes.splice(0).forEach(c=>{scene.remove(c.s);c.s.material.dispose();});
  debris.splice(0).forEach(d=>scene.remove(d.m));
  rdReset();RD.dn=0;RD.last=null;initComp(P);applyP();P.st.fill(0);SPEED=90;bombDropped=false;stats.ek=0;stats.ecl=0;$('bombinfo').textContent='';
  setTilt(0);debrClear();B17S.forEach(glbUnsplit);if(typeof tkLead!=='undefined'&&tkLead&&tkLead.m.parent===TILT)scene.attach(tkLead.m);
  landPh='';GROT.on=false;LB.b=0;tkPh='';climbV=0;if(typeof tkLead!=='undefined'&&tkLead){tkLead.tk=null;tkLead=null;}$('tkskip').style.display='none';ground.position.y=-5500;groundTex.repeat.set(16,16);groundTile=3750;useCruiseGround(true);airfield.visible=false;gearGroup.visible=false;fars.forEach(f=>{f.m.visible=true;});$('fade').style.opacity=0;$('frost').style.opacity=.9;$('fire').style.display='';$('sight').style.display='';$('heatw').style.display='';
  CLG=0;bombs.splice(0).forEach(b=>b.m.parent&&b.m.parent.remove(b.m));clouds.forEach(c=>placeCloud(c,false));fars.forEach(f=>{f.m.position.y=f.oy;f.jo=null;});asmEnd();
  const FS=formSlots();placeSquadrons();wingmen.forEach((w,wi)=>{w.base.set(FS[wi][0],FS[wi][1],FS[wi][2]);initComp(w);w.ok=true;w.sayT=0;w.state='form';w.t=0;w.vel.set(0,0,0);w.m.rotation.set(0,0,0);w.m.position.copy(w.base);w.m.visible=true;if(!w.m.parent)scene.add(w.m);w.gunners.forEach(g=>{g.kills=0;g.claims=0;g.burst=0;g.gugup=0;g.stn=null;});});
  CREW.forEach(g=>{g.kills=0;g.claims=0;g.burst=0;g.gugup=0;});YOU.kills=0;YOU.claims=0;
  stats.shots=stats.hits=stats.kills=stats.lost=0;stats.clk={};stats.spawned=0;stats.efired=0;stats.ehit=0;stats.esc=0;stats.elost=0;stats.sk=0;stats.enhS=0;stats.rip=0;stats.kst=0;stats.cs={};chT=12;heat=0;over=false;firing=false;flakRate=0.12;
}

function launch(o,vi,vo){
  applyTheatre(camp.th||'fic');ensureCamp();if(!endless&&!coopQ&&!TRN.on&&!SMP.go)smDel();SMP.o=o;windX=rnd(-9,9);mis={t:o.t,wx:o.wx,vi,vo};if(SET.pace==='short'&&!NET.role)mis.pc=1;weather=o.wx;buildRoute(o.t,vi,vo);planMission(o);dawnPlan();tcPlan();
  const df=dif();
  const evk=o.ev?(((curTh==='bob'?BEVENTS:TDW?TDEV:JV?JVEV:EVENTS).find(e=>e.nm===o.ev)||{k:1}).k):1;
  afs=AFS.map(a=>{const I=afInfo(a.nm);return{nm:a.nm,x:a.x,y:a.y,s:a.s,n:Math.round(a.s*3.4*df*afStrength(a)*(o.ty==='div'?1.25:1)*evk),t:rnd(4,10),on:false,said:false,ret:[],rad:AR(a.s),sk:Math.min(.85,I.sk+(o.ev?.08:0)),S:0,L:0};});
  if(JV)jvCover(o);
  if(!SMP.go)ogPlan();
  flz=[...COAST.map((c,i)=>({x:c.x,y:c.y,r:COR,k:.8*(1+.1*Math.min(4,(camp.ru.in[i]||0)+(camp.ru.out[i]||0)))})),...AFS.map(a=>({x:a.x,y:a.y,r:30,k:.6})),{x:TGT[o.t].x,y:TGT[o.t].y,r:65,k:TGT[o.t].flak*.55*(1-(camp.tg[o.t]||0)*.004)}];
  flakBuild(o.t);
  startGame();
}
function startGame(){
  ckView=false;gcReset();sgReset();K13.said=0;flk.lock=0;flk.turnT=rnd(40,70);flk.chaff=0;
  hyp=0;suitOff=0;o2T=rnd(50,90);o2Busy=0;try{$('o2btn').style.display='none';$('view').style.filter='';}catch(e){}
  camera.up.set(0,1,0);
  $('screen').classList.remove('brief');
  document.body.classList.remove('menu');$('screen').classList.remove('menu','garage');garageOn=false;libShow(false);dispM.visible=false;dispE.visible=false;dispT.visible=false;dispZ.visible=false;initAudio();applyWeather(weather);resetFleet();applyRoster();loadAmmo();holesLoad();ensureCamp();refreshLivery();aceOn=false;stats.aceK=0;recSent=null;
  wingmen.forEach((w,i)=>{const f=camp.fort[i];w.name=fname(f);w.abs=false;w.abt=false;w.endk='';w.cause='';w.dtch=false;w.dtT=0;w.soft=false;if(!w.m.parent)scene.add(w.m);w.m.visible=true;
    if(f.out>0){w.abs=true;w.ok=false;w.state='gone';scene.remove(w.m);}else if(f.dm){w.hull=f.dm.hull;w.tail=f.dm.tail;w.wl=f.dm.wl;w.wr=f.dm.wr;}});
  stats.elost=0;dfReset();nyReset();ksReset();UDN.on=false;UDN.cd=12;plnReset();srbReset();rwtReset();RG.j=null;RG.nx=rnd(8,18);RG.wn=0;RG.fix=1;RG.said=0;nvReset();cdReset();ebReset(1);wtReset();hbReset();anReset();rbPlan();trPlan();czStart();JB.n={};JB.i='';
  state='play';$('screen').classList.add('off');$('lmap').style.display='none';setTurret(0,false);
  frost=0;clearCr();GCALL={};bt={};ksT=[];ksOn=0;exBusy=0;mt=0;rs=0;rstate='in';wstate='fight';queue=[];ff=1;escOn=false;AL=CRZ();alWarn=0;hurtY=0;hurtFlash=0;downRoll=0;rTmr=0;flakMsg=-99;
  bombDropped=false;bombPct=0;hudT=0;$('bombinfo').textContent='';
  wingmen.forEach(w=>{w.jn=null;});climbV=0;tkPh='';
  if(SMP.go){beginForm(true);return;}if(NET.role!=='client'){startTakeoff();return;}
  radio('Fortress 1: Tight formation. All gunners, stand by!');
  CREW.forEach((g,i)=>setTimeout(()=>{if(state==='play'&&!g.off)radio(`${g.name}: ${TNE[i]}, ${pick(['clear.','eyes open.','ready.','nothing yet.','all quiet.'])}`);},1500+i*1000));
}
function loseP(cause){
  if(state!=='play')return;
  state='down';downT=0;firing=false;P.ok=false;P.state='lost';dnCause=cause;if(!endless&&!coopQ&&!TRN.on)smDel();downSign=Math.random()<.5?-1:1;SG.res={kind:'down',where:cause==='ditch'?'sea':sgWhere()};SG.wantJump=false;
  tlAdd(cause==='ditch'?'Fortress 1 ditched':RD.on&&AL<400?'Fortress 1 came down in the fields, too low for parachutes':SG.low?'Fortress 1 abandoned, too low to go on':'Fortress 1 shot down');if(cause==='ditch'&&wdOk()){WD.pend=1;firing=false;$('fade').style.opacity=1;setTimeout(()=>{WD.pend=0;if(state!=='down')return;try{wdStart();}catch(e){console.warn('ditch',e);wdOff();endMission('down');}$('fade').style.opacity=0;},650);return;}
  if(cause==='sayap'||cause==='ekor')glbSplit(bomber,P.brk||(cause==='ekor'?'tail':'wl'));
  show('FORTRESS 1 IS DOWN!');
  if(!SG.bailSaid&&RD.on&&AL<400&&cause!=='ditch')rdSay('belly',1);   /* 30 m dari tanah: payung terjun tidak sempat kembang */
  else if(!SG.bailSaid)radio(cause==='ditch'?'Pilot: No power left. Ditching! Brace!':'Pilot: Lost control! Everybody out! BAIL OUT!');SG.bailSaid=0;
  shake=1;sndBoom&&sndBoom(.5);
}
/* ---- crew cedera ---- */
function crewHit(q,dmg){
  let bi=-1,bd=3.6;
  for(let i=0;i<GUNPOS.length;i++){const s=GUNPOS[i],d=Math.hypot(q.x-s[0],q.y-s[1],q.z-s[2]);if(d<bd){bd=d;bi=i;}}
  if(bi<0)return;
  if(Math.random()>CASU*clamp(dmg/0.6,1,4)*(1-bd/3.6))return;
  {const w=kitShield(bi,q,dmg);if(w){kitSaved(bi,w);return;}}
  const r=Math.random(),lv=r<.85?1:2; /* versi ringan: tiada kematian kru */
  if(cur===bi){
    hurtY=Math.max(hurtY,lv>1?2:1);hurtFlash=1;show(lv>1?'You are badly hurt!':'You are hurt!');
    radio(lv>1?'You: I am hit... cannot hold on properly.':'You: Just a scratch. I can still shoot.');return;
  }
  const g=CREW[bi];if(g.hurt>=lv)return;
  g.hurt=lv;g.dead=lv>=2;g.burst=0;
  radio(lv===1?`${g.full}: I am hit! Not bad, I will keep going.`:lv===2?`${g.full}: Aaargh! I am badly hurt!`:`Intercom: ${g.name}... ${g.name}, answer! No response.`);
  if(lv>1)show(`${g.full} ${lv===2?'badly hurt':'killed'}! ${TN[bi]} turret empty`);
}
const CASU=.07;

/* ---- tamat misi ---- */
const ctrF=()=>{if(JV)return 0;/* 5,500 m di khatulistiwa: sekitar -5 C, terlalu panas untuk jejak wap */const w=weather==='over'?.35:weather==='fog'?.3:weather==='haze'?.7:weather==='night'?.5:1;return w*clamp((AL-3600)/1400,0,1);};
function endMission(kind){juHome();ASM.psi=0;
  castHome();
  if(state==='end')return;
  if(NET.role==='client'&&NET.started)return;
  if(SG.res&&SG.res.kind==='neut')kind='neut';
  recAdd(kind==='neut'?'down':kind||'land');if(!endless&&!coopQ)smDel();
  kind=kind||'land';
  MLD.sad=kind==='down'||kind==='neut'||(stats.lost||0)>0||CREW.some(g=>g.hurt===3)?1:0;
  state='end';firing=false;landPh='';
  if(coopQ){$('clr').style.display='none';$('hurt').style.opacity=0;lobEnd(kind);return;}
  if(endless){$('clr').style.display='none';$('hurt').style.opacity=0;if(kind==='down'||kind==='neut')endlessDebrief('down');else showShuttle(kind);return;}
  $('clr').style.display='none';$('hurt').style.opacity=0;
  const lostP=kind==='down'||kind==='neut',WH=(SG.res&&SG.res.where)||'occ',ditch=lostP&&dnCause==='ditch'&&kind!=='neut';
  const wr=ditch?WD.res:RM.res;WD.res=RM.res=null;const fTx=f=>wr&&wr.rm&&f==='lost'?'was never found in the jungle':FATE_TXT[f];const cFate=i=>kind==='neut'?'interned':wr?wr.f(i):ditch?(Math.random()<.8?'rescued':'lost'):sgFate(WH);
  const acc=stats.shots?Math.round(100*stats.hits/stats.shots):0;
  const wk=wingmen.reduce((a,w)=>a+w.gunners.reduce((b,g)=>b+g.kills,0),0);
  const wc=wingmen.reduce((a,w)=>a+w.gunners.reduce((b,g)=>b+(g.claims||0),0),0);
  const ek=stats.ek||0,ec=stats.ecl||0;
  const alive=fleet.filter(x=>x.ok).length,we=DE?[P.e[0],P.e[2]].filter(v=>v>0).length:P.e.filter(v=>v>0).length;
  const CAUSEN={sayap:'wing',ekor:'tail',badan:'fuselage',api:'fire'};
  const LQ={lembut:'a smooth landing',kasar:'a rough landing',perut:'a belly landing'};
  const sv=dnCause==='ditch'?.8:dnCause==='sayap'?.35:dnCause==='ekor'?.5:dnCause==='badan'?.3:.45;
  const notes=[];czBase(lostP);
  CREW.forEach((g,i)=>{
    const r=camp.crew[i];if(g.off)return;
    if(g.sub){r.out=Math.max(1,r.out);if(lostP){const f=cFate(i);if(f!=='back'&&f!=='rescued')notes.push(`${g.full} ${fTx(f)}`);}return;}
    let fate='ok';
    if(g.hurt===3)fate='kia';else if(lostP){const f=cFate(i);fate=f==='back'||f==='rescued'?'ok':f;if(fate==='ok'&&f==='rescued')notes.push(`${r.full} ${FATE_TXT.rescued}`);}
    if(fate!=='ok'){notes.push(`${r.full} ${fTx(fate)||'missing'}`);camp.crew[i]=newRook();camp.fallen=(camp.fallen||[]);camp.fallen.push({nm:r.nm,m:camp.m+1,fate});}
    else{
      if(g.hurt)r.hw=camp.m+1;r.msn++;r.xp+=1+lvl('hosp');r.k=(r.k||0)+(g.kills||0);promote(r,notes);
      if(g.hurt===2){r.out=mdOut(g,Math.max(1,3-lvl('hosp')));czMed(g,Math.max(1,3-lvl('hosp')),r.out);notes.push(`${r.full} badly wounded, in hospital`);}
      else if(g.hurt===1){r.out=mdOut(g,lvl('hosp')>=1?0:1);czMed(g,lvl('hosp')>=1?0:1,r.out);notes.push(`${r.full} lightly wounded${r.out?', a few days in hospital':', recovered at once'}`);}
    }
  });
  {const sc=netScore();if(sc.length>1)notes.push('Co-op scoreboard: '+sc.map(x=>x[0]+' '+x[1]).join(', '));}
  if(lostP){const yf=kind==='neut'?'interned':wr?wr.you:ditch?(Math.random()<.85?'rescued':'lost'):sgFate(WH,1);
    if(wr)notes.push(wr.t);notes.unshift(`You ${fTx(yf).replace(/^was /,'were ')}${kind==='neut'?' in '+SG.res.to:''}.`);
    if(yf!=='back'&&yf!=='rescued'){if(SET.fate==='easy'){const dd=Math.round(rnd(20,60));camp.date=(camp.date||0)+dd*864e5;notes.push(yf==='pow'||yf==='interned'?`You escaped and reached ${DE?'France':LBR?'Morotai':TDW?'Benghazi':JV?'Java':'England'} after ${dd} days.`:`You turned up in ${DE?'France':TDW?'Cairo':JV?'Java':'England'} ${dd} days later.`);}
      else camp.over={f:yf,m:camp.m+1,d:camp.date,to:SG.res&&SG.res.to||'',k:(camp.kills||0)};}}
  if(hurtY)notes.push(hurtY>1?'You were badly hurt but recovered in hospital':'You were lightly hurt');
  const dmgNow={e:P.e.slice(),wl:P.wl,wr:P.wr,hull:P.hull,tail:P.tail};
  const rp=45+25*lvl('hang'),R=v=>Math.round(v);   /* pembaikan berlaku hari demi hari dalam kalendar */
  camp.P=lostP?{e:[100,100,100,100],wl:100,wr:100,hull:100,tail:100}:{e:dmgNow.e.map(R),wl:R(dmgNow.wl),wr:R(dmgNow.wr),hull:R(dmgNow.hull),tail:R(dmgNow.tail)};
  try{ripFix(lostP,rp);if(lostP)kitLost(notes);}catch(e){}
  if(lostP){camp.holes=[];camp.patches=[];}else if(camp.holes&&camp.holes.length){const rem=camp.holes.splice(0,Math.ceil(camp.holes.length*Math.min(1,(rp+10)/100)));camp.patches=camp.patches||[];rem.forEach(h=>{if(Math.random()<.5)camp.patches.push([h[0],h[1],h[2],Math.random()*6.28]);});if(camp.patches.length>40)camp.patches.splice(0,camp.patches.length-40);}
  ensureCamp();try{wrEnd(lostP,alive);BSU.tab='news';WRL.i=undefined;}catch(e){console.error(e);}
  const tg0=(mis&&camp.tg[mis.t])||0;
  wingmen.forEach((w,i)=>{const f=camp.fort[i];
    if(w.abt){notes.push(`${w.name} aborted with engine trouble`);return;}
    if(!w.abs)f.msn=(f.msn||0)+1;
    if(w.abs)return;
    if(w.ok){const nm=fname(f),dm={hull:w.hull,tail:w.tail,wl:w.wl,wr:w.wr},dead=w.e.filter(v=>v<=0).length,minV=Math.min(dm.hull,dm.tail,dm.wl,dm.wr);
      if(minV<40||dead>=2){f.out=1;f.dm=null;notes.push(`${nm} is badly damaged, in the repair hangar`);}
      else if(minV<92||dead){f.dm={hull:Math.min(100,dm.hull+22),tail:Math.min(100,dm.tail+22),wl:Math.min(100,dm.wl+22),wr:Math.min(100,dm.wr+22)};if(f.dm.hull>=100&&f.dm.tail>=100&&f.dm.wl>=100&&f.dm.wr>=100)f.dm=null;else notes.push(`${nm} flies on with battle damage (patched up, not fully repaired)`);}
      else f.dm=null;}
    if(!w.ok&&w.state!=='form'){
      const nm=fname(f),k=w.endk||'shot';
      if(k==='base'){f.out=1;notes.push(`${nm} made an emergency landing and needs repairs`);}
      else if(k==='ditch'){f.out=2;const N=DE?5:10,sv=Math.round((w.sv||rnd(.4,.75))*N);if(w.ss==='exact'||w.ss==='off'||w.ss==='none')czHit('ss'+i,w.ss==='exact',w.ss==='exact'?`The right position of ${w.name} was sent`:w.ss==='off'?`The position sent for ${w.name} was wrong`:`Nobody sent the position of ${w.name}`,`${sv} of ${N} men were pulled out of the sea`,1);notes.push(`${nm} ditched at sea, ${sv}/${N} crew rescued${w.ss==='exact'?'. Your position was right':w.ss==='off'?'. The boat searched in the wrong place':w.ss==='none'?'. Nobody sent their position':''}`);if(w.ss==='exact'&&sv>=N*.4)camp.sea={m:camp.m+1,n:nm};camp.mem.push({n:nm,m:camp.m+1,why:`at sea, ${sv}/${N} rescued`});}
      else if(k==='neut'){f.out=3;notes.push(`${nm} landed in a neutral country, crew interned`);camp.mem.push({n:nm,m:camp.m+1,why:'interned in a neutral country'});}
      else if(k==='pow'){f.out=2;notes.push(`${nm} lost in enemy territory`);camp.mem.push({n:nm,m:camp.m+1,why:'lost in enemy territory'});}
      else{f.out=2;notes.push(`${nm} shot down (${CAUSEN[w.cause]||'fuselage'})`);camp.mem.push({n:nm,m:camp.m+1,why:'shot down: '+(CAUSEN[w.cause]||'fuselage')});}
    }});
  if(camp.mem.length>20)camp.mem.splice(0,camp.mem.length-20);
  if(mis&&bombDropped&&!mis.sec){for(const k in camp.tg)camp.tg[k]=Math.max(0,camp.tg[k]-6);camp.tg[mis.t]=Math.min(100,(camp.tg[mis.t]||0)+Math.round(bombPct*.6));}
  {const le={m:camp.m+1,t:mis?mis.t:0,wx:mis?mis.wx:'clear',b:bombDropped?bombPct:-1,k:stats.kills,l:stats.lost,ok:!lostP,yk:YOU.kills,h:holeS.length,dt:fmtDate(camp.date),ty:mis&&mis.ty||'std',rc:mis&&mis.recalled?1:0,ev:mis&&mis.ev||'',sec:mis&&mis.sec?1:0,tl:(stats.tl||[]).slice(0,16)};if(mis&&mis.ev&&!mis.recalled){camp.evDone=camp.evDone||{};camp.evDone[mis.ev]=1;}try{le.d=diaryText(le);le.by=CREW[(Math.random()*CREW.length)|0].name;}catch(e){}camp.log.push(le);}if(camp.log.length>25)camp.log.shift();
  const bp=bombDropped?bombPct*(mis&&mis.sec?.6:1):(mis&&mis.ty==='div'&&mis.divDone?55:0);
  const earn=Math.round((bp*.45+stats.kills*3+alive*3+(lostP?0:15))*(1-tg0/170)*(mis&&mis.recalled?.3:1))+25*(stats.aceK||0);
  if(mis&&mis.recalled)notes.push('Mission RECALLED: it does not count toward the tour');
  if(mis&&mis.home)notes.push('Bombs brought home: target covered');{const q=plnNote();if(q&&!lostP)notes.push(q);}
  camp.cr+=earn;camp.kills+=stats.kills;camp.lost+=stats.lost;camp.yk+=YOU.kills;
  const MD=[];
  if(DE){const has=k=>camp.med.some(m=>m.indexOf(k)===0),ny=camp.yk+YOU.kills,nm=camp.m+((mis&&mis.recalled)?0:1);
    /* Luftwaffe 1940: Fliegerschützenabzeichen selepas feindflug pertama, EK II / EK I ikut prestasi dan bilangan feindflug, Frontflugspange (Bronze 20), Ehrenpokal */
    if(!lostP&&!has('Fliegerschützenabzeichen'))MD.push('Fliegerschützenabzeichen: Air Gunner Badge, first sortie against the enemy');
    if(!has('Eisernes Kreuz 2.')&&(ny>=2||nm>=8)&&!lostP)MD.push('Eisernes Kreuz 2. Klasse (Iron Cross 2nd Class)');
    if(has('Eisernes Kreuz 2.')&&!has('Eisernes Kreuz 1.')&&(ny>=7||nm>=22)&&!lostP)MD.push('Eisernes Kreuz 1. Klasse (Iron Cross 1st Class)');
    if(nm===20)MD.push('Frontflugspange für Kampfflieger in Bronze (Bomber Clasp, 20 sorties)');
    if(has('Eisernes Kreuz 1.')&&!has('Ehrenpokal')&&ny>=12)MD.push('Ehrenpokal für besondere Leistung im Luftkrieg (Honour Goblet)');
    if(stats.aceK)MD.push('Anerkennungsurkunde: commendation, enemy ace shot down');
    if(bombPct>=85)MD.push(`Staffel commendation: bombs ${bombPct}% on target`);
    if(alive===5)MD.push('Staffel commendation: every Heinkel returned');
    if(!lostP&&landQ==='perut')MD.push('Commendation: belly landing at Vendeville');
    if(!lostP&&P.hp<45)MD.push('Commendation: brought a wreck home');}
  else{
  if(!lostP)MD.push('Safe Return Medal: landed with your own ship');
  if(stats.aceK)MD.push('Ace Hunter Medal: enemy ace shot down');
  if(YOU.kills>=3)MD.push(`Marksman Medal: ${YOU.kills} enemies downed`);
  if(bombPct>=85)MD.push(`Bombardier Pin: bombs ${bombPct}% accurate`);
  if(alive===5)MD.push('Formation Guardian Medal: every fortress returned');
  if(!lostP&&landQ==='perut')MD.push('Brave Landing Medal: belly landing');
  if(!lostP&&P.hp<45)MD.push('Battered Ship Medal: came home in a wreck');
  if(stats.shots>60&&acc>=15)MD.push(`Sharp Eye Medal: ${acc}% accuracy`);}
  if(!(mis&&mis.recalled))camp.m++;
  if(camp.m%5===0&&camp.m<tourN())camp.letter=pickLetter();
  if(!DE&&camp.m===5)MD.push('Air Ribbon: 5 missions');
  if(!DE&&camp.m===10)MD.push('Air Medal: 10 missions');
  if(camp.m>=tourN())MD.push(DE?`Einsatz abgeschlossen: ${tourN()} Feindflüge, posted to a training unit`:`Tour Complete Medal: ${tourN()} missions`);
  MD.forEach(m=>camp.med.push(m));
  try{intelUpdate(notes);}catch(e){}
  try{stressUpdate(notes,lostP);}catch(e){}
  const chH=chuteHTML();czEnd(lostP);klGo(mis&&mis.recalled?'recall':'');klEnd(camp.log[camp.log.length-1],lostP);camp.offers=null;saveCamp();saved=camp;vmSave();
  const T=TGT[(mis||{t:0}).t];
  const rows=CREW.filter(g=>!g.off).map(g=>`<tr><td style="white-space:nowrap">· ${g.full}</td><td style="text-align:center">${g.claims||0}</td><td>${g.kills}</td></tr>`).join('');
  $('card').className='card';
  $('card').innerHTML=`<h1>${DE?'EINSATZBERICHT':'DEBRIEF'}</h1>${DE?'<p style="font-size:11px;opacity:.7;margin:-6px 0 4px">Mission report to the Ic, Gefechtsstand KG 53</p>':''}<p class="sub">${mis&&mis.ty?`<b style="color:${MTN[mis.ty][1]}">${MTN[mis.ty][0]}${mis.recalled?' · RECALLED':''}</b><br>`:''}${kind==='neut'?'INTERNED IN '+((SG.res&&SG.res.to)||'').toUpperCase():lostP?(DE?'ANTON IS DOWN':'FORTRESS 1 IS DOWN'):`${DE?'Anton is back at Vendeville':'Flying Fortress is home'}: ${LQ[landQ]||'safe'}, ${we} engines running`}<br>${T.n}</p>
  <table style="width:100%;font-size:11.5px"><tr style="opacity:.75;font-size:10.5px"><td></td><td style="text-align:center">Claimed</td><td>Confirmed</td></tr>
  <tr><td style="white-space:nowrap">You <small>${acc}% hits</small></td><td style="text-align:center">${YOU.claims||0}</td><td>${YOU.kills}</td></tr>
  ${rows}
  <tr><td style="white-space:nowrap">· Other ${DE?'Heinkels':'fortresses'}</td><td style="text-align:center">${wc}</td><td>${wk}</td></tr>${TDW||JV&&!(LBR&&lbLit())?'':`<tr><td style="white-space:nowrap">· ${DE?'Bf 109 escort':escW('Mustang')}</td><td style="text-align:center">${ec}</td><td>${ek}</td></tr>`}
  <tr><td style="white-space:nowrap"><b>Enemies downed</b></td><td></td><td><b>${stats.kills}</b></td></tr></table>
  <p style="font-size:11px;opacity:.7;margin:2px 0">Claimed = gunners who scored hits. Confirmed = the one who brought it down.</p>
  ${rdReport()}<table><tr><td>Bombs on target</td><td><b>${bombPct}%</b></td></tr>${stats.rip?`<tr><td>Flak holes in the skin</td><td><b>${stats.rip}${(camp.rips||[]).length&&!lostP?`, ${camp.rips.length} still open`:''}</b></td></tr>`:''}${stats.kst?`<tr><td>Splinters stopped by armour</td><td><b>${stats.kst}</b></td></tr>`:''}${NV.fx&&NV.fx.length?`<tr><td>Your position fixes</td><td><b>${NV.fx.length}, best ${DE?Math.round(Math.min(...NV.fx))+' km':Math.round(Math.min(...NV.fx)*.621)+' miles'} out</b></td></tr>`:''}${NV.wr*KMU>=6?`<tr><td>Farthest off course</td><td><b>${nvKm(NV.wr)}</b></td></tr>`:''}${BS.res&&BS.txt&&bombDropped?`<tr><td>Your bombs</td><td><b>${BS.txt.charAt(0)+BS.txt.slice(1).toLowerCase()}</b></td></tr>`:''}
  <tr><td>${DE?'Heinkels':'Fortresses'} safe</td><td><b>${alive}/5</b></td></tr>
  ${SQ.lost+SQ.strag+SQ.sea+SQ.late?`<tr><td>Other squadrons</td><td><b>${12-SQ.lost-SQ.strag-SQ.sea}/12</b>${SQ.late?` <small>${SQ.late} late</small>`:''}${SQ.sea?` <small>${SQ.sea} ditched</small>`:''}</td></tr>`:''}
  <tr><td>Your hull</td><td><b>${lostP?0:Math.round(P.hp)}%</b></td></tr>
  <tr><td>Credit earned</td><td><b>+${earn}</b></td></tr></table>
  ${czHTML()}
  ${notes.length?`<p style="text-align:left;font-size:12px;margin:8px 0 0">CREW:<br>${notes.map(n=>'· '+n).join('<br>')}</p>`:''}
  ${MD.length?`<p style="text-align:left;font-size:12px;margin:8px 0 0">${MD.map(m=>'★ '+m).join('<br>')}</p>`:''}
  ${gcHTML()}
  ${NY.ff?`<p class="sub" style="margin:6px 0 0">${NY.ff} of your rounds hit friendly aircraft.</p>`:''}${chH}
  ${stats.tl&&stats.tl.length?`<details open style="text-align:left;font-size:11.5px;margin-top:8px"><summary>${DE?'Ic DEBRIEFING · FLIGHT LOG (Flugbuch)':'S-2 INTERROGATION · MISSION TIMELINE'}</summary>${stats.tl.map(x=>`<div><span style="color:var(--amber)">${x[0]}</span> · ${x[1]}</div>`).join('')}</details>`:''}
  <button id="go2">BASE</button>`;
  $('screen').classList.remove('off');gcPlay();
  $('go2').addEventListener('click',showBase);
}
/* ---- skrin: pengenalan, pangkalan, peta ---- */
let selO=0,selIn=1,selOut=1;
const UPN={curt:DE?['Beam armour','Stops most splinters that come through the plates']:['Flak curtains','Stops most splinters that come through the curtain'],armr:DE?['Rear armour','Protects the cabin from fire dead astern']:['Flak vests','Stops most splinters that hit the chest or back. The waist gunners already have theirs'],ext:['Engine fire bottles','One more try when the first bottle fails'],arm:['Gun heaters','Heated guns jam far less in the cold'],hang:['Hangar','More of the ship repaired after each mission'],hosp:['Crew training','Skill grows faster, wounded men return sooner'],tank:DE?['Escort fuel','Bf 109 escort flies 25 km farther']:['Mustang tanks','Escort flies 130 km farther']};
const upCost=k=>50*(lvl(k)+1);
function setMenuLook(on,gar){
  document.body.classList.toggle('menu',on);
  $('screen').classList.remove('off');$('screen').classList.toggle('menu',on&&!gar);$('screen').classList.toggle('garage',!!gar);
  $('card').className='card';
}
function menuBoot(){
  endless=false;if(realCamp){camp=realCamp;realCamp=null;}
  if(PB.up&&PB.on&&state==='menu'&&!garageOn&&PB.key===pbKey())return;   /* kembali dari tetapan atau rekod: pangkalan terus hidup */
  state='menu';garageOn=false;mT=0;mI=0;ext=false;kcT=0;document.body.classList.remove('ext');
  resetFleet();wingmen.forEach((w,i)=>{if(!w.m.parent)scene.add(w.m);w.m.visible=true;w.ok=true;w.state='form';});
  PB.on=false;weather='dawn';applyWeather('dawn');refreshLivery();applyFrame();if(PB.up){if(PB.g){pbClear();PB.r.visible=false;}pbOn();}
}
/* menu utama sahaja tanpa panel; skrin lain dalam menu (tetapan, rekod, cara main, co-op, teater) dapat panel gelap supaya teks jelas atas latar 3D */
new MutationObserver(()=>{const c=$('card');c.classList.toggle('mm',!!c.querySelector('#facs'));}).observe($('card'),{childList:true});
function showMenu(){
  menuBoot();setMenuLook(true,false);
  const SF=smGet();if(SF)applyTheatre(SF.camp.th||'fic');const best=(()=>{try{return +localStorage.getItem(ENDK)||0;}catch(e){return 0;}})();
  const sd=saved&&saved.date?new Date(saved.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'';
  $('card').innerHTML=`<div id="mtt">${DE?'<b>BATTLE OF BRITAIN</b><i>HE 111 GUNNER · 1940</i>':LBR?'<b>BORNEO</b><i>B-24 GUNNER · 1944-45</i>':TDW?'<b>TIDAL WAVE</b><i>B-24 GUNNER · 1943</i>':JV?'<b>MALAYA & BORNEO</b><i>B-17 GUNNER · 1942</i>':'<b>FLYING FORTRESS</b><i>B-17 GUNNER · 1943-44</i>'}</div>${facStrip()}${jvStrip()}
  <div class="mr">${SF?`<button id="fly" class="pri">CONTINUE MISSION<small>${smTx(SF)}</small></button>`:saved?`<button id="cont" class="pri">CONTINUE CAMPAIGN<small>Mission ${saved.m+1}${sd?' · '+sd:''}</small></button>`:`<button id="nw" class="pri">START CAMPAIGN</button>`}</div>
  <div class="mg">${saved||SF?'<button id="nw">NEW CAMPAIGN</button>':''}<button id="endl">ENDLESS${best?` · ${best}`:''}</button><button id="coop">CO-OP</button><button id="boot"${saved||SF?'':' style="grid-column:1/-1"'}>${saved||trnRec().gun?'BOOT CAMP':'BOOT CAMP · START HERE'}</button></div>
  <div class="mg q"><button id="gar">GARAGE</button><button id="rec">RECORDS</button><button id="set">SETTINGS</button><button id="how">MANUAL</button></div><div id="ver" style="margin-top:8px;font:600 11px HUD,sans-serif;letter-spacing:.08em;opacity:.62;text-align:center">VERSION ${VER}</div>`;verChk();
  facWire();jvWire();
  if($('fly'))$('fly').addEventListener('click',()=>{document.body.classList.remove('menu');$('screen').classList.remove('menu');if(!smLoad())showBase();});
  if($('cont'))$('cont').addEventListener('click',()=>{document.body.classList.remove('menu');$('screen').classList.remove('menu');camp=saved;showBase();});
  $('nw').addEventListener('click',showTheatrePick);
  $('coop').addEventListener('click',()=>showCoop(''));$('boot').addEventListener('click',()=>showBoot());$('endl').addEventListener('click',startEndless);$('gar').addEventListener('click',showGarage);$('set').addEventListener('click',showSettings);$('how').addEventListener('click',showHow);$('rec').addEventListener('click',showRecords);
}
const showIntro=showMenu;
function showTheatrePick(){
  const mk=(id,t,d,p)=>`<button id="th_${id}" class="${p?'pri':''}">${t}<br><small style="opacity:.8;font-weight:normal">${d}</small></button>`;
  $('card').innerHTML=`<div class="mtitle" style="font-size:26px">${DE?'LUFTWAFFE':'USAAF'} · NEW CAMPAIGN</div><p style="font-size:12px;margin:10px 0 4px">Each campaign is locked to one theatre. ${DE?'The Luftwaffe':'The USAAF'} keeps its own campaign save; switching air force on the main menu does not touch it.</p>
  ${DE?mk('bob','BATTLE OF BRITAIN 1940','KG 53 from Lille-Vendeville, 10 July to 31 October 1940. Convoys, radar, RAF airfields, London. MG 15 drums, Spitfires and Hurricanes, Bf 109 escort at the edge of its range.',1)
  :TDW?mk('plo','OPERATION TIDAL WAVE 1943','98th Bomb Group from Benghazi, July and August 1943. Sicily, Naples, the first raid on Rome, low-level practice in the desert, and then the oil refineries of Ploesti at treetop height. No escort. 6-mission tour.',1)
  :LBR?mk('bor','BORNEO 1944-45','307th Bomb Group from Noemfoor and Morotai, October 1944 to July 1945. Balikpapan, Brunei Bay, Labuan, Miri, Tarakan. Long hours over water, flak at the oil towns, and jungle below. 25-mission tour.',1):JV?mk('mal','MALAYA & BORNEO 1942','19th Bomb Group from Java, 29 December 1941 to 1 March 1942. Miri, Kuching, Kuala Lumpur, Kuantan, Balikpapan. Few ships, no escort, Zeros and Ki-43s. 20-mission tour.',1):mk('eur','EUROPE 1943-44','Real map: Thurleigh to Wilhelmshaven, Schweinfurt, Regensburg, Berlin. Missions unlock as you progress.',1)+mk('e44','EUROPE 1944','Start March 1944: Big B, P-51s all the way, chaff, D-Day, K-13 sights later in the year. 30-mission tour.')+mk('fic','FICTIONAL THEATRE','Original fictional map, 5 targets.')}<button id="bk" class="ghost">BACK</button>`;
  const go=(id,y)=>{document.body.classList.remove('menu');$('screen').classList.remove('menu');smDel();applyTheatre(id);camp=newCamp();camp.th=id;if(y===1944){camp.date=Date.UTC(1944,2,1);camp.tour=30;}if(id==='bob'){camp.date=Date.UTC(1940,6,10);camp.tour=30;}if(id==='mal'){camp.date=Date.UTC(1941,11,29);camp.tour=20;}if(id==='bor'){camp.date=Date.UTC(1944,9,9);camp.tour=25;}if(id==='plo'){camp.date=TDDAY[0];camp.tour=6;}saveCamp();saved=camp;showMap();};
  if(DE)$('th_bob').addEventListener('click',()=>go('bob'));
  else if(TDW)$('th_plo').addEventListener('click',()=>go('plo'));
  else if(LBR)$('th_bor').addEventListener('click',()=>go('bor'));else if(JV)$('th_mal').addEventListener('click',()=>go('mal'));
  else{$('th_e44').addEventListener('click',()=>go('eur',1944));$('th_eur').addEventListener('click',()=>go('eur'));$('th_fic').addEventListener('click',()=>go('fic'));}
  $('bk').addEventListener('click',showMenu);
}
/* jalur pilihan tentera udara (gaya pilih pihak di depan) */
/* fon tajuk: Black Ops One (Google Fonts / Fontsource, SIL OFL 1.1), terbenam supaya sama di semua fon */
{const st=document.createElement('style');st.textContent="@font-face{font-family:'BOps';src:url(data:font/woff2;base64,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) format('woff2');font-display:swap}";document.head.appendChild(st);}
const FACS=[{id:'us',n:'USAAF',s:'B-17G',t:'1943-44',u:'8th Air Force · England',ic:'<svg viewBox="0 0 60 36"><rect x="2" y="13" width="56" height="10" fill="#fff"/><rect x="2" y="15.5" width="56" height="5" fill="#b22"/><circle cx="30" cy="18" r="16" fill="#1d2a5e"/><polygon fill="#fff" points="30,4 33.6,14.2 44.3,14.3 35.7,20.7 38.9,31 30,24.8 21.1,31 24.3,20.7 15.7,14.3 26.4,14.2"/></svg>'},
 {id:'de',n:'LUFTWAFFE',s:'He 111H',t:'1940',u:'KG 53 Legion Condor · France',ic:'<svg viewBox="0 0 60 36"><path d="M24 2h12v10h10v12H36v10H24V24H14V12h10z" fill="#fff"/><path d="M26.5 4.5h7v10h10v7h-10v10h-7v-10h-10v-7h10z" fill="#111"/></svg>'},
 {id:'raf',n:'RAF',s:'Lancaster',t:'Soon',u:'Bomber Command · night',ic:'<svg viewBox="0 0 60 36"><circle cx="30" cy="18" r="16" fill="#1d2a5e"/><circle cx="30" cy="18" r="10.5" fill="#fff"/><circle cx="30" cy="18" r="5.5" fill="#b22"/></svg>',off:1}];
function facStrip(){const cur=DE?'de':'us',F=LBR?{u:'307th Bomb Group "Long Rangers" · Morotai'}:TDW?{u:'98th Bomb Group "Pyramiders" · Benghazi, Libya'}:JV?{u:'19th Bomb Group · Singosari, Java'}:FACS.find(f=>f.id===cur);
  return `<style>#facs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:12px 0 0}
  #facs .fc{margin:0!important;padding:9px 2px 8px!important;text-align:center!important;width:auto!important;overflow:hidden;min-height:0;border:1px solid rgba(255,255,255,.14);background:rgba(10,12,14,.5);text-align:center;line-height:1.1;border-radius:6px;opacity:.6;position:relative}
  #facs .fc svg{width:38px;height:23px;display:block;margin:0 auto 6px}#facs .fc b{display:block;font-size:12px;letter-spacing:1.5px;white-space:nowrap}#facs .fc small{display:block;font-size:10px;line-height:1.3;margin-top:3px;opacity:.8;white-space:nowrap}
  #facs .fc.on{opacity:1;border-color:#e8c25a;background:rgba(60,48,14,.72);box-shadow:0 0 0 1px #e8c25a inset,0 0 14px rgba(232,194,90,.3)}#facs .fc.on b{color:#ffd27a}
  #facs .fc.on:before{content:'';position:absolute;left:50%;bottom:-7px;margin-left:-6px;border:6px solid transparent;border-bottom:0;border-top-color:#e8c25a}
  #facs .fc.off{opacity:.3}#facu{font-size:11px;letter-spacing:.5px;text-align:center;margin:10px 0 0;color:#f4e3b8;text-shadow:0 1px 3px #000,0 0 8px #000}#facnote{font-size:11px;margin:4px 0 0;color:#ffd27a;text-align:center;min-height:0}
  #mtt{text-align:center;margin:4px 0 2px}#mtt b{display:block;font:normal ${DE?'clamp(22px,7.4vw,42px)':'clamp(28px,10vw,48px)'}/1 'BOps',Impact,'Arial Narrow Bold','Haettenschweiler','Franklin Gothic Bold',sans-serif;letter-spacing:2px;color:#f3dfae;text-shadow:0 2px 0 #6b4a1c,0 4px 12px rgba(0,0,0,.6)}
  #mtt i{display:block;font-style:normal;font:bold clamp(10px,3.2vw,13px) 'Courier New',monospace;letter-spacing:3px;color:#ffd27a;margin-top:8px;text-shadow:0 1px 3px #000}
  .mg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.mg button{margin:0!important;padding:12px 6px!important;font-size:14px!important;text-align:center}
  #card button.pri small{display:block;font-size:11px;opacity:.75;margin-top:3px;letter-spacing:.5px}</style>
  <div id="facs">${FACS.map(f=>`<button class="fc${f.id===cur?' on':''}${f.off?' off':''}" data-f="${f.id}">${f.ic}<b>${f.n}</b><small>${(JV||TDW)&&f.id==='us'?TDW?'B-24D · 1943':LBR?'B-24D · 1944-45':'B-17E · 1942':f.s+(f.off?'':' · '+f.t)}</small></button>`).join('')}</div><p id="facu">${F.u}</p><p id="facnote"></p>`;}
function facWire(){document.querySelectorAll('#facs .fc').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f,cur=DE?'de':'us';
  if(f==='raf'){$('facnote').textContent='RAF Bomber Command is not built yet.';return;}
  if(f===cur){$('facnote').textContent='';return;}
  if(!b.dataset.k){document.querySelectorAll('#facs .fc').forEach(x=>delete x.dataset.k);b.dataset.k='1';$('facnote').textContent=`Tap ${FACS.find(x=>x.id===f).n} again to switch. The game reloads; each air force keeps its own campaign.`;return;}
  try{localStorage.setItem(FACK,f);}catch(e){}$('card').innerHTML='<div class="mtitle">LOADING...</div>';location.reload();}));}

const RECK='kubuTerbangRec1';
function recGet(){let r={};try{r=JSON.parse(localStorage.getItem(RECK)||'{}')||{};}catch(e){}return Object.assign({sorties:0,landed:0,downed:0,kills:0,mine:0,aces:0,shots:0,hits:0,best:0,coop:0,endless:0},r);}
let recSent=null;
function recAdd(kind){if(TRN.on)return;
  try{const r=recGet(),o=recSent||{kills:0,mine:0,aces:0,shots:0,hits:0};
    const c={kills:stats.kills|0,mine:YOU.kills|0,aces:stats.aceK|0,shots:stats.shots|0,hits:stats.hits|0};
    for(const k in c){if(c[k]<o[k])o[k]=0;}
    r.kills+=c.kills-o.kills;r.mine+=c.mine-o.mine;r.aces+=c.aces-o.aces;r.shots+=c.shots-o.shots;r.hits+=c.hits-o.hits;r.best=Math.max(r.best,c.mine);
    if(kind){r.sorties++;if(kind==='down')r.downed++;else r.landed++;if(endless)r.endless++;if(NET.role)r.coop++;recSent=null;}else recSent=c;
    localStorage.setItem(RECK,JSON.stringify(r));}catch(e){}
}
/* autosave: simpan rekod tanpa perlu pemain buat apa-apa */
setInterval(()=>{if(state==='play'&&!(NET.role==='client'))recAdd();},20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(state==='play'||state==='landing'||state==='down')&&NET.role!=='client')recAdd();});
addEventListener('pagehide',()=>{if((state==='play'||state==='landing'||state==='down')&&NET.role!=='client')recAdd();});
function showRecords(){
  const r=recGet(),acc=r.shots?Math.round(100*r.hits/r.shots):0;
  const row=(a,b)=>`<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #3a3420;font-size:13px"><span>${a}</span><b style="color:#ffc24a">${b}</b></div>`;
  $('card').innerHTML=`<div class="mtitle" style="font-size:26px">RECORDS</div>
  ${row('Sorties flown',r.sorties)}${row('Returned to base',r.landed)}${row('Fortress lost',r.downed)}${row('Enemy fighters downed (all guns)',r.kills)}${row('Your own kills',r.mine)}${row('Best single mission (yours)',r.best)}${row('Aces shot down',r.aces)}${row('Rounds fired',r.shots)}${row('Accuracy',acc+'%')}${row('Co-op sorties',r.coop)}${row('Endless runs',r.endless)}
  <button id="farc">FILM ARCHIVE</button><button id="bk" class="pri">BACK</button>`;
  $('farc').addEventListener('click',showFilmArc);$('bk').addEventListener('click',showMenu);
}
function showHow(){setTimeout(()=>{const c=$('card');if(c&&!c.querySelector('.cred')){const p=document.createElement('p');p.className='cred';p.style.cssText='font-size:10px;opacity:.6;margin-top:10px';p.textContent=GLB_CREDIT+(JV?' · A6M2 Zero: FlightGear A6M2 by Syd Adams and Tatsuhiro Nishioka, GPL v2 or later · Ki-43: "Nakajima Ki-43 Hayabusa" by 42manako (sketchfab.com/42manako), CC BY 4.0, yellow wing bands painted over · Nakajima B5N "Kate" and Aichi D3A "Val" by helijah (sketchfab.com/helijah), CC BY 4.0, simplified, Val tail repainted · "Japanese destroyer Kikuzuki in 1942" by DD KIKUZUKI ASSOC. (sketchfab.com/kikuzukikai), CC BY 4.0, simplified · "Pby" by manilov.ap (sketchfab.com/manilov.ap), CC BY 4.0, markings changed to early 1942':'')+(DE?' · Vehicles: "opel blitz" by mamont nikita (sketchfab.com/mamontnikita62) · "WW2 Ambulance Van (based on Opel) FREE" by Libau Media (sketchfab.com/robinmikart), CC BY 4.0, repainted and simplified':' · B-24D: "Consolidated B-24 Liberator" by helijah (sketchfab.com/helijah), CC BY 4.0, repainted · Vehicles: "Willys MB Jeep_Texture Update" by BedoyaCamilo (sketchfab.com/BedoyaCamilo) · "Ambulance - WW2" by Andy woodhead (sketchfab.com/Andywoodhead), CC BY 4.0, repainted and simplified')+(JV?' · P-38: "p38.zip" by helijah (sketchfab.com/helijah), CC BY 4.0, simplified and repainted · "soldier" and "japan soldier" by Chernov-Egor (sketchfab.com/Chernov-Egor) · "Broadleaf plants pack (gameready, LODs)" by LOLIPOP (sketchfab.com/lolipop_1707), "Mandau-dayak" by cristianelza127 (sketchfab.com/cristianelza127), "Tameng Dayak (shield)" by apasipepgapuak (sketchfab.com/apasipepgapuak), "Wicker Basket_10_MB" by Mehdi Shahsavan (sketchfab.com/ahmagh2e), "bamboo" by evolveduk (sketchfab.com/evolveduk), "Snake Cobra (Head Up) Animated" by Kim.David.Hauser (sketchfab.com/Kim.David.Hauser), CC BY 4.0, simplified and repainted · "SBD-3 Scene" (truck, bomb cart, ladder, crates) by United4192 (sketchfab.com/United4192) and "FREE WWII Army Truck Collection (based on Opel)" by Libau Media (sketchfab.com/robinmikart), CC BY 4.0, simplified · "Piper L-4H Grasshopper / Cub" by mgg8 (sketchfab.com/mgg8), CC0, repainted; it stands in for the Austers that really used the bamboo strip · Japanese voices: Open JTalk with "HTS Voice NIT ATR503 M001" by the HTS Working Group, Nagoya Institute of Technology, CC BY 3.0, pitch and tone changed · Music samples: VSCO 2 CE and VCSL by Versilian Studios, CC0 · "Liberty ship" by AlanTinka (sketchfab.com/AlanTinka) · "Simple House" by COSdelque (sketchfab.com/COSdelque) · "Banana Tree" by DJMiddi (sketchfab.com/DJMiddi) · "Jungle Tree" by kobaltsecond6c7d6150917a4267 (sketchfab.com/kobaltsecond6c7d6150917a4267), CC BY 4.0, simplified':'')+(GLB.on?'':' · (model not loaded yet)');c.appendChild(p);}},0);
  $('card').innerHTML=`<div class="mtitle" style="font-size:26px">HOW TO PLAY</div>
  <p style="font-size:12.5px;line-height:1.5">You are the gunner. Drag the screen to aim, press FIRE. Switch turrets with the buttons below. Guns heat up and can jam (CLEAR JAM). The other gunners shoot on their own. Your ship and the other fortresses can go down if they take enough damage. </p><p style="font-size:12.5px;line-height:1.5">Bomb run: tap BOMBSIGHT to take the bombardier's place. Drag to hold the cross on the target. Every correction teaches the sight how fast the ground moves, and the bombs drop by themselves when the two pointers meet. If you lead, the others drop on you.</p>
  <p style="font-size:12.5px;line-height:1.5">Campaign: pick a target on the map and a route. ${LBR?'Hardly any fighter can reach Borneo. P-38s from Morotai came along to Balikpapan in October 1944, for a few minutes over the target. Every other trip is without escort.':TDW?'No fighter can escort you from Libya in 1943. Two of the six missions are flown at treetop height: there your guns can fight the flak on the ground.':JV?'There is no escort in Java in 1942: five ships at most, and Zeros that can reach far out to sea.':'Mustangs only fly as far as their fuel allows.'} The map icon shows a live map. The clock at the top left shows the time of day. Tap it to pass quiet hours at 4, 16 or 64 times the real speed. Time drops back to 1 by itself when something happens. Settings also has a short mission time, 15 to 20 minutes, where the clock runs by itself. Leave a flight at any quiet moment and continue it another day. Between missions the days pass at the base, and your orders decide what the crew does with them. The tabs at the top switch between GUNNER, CREW, COCKPIT and EXTERIOR.</p>
  <p style="font-size:12.5px;line-height:1.5">Crew view: watch any crew member at work. TAKE GUN lets you fire his gun through his own eyes. AIM puts your eye to the sight for accurate fire, tap it again to go back. RELEASE GUN hands the gun back to him.</p>
  <p style="font-size:12.5px;line-height:1.5">Radio: go to CREW, pick ${RGN.toUpperCase()}, tap RADIO SET. Tune in, then copy or send Morse. A fighter warning puts the whole crew on their guns early,${JV?'':' a late escort can be called in,'} and a bearing home saves fuel. If you leave it, he tries it himself.</p>
  <p style="font-size:12.5px;line-height:1.5">Weather: before a storm the radio operator must reel in the long antenna, or lightning can burn out his set. If home is closed, the navigator picks another field: ask first, and watch the fuel. A bomb can also stay in the rack. Make the fuse safe, free the hook, and drop it where nobody lives, or the pilot will not land.</p>
  <p style="font-size:12.5px;line-height:1.5">Engines: an engine that runs dry of oil can blow up, and its propeller can run away and tear off. Open ENGINES, slow the ship down, then stop the propeller. With too few engines we sink: pick a ${DE?"side":"waist"} gunner and tap LIGHTEN SHIP. If we go into the sea, hold on, get everybody out, and fire a flare when the rescue ${JV?'plane':'boat'} is close.</p>
  <p style="font-size:12.5px;line-height:1.5">Navigation: the forecast wind is never quite right, so the ship drifts off its line. Pick ${NVN.toUpperCase()}, tap CHART, take bearings on two radio stations and give the pilot a new heading. The map in flight shows where he thinks you are.</p>
  <p style="font-size:12.5px;line-height:1.5">Cause and effect: what a crew member does, or fails to do, changes the rest of the flight. A card tells you when it happens and the debrief lists all of it. Stars from BOOT CAMP make the crew better at that job when they work alone.</p>
  <p style="font-size:12.5px;line-height:1.5">Fighters while someone works: a bar offers FINISH or TO GUNS. FINISH leaves his gun empty for a moment. TO GUNS puts you on it and leaves the work undone.</p>
  <p style="font-size:12.5px;line-height:1.5">Coming home: ${RGN.toUpperCase()} must fire the two colors that belong to the hour before you cross your own coast, or your own flak opens up. In formation the lead ship usually does it.</p>
  <p style="font-size:12.5px;line-height:1.5">Holes and equipment: a big splinter can tear a real hole in the skin. Go to a man near it and tap LOOK OUT. At the base, UPGRADES shows each item where it sits on the ship, and it only stops splinters that pass through it. If the ship is lost, her equipment goes with her and the depot pays back half.</p>
  <p style="font-size:12.5px;line-height:1.5">Engines: a hit can cut an oil line. Pick ${EGN.toUpperCase()}, tap ENGINES. Open the cooling flaps, ease the power, and shut an engine down while it still has oil, or its propeller keeps turning and drags the ship. Move fuel away from a leaking tank. If you leave it, he handles it himself.</p>
  <p style="font-size:12.5px;line-height:1.5">Routine work: a long cold flight needs looking after. ${EGN.toUpperCase()} works the propellers${DE?'':' and clears ice from the carburetors'}${DE?'':', '+RGN.toUpperCase()+' pulls the pins from the bombs before the target'} and a gunner frees his bolt before the oil freezes. The engines never drink the same amount, so the fuel has to be evened out between the wings (ENGINES, TO LEFT or TO RIGHT). ${CREW[5].name.toUpperCase()} levels the bombsight on the way in and calls everybody for the oxygen check: a frozen mask gives no warning. Gunners look for crooked rounds in their ammunition. The amber button appears in crew view when it is time. If you leave it, the man does it himself when he has a quiet moment. If nobody does, you will feel it later.</p>
  <p style="font-size:12.5px;line-height:1.5">Fighter warnings: every attack is planned before it comes. When the radio operator reads the warning, the crew mans the guns, the barrels turn to that side and the clock shows how many minutes are left. When he misses it, they come without a word.</p>
  <p style="font-size:12.5px;line-height:1.5">First aid: when a man is hit, go to the man who runs to him and tap HELP HIM. A quick, tight bandage sends him home from hospital sooner.</p>
  <p style="font-size:12.5px;line-height:1.5">Formation: from ${OBL.toUpperCase()}, tap REPORT when a ship near you is in trouble. The lead slows down more often for a ship he knows about. Wrong reports cost you his trust.</p>
  <p style="font-size:12.5px;line-height:1.5">Screen and controller: Settings has Auto, Portrait and Landscape, and a CONTROLLER page with rumble and button changes.</p>
  <button id="bk" class="pri">BACK</button>`;
  $('bk').addEventListener('click',showMenu);
}
function showSettings(){
  const o=(k,v,l)=>`<button class="sm ${SET[k]===v?'sel':''}" data-k="${k}" data-v="${v}">${l}</button>`;
  $('card').innerHTML=`<div class="mtitle" style="font-size:26px">SETTINGS</div>
  <p style="font-size:12.5px;margin:12px 0 2px">Volume</p>${mxHtml()}<p style="font-size:12.5px;margin:12px 0 2px">Sound</p><button class="sm ${muted?'':'sel'}" id="snd">${muted?'Off':'On'}</button>
  <p style="font-size:12.5px;margin:12px 0 2px">Screen</p>${o('ori','auto','Auto')}${o('ori','port','Portrait')}${o('ori','land','Landscape')}
  <p style="font-size:12.5px;margin:12px 0 2px">Full screen when sideways</p>${o('fsl',true,'On')}${o('fsl',false,'Off')}
  <p style="font-size:12.5px;margin:12px 0 2px">Mission time (starts with the next mission)</p>${o('pace','real','Real clock')}${o('pace','short','Short, 15 to 20 minutes')}
  <p style="font-size:12.5px;margin:12px 0 2px">Turret frame</p>${o('frame','penuh','Full')}${o('frame','nipis','Thin')}${o('frame','tiada','None')}
  <p style="font-size:12.5px;margin:12px 0 2px">Kill-cam (exterior camera for 3 seconds after you shoot one down)</p>${o('killcam',true,'On')}${o('killcam',false,'Off')}<p style="font-size:12.5px;margin:12px 0 2px">Bomb camera (follow your bombs down, tap to leave)</p>${o('bcam','sight','After the bombsight')}${o('bcam','on','Every bomb run')}${o('bcam','off','Off')}<p style="font-size:12.5px;margin:12px 0 2px">Crew view when fighters attack</p>${o('crewf','gun','Take his gun')}${o('crewf','watch','Keep watching')}<p style="font-size:12.5px;margin:12px 0 2px">Changing station (tap to skip, instant when fighters are close)</p>${o('walk',true,'Walk')}${o('walk','fast','Quick')}${o('walk',false,'Instant')}<p style="font-size:12.5px;margin:12px 0 2px">Takeoff and landing view</p>${o('tlv','cockpit','Cockpit')}${o('tlv','turret','Turret')}<p style="font-size:12.5px;margin:12px 0 2px">If Fortress 1 goes down (your own fate)</p>${o('fate','real','Realistic (POW or interned ends the tour)')}${o('fate','easy','You always make it back')}<p style="font-size:12.5px;margin:12px 0 2px">K-13 computing sight (waist and tail)</p>${o('k13','hist','Historical (from Jul 1944)')}${o('k13','on','Always')}${o('k13','off','Off')}<p style="font-size:12.5px;margin:12px 0 2px">Vibration (Android)</p>${o('hap',true,'On')}${o('hap',false,'Off')}<p style="font-size:12.5px;margin:12px 0 2px">Field of view</p>${o('fov','normal','Normal')}${o('fov','wide','Wide')}${o('fov','ultra','Ultra')}<p style="font-size:12.5px;margin:12px 0 2px">Aim sensitivity (touch drag)</p>${o('sens','low','Low')}${o('sens','normal','Normal')}${o('sens','high','High')}
  <p style="font-size:12.5px;margin:12px 0 2px">Crew voices on the intercom (AI-recorded, loads after first tap)</p>${o('voice',true,'On')}${o('voice',false,'Off')}<p style="font-size:12.5px;margin:12px 0 2px">Background music</p>${o('music',true,'On')}${o('music',false,'Off')}<br><button class="sm" id="vtest">Test voice</button> <span id="vstat" style="font-size:11px"></span>
  <p style="font-size:12.5px;margin:12px 0 2px">Graphics quality</p>${o('gq','auto','Auto')}${o('gq','high','High')}${o('gq','med','Medium')}${o('gq','low','Low')}<p style="font-size:12.5px;margin:12px 0 2px">Light shafts, wet reflections and cloud haze (off saves battery)</p>${o('gfx',true,'On')}${o('gfx',false,'Off')}<p style="font-size:12.5px;margin:12px 0 2px">Show FPS</p>${o('fps',true,'On')}${o('fps',false,'Off')}
  <button id="padbtn" class="ghost">CONTROLLER AND RUMBLE</button>${jgH()}
  
  <button id="bk" class="pri">BACK</button>`;
  document.querySelectorAll('#card button[data-k]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.v;SET[b.dataset.k]=v==='true'?true:v==='false'?false:v;saveSet();applyFrame();applyFov();if(b.dataset.k==='gq')applyQual();if(b.dataset.k==='ori')oriSet(true);showSettings();}));
  {const vs=$('vstat');if(vs)vs.textContent=VOX.st===2?'AI voices loaded ('+Object.keys(VOX.buf).length+')':VOX.st===1?'Loading voices...':VOX.st===-1?'AI voices failed to load, using phone voice':'Tap anywhere to load voices';
  const vt=$('vtest');if(vt)vt.addEventListener('click',()=>{initAudio();loadVox();VOX.busy=0;if(VOX.st===2){const sp=pick(DE?['Willi','Otto','Hans','Heinz']:['Hank','Eddie','Zeke','Walt','Dan','Frank']);voxSay(sp,pick(['Gun is clear.','Back in business.','Cleared. Firing again.']));}else if(VOX.st===-1)voiceLineTTS('Test: Radio check. Fortress one, loud and clear.');});}
  mxBind($('card'));$('padbtn').addEventListener('click',showPad);jgWire();
  $('snd').addEventListener('click',()=>{muted=!muted;if(master)master.gain.value=muted?0:0.55;$('mute').textContent='SOUND: '+(muted?'OFF':'ON');showSettings();});
  $('bk').addEventListener('click',showMenu);
}
const GINFO=[
 'Boeing B-17G Flying Fortress. Crew of 10, thirteen .50 cal guns, bomb load up to 4,500 kg, top speed around 460 km/h, mission altitude 6-7 km. Tough and able to absorb damage, but there is no protection from the cold at this altitude.',
 '','','','',
 'North American P-51D Mustang. Six .50s, range over 2,000 km with drop tanks. It changed the war because it could finally escort bombers all the way to Berlin. In the game its range follows your tank upgrades.',
 'Messerschmitt Bf 109G. Main Luftwaffe fighter, 20 mm cannon and two machine guns, top speed around 620 km/h. A single pass can bring down an already damaged fortress.',
 'Republic P-47D Thunderbolt "Razorback". Eight .50s, big radial engine, very tough. The main 8th Air Force escort in 1943, but short-legged: before drop tanks became common it could not follow the bombers deep into Germany. In the campaign it escorts you until December 1943.'];
const GINFO_DE=['Heinkel He 111H-2/H-3, KG 53 "Legion Condor". Crew of 5, up to seven MG 15 7.92 mm guns on hand mounts, 2,000 kg bomb load, about 400 km/h, mission altitude 4-5 km. The glazed nose gives a fine view and almost no protection; drum magazines of 75 rounds must be changed by hand.',
 'Messerschmitt Bf 109E. 20 mm MG FF cannon and two MG 17, about 570 km/h. Superb fighter but only around 10 minutes over London on internal fuel, so close escort often has to turn back early.',
 'Messerschmitt Bf 110C Zerstörer. Twin engines, four MG 17 and two 20 mm cannon in the nose, a radio operator with a rear MG 15. Fast and well armed but not agile; against Spitfires and Hurricanes it often needed escort itself. (Model is a later night-fighter variant, repainted.)',
 'Supermarine Spitfire Mk I. Eight .303 Brownings, about 580 km/h. Fighter Command tried to send Spitfires against your escort while Hurricanes went for the bombers.',
 'Hawker Hurricane Mk I. Eight .303 Brownings, steady gun platform, the RAF fighter that shot down most German aircraft in 1940. Model is the Mk IIb standing in for the Mk I.'];
const EMBN=['Fortress','Eagle','Hornbill','Swallow','Star','Bomb','Pin-up'],COLS=['#c8362a','#e0b030','#3f7fc8','#7a4fa0','#d86a20','#3a9a5a','#e8e4d0','#202020'];
function showGarage(){
  if(PB.on){pbOff();resetFleet();wingmen.forEach(w=>{w.m.visible=true;});weather='dawn';applyWeather('dawn');}
  garageOn=true;setMenuLook(true,true);ext=false;
  const L=garageList();[dispM,dispE,dispT,dispZ].forEach(m=>{m.visible=gSel>=5&&L[gSel]&&L[gSel].o===m;m.position.set(0,-12,-110);});
  const it=L[gSel],D=LIVD[gSel];libShow(!!it.lib);
  const tabs=L.map((x,i)=>`<button class="sm ${i===gSel?'sel':''}" data-t="${i}">${x.n}</button>`).join('');
  let body=`<p style="font-size:11.5px;line-height:1.45;margin:6px 0">${gSel===0?GINFO[0]:gSel<5?GINFO[0].split('.')[0]+'. A fortress of your group. Name and emblem can be changed.':it.lib?GINFO[GINFO.length-1]:GINFO[gSel]}</p>`;
  if(DE){body=`<p style="font-size:11.5px;line-height:1.45;margin:6px 0">${gSel===0?GINFO_DE[0]:gSel<5?'Heinkel He 111H, '+(HECODE[gSel]||'')+'. An aircraft of your Staffel, 1./KG 53.':GINFO_DE[gSel-4]}</p>`;if(gSel<5)body+=`<p style="font-size:11px;opacity:.8">Fuselage code ${HECODE[gSel]} (KG 53 "A1", aircraft letter, Staffel letter H).</p>`;body+=`<p style="font-size:10px;opacity:.6;margin-top:8px">${HE_CREDIT}</p>`;}
  else if(gSel<5&&GLB.on)body+=NCH?'':`<p style="font-size:12px;margin:8px 0 2px">Paint</p><button class="sm ${(D.gp||'orig')==='orig'?'sel':''}" data-g="orig">Original (bare metal)</button><button class="sm ${D.gp==='od'?'sel':''}" data-g="od">Olive drab</button><p style="font-size:10px;opacity:.6;margin-top:8px">${GLB_CREDIT}</p>`;
  else if(gSel<5)body+=`<p style="font-size:12px;margin:6px 0 2px">Nose art name</p><input id="gnm" maxlength="16" value="${D.name}">
   <p style="font-size:12px;margin:8px 0 2px">Emblem</p>${EMBN.map((n,i)=>`<button class="sm ${D.emb===i?'sel':''}" data-e="${i}">${n}</button>`).join('')}
   <p style="font-size:12px;margin:8px 0 2px">Colour</p>${COLS.map(c=>`<button class="sw ${D.col===c?'sel':''}" data-c="${c}" style="background:${c}"></button>`).join('')}
   <p style="font-size:12px;margin:8px 0 2px">Squadron code and letter</p><div style="display:flex;gap:6px"><input id="gcd" maxlength="2" value="${D.code}" style="width:70px"><input id="glt" maxlength="1" value="${D.letter}" style="width:50px"></div>
   <p style="font-size:12px;margin:8px 0 2px">Paint</p><button class="sm ${D.scheme==='od'?'sel':''}" data-s="od">Olive Drab</button><button class="sm ${D.scheme==='nmf'?'sel':''}" data-s="nmf">Bare metal</button>`;
  $('card').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b>GARAGE</b><span><button class="sm" id="zi">+</button><button class="sm" id="zo">-</button></span></div><div style="margin:4px 0">${tabs}</div>${body}<button id="bk" class="pri" style="margin-top:12px">BACK</button>`;
  const upd=()=>{refreshLivery();saveLiv();};
  document.querySelectorAll('#card [data-t]').forEach(b=>b.addEventListener('click',()=>{gSel=+b.dataset.t;showGarage();}));
  document.querySelectorAll('#card [data-e]').forEach(b=>b.addEventListener('click',()=>{D.emb=+b.dataset.e;upd();showGarage();}));
  document.querySelectorAll('#card [data-c]').forEach(b=>b.addEventListener('click',()=>{D.col=b.dataset.c;upd();showGarage();}));
  document.querySelectorAll('#card [data-s]').forEach(b=>b.addEventListener('click',()=>{D.scheme=b.dataset.s;upd();showGarage();}));
  document.querySelectorAll('#card [data-g]').forEach(b=>b.addEventListener('click',()=>{D.gp=b.dataset.g;upd();showGarage();}));
  if($('gnm')){$('gnm').addEventListener('input',e=>{D.name=(e.target.value||'FORTRESS').toUpperCase();upd();});
    $('gcd').addEventListener('input',e=>{D.code=(e.target.value||'WK').toUpperCase();upd();});
    $('glt').addEventListener('input',e=>{D.letter=(e.target.value||'A').toUpperCase();upd();});}
  $('zi').addEventListener('click',()=>{gZ=Math.max(.35,gZ/1.35);});$('zo').addEventListener('click',()=>{gZ=Math.min(2.4,gZ*1.35);});
  $('bk').addEventListener('click',()=>{garageOn=false;libShow(false);if(menuCamera.g){menuCamera.g=false;camera.clearViewOffset();}dispM.visible=false;dispE.visible=false;dispT.visible=false;dispZ.visible=false;showMenu();});
}

/* hardstand kita: kereta api bom (traktor + 3 treler) diparkir di perimeter, bowser, kru berdiri */
function tkParkStage(s,psi){
  const L=AFX.crv.getLength(),u0=txRing(s.x,s.z);
  AFX.mv.forEach(o=>{if(o.m===AFX.mvT){o.u=((u0-.004*o.i+.014)%1+1)%1;o.v0=undefined;o.v=0;}});
  afServe(tkTx.si);
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Vv=new THREE.Vector3(),S=new THREE.Vector3(1,1,1),UP=new THREE.Vector3(0,1,0);let nf=AFX.figs.count;
  for(let k=0;k<6&&nf<60;k++){/* 0: pemandu arah di depan tepi laluan, 1: pengawal api di sisi enjin, lain-lain memerhati */const a=k===0?.92:k===1?-1.25:(k%2?1:-1)*(1.75+(k>>1)*.42),r=k===0?(DE?18:24):(DE?14:18)+(k%2)*2,wx=-Math.sin(psi+a),wz=-Math.cos(psi+a);Q.setFromAxisAngle(UP,Math.atan2(-wx,-wz));M4.compose(Vv.set(s.x+wx*r,0,s.z+wz*r),Q,S);(AFX.fp=AFX.fp||[])[nf]=['guide','stand','hip','wave','fold','point'][k];AFX.figs.setMatrixAt(nf++,M4);}
  AFX.figs.count=nf;AFX.figs.instanceMatrix.needsUpdate=true;}
