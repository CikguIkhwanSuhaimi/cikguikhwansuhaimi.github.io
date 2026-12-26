/* ---------- audio ---------- */
const ENG={e:[],g:null};let droneG=null;let AC=null,master=null,noiseBuf=null,muted=false,lastHit=0,lastHitM=0,lastRadioS=0,drone=[],droneT=0;
document.addEventListener('pointerdown',()=>{try{initAudio();}catch(e){}},{once:true,capture:true});
let vibT=0;function vib(p){if(GP.idx>=0&&GP.on){gpVib(p);return;}if(SET.hap===false||!navigator.vibrate)return;try{navigator.vibrate(p);}catch(e){}}
function initAudio(){
  if(AC){if(AC.state==='suspended')AC.resume();return;}
  try{
    {const K=window.AudioContext||window.webkitAudioContext;try{AC=new K({latencyHint:'balanced'});}catch(e){AC=new K();}}AC.resume();   /* penimbal lebih besar: bunyi tidak putus bila fon sibuk */
    master=AC.createGain();master.gain.value=muted?0:0.55;{const L=AC.createDynamicsCompressor();L.threshold.value=-8;L.knee.value=6;L.ratio.value=6;L.attack.value=.003;L.release.value=.22;master.connect(L);L.connect(AC.destination);}setTimeout(loadVox,300);
    noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=180;
    const dg=AC.createGain();dg.gain.value=0.11;lp.connect(dg);dg.connect(master);droneG=dg;
    const elp=AC.createBiquadFilter();elp.type='lowpass';elp.frequency.value=260;elp.Q.value=.7;const eg=AC.createGain();eg.gain.value=0;elp.connect(eg);eg.connect(master);ENG.g=eg;ENG.lp=elp;
    for(let i=0;i<4;i++){const o=AC.createOscillator();o.type='sawtooth';const b=(DE?[52.1,52.1,53.5,53.5]:[44.6,45.3,45.9,46.4])[i];o.frequency.value=b;const og=AC.createGain();og.gain.value=.25;
      const s=AC.createOscillator();s.type='sine';s.frequency.value=b*3;const sg=AC.createGain();sg.gain.value=.35;   /* blade-pass 3 bilah */
      const am=AC.createOscillator();am.frequency.value=b/2;const ag=AC.createGain();ag.gain.value=DE?.035:.08;am.connect(ag);ag.connect(og.gain);  /* letusan silinder */
      o.connect(og);s.connect(sg);sg.connect(og);og.connect(elp);o.start();s.start();am.start();ENG.e.push({o,s,am,og,b});}
    const rn=AC.createBufferSource();rn.buffer=noiseBuf;rn.loop=true;rn.playbackRate.value=.5;const rf=AC.createBiquadFilter();rf.type='lowpass';rf.frequency.value=110;const rg=AC.createGain();rg.gain.value=0;
    const rl=AC.createOscillator();rl.frequency.value=5.3;const rlg=AC.createGain();rlg.gain.value=0;rl.connect(rlg);rlg.connect(rg.gain);rl.start();
    rn.connect(rf);rf.connect(rg);rg.connect(master);rn.start();ENG.r=rg;ENG.rl=rlg;
    [50,51.7,100.4,102].forEach(f=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);o.start();drone.push([o,f]);});
    const ns=AC.createBufferSource();ns.buffer=noiseBuf;ns.loop=true;
    const wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=700;wf.Q.value=0.4;
    const wg=AC.createGain();wg.gain.value=0.05;ns.connect(wf);wf.connect(wg);wg.connect(master);ns.start();wGain=wg;
    const n2=AC.createBufferSource();n2.buffer=noiseBuf;n2.loop=true;const wf2=AC.createBiquadFilter();wf2.type='bandpass';wf2.frequency.value=1900;wf2.Q.value=5;
    const wg2=AC.createGain();wg2.gain.value=0;n2.connect(wf2);wf2.connect(wg2);wg2.connect(master);n2.start();whGain=wg2;whF=wf2;
    const n3=AC.createBufferSource();n3.buffer=noiseBuf;n3.loop=true;n3.playbackRate.value=.93;const wf3=AC.createBiquadFilter();wf3.type='bandpass';wf3.frequency.value=2900;wf3.Q.value=7;
    const wg3=AC.createGain();wg3.gain.value=0;n3.connect(wf3);wf3.connect(wg3);wg3.connect(master);n3.start();wh3Gain=wg3;wh3F=wf3;
    bakeSfx().catch(()=>{});
  }catch(e){AC=null;}
}
let wGain=null,whGain=null,whF=null,wh3Gain=null,wh3F=null;
function noiseBurst(dur,type,f0,f1,gain){
  if(!AC||muted)return;
  const t=AC.currentTime;const s=AC.createBufferSource();s.buffer=noiseBuf;s.playbackRate.value=rnd(.8,1.2);
  const f=AC.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  const g=AC.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
  s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*0.4,dur+0.05);
}
function tone(f0,f1,dur,gain,type){
  if(!AC||muted)return;
  const t=AC.currentTime;const o=AC.createOscillator();o.type=type||'sine';
  o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  const g=AC.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+0.02);
}
let shotBus=null,earF=0,earT=0,shotN=0;
/* BUNYI SIAP BAKAR: tembakan dan flak disintesis sekali sahaja (OfflineAudioContext), kemudian dimainkan sebagai rakaman. Dulu setiap das membina 6-8 penjana dan penapis baharu */
const BK={};   /* nama -> {b,n,s} : penimbal, bilangan variasi, jarak slot (saat) */
async function bakeOne(nm,n,s,fn){const SR=AC.sampleRate,K=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!K)return;const C=new K(1,Math.ceil(SR*s*n),SR);for(let i=0;i<n;i++)fn(C,C.destination,i*s+.002,i);BK[nm]={b:await C.startRendering(),n,s,l:-1};}
/* q = laju main (sedikit rawak supaya setiap das berbeza) */
function bkPlay(nm,at,g,out,q){const B=BK[nm];if(!B)return null;let i=Math.random()*B.n|0;if(i===B.l)i=(i+1)%B.n;B.l=i;const s=AC.createBufferSource(),v=AC.createGain();s.buffer=B.b;const r=q||rnd(.96,1.04);s.playbackRate.value=r;v.gain.value=g;s.connect(v);v.connect(out);s.start(at,i*B.s,B.s-.004);return v;}
const synN=(C,out,t,dur,type,f0,f1,gain,q)=>{const sr=C.createBufferSource();sr.buffer=noiseBuf;sr.playbackRate.value=rnd(.85,1.15);const f=C.createBiquadFilter();f.type=type;f.Q.value=q||.7;f.frequency.setValueAtTime(f0,t);if(f1!==f0)f.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=C.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);sr.connect(f);f.connect(g);g.connect(out);sr.start(t,Math.random()*.5,dur+.02);};
const synT=(C,out,t,f0,f1,dur,gain,type)=>{const o=C.createOscillator();o.type=type||'sine';const k=rnd(.94,1.06);o.frequency.setValueAtTime(f0*k,t);o.frequency.exponentialRampToValueAtTime(f1*k,t+dur);const g=C.createGain();g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.01);};
const NPL=[4600,2400,1300,650];   /* empat tahap jarak untuk tembakan orang lain (Hz) */
async function bakeSfx(){
  await bakeOne('shot',6,.30,(C,o,t,i)=>shotSyn(C,o,t,i));
  for(const en of[0,1])for(let L=0;L<4;L++)await bakeOne('n'+en+L,4,.17,(C,o,t)=>{synN(C,o,t,en?.09:.13,'lowpass',NPL[L],NPL[L],en?.7:.9);synT(C,o,t,en?150:110,en?51:37,.12,.8,'sine');});
  await bakeOne('kena',6,.24,(C,o,t,i)=>{synN(C,o,t,.035,'highpass',rnd(2200,3200),rnd(5500,7500),.22);synN(C,o,t,rnd(.07,.12),'bandpass',rnd(900,1500),rnd(330,560),.3);const f=rnd(650,2300),d=rnd(.09,.2);for(const[m,a]of[[1,1],[2.76,.45],[5.4,.2]])synT(C,o,t,f*m,f*m,d/m**.5,.06*a,'sine');if(i===0)synT(C,o,t,rnd(2400,3600),rnd(900,1400),.18,.035,'sine');});
  await bakeOne('dalam',4,.14,(C,o,t)=>{synN(C,o,t,.07,'lowpass',DE?2600:1700,DE?500:260,DE?.16:.24);synN(C,o,t,.12,'lowpass',DE?300:190,60,DE?.16:.30);});
  for(let L=0;L<4;L++){const d=[30,120,240,380][L],near=clamp(1-d/420,0,1);await bakeOne('flak'+L,3,1.15,(C,o,t)=>{if(near>.05)synN(C,o,t,.04+.03*near,'highpass',rnd(1600,2800),6500,.5*near);synN(C,o,t,rnd(.5,.9),'lowpass',clamp(2800-d*5,500,2800),60,.7);synT(C,o,t,rnd(58,84),rnd(24,34),rnd(.4,.6),.4,'sine');
    if(near>.1)for(let k=0,n=3+((near*6)|0);k<n;k++)synN(C,o,t+.07+k*rnd(.025,.075)+rnd(0,.04),.03,'bandpass',rnd(1800,5200),rnd(900,2400),.05*near+.012);});}
}
/* rentak sekata: das dilepaskan ikut bingkai skrin (jarak 66-110 ms), jadi bunyinya tersentak. Kita belajar purata rentak dan jadualkan das berikutnya padanya, ~25 ms di hadapan. Das pertama terus */
function sfxBeat(o,per){const t=AC.currentTime,d=t-(o.r===undefined?-9:o.r);o.r=t;if(d>.22||d<0){o.at=t;o.p=per;return t;}o.p+=(clamp(d,per*.6,per*2)-o.p)*.14;let a=o.at+o.p;a+=(t+.025-a)*.14;a=clamp(a,t,t+.075);o.at=a;return a;}
const YB={at:0};
function shotSyn(C,out,t,n){
  const nz=(dur,type,f0,f1,gain,q)=>synN(C,out,t,dur,type,f0,f1,gain,q),tn=(f0,f1,dur,gain,type)=>synT(C,out,t,f0,f1,dur,gain,type);
  if(DE){   /* MG 15 7.92 mm: letupan lebih ringan, tajam dan pendek; bunyi bolt cepat */
  nz(.035,'highpass',3400,1300,.5,.5);nz(.075,'bandpass',1500,420,.62,1.1);nz(.15,'lowpass',1100,140,.24);
  tn(190,60,.07,.55,'sine');if(n%2===0)nz(.02,'bandpass',rnd(2600,3400),1800,.08,5);}else{
  nz(.045,'highpass',2600,900,.5,.5);          // retak muncung
  nz(.11,'bandpass',900,260,.85,.9);           // badan letupan
  nz(.26,'lowpass',700,90,.38);                // ekor ledakan
  tn(120,34,.12,.95,'sine');tn(78,28,.16,.55,'triangle');} // dentum dada
  if(n%2===0){const f=rnd(2600,4200);tn(f,f*.7,.05,.05,'square');} // kelongsong
  if(n%3===0)nz(.03,'bandpass',rnd(1400,2200),900,.07,6); // derak tali peluru
}
function sndShot(){
  if(!AC||muted)return;
  if(!shotBus){const sh=AC.createWaveShaper(),c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;c[i]=Math.tanh(x*2.6)/Math.tanh(2.6);}sh.curve=c;sh.oversample='2x';
    const gb=AC.createGain();gb.gain.value=1.1;gb.connect(sh);sh.connect(master);shotBus=gb;}
  const t=AC.currentTime,dt=Math.max(0,t-earT);earT=t;earF=Math.max(0,earF-dt*.18)+.014;if(earF>1)earF=1;shotN++;
  {const at=sfxBeat(YB,TUN.yp||.08);if(!bkPlay('shot',at,1,shotBus))shotSyn(AC,shotBus,at,shotN);}
  // telinga redam bila tembak panjang
  if(t-(BK.dk||0)<.12)return;BK.dk=t;const base=0.55,duck=base*(1-.42*earF);master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(duck,t,.03);master.gain.setTargetAtTime(base,t+.22,.7);
}
const sndBoom=g=>{noiseBurst(1.1,'lowpass',1400,70,0.9*g);tone(90,30,0.7,0.5*g);};
function metalPing(g){
  if(!AC||muted)return;const f=rnd(650,2300),t=AC.currentTime,d=rnd(.09,.2);
  [[1,1],[2.76,.45],[5.4,.2]].forEach(([m,a])=>{const o=AC.createOscillator();o.type='sine';o.frequency.value=f*m*rnd(.985,1.015);
    const gn=AC.createGain();gn.gain.setValueAtTime(g*a,t);gn.gain.exponentialRampToValueAtTime(.0005,t+d/m**.5);o.connect(gn);gn.connect(master);o.start(t);o.stop(t+d+.02);});
}
function sndFlak(g,d){
  if(!AC||muted)return;d=d||200;const near=clamp(1-d/420,0,1);
  {const L=d<75?0:d<180?1:d<310?2:3,at=AC.currentTime+(d/1200>.06?Math.min(.8,d/1200):0);if(BK['flak'+L]){bkPlay('flak'+L,at,g,master,rnd(.86,1.12));if(near>.4&&Math.random()<.5)metalPing(rnd(.012,.03)*near);return;}}
  const run=()=>{
    if(near>.05)noiseBurst(.04+.03*near,'highpass',rnd(1600,2800),6500,.5*g*near);
    noiseBurst(rnd(.5,.9),'lowpass',clamp(2800-d*5,500,2800),60,.7*g);
    tone(rnd(58,84),rnd(24,34),rnd(.4,.6),.4*g,'sine');
    if(near>.1)for(let k=0,n=3+((near*6)|0);k<n;k++)setTimeout(()=>{noiseBurst(.03,'bandpass',rnd(1800,5200),rnd(900,2400),.05*near*g+.008);if(Math.random()<.5)metalPing(rnd(.012,.03)*near);},70+k*rnd(25,75)+rnd(0,40));
  };
  const dl=Math.min(.8,d/1200);if(dl>.06)setTimeout(run,dl*1000);else run();
}
const sndHitF=()=>{const n=performance.now();if(n-lastHit<45)return;lastHit=n;noiseBurst(0.05,'highpass',3000,5000,0.12);};
const sndHitMe=g=>{if(!AC||muted)return;const n=performance.now();if(n-lastHitM<55)return;lastHitM=n;g=g||1;
  const v=rnd(.8,1.2);if(bkPlay('kena',AC?AC.currentTime:0,g*v,master))return;
  noiseBurst(0.035,'highpass',rnd(2200,3200),rnd(5500,7500),0.22*g*v);noiseBurst(rnd(.07,.12),'bandpass',rnd(900,1500),rnd(330,560),0.3*g*v);
  metalPing(.06*g*v);if(Math.random()<.16)tone(rnd(2400,3600),rnd(900,1400),.18,.035*g,'sine');};
const sndWhoosh=g=>{noiseBurst(.9,'bandpass',1700,320,.2*g);tone(270,150,.8,.1*g,'sawtooth');};
const sndRadio=()=>{const n=performance.now();if(n-lastRadioS<400)return;lastRadioS=n;noiseBurst(0.12,'highpass',2500,4200,0.07);};
$('mute').addEventListener('click',()=>{muted=!muted;if(muted&&TTS)speechSynthesis.cancel();if(master)master.gain.value=muted?0:0.55;$('mute').textContent='SOUND: '+(muted?'OFF':'ON');});

