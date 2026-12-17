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
  if(state!=='play'||ext){wetEl.style.visibility='hidden';return;}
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
const MCH=[[73.4,110,146.8,174.6],[58.3,87.3,116.5,146.8],[49,73.4,98,116.5],[55,82.4,110,138.6]];
function musicStart(){
  if(!AC||MUS.n)return;const g=AC.createGain();g.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;lp.Q.value=.7;g.connect(master);lp.connect(g);
  const os=MCH[0].map((f,i)=>{const o=AC.createOscillator();o.type=i<2?'sawtooth':'triangle';o.frequency.value=f;o.detune.value=(i%2?6:-6);const og=AC.createGain();og.gain.value=i<2?.5:.32;o.connect(og);og.connect(lp);o.start();return o;});
  const o2=AC.createOscillator();o2.type='sine';o2.frequency.value=MCH[0][2]*2;const g2=AC.createGain();g2.gain.value=.16;o2.connect(g2);g2.connect(lp);o2.start();
  const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.06;lg.gain.value=160;l.connect(lg);lg.connect(lp.frequency);l.start();
  MUS.n={g,lp,os,o2};
}
function musicTick(dt){
  if(!AC||!master)return;if(!MUS.n){if(SET.music!==false)musicStart();return;}
  let tg=0,n=0;
  if(state==='play'){for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.m.position.length()<900)n++;
    tg=Math.min(1,n/3+(flakRate>1.2?.3:0)+(P.hp<50?.2:0));if(rstate==='finish')tg*=.3;}
  MUS.ten+=(tg-MUS.ten)*Math.min(1,dt*.6);
  const on=SET.music!==false&&(state==='play'||state==='menu'||state==='end'||state==='landing'||state==='down'||state==='base'),base=state==='play'?.03:.018;
  const gt=on?(base+.055*MUS.ten):0;MUS.n.g.gain.setTargetAtTime(gt,AC.currentTime,.8);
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
  frEl.style.opacity=hv&&state==='play'?Math.min(1,frost*1.15):0;wpEl.style.display=hv&&state==='play'&&frost>.3?'block':'none';
  musicTick(dt);
}
function ambient(dt){
  if(state==='landing')return;
  flakAcc+=dt*flakRate;while(flakAcc>=1){flakAcc--;const near=flakRate>.5&&Math.random()<.45;flakBurst(near);}
  ambT-=dt;
  if(ambT<=0){ambT=rnd(5,11);
    const a=rnd(0,6.283),r=rnd(900,1700);tmp.set(Math.cos(a)*r,rnd(-120,260),Math.sin(a)*r);
    explode(tmp,rnd(.7,1.4),true);noiseBurst(.9,'lowpass',500,50,.12);}
  for(const f of fars){f.m.position.z+=f.vz*dt;}
}

