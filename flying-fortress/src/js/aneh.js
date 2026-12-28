/* ---------- PERISTIWA ANEH TETAPI BENAR ----------
   Semua bermula daripada keadaan sebenar dalam misi, bukan babak.
   SPR = musuh yang tidak menembak (20 Dis 1943, Bf 109 di sisi B-17 yang hampir hancur): bila kita rosak teruk, tertinggal dan hampir tiada musuh lain.
   FOO = bola cahaya yang mengikut (Eropah dari Nov 1944; B-24 di Truk, 3 Mei 1945): hanya dalam gelap. Tidak pernah menyerang, peluru tidak memberi kesan.
   MC  = isyarat rumah palsu (6 Nov 1940, He 111 mendarat di pantai Dorset kerana menyangka Perancis): DE sahaja, tugas operator radio.
   PGY = dua kapal melekat (31 Dis 1944, dua B-17 100th BG): bila sebuah kapal bergerak mengisi slot kosong dalam udara kasar atau dalam keadaan rosak.
   DUD = peluru meriam yang tidak meletup dalam tangki (Kassel 1943, sekeping nota di dalam satu daripadanya). */
const SPR={f:null,done:0,t:0,h:0,cd:0,s:1},FOO={on:false,done:0,t:0,w:0,g:null,L:[],sh:0,T:80},MC={on:false,L:null,nv:0,ai:0,wr:0,wt:0,h:''},PGY={on:false,a:null,b:null,t:0,ph:'',c:0,n:0,done:0,v:null},DUD={n:0,s:0};
function anReset(){if(SPR.f)SPR.f.tr=null;Object.assign(SPR,{f:null,done:0,t:0,h:0,cd:20});if(FOO.g)FOO.g.visible=false;Object.assign(FOO,{on:false,done:0,t:0,w:0,sh:0});Object.assign(MC,{on:false,L:null,wr:0,wt:0});Object.assign(PGY,{on:false,a:null,b:null,t:0,ph:'',c:0,done:0});DUD.n=DUD.s=0;for(const w of wingmen)w.pg=0;}
const anSay=(t,q)=>RUTSAY(t,q);
/* ================= musuh yang tidak menembak ================= */
function spPick(dt){SPR.cd-=dt;if(SPR.cd>0||SPR.done||SPR.f)return;SPR.cd=5;
  if(rstate!=='out'&&!(rstate==='in'&&SG.on)||P.hp>46&&!(SG.on&&P.hp<62)||escorts.some(e=>e.state==='fly'&&e.m.position.length()<2600))return;
  const L=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort'&&!f.net);if(L.filter(f=>f.m.position.length()<3200).length>2)return;
  const f=L.find(f=>f.pass>0&&f.sk>.45&&f.hp>f.max*.7&&!f.fire&&!f.leak&&!f.engOut&&(f.mode==='extend'||f.mode==='egress'||f.mode==='reposition')&&f.m.position.length()<2600);if(!f)return;
  if(!spGo.f&&Math.random()>.30){SPR.cd=14;return;}spStart(f);}
const spGo={f:0};
function spStart(f){SPR.f=f;SPR.done=1;SPR.t=0;SPR.h=f.hp;SPR.s=f.m.position.x>=0?1:-1;f.tr={ph:'in',v:new V3().copy(f.vel)};f.burst=0;f.mode='reposition';}
/* terbang sejajar di sisi kita; bingkai kita bergerak 90 m/s, jadi kelajuan nisbi = ralat kedudukan */
const _sp=new V3(),_sq=new V3(),_sm=new THREE.Matrix4();
function spFly(f,dt){const T=f.tr,p=f.m.position,X=DE?11.3+9:JV?17+10:15.8+10,bye=T.ph==='bye';SPR.t+=dt;
  if(f.hp<SPR.h-.01||f.leak||f.engOut){spShot(f);return false;}
  _sp.set(SPR.s*X,1.6+Math.sin(SPR.t*.7)*.5,1.5+Math.sin(SPR.t*.43)*1.2);if(T.ph==='in'&&p.z<18&&Math.abs(p.x)<X+5)_sp.x=SPR.s*(X+14);   /* tiada laluan di bawah sayap kita */
  if(T.ph==='in'&&p.distanceTo(_sp)>60)_sp.set(SPR.s*(X+34),3,34);if(bye)_sp.set(SPR.s*600,160,-500);
  _sq.copy(_sp).sub(p);const d=_sq.length(),v=bye?70:Math.min(62,d*.55);_sq.multiplyScalar(v/Math.max(d,.01));T.v.lerp(_sq,Math.min(1,dt*(bye?.55:1.1)));p.addScaledVector(T.v,dt);
  /* hidung ikut halaju udara, sayap condong ikut pecutan sisi; goyang sayap sebagai salam */
  if(T.ph==='hold'&&SPR.t>T.e-3.6)T.wg=1;const wig=T.wg&&!bye?Math.sin((SPR.t-T.e+3.6)*5.2)*.38*Math.min(1,(SPR.t-T.e+3.6)*2):0;
  f.fw.set(T.v.x*.9,T.v.y,T.v.z-SPEED).normalize();const bk=clamp(-T.v.x*.018-(bye?SPR.s*.55:0),-.8,.8)+wig;f.up.set(-Math.sin(bk),Math.cos(bk),0);f.up.addScaledVector(f.fw,-f.up.dot(f.fw)).normalize();
  _sq.crossVectors(f.up,f.fw);_sm.makeBasis(_sq,f.up,f.fw);f.m.quaternion.setFromRotationMatrix(_sm);f.v=SPEED;f.va.copy(f.fw).multiplyScalar(f.v);f.vel.copy(T.v);passSnd(f);
  if(T.ph==='in'&&p.distanceTo(_sp)<7&&d<60){T.ph='hold';T.e=SPR.t+rnd(24,32);tlAdd('An enemy fighter flies beside us');show('HE IS NOT SHOOTING · HOLD YOUR FIRE');radio(DE?'Hans: There is one right beside us. He is not shooting.':'Eddie: There is one right beside us. He is not shooting.');anSay(4,'Pilot: Hold your fire. Everybody, hold your fire.');anSay(12,DE?'Otto: I can see his face. He is looking at the holes in us.':'Zeke: I can see his face. He is looking at the holes in us.');}
  else if(T.ph==='in'&&SPR.t>55){f.tr=null;SPR.f=null;SPR.done=0;SPR.cd=30;f.mode='egress';f.t=0;initFlyer(f,f.fw,130);return false;}
  else if(T.ph==='hold'&&SPR.t>T.e){T.ph='bye';T.b=0;tlAdd('He rocked his wings and let us go');czHit('sp',true,'Nobody fired at him','He rocked his wings and let us go home');radio(DE?'Hans: He rocked his wings. He is letting us go.':'Hank: He rocked his wings. He is letting us go.');anSay(6,'Pilot: Nobody at home will believe this.');}
  else if(bye&&(T.b+=dt)>6){f.tr=null;SPR.f=null;f.pass=9;f.age=0;f.mode='egress';f.t=0;initFlyer(f,f.fw,150);return false;}
  return true;}
function spShot(f){const me=f.lastHit===YOU;f.tr=null;SPR.f=null;initFlyer(f,f.fw,130);if(!me){f.mode='egress';f.t=0;f.pass=9;f.age=0;tlAdd('Somebody fired at the fighter beside us, and he left');return;}   /* peluru kapal lain: dia terus pergi, tiada siapa disalahkan */
  f.mode='break';f.t=0;f.pass=0;f.age=0;f.sk=Math.min(.95,f.sk+.2);tlAdd('We fired at the fighter beside us');czHit('sp',false,'You fired at the fighter beside us','He was letting us go. Now he attacks again');radio('Pilot: Who fired? He was letting us go!');}
const spOff=f=>!!f.tr;   /* gunner komputer tidak menembaknya */
/* ================= bola cahaya ================= */
function foMesh(){if(FOO.g)return;const g=new THREE.Group();FOO.L=[];for(let i=0;i<2;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0xff5a20,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false})),c=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0xffffff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));g.add(s,c);FOO.L.push({s,c,p:new V3(),v:new V3(),i,a:0});}g.visible=false;scene.add(g);FOO.g=g;}
const foDay=()=>DE?false:endless?true:!!(camp&&camp.date)&&camp.date>=(LBR?D43(1944,10,1):D43(1944,10,1))&&!(JV&&!LBR);
function foStart(){foMesh();FOO.on=true;FOO.done=1;FOO.t=0;FOO.T=rnd(75,115);FOO.sh=0;FOO.sf=stats.shots||0;FOO.up=0;FOO.g.visible=true;for(const L of FOO.L){L.p.set((L.i?1:-1)*rnd(300,420),-620,900);L.v.set(0,0,0);L.a=0;}tlAdd('Two lights follow us');radio('Walt: Two lights behind us. They are not fighters.');anSay(9,'Pilot: Nobody shoot. Just watch them.');anSay(24,'Zeke: They turn when we turn. What are those things?');}
const _fo=new THREE.Color();
function foStep(dt){if(!FOO.on){if(FOO.done||!foDay()||!(rstate==='in'||rstate==='out')||dkF()<.38||fighters.length)return;FOO.w+=dt;if(FOO.w>14){FOO.w=0;if(foGo.f||Math.random()<.10)foStart();}return;}
  FOO.t+=dt;const t=FOO.t,end=t>FOO.T;if(end&&!FOO.up){FOO.up=1;tlAdd('The lights disappeared');radio('Walt: They are gone. Straight up, like somebody switched them off.');anSay(8,'Hank: I am not telling the intelligence officer. You tell him.');
      if(FOO.sh>12)czHit('fo',false,'You fired at the lights',`${FOO.sh} rounds, and nothing happened. They stayed exactly where they were`);else czHit('fo',true,'You watched the lights and did not fire','They never attacked. Nobody could ever say what they were');}
  if(cur>=0&&foShots()>FOO.sf){const n=foShots()-FOO.sf;FOO.sf+=n;for(const L of FOO.L){_sp.copy(L.p).sub(camera.position).normalize();camera.getWorldDirection(_sq);if(_sp.dot(_sq)>.985){FOO.sh+=n;break;}}}
  for(const L of FOO.L){const s=L.i?1:-1;if(FOO.up){L.v.y+=dt*(L.i?420:260);L.v.x+=s*dt*60;}else{_sp.set(s*(230+60*Math.sin(t*.23+L.i)),10+34*Math.sin(t*.31+L.i*2),590+70*Math.sin(t*.17+L.i*1.3));_sq.copy(_sp).sub(L.p).multiplyScalar(.35);L.v.lerp(_sq,Math.min(1,dt*.9));}
    L.p.addScaledVector(L.v,dt);L.a+=((FOO.up?0:1)-L.a)*Math.min(1,dt*(FOO.up?.55:.6));const k=.5+.5*Math.sin(t*.42+L.i*.8),z=46*(1+.10*Math.sin(t*7.3+L.i*2))*(.75+.25*L.a);
    _fo.setRGB(1,.24+.46*k*k,.07+.5*k*k*k);L.s.material.color.copy(_fo);L.s.material.opacity=.85*L.a;L.c.material.opacity=.95*L.a;L.s.position.copy(L.p);L.c.position.copy(L.p);L.s.scale.setScalar(z);L.c.scale.setScalar(z*.38);}
  if(FOO.up&&t>FOO.T+9){FOO.on=false;FOO.g.visible=false;}}
const foGo={f:0},foShots=()=>stats.shots||0;
const mcGo={f:0};
/* ================= isyarat rumah palsu (Jerman) ================= */
function mcStart(q){const p=nvAt(),h=Math.atan2(BASE.x-p.x,BASE.y-p.y)*57.2958,sg=Math.random()<.5?-1:1,f=h+sg*rnd(17,30),e=NVN==='Karl'&&!crw(NVK).dead?rnd(-5,5):rnd(-9,9),d=v=>((Math.round(v)%360)+360)%360,sw=Math.random()<.5;
  const A={b:d(h),s:rnd(.38,.52),ok:1},B={b:d(f),s:rnd(.80,.96),ok:0};MC.on=true;MC.L=sw?[A,B]:[B,A];MC.nv=d(h+e);MC.sg=sg;MC.ai=rnd(16,24);MC.q=q;if(!TRN.on){radio('Willi: Two stations send our home signal. One of them is lying.');show('TWO HOME SIGNALS');}}
function mcPick(i,ai){if(!MC.on)return;const L=MC.L[i];MC.on=false;MC.me=!ai;MC.res=L.ok;if(!ai)utOff();if(TRN.on)return;const w=ai?'Willi':'You';
  if(L.ok){nvFix(NV.off+rnd(-1,1)*(1.5-(MC.q||.8)));radio('Willi: That is the right one. It takes us straight home.');tlAdd('Bearing home by radio, false signal ignored');czHit('mc',true,w+' did not trust the loud signal','It was a British station. We flew straight home');}
  else{MC.wr=1;MC.wt=0;{const d=rnd(10,15)/KMU;NV.off+=MC.sg*d;MC.dv=d;}NV.due=false;radio('Willi: The loud one is home. Follow it.');tlAdd('Following a home signal');}}
function mcStep(dt){if(MC.on){if(!(RUT.on&&RUT.k===RGK)&&!TRN.on&&(MC.ai-=dt)<=0){const g=crw(RGK),s=(g.sk?g.sk.lead:.6)*(g.hurt?.7:1)+trS('radio');mcPick(MC.L.findIndex(L=>!!L.ok===(Math.random()<.42+.5*s)),1);}return;}
  if(MC.wr===1&&(MC.wt+=dt)>42){MC.wr=2;{const e=rnd(4,8)/KMU;NV.off+=MC.sg*e;MC.dv+=e;}const d=MC.dv;radio('Karl: That is not our coast. The English sent us that signal.');tlAdd('The home signal was British');show('FALSE SIGNAL · TURNING BACK ON COURSE');czHit('mc',false,(MC.me?'You':'Willi')+' trusted the loud signal',`It was a British station. It pulled us ${nvKm(d)} off course`);nvFix(NV.off);}}
/* ================= dua kapal melekat ================= */
function pgTry(dt){if(PGY.on||PGY.done||state!=='play'||NET.role)return;for(const w of wingmen){const m=w.mv;if(!m||m.ck||w.state!=='form'||m.t<m.T*.4)continue;m.ck=1;const o=wingmen.filter(q=>q!==w&&q.ok&&q.state==='form'&&!q.mv).sort((a,b)=>a.m.position.distanceToSquared(w.m.position)-b.m.position.distanceToSquared(w.m.position))[0];if(!o)continue;
    if(!pgGo.f&&Math.random()>.012+.05*Math.min(1,CU.tb||0)+(w.hp<60?.03:0)+(w.e.some(v=>v<=0)?.02:0))continue;pgStart(o,w);return;}}
const pgGo={f:0};
const PGO=DE?new V3(-.5,-2.15,1.1):JV&&LBR?new V3(-.7,-3.0,1.3):new V3(-1.0,-2.75,1.3);
function pgStart(a,b){Object.assign(PGY,{on:true,done:1,a,b,t:0,ph:'in',c:rnd(5,8),n:0,v:new V3(0,0,0),r:0,s0:b.m.position.clone().sub(a.m.position)});b.mv=null;pgSet(b);radio(DE?'Hans: He is sliding under him! Pull up! Pull up!':'Eddie: He is sliding under him! Pull up! Pull up!');}
const pgSet=T=>{T.state='lost';T.pg=1;T.soft=true;T.ok=false;T.t=0;T.vel.set(0,0,0);T.cause='stuck';T.endk='pow';};
function pgHit(){pgSet(PGY.a);const a=PGY.a,b=PGY.b,p=a.m.position;PGY.ph='on';PGY.t=0;stats.lost+=2;tlAdd(`${b.name} and ${a.name} collide and stick together`);show(`${a.name} and ${b.name} are stuck together!`);b.cause='collided and stuck to '+a.name;a.cause='collided and stuck to '+b.name;
  const d=p.length(),g=clamp(90/Math.max(30,d),.06,1);noiseBurst(.9,'lowpass',620,70,.5*g);metalPing(.12*g);setTimeout(()=>{noiseBurst(1.4,'bandpass',900,240,.22*g);metalPing(.08*g);},260);
  for(let i=0;i<34;i++)spawnPart('spark',p.x+rnd(-1.4,1.4),p.y-1.4,p.z+rnd(-7,7),rnd(-9,9),rnd(-6,4),rnd(8,34),rnd(1.2,2.6),0,rnd(.5,1.3),SPEED);for(let i=0;i<5;i++)spawnDebris(p,new V3(rnd(-4,4),-4,20),rnd(.3,1.1),.04,rnd(.3,1.1),3.2);
  anSay(1.6,DE?'Hans: They hit! They are stuck together, one on top of the other!':'Zeke: They hit! They are stuck together, one on top of the other!');anSay(7,'Pilot: They are still flying. Both of them, like one ship.');anSay(15,DE?'Otto: Get out, all of you. Come on. Get out.':'Hank: Get out, boys. Come on. Get out.');}
function pgStep(dt){pgTry(dt);if(!PGY.on)return;const a=PGY.a,b=PGY.b,A=a.m,B=b.m;PGY.t+=dt;const t=PGY.t;
  if(PGY.ph==='in'){if(a.state!=='form'||!A.parent){PGY.on=false;b.pg=0;b.state='form';b.ok=true;b.soft=false;return;}
      const k=Math.min(1,t/6.2),E=q=>q*q*(3-2*q),e=E(Math.min(1,k/.8));_sq.set(PGY.s0.x+(PGO.x-PGY.s0.x)*e,k<.4?PGY.s0.y+(-7.8-PGY.s0.y)*E(k/.4):k<.62?-7.8:-7.8+(PGO.y+7.8)*E((k-.62)/.38),PGY.s0.z+(PGO.z-PGY.s0.z)*e);   /* di bawah dulu, kemudian naik ke perut kapal di atas */
      B.position.copy(A.position).add(_sq);B.rotation.set(.03*Math.sin(t*2)+(k>.62?.05:0),0,.10*Math.sin(t*1.7)*(1-k));if(k>=1)pgHit();return;}
  /* satu badan: hanyut ke belakang dan turun; juruterbang atas masih menahannya */
  PGY.v.z+=((15)-PGY.v.z)*dt*.12;PGY.v.y+=((t<26?-5:-17)-PGY.v.y)*dt*.16;A.position.addScaledVector(PGY.v,dt);const r=.10*Math.sin(t*.53)+.03*Math.sin(t*1.9),pt=-.02-.05*Math.min(1,t/30)+.012*Math.sin(t*1.2);A.rotation.set(pt,0,r);A.updateMatrixWorld(true);B.quaternion.copy(A.quaternion);B.rotateY(.035);B.position.copy(PGO).applyQuaternion(A.quaternion).add(A.position);
  a.vel.copy(PGY.v);b.vel.copy(PGY.v);a.t=b.t=t;const e=B.userData.eng&&B.userData.eng[1];if(e&&Math.random()<dt*22){tmp.copy(e).applyMatrix4(B.matrixWorld);spawnPart('smoke',tmp.x,tmp.y,tmp.z,0,rnd(0,2),0,2.4,7,2.2,SPEED);if(Math.random()<.25)spawnPart('fire',tmp.x,tmp.y,tmp.z,0,rnd(0,1),0,1.6,1.4,.3,SPEED);}
  if(t>9&&PGY.n<(DE?6:13)){PGY.c-=dt;if(PGY.c<=0){PGY.c=rnd(1.4,3.6);PGY.n++;_sp.copy(A.position);_sp.y-=1.5;spawnChutes(_sp,1);if(PGY.n===3)radio(DE?'Hans: I can see parachutes. Keep them coming.':'Eddie: I can see chutes. Keep them coming.');}}
  const far=A.position.length()>5200,gd=A.position.y<-AL+14;if(far||gd||t>150){if(gd)wrkHit(A.position,1.6,true);scene.remove(A);scene.remove(B);a.state=b.state='gone';chuteLog(a,Math.min(PGY.n,DE?4:8));chuteLog(b,Math.max(0,PGY.n-(DE?4:8)));PGY.on=false;}}
/* ================= peluru yang tidak meletup ================= */
function dudHit(dmg){if(DE||NET.role||TRN.on||dmg<1.6||dmg>8||Math.random()>.075)return false;DUD.n++;if(!DUD.s){DUD.s=1;anSay(2.5,'Hank: That shell went right into the wing tank, and nothing happened!');}sndHitMe(.5);metalPing(.09);return true;}
function dudEnd(){if(!DUD.n)return;const n=DUD.n,eu=!JV&&camp&&!camp.note&&camp.date>=D43(1943,5,1),nt=eu&&n>=2&&(dudEnd.f||Math.random()<.22),q=n===1?'A cannon shell':`${n} cannon shells`;if(nt)camp.note=1;
  czHit('du',true,`${q} hit our wing tank and did not explode`,nt?'One was empty. There was a note inside, from the workers who made it: this is all we can do for you now':n===1?'The ground crew carried it away very slowly':'The ground crew carried them away very slowly',1);}
/* ---- setiap bingkai ---- */
function anStep(dt){if(state!=='play'){if(FOO.on&&state!=='play'){FOO.on=false;FOO.g.visible=false;}return;}if(MC.on||MC.wr===1)mcStep(dt);if(TRN.on||NET.role)return;spPick(dt);foStep(dt);pgStep(dt);}
UTD.bcn={k:()=>RGK,b:'TWO HOME SIGNALS',n:'TWO HOME SIGNALS',due:()=>MC.on,ok:()=>MC.on,ff:.20,open(){rutTask(RUTA.find(q=>q.k===RGK).T[0],RUT);},
  i:()=>`One of these stations is British and wants us to land in England. ${NVN} says home is near ${MC.nv}°.`,key:()=>MC.L.map(q=>q.b).join(),
  h:()=>MC.L.map((q,i)=>`<div class="utf bcn"><b>${q.b}°</b><em>${q.s>.7?'LOUD':'WEAK'}</em><small>Signal<span class="bcs"><i style="width:${Math.round(q.s*100)}%"></i></span></small><button class="go" data-a="bc${i}">FOLLOW IT</button></div>`).join(''),dn(a){mcPick(+a.slice(-1));UT.h='';}};
