/* ---------- ENJIN MELETUP DAN PROPELLER LARI ----------
   Bukan skrip: enjin yang kering minyak dan masih dipaksa, enjin yang terbakar lama, atau kena tepat boleh pecah. Serpihan terbang ke semua arah; siapa atau apa yang kena ikut geometri sebenar.
   Enjin mati tanpa minyak: propeller terus dipusing angin, makin laju, aci makin panas. Perlahankan kapal dan cuba lagi, atau ia tercabut. */
const EB={dr:[0,0,0,0],rp:[0,0,0,0],ht:[0,0,0,0],wn:[0,0,0,0],sm:[0,0,0,0],slow:0,tr:0,n:0};
const ebRun=i=>P.e[i]<=0&&!!JU.wm[i]&&JU.ol[i]<.10&&!ebGone(P,i);
const ebProp=(T,i)=>{const L=T.m&&T.m.userData.props;return L&&L[i];},ebGone=(T,i)=>{const p=ebProp(T,i);return!!(p&&p.userData.gone);};
function ebBack(T,i){const p=ebProp(T,i);if(p&&p.userData.ebG){p.userData.ebG=0;p.userData.gone=false;p.visible=!p.userData.heOff;}}
function ebReset(all){for(const k of['dr','rp','ht','wn','sm'])EB[k].fill(0);EB.slow=0;EB.tr=0;if(all)for(const T of fleet)if(T.m)for(let i=0;i<4;i++)ebBack(T,i);}
const _ebV=new THREE.Vector3(),_ebQ=new THREE.Vector3();
const ebPos=(T,i,o)=>{const p=ebProp(T,i);o=o||new THREE.Vector3();if(p)return p.getWorldPosition(o);return T.m.localToWorld(o.set(ENGX[i],-.1,-6.4));};
/* rupa dan bunyi sahaja: dipakai juga untuk kapal kawan */
function ebShow(T,i,k){const p=ebPos(T,i,_ebV),b=p.clone();b.z+=1.0;explode(b,.55*(k||1),true);dlAdd(b,1.8,16,2100,.45);
  for(let q=0;q<16;q++)spawnPart(q<6?'fire':'smoke',b.x,b.y,b.z,rnd(-7,7),rnd(-5,8),rnd(-6,3),q<6?1.2:1.6,q<6?3:7,q<6?.5:2.6,SPEED);
  for(let q=0;q<7;q++)spawnDebris(b,new V3(rnd(-14,14),rnd(-9,14),rnd(-6,10)),rnd(.12,.5),.05,rnd(.12,.6),4);
  try{addSoot(T,i);}catch(e){}}
function ebBoom(){if(!AC||muted)return;sndBoom&&sndBoom(.9);noiseBurst(.10,'bandpass',2600,900,.55);noiseBurst(.55,'lowpass',420,70,.7);tone(150,52,.30,.22,'triangle');for(let i=0;i<4;i++)setTimeout(()=>{if(!muted)noiseBurst(.045,'bandpass',rnd(1500,3800),900,.22);},70+i*rnd(45,95));}
/* propeller tercabut: bilah sebenar kapal itu terbang ke depan, kemudian dihanyut aliran udara */
function ebTear(T,i){const p=ebProp(T,i);if(!p||p.userData.gone)return false;const G=new THREE.Group();T.m.updateMatrixWorld(true);p.matrixWorld.decompose(G.position,G.quaternion,G.scale);
  for(const c of p.children)if(c.isMesh&&!c.material.isDisc){const q=new THREE.Mesh(c.geometry,c.material);q.position.copy(c.position);q.quaternion.copy(c.quaternion);q.scale.copy(c.scale);G.add(q);}
  if(!G.children.length)return false;scene.add(G);p.visible=false;p.userData.gone=true;p.userData.ebG=1;const s=ENGX[i]<0?-1:1,sp=T.isPlayer?Math.max(14,EB.rp[i]*34):26;
  G.userData.v=new THREE.Vector3(s*rnd(-2,6),rnd(2,7),-rnd(7,13));G.userData.w=new THREE.Vector3(rnd(-1.2,1.2),rnd(-1.2,1.2),sp);G.userData.t=0;DEBR.push(G);return true;}
/* serpihan dari enjin i: arah rawak, sasaran ikut garis sebenar */
function ebShrap(i,n,big){const p=P.m.worldToLocal(ebPos(P,i,new THREE.Vector3())),x0=p.x,y0=p.y,z0=p.z+rnd(.3,1.2),R=DE?.80:1.12,H=[];let hit=0;
  for(let q=0;q<n;q++){const a=rnd(0,6.2832),dx=Math.cos(a),dy=Math.sin(a),dz=rnd(-.32,.42),b=x0*dx+y0*dy,c=x0*x0+y0*y0-R*R,D=b*b-c;
    if(D>0&&-b>0){const t=-b-Math.sqrt(D),h=new THREE.Vector3(x0+dx*t,y0+dy*t,z0+dz*t);hit++;H.push(h);damageAt(P,h,rnd(1.4,3.2));try{addHole(h,true);}catch(e){}crewHit(h,rnd(.6,1.5));continue;}
    for(let j=0;j<4;j++){if(j===i||DE&&(j&1))continue;const X=ENGX[j]-x0,t=X*dx-y0*dy;if(t>0&&Math.abs(X*dy+y0*dx)<.75&&Math.abs(X)<6.5){damageAt(P,new V3(ENGX[j],-.2,-6),rnd(2,5));break;}}}
  if(H.length&&(big||Math.random()<.35)&&RIP.length<6){const h=H[0],w=P.m.localToWorld(new THREE.Vector3(x0,y0,z0));try{const o=ripTry(w,P.m.localToWorld(h.clone()),big?rnd(.24,.34):rnd(.12,.20));if(o)ripNew(o);}catch(e){}}
  return hit;}
const ebMan=()=>{const L=(DE?[2,3,0]:[2,3,7]).filter(k=>!CREW[k].dead&&!GOFF.has(k)&&k!==cur);return L.length?CREW[pick(L)].name:'';};
function ebBlow(i,why){if(DE)i&=2;if(NET.role==='client'||P.e[i]<=0&&why!=='fire')return;ebShow(P,i);ebBoom();shake=1;vib([60,30,120]);cgKick(0,1);EB.n++;
  juKill(i);JU.sv[i]=0;JU.bn[i]=1;JU.ft[i]=1;JU.wm[i]=0;JU.ol[i]=0;JU.lk[i]=0;EB.dr[i]=0;EB.sm[i]=rnd(30,55);stats.ebl=(stats.ebl||0)+1;
  show(`${ENGU(i)} blew up!`);radio(`Pilot: ${ENGN(i)} just blew up!`);tlAdd(`${ENGU(i)} blew up`);
  const hit=ebShrap(i,Math.round(rnd(6,10)));if(Math.random()<.55)setTimeout(()=>{if(state==='play'&&ebTear(P,i)){JU.wm[i]=0;ebStrike(i,.20);}},rnd(200,700));
  if(Math.random()<(why==='fire'?.7:.45)&&!P.fire[i])ignite(P,i);
  if(hit){const m=ebMan();if(m)setTimeout(()=>{if(state==='play')radio(m+': Metal came right through the side!');},2300);}recomputeHp(P);}
/* bilah yang tercabut menghala ke badan: jarang, tetapi teruk; enjin dalam lebih dekat */
function ebStrike(i,p){const near=Math.abs(ENGX[i])<4.5;if(Math.random()>(near?p:p*.3))return;const s=ENGX[i]<0?-1:1,h=new THREE.Vector3(s*(DE?.78:1.08),rnd(-.3,.5),P.m.worldToLocal(ebPos(P,i,new THREE.Vector3())).z+rnd(-.2,.6));damageAt(P,h,rnd(9,16));crewHit(h,3);shake=1;ebBoom();try{const o=ripTry(P.m.localToWorld(h.clone().setX(s*5)),P.m.localToWorld(h.clone()),.34);if(o)ripNew(o);}catch(e){}tlAdd('A propeller blade cut into the hull');}
/* setiap bingkai */
function ebStep(dt){if(state!=='play'||NET.role==='client')return;let run=0;
  for(const i of EGI){if(EB.sm[i]>0){EB.sm[i]-=dt;if(Math.random()<dt*(6+EB.sm[i]*.5)){const p=ebPos(P,i,_ebV);spawnPart('smoke',p.x+rnd(-.4,.4),p.y+rnd(-.2,.4),p.z+1.4,rnd(-.4,.4),rnd(.2,1.2),0,.9,5,2.2,SPEED);}}if(P.e[i]>0&&ebGone(P,i))ebBack(P,i);
    if(P.e[i]>0){EB.rp[i]=EB.ht[i]=EB.wn[i]=0;const hot=JU.ol[i]<.12&&JU.h[i]>.80;
      if(hot){const k=JU.pw[i]<1?.35:1,w=EB.dr[i];EB.dr[i]+=dt*k;if(w<4&&EB.dr[i]>=4)juSay(`${ENGN(i)} is dry and burning up. Shut it down!`,0);if(EB.dr[i]>9&&Math.random()<dt*k*(.020+.16*(JU.h[i]-.80))){ebBlow(i,'oil');continue;}}else EB.dr[i]=Math.max(0,EB.dr[i]-dt*.5);
      if(P.fire[i]&&JU.h[i]>.7&&!TRN.on&&Math.random()<dt*.006)ebBlow(i,'fire');continue;}
    EB.dr[i]=0;if(!ebRun(i)){EB.rp[i]=Math.max(0,EB.rp[i]-dt*.4);EB.ht[i]=Math.max(0,EB.ht[i]-dt*.05);continue;}
    run++;const v=P.v/90,t=.42+.62*v*v+(EB.slow?-.16:0);EB.rp[i]+=(t-EB.rp[i])*Math.min(1,dt*.22);EB.ht[i]=clamp(EB.ht[i]+dt*(EB.rp[i]>.66?(EB.rp[i]-.60)*.095:-.012),0,1.05);
    shake=Math.max(shake,.05+.10*EB.rp[i]);if(EB.ht[i]>.3&&Math.random()<dt*14){const p=ebPos(P,i,_ebV);spawnPart('spark',p.x,p.y,p.z+.5,rnd(-3,3),rnd(-3,3),rnd(2,6),1.0,0,.4,SPEED);}
    if(!EB.wn[i]&&EB.ht[i]>.06){EB.wn[i]=1;show(`${ENGU(i)}: runaway propeller!`);radio(`${EGR}: The propeller on ${DE?'the '+juNm(i):juNm(i)} is running away!`);tlAdd(`${ENGU(i)}: runaway propeller`);}
    if(EB.wn[i]<2&&EB.ht[i]>.72){EB.wn[i]=2;radio('Pilot: That propeller is coming off! Stay away from the side!');}
    if(EB.ht[i]>=1){EB.wn[i]=3;if(ebTear(P,i)){ebBoom();shake=1;vib([50,30,90]);JU.wm[i]=0;JU.bn[i]=1;JU.ft[i]=1;show('The propeller tore off!');juSay('The propeller is gone. It tore right off.',0);tlAdd(`${ENGU(i)} lost its propeller`);ebStrike(i,.24);}}}
  if(EB.slow&&!run){EB.slow=0;if(!SG.on)radio('Pilot: Bringing the speed back up.');}
  ebSnd(run?Math.max(...EGI.map(i=>EB.rp[i])):0);}
/* raungan propeller yang lari: nada bilah naik ikut putaran */
let ebO=null;function ebSnd(v){if(!AC)return;const on=v>.45&&!muted&&!paused;if(!ebO){if(!on)return;const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type='sawtooth';o2.type='sawtooth';f.type='bandpass';f.Q.value=.8;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(master);o.start();o2.start();ebO={o,o2,g,f};}
  const t=AC.currentTime,h=62+120*v;ebO.o.frequency.setTargetAtTime(h,t,.2);ebO.o2.frequency.setTargetAtTime(h*1.012,t,.2);ebO.f.frequency.setTargetAtTime(h*3.4,t,.2);ebO.g.gain.setTargetAtTime(on?.05+.10*clamp((v-.45)/.5,0,1):0,t,.3);}
/* dari panel jurutera atau jurutera komputer */
function ebSlow(){EB.slow=EB.slow?0:1;sfxClunk(.4);if(EB.slow){radio('Pilot: Slowing her down. We will fall behind the group.');tlAdd('Slowed down to save a propeller');}else radio('Pilot: Bringing the speed back up.');}
function ebTry(i){EB.tr++;const p=clamp(.55-.52*EB.rp[i],.03,.36);if(Math.random()<p){JU.wm[i]=0;JU.wf=0;EB.fx=i;JU.ol[i]=.10;EB.ht[i]=0;JU.msg='It stopped. Good work.';JU.mt=5;juSay('She feathered. The propeller has stopped.',0);tlAdd(`${ENGU(i)}: propeller stopped`);}else{JU.msg=EB.slow?'Not yet. Try again.':'It turns too fast to stop. Slow the ship down first.';JU.mt=4;}}
