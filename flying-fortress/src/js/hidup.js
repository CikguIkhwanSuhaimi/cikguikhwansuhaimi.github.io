/* ---------- KRU HIDUP BERSAMA: sedar bila ada orang lalu, nafas dalam topeng, dan pergi tolong kawan yang pengsan ---------- */
let HELP=null;   /* {v mangsa, k penolong, T tugas, t, age} */
const HDW=DE?{2:[1,'mid'],3:[1,'mid'],0:[1,'near'],1:[0,'help']}:{2:[7,'help'],3:[7,'help'],1:[7,'aft'],6:[5,'map']};
const HDSP=DE?{0:'Dan',1:'Hank',5:'Frank',2:'Zeke',3:'Eddie',8:'Pilot'}:{7:'Dan',0:'Hank',5:'Frank',2:'Zeke',3:'Eddie',8:'Pilot',6:'Ray',1:'Jack',4:'Walt'};
const hdCan=v=>{const w=HDW[v];return !!w&&KRON.v&&NET.role!=='client'&&!HELP&&!CREW[w[0]].ox&&!(cur===w[0]&&!RUT.on)&&!(RUT.on&&RUT.k===v)&&!rutBomb();};
const hdList=()=>Object.keys(HDW).map(Number).filter(v=>v!==cur&&hdCan(v));
const hdBrain=k=>RUT.on&&RUT.k===k?RUT:krAct(k);
const _hdV=new THREE.Vector3(),_hdQ=new THREE.Quaternion();
/* kedudukan kepala seorang kru (meter, bingkai kapal) */
function hdHead(n,o){if(n===1&&!DE)return o.set(0,-.55,-.17);const A=krAct(n);if(A&&A.eyeOk)return o.copy(A.eye);const h=CGHD.find(h=>h.n===n);if(h){h.m.getWorldPosition(o);P.m.worldToLocal(o);o.z*=BZ;o.y+=.09;return o;}return n===1&&!DE?o.set(0,-.55,-.17):null;}
function hdStart(v){if(!hdCan(v))return false;const w=HDW[v],L=[0,0,0],H=[0,0,0];HELP={v,k:w[0],t:0,age:0,L,H,T:[w[1],'Helping '+CREW[v].name+' with his oxygen',[[L,99,'help',H]],'']};CREW[v].ox=60;
  return true;}
function hdEnd(ok){const H=HELP;if(!H)return;HELP=null;if(H.w){const R=hdBrain(H.k);if(ok)lkDone(H);if(R)rutNext(R);return;}CREW[H.v].ox=0;const R=hdBrain(H.k);if(R)rutNext(R);if(ok&&state==='play'){radio(HDSP[H.k]+': His hose came loose. He is breathing again.');setTimeout(()=>{if(state==='play')radio(`${CREW[H.v].name}: ...what happened? I am back. I am back.`);},3600);}}
const HD={gap:20,bt:0,bi:0,sp:[],n:0};
function hdStep(dt){if(!KRON.v)return;kjStep(dt);tlStep(dt);btStep(dt);wsStep(dt);hdProps();if(!DE){krCtl();if(!NCH)krYoke(dt);}if(hdVal){const A=krAct(0);if(A&&A.val!==undefined)hdVal.children[A.vi||0].rotation.y=-A.val;}
  if(HELP){const H=HELP,R=hdBrain(H.k),q=hdHead(H.v,_hdV);H.age+=dt;if(q){H.L[0]=q.x;H.L[1]=q.y;H.L[2]=q.z;H.H[0]=q.x*(H.w?.72:.86);H.H[1]=q.y-(H.w?.22:.06);H.H[2]=q.z+(R&&R.p.z>q.z?.07:-.07);if(DE&&H.v===0&&!H.w){H.H[0]=.13;H.H[1]=.62;H.H[2]=-2.42;}if(DE&&H.v===1){H.H[0]=.10;H.H[1]=-.92;H.H[2]=-.95;}}
    if(!H.go&&H.age>2.3&&state==='play'){H.go=1;radio(HDSP[H.k]+(H.w?': He is hit. I am going to help him.':': He is out cold. I am going to him.'));if(R)rutNext(R);}
    if(state!=='play'||(CREW[H.v].dead&&!H.w)||(H.w&&!CREW[H.v].hurt)||CREW[H.k].dead||CREW[H.k].ox>0||(cur===H.k&&!RUT.on)){hdEnd(false);}
    else if(H.go&&R&&R.cur===H.T&&Math.abs(R.to-R.s)<.05){if(!mdHold())H.t+=dt;if(H.t>(H.w?8:4.6))hdEnd(true);}else if(H.age>50)hdEnd(false);}
  /* sesiapa yang pengsan terkulai di tempatnya */
  for(const h of CGHD){const c=h.n!==undefined&&h.n<8&&CREW[h.n],w=c?(c.ox>0||c.hurt===2?1:c.hurt===1&&!c.bd?.45:0):0;h.out=(h.out||0)+(w-(h.out||0))*Math.min(1,dt*1.6);}
  for(const A of ACT){const c=crw(A.k),w=c.ox>0||c.hurt===2?1:c.hurt===1&&!c.bd?.4:0;A.out+=(w-A.out)*Math.min(1,dt*1.6);}
  /* sedar ada orang lalu: menoleh, beri laluan, kadang-kadang menegur */
  HD.gap-=dt;const foe=state==='play'&&!!krFoe();
  for(const h of CGHD){let hit=null,bd=1.25;if(!foe&&!(h.out>.2)&&(!KRI.has(h.n)||h.n===2||h.n===3||h.n===8)){h.m.getWorldPosition(_hdV);P.m.worldToLocal(_hdV);_hdV.z*=BZ;
      for(const A of ACT){const pov=RUT.on&&RUT.k===A.k;if(A.a.fx||!A.eyeOk||(!pov&&Math.abs(A.v)<.2))continue;const d=Math.hypot(A.eye.x-_hdV.x,A.eye.z-_hdV.z);if(d<bd){bd=d;hit=A;}}}
    if(hit&&!h.near){h.see=rnd(1.4,2.8);hdGreet(h.n,hit);}h.near=!!hit;h.see=Math.max(0,(h.see||0)-dt);if(hit){h.sp=h.sp||new THREE.Vector3();h.sp.copy(hit.eye);h.sp.z/=BZ;P.m.localToWorld(h.sp);}else h.see=Math.min(h.see,.3);
    const g=hit&&(h.n===2||h.n===3)&&bd<.95?1:0;h.gv=(h.gv||0)+(g-(h.gv||0))*Math.min(1,dt*3);}
  hdBreath(dt);lukaStep(dt);kbStep(dt);fcStep(dt);gnStep(dt);jarumStep(dt);ykStep(dt);stStep(dt);sunIn();}
function hdGreet(n,A){if(state!=='play'||NET.role==='client'||HD.gap>0||HELP||rutBomb())return;const pov=RUT.on&&RUT.k===A.k;if(Math.random()>(pov?.75:.25))return;
  const M={2:['Zeke: Go ahead. I will squeeze over.','Zeke: Bring back some heat from up front.'],3:['Eddie: Watch your step back here.','Eddie: Good to see a friendly face.'],8:['Pilot: How are we doing back there?','Pilot: Everything steady up here.']}[n];if(!M)return;HD.gap=rnd(70,120)*tcW();
  radio(pickQ(M));const s=HDSP[A.k],r=n===8?(s==='Dan'?null:s+': Gauges look good from here.'):s==='Frank'?null:s+': Just checking on you.';if(r&&Math.random()<.8)setTimeout(()=>{if(state==='play')radio(r);},3000);}
/* nafas dalam topeng oksigen (atas 10,000 kaki): laju dan berat bila takut. Wap nampak bila sejuk */
function hdAir(inh,dur,g){if(!AC||muted)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();s.buffer=noiseBuf;s.loop=true;f.type='bandpass';f.Q.value=inh?1.6:.9;f.frequency.setValueAtTime(inh?750:620,t);f.frequency.linearRampToValueAtTime(inh?1350:380,t+dur);
  a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+dur*(inh?.6:.22));a.gain.linearRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(a);a.connect(MXB.s);s.start(t,Math.random()*.4);s.stop(t+dur+.05);}
let hdTx=null;
function hdPuff(pos,dir,op){if(!HD.sp.length){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),r=g.createRadialGradient(24,24,1,24,24,23);r.addColorStop(0,'rgba(255,255,255,.8)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,48,48);hdTx=new THREE.CanvasTexture(c);
    for(let i=0;i<52;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:hdTx,color:0xdfe6ea,transparent:true,opacity:0,depthWrite:false,fog:false}));s.visible=false;s.userData={t:9,d:new THREE.Vector3(),o:0};P.m.add(s);HD.sp.push(s);}}
  const s=HD.sp[HD.n++%HD.sp.length],u=s.userData;s.position.copy(pos);u.d.copy(dir);u.t=0;u.o=op;s.visible=true;}
function hdBreath(dt){const ins=RUT.on||!!walk||!!photo;for(const s of HD.sp){if(!s.visible)continue;const u=s.userData;u.t+=dt;const f=u.t/1.3;if(f>=1||!ins){s.visible=false;continue;}s.position.addScaledVector(u.d,dt*(1-f)*.32);const w=.05+.17*f;s.scale.set(w,w/BZ,1);s.material.opacity=u.o*Math.sin(Math.min(1,f*1.15)*3.1416)*clamp(hemi.intensity/.7,.35,1);}
  if(!ins||paused)return;const cold=oat()<3,mask=AL>3050&&state==='play';
  if(cold)for(const h of CGHD){h.bt=(h.bt===undefined?rnd(0,4):h.bt)-dt;if(h.bt<=0){h.bt=rnd(3,4.6);if(!h.G.visible||!P.m.userData.crew.visible)continue;h.m.getWorldPosition(_hdV);if(_hdV.distanceToSquared(camera.position)>30)continue;h.m.getWorldQuaternion(_hdQ);const d=new THREE.Vector3(0,-.55,-1).applyQuaternion(_hdQ);_hdV.addScaledVector(d,.13);P.m.worldToLocal(_hdV);d.applyQuaternion(P.m.getWorldQuaternion(_hdQ).invert());hdPuff(_hdV,d,.20);}}
  if(cold)for(const A of ACT){if(RUT.on&&RUT.k===A.k)continue;A.bt=(A.bt===undefined?rnd(0,4):A.bt)-dt;if(A.bt<=0){A.bt=rnd(3,4.4);if(!A.eyeOk||!A.G.visible)continue;const d=new THREE.Vector3(-Math.sin(A.yaw||0),-.5,-Math.cos(A.yaw||0));_hdV.copy(A.eye).addScaledVector(d,.10);_hdV.y-=.06;_hdV.z/=BZ;hdPuff(_hdV,d,.20);}}
  if(!RUT.on||!(mask||cold))return;const st=clamp((TH.k[RUT.k]?TH.k[RUT.k].x*.6:0)+(rutBomb()?.35:0)+Math.min(.5,flakRate*.25)+(P.hull<50?.25:0)+RUT.dk*.5+(HELP&&HELP.k===RUT.k?.3:0)+Math.min(.3,Math.abs(RUT.v)*.2),0,1);HD.st=(HD.st||0)+(st-(HD.st||0))*Math.min(1,dt*.7);
  HD.bt-=dt;if(HD.bt<=0){const p=3.9-2.2*HD.st;HD.bi^=1;if(HD.bi){HD.bt=p*.42;if(mask){hdAir(true,p*.40,.022+.030*HD.st);noiseBurst(.025,'highpass',2600,1900,.012);}}
    else{HD.bt=p*.58;if(mask)hdAir(false,p*.44,.016+.024*HD.st);if(cold){const d=new THREE.Vector3(0,-.75,-1).applyQuaternion(camera.quaternion);_hdV.copy(camera.position).addScaledVector(d,.19);P.m.worldToLocal(_hdV);d.applyQuaternion(P.m.getWorldQuaternion(_hdQ).invert());hdPuff(_hdV,d,.13);}}}}
/* roda injap minyak di stesen jurutera B-17 */
/* yoke chin turret: lengan berengsel di sebelah kanan, dihayun ke depan pengebom bila bertempur, dilipat bila tidak */
let krYk=null;function krYoke(dt){if(!krYk){const g=krYk=new THREE.Group(),k=new THREE.MeshLambertMaterial({color:0x2a2c26}),b=new THREE.MeshLambertMaterial({color:0x111210}),M=(G,m,x,y,z,rx,rz)=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,z);q.rotation.set(rx||0,0,rz||0);g.add(q);};
    const o=-.46;M(new THREE.BoxGeometry(.13,.07,.09),k,o,-.215,-.04);M(new THREE.CylinderGeometry(.011,.011,.26,8),k,o,-.195,-.04,0,Math.PI/2);for(const x of[-1,1])M(new THREE.CylinderGeometry(.0165,.0185,.125,10),b,o+x*.13,-.19,-.04,-.2);M(new THREE.BoxGeometry(.42,.026,.034),k,-.21,-.245,-.02);M(new THREE.CylinderGeometry(.024,.024,.10,12),k,0,-.245,0);
    g.position.set(.46,0,-9.95);ACT[0].W.add(g);const p=new THREE.Mesh(new THREE.CylinderGeometry(.018,.022,.50,10),k);p.position.set(.46,-.52,-9.95);ACT[0].W.add(p);g.a=1.25;}
  const A=krAct(5),w=A&&A.gun&&!CREW[5].dead?0:1.25;krYk.a+=clamp(w-krYk.a,-2.4*dt,1.4*dt);krYk.rotation.y=-krYk.a;}
/* pemegang kawalan turret atas (Sperry): kotak kecil + dua pemegang, berpusing dengan kubah */
let krCt=null;function krCtl(){const p=P.m.userData.gunPiv&&P.m.userData.gunPiv[0],hs=p&&p.userData.hs;if(!hs)return null;if(!krCt){const g=krCt=new THREE.Group(),k=new THREE.MeshLambertMaterial({color:0x23251f}),b=new THREE.MeshLambertMaterial({color:0x111210});
    const bx=new THREE.Mesh(new THREE.BoxGeometry(.13,.075,.085),k);g.add(bx);const st=new THREE.Mesh(new THREE.CylinderGeometry(.020,.028,.34,10),k);st.position.set(0,-.20,-.01);g.add(st);
    for(const x of[-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.075,8).rotateZ(Math.PI/2),k);a.position.set(x*.085,0,.01);g.add(a);const h=new THREE.Mesh(new THREE.CylinderGeometry(.0155,.0175,.12,10),b);h.position.set(x*.112,.004,.012);h.rotation.x=-.25;g.add(h);}
    ACT[0].W.add(g);}
  const yw=hs.rotation.y,A=krAct(0),y=(A&&A.eyeOk?A.eye.y:1.23)-.33;krCt.rotation.y=yw;krCt.position.set(-Math.sin(yw)*.40,y,-6.02-Math.cos(yw)*.40);return krCt;}
let hdVal=null;function hdProps(){if(hdVal||DE||!KRON.v)return;hdVal=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xa32018}),b=new THREE.MeshLambertMaterial({color:0x8a7a4a});for(const x of[-.12,.08]){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TorusGeometry(.048,.008,8,20).rotateX(Math.PI/2),m));for(const a of[0,1.571]){const s=new THREE.Mesh(new THREE.BoxGeometry(.092,.007,.012),m);s.rotation.y=a;g.add(s);}const st=new THREE.Mesh(new THREE.CylinderGeometry(.008,.011,.07,8),b);st.position.y=-.035;g.add(st);g.position.set(-.47,.215,-4.74-x);hdVal.add(g);}
  /* pelantar pijak turret atas: kepala Hank betul-betul dalam kubah */
  {const pm=new THREE.MeshLambertMaterial({color:0x4c5440}),q=new THREE.Mesh(new THREE.CylinderGeometry(.21,.23,.15,24),pm);q.position.set(0,-.125,-6.02);hdVal.add(q);const r=new THREE.Mesh(new THREE.TorusGeometry(.21,.012,6,24).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0x2c3028}));r.position.set(0,-.05,-6.02);hdVal.add(r);}
  /* peti peluru di bawah hatch: operator radio berdiri di atasnya supaya mata lebih tinggi daripada senapang */
  {const w=new THREE.MeshLambertMaterial({color:0x7a6040}),d=new THREE.MeshLambertMaterial({color:0x5a4630}),b=(x,y,z,X,Y,Z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(x,y,z),m);q.position.set(X,Y,Z);hdVal.add(q);};b(.62,.215,.56,.06,-.745,-1.87,w);for(const x of[-.16,.06,.28])b(.205,.026,.58,x,-.632,-1.87,x===.06?d:w);for(const y of[-.83,-.69])b(.635,.030,.572,.06,y,-1.87,d);}
  ACT[0].W.add(hdVal);}
