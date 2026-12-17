/* ---------- efek: asap senapang, frost, retak kaca, muzik ---------- */
let smokeT=0,hissed=0,frost=0,hitCd=0,crN=0,tinT=0;
const frEl=$('iceglass'),crEl=$('cracks'),hfEl=$('hitflash'),wpEl=$('wipe');
function fitCr(){crEl.width=innerWidth;crEl.height=innerHeight;crN=0;}
fitCr();addEventListener('resize',()=>{if(!crN)fitCr();});
function addCrack(){
  let cv=crEl,pc=null;
  if(cur>=2&&portals[cur]){pc=portals[cur].userData.cr;if(pc.n>=5)return;pc.n++;cv=pc.cv;}else{if(crN>=7)return;crN++;}
  const g=cv.getContext('2d'),k=pc?cv.width/420:1;const x=cv.width*(.12+Math.random()*.76),y=cv.height*(.12+Math.random()*.76);
  g.save();g.lineCap='round';const n=6+((Math.random()*5)|0);
  for(let i=0;i<n;i++){let a=Math.random()*6.283,px=x,py=y,L=(30+Math.random()*120)*k;const seg=3+((Math.random()*4)|0);
    g.beginPath();g.moveTo(px,py);for(let q=0;q<seg;q++){a+=(Math.random()-.5)*.7;px+=Math.cos(a)*L/seg;py+=Math.sin(a)*L/seg;g.lineTo(px,py);}
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2.6*k;g.stroke();g.strokeStyle='rgba(235,245,255,.75)';g.lineWidth=1.1*k;g.stroke();}
  g.beginPath();g.arc(x,y,3.5*k,0,6.283);g.fillStyle='rgba(240,248,255,.85)';g.fill();g.restore();if(pc)pc.tx.needsUpdate=true;
}
function clearCr(){fitCr();for(const k in WET)delete WET[k];portals.forEach(g=>{if(g){const c=g.userData.wt;c.cv.getContext('2d').clearRect(0,0,c.cv.width,c.cv.height);c.tx.needsUpdate=true;}});wetEl.getContext('2d').clearRect(0,0,wetEl.width,wetEl.height);crEl.getContext('2d').clearRect(0,0,crEl.width,crEl.height);portals.forEach(g=>{if(g){const c=g.userData.cr;c.n=0;c.cv.getContext('2d').clearRect(0,0,c.cv.width,c.cv.height);c.tx.needsUpdate=true;}});}
function tinnitus(){if(!AC||muted||!SET.voice&&false)return;const now=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=4300;g.gain.setValueAtTime(.03,now);g.gain.exponentialRampToValueAtTime(.0004,now+2.3);o.connect(g);g.connect(master);o.start(now);o.stop(now+2.4);
  master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(.16,now);master.gain.linearRampToValueAtTime(.55,now+1.9);}

/* ---- titisan embun/air di kaca ---- */
const WET={};let wetLv=0,wetAcc=0;const wetEl=document.getElementById('wet');
function fitWet(){wetEl.width=innerWidth;wetEl.height=innerHeight;}fitWet();addEventListener('resize',fitWet);
function wetTarget(){let w=weather==='fog'?.85:weather==='over'?.35:weather==='haze'?.18:weather==='dawn'?.22:weather==='night'?.12:0;
  w+=.4*Math.pow(Math.max(0,Math.sin(mt*.019+2.2)),2);if(AL<3500)w+=.25;return clamp(w,0,1);}
function wetDraw(i,L){
  const pt=i>=2&&portals[i]?portals[i].userData.wt:null,cv=pt?pt.cv:wetEl,g=cv.getContext('2d'),W=cv.width,H=cv.height;
  g.clearRect(0,0,W,H);g.lineCap='round';
  for(const d of L){const x=d.x*W,y=d.y*H,r=Math.max(1.2,d.r*W*(pt?.2:.6)),sp=Math.hypot(d.vx,d.vy),sk=pt?.2:1;
    if(sp>.03*(pt?4:1)){g.strokeStyle='rgba(225,238,248,'+(.22*d.a)+')';g.lineWidth=r*.9;g.beginPath();g.moveTo(x-d.vx*W*.09*sk/(pt?4:1),y-d.vy*H*.09*sk/(pt?4:1));g.lineTo(x,y);g.stroke();}
    g.fillStyle='rgba(210,230,245,'+(.2*d.a)+')';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();
    g.strokeStyle='rgba(255,255,255,'+(.5*d.a)+')';g.lineWidth=Math.max(.6,r*.25);g.stroke();
    g.fillStyle='rgba(255,255,255,'+(.7*d.a)+')';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.28,0,6.283);g.fill();}
  if(pt)pt.tx.needsUpdate=true;
}
function updWet(dt){
  wetLv+=(wetTarget()-wetLv)*Math.min(1,dt*.15);
  if(state!=='play'||ext||ckOn){wetEl.style.visibility='hidden';crEl.style.visibility=ckOn?'hidden':'';return;}
  crEl.style.visibility='';
  wetEl.style.visibility=cur<2?'visible':'hidden';
  const L=WET[cur]||(WET[cur]=[]);
  const pk=cur>=2?4:1;if(L.length<70*pk&&Math.random()<dt*wetLv*16*pk)L.push({x:Math.random(),y:Math.random(),r:.006+Math.random()*.01,vx:0,vy:0,a:1});
  const e=camera.matrixWorld.elements;let fx=e[2],fy=-e[6];const fm=Math.hypot(fx,fy);
  for(const d of L){
    let dx,dy;if(fm<.3){dx=d.x-.5;dy=d.y-.5;const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;}else{dx=fx/fm;dy=fy/fm;}
    d.r+=dt*.0005*wetLv;
    if(d.r>.014){const sp=(d.r-.014)*20*pk*(1+shake*3);d.vx+=(dx*sp-d.vx)*dt*3;d.vy+=(dy*sp-d.vy)*dt*3;d.x+=d.vx*dt;d.y+=d.vy*dt;}
    d.a-=dt*(wetLv<.1?.1:.004);
  }
  for(let k=L.length-1;k>=0;k--){const d=L[k];if(d.a<=0||d.x<-.05||d.x>1.05||d.y<-.05||d.y>1.05)L.splice(k,1);}
  wetAcc+=dt;if(wetAcc>.066){wetAcc=0;wetDraw(cur,L);}
}
function bigHit(dmg){
  if(hitCd>0)return;hitCd=.5;shake=Math.max(shake,clamp(.35+dmg*.14,.45,.95));
  hfEl.style.transition='none';hfEl.style.opacity=clamp(.12+dmg*.07,.15,.4);requestAnimationFrame(()=>{hfEl.style.transition='opacity .5s';hfEl.style.opacity=0;});
  if(Math.random()<.3)addCrack();if(dmg>=2.2||Math.random()<.1)tinnitus();
}
wpEl.addEventListener('pointerdown',e=>{e.preventDefault();frost=0;WET[cur]=[];wetDraw(cur,WET[cur]);if(AC&&!muted)noiseBurst(.3,'bandpass',900,2600,.07);});
const MUS={n:null,ten:0,ch:0,cT:0,th:0};
/* skor orkestra prosedural (gaya filem perang): brass, strings, horn, snare tentera, timpani, cymbal */
const SC={bus:null,next:0,step:0,L:0,on:false};
const mhz=m=>440*Math.pow(2,(m-69)/12);
const SCH=[[50,53,57],[46,50,53],[53,57,60],[48,52,55],[50,53,57],[55,58,62],[46,50,53],[45,49,52]];
const SML=[[[62,8],[69,8]],[[70,4],[69,4],[67,4],[65,4]],[[69,12],[72,4]],[[72,4],[70,4],[69,4],[67,4]],[[65,4],[64,4],[62,8]],[[67,8],[70,4],[74,4]],[[74,4],[72,4],[70,4],[69,4]],[[69,16]]];
const SMO=SML.map(b=>{let a=0;const m={};b.forEach(([n,d])=>{m[a]=[n,d];a+=d;});return m;});
function scBus(){if(SC.bus)return SC.bus;const g=AC.createGain();g.gain.value=0;const dl=AC.createDelay(1);dl.delayTime.value=.23;const fb=AC.createGain();fb.gain.value=.28;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;
  const wet=AC.createGain();wet.gain.value=.35;g.connect(master);g.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(master);SC.bus=g;return g;}
function scEnv(t,a,s,r,peak,dur){const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak*s,t+Math.max(a,dur));g.gain.exponentialRampToValueAtTime(.0005,t+Math.max(a,dur)+r);return g;}
function scBrass(t,ms,dur,v){const b=scBus();for(const m of ms){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.Q.value=1.2;lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(2000,t+.22);lp.frequency.linearRampToValueAtTime(1300,t+.6);
  const e=scEnv(t,.13,.8,.35,v,dur);lp.connect(e);e.connect(b);for(const d of [-7,7]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=mhz(m);o.detune.value=d;o.connect(lp);o.start(t);o.stop(t+dur+.45);}}}
function scStr(t,m,v){const b=scBus(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;const e=scEnv(t,.006,.4,.16,v,.06);const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=mhz(m);o.connect(lp);lp.connect(e);e.connect(b);o.start(t);o.stop(t+.3);}
function scHorn(t,m,dur,v){const b=scBus(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1700;lp.Q.value=.8;const e=scEnv(t,.07,.85,.18,v,dur-.05);lp.connect(e);e.connect(b);
  const vb=AC.createOscillator(),vg=AC.createGain();vb.frequency.value=5.4;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(7,t+Math.min(.4,dur));vb.connect(vg);vb.start(t);vb.stop(t+dur+.3);
  for(const [ty,k,g] of [['sawtooth',1,.6],['triangle',2,.4]]){const o=AC.createOscillator();o.type=ty;o.frequency.value=mhz(m)*k/(k>1?2:1)*(k>1?2:1)/(k>1?1:1);o.frequency.value=mhz(m)*(k===2?1:1);vg.connect(o.detune);const og=AC.createGain();og.gain.value=g;o.connect(og);og.connect(lp);o.start(t);o.stop(t+dur+.3);}}
function scTimp(t,m,v){const b=scBus();for(const [k,g] of [[1,1],[1.5,.35],[2.02,.18]]){const o=AC.createOscillator();o.type='sine';o.frequency.setValueAtTime(mhz(m)*k*1.03,t);o.frequency.exponentialRampToValueAtTime(mhz(m)*k,t+.12);const e=scEnv(t,.004,.6,1.1,v*g,.05);o.connect(e);e.connect(b);o.start(t);o.stop(t+1.3);}
  const s=AC.createBufferSource();s.buffer=noiseBuf;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=260;const e=scEnv(t,.002,.3,.12,v*.5,.02);s.connect(lp);lp.connect(e);e.connect(b);s.start(t,Math.random()*.5,.2);}
function scSnare(t,v){const b=scBus(),s=AC.createBufferSource();s.buffer=noiseBuf;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2100;bp.Q.value=.9;const e=scEnv(t,.001,.3,.13,v,.01);s.connect(bp);bp.connect(e);e.connect(b);s.start(t,Math.random()*.5,.2);
  const o=AC.createOscillator();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(140,t+.05);const e2=scEnv(t,.001,.2,.05,v*.5,.01);o.connect(e2);e2.connect(b);o.start(t);o.stop(t+.1);}
function scCym(t,v,swell){const b=scBus(),s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=5200;const g=AC.createGain();
  if(swell){g.gain.setValueAtTime(.0005,t);g.gain.exponentialRampToValueAtTime(v,t+.95);g.gain.linearRampToValueAtTime(0,t+1.0);}else{g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+1.8);}
  s.connect(hp);hp.connect(g);g.connect(b);s.start(t);s.stop(t+(swell?1.05:1.9));}
function scStep(s,t,bt){const L=SC.L,bar=(s>>4)%8,loop=(s>>7)&1,sb=s%16,ch=SCH[bar];
  if(sb===0&&L>.08)scBrass(t,ch.map(m=>m+12),bt*4-.05,.05+.07*L);
  if(sb===0&&L>.3)scTimp(t,ch[0]-12,.16+.2*L);if(sb===8&&L>.6)scTimp(t,ch[0]-12,.12+.12*L);
  if(L>.22&&sb%2===0){const pat=[ch[0],ch[2],ch[0]+12,ch[2]];scStr(t,pat[(sb>>1)%4],.025+.05*L);}
  if(L>.45){if(sb===4||sb===12)scSnare(t,.07+.1*L);if(bar===7&&sb>=8)scSnare(t,(.03+.09*L)*(sb-7)/8);if(L>.8&&(sb===14||sb===15))scSnare(t,.035);}
  if(L>.55&&loop===0){const n=SMO[bar][sb];if(n)scHorn(t,n[0],n[1]*bt/4,.05+.06*L);}
  if(L>.55&&loop===1&&sb===0)scHorn(t,ch[2]+12,bt*4-.1,.03+.04*L);
  if(L>.6&&bar===7&&sb===12)scCym(t,.06*L,true);if(L>.6&&bar===0&&sb===0)scCym(t,.05*L,false);}
function scoreTick(dt,L){if(!AC||!master||AC.state!=='running')return;SC.L+=(L-SC.L)*Math.min(1,dt*.5);const bus=scBus();bus.gain.setTargetAtTime(L>0?1:0,AC.currentTime,.6);
  if(SC.L<.03){SC.next=0;return;}const bt=60/92,now=AC.currentTime;if(SC.next<now)SC.next=now+.05;
  while(SC.next<now+.25){scStep(SC.step,SC.next,bt);SC.next+=bt/4;SC.step=(SC.step+1)%256;}}
const MCH=[[73.4,110,146.8,174.6],[58.3,87.3,116.5,146.8],[49,73.4,98,116.5],[55,82.4,110,138.6]];
function musicStart(){
  if(!AC||MUS.n)return;const g=AC.createGain();g.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;lp.Q.value=.7;g.connect(master);lp.connect(g);
  const os=MCH[0].map((f,i)=>{const o=AC.createOscillator();o.type=i<2?'sawtooth':'triangle';o.frequency.value=f;o.detune.value=(i%2?6:-6);const og=AC.createGain();og.gain.value=i<2?.5:.32;o.connect(og);og.connect(lp);o.start();return o;});
  const o2=AC.createOscillator();o2.type='sine';o2.frequency.value=MCH[0][2]*2;const g2=AC.createGain();g2.gain.value=.16;o2.connect(g2);g2.connect(lp);o2.start();
  const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.06;lg.gain.value=160;l.connect(lg);lg.connect(lp.frequency);l.start();
  MUS.n={g,lp,os,o2};
}
function musicTick(dt){
  if(!AC||!master)return;if(state==='takeoff'&&!MUS.n&&SET.music!==false)musicStart();if(!MUS.n){if(SET.music!==false)musicStart();return;}
  let tg=0,n=0;
  if(state==='play'){for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.m.position.length()<900)n++;
    tg=Math.min(1,n/3+(flakRate>1.2?.3:0)+(P.hp<50?.2:0));if(rstate==='finish')tg*=.3;}
  MUS.ten+=(tg-MUS.ten)*Math.min(1,dt*.6);
  const on=SET.music!==false&&(state==='menu'||state==='end'||state==='base'),base=state==='play'?.03:.018;
  const gt=on?(base*.35+.02*MUS.ten):0;MUS.n.g.gain.setTargetAtTime(gt,AC.currentTime,.8);
  {const L=!on?0:state==='menu'?(garageOn?.4:1):state==='end'||state==='base'?.3:0;scoreTick(dt,L);}
  MUS.n.lp.frequency.setTargetAtTime(340+900*MUS.ten,AC.currentTime,.6);
  MUS.cT-=dt;if(MUS.cT<=0){MUS.cT=14+Math.random()*4;MUS.ch=(MUS.ch+1)%MCH.length;const c=MCH[MUS.ch];MUS.n.os.forEach((o,i)=>o.frequency.setTargetAtTime(c[i],AC.currentTime,1.6));MUS.n.o2.frequency.setTargetAtTime(c[2]*2,AC.currentTime,1.6);}
  if(on&&MUS.ten>.35&&state==='play'){MUS.th-=dt;if(MUS.th<=0){MUS.th=1.25-.55*MUS.ten;tone(62,40,.22,.09*MUS.ten+.03,'sine');}}
}
function effects(dt){
  hitCd-=dt;const hv=!(ext||kcT>0||state==='menu'||garageOn),h=state==='play'?heat:0;
  gunMat.emissive.setRGB(Math.max(0,h-.35)*.9,Math.max(0,h-.5)*.14,0);
  if(hv&&state==='play'&&h>.5){smokeT-=dt;if(smokeT<=0){smokeT=.1-.07*clamp((h-.5)*2,0,1);
    for(let i=single?1:0;i<2;i++){camera.localToWorld(tmp.set(i?(single?.07:.2):-.2,-.35,-1.25));spawnPart('gsm',tmp.x,tmp.y,tmp.z,rnd(-.12,.12),rnd(.25,.7),0,.13,.4,rnd(.7,1.3),SPEED);}}
    if(h>.8&&!hissed){hissed=1;if(AC&&!muted)noiseBurst(.45,'highpass',4000,2500,.05);}}
  if(h<.5)hissed=0;
  if(state==='play'&&hv){const cold=weather==='night'?1.5:weather==='dawn'?1.3:weather==='fog'?1.2:1;frost=Math.min(1,frost+dt*.0042*cold*(AL>3000?1:.25));frost=Math.max(0,frost-h*dt*.025);}
  frEl.style.opacity=hv&&state==='play'&&!ckOn?Math.min(1,frost*1.15):0;wpEl.style.display=hv&&state==='play'&&!ckOn&&frost>.3?'block':'none';
  musicTick(dt);
}
function ambient(dt){
  if(state==='landing')return;
  flakStep(dt);flakAcc+=dt*flakRate;while(flakAcc>=1){flakAcc--;const bx=rstate==='bomb'&&Math.random()<.4;const near=!bx&&flakRate>.5&&flakNear();flakBurst(near,bx);}
  ambT-=dt;
  if(ambT<=0){ambT=rnd(5,11);
    const a=rnd(0,6.283),r=rnd(900,1700);tmp.set(Math.cos(a)*r,rnd(-120,260),Math.sin(a)*r);
    explode(tmp,rnd(.7,1.4),true);noiseBurst(.9,'lowpass',500,50,.12);}
  {const tt=performance.now()/1000;if(!sqShips[0].placed){try{placeSquadrons();}catch(e){}}for(const f of fars){if(f.sq){f.m.position.x=f.bx+Math.sin(tt*.21+f.ph)*3;f.m.position.z=f.bz+Math.sin(tt*.17+f.ph*1.3)*4;f.m.rotation.z=Math.sin(tt*.31+f.ph)*.03;f.m.rotation.x=Math.sin(tt*.27+f.ph)*.01;}else f.m.position.z+=f.vz*dt;}}
}

