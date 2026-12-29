/* ---------- CUACA TERASA DALAM KABIN ----------
   CU.in  = sejauh mana kapal berada dalam awan (0-1): awan sebenar di sekeliling, front, atau lapisan mendung semasa memanjat
   CU.tb  = gelora udara; menggerakkan kapal, badan kru, kepala dan bunyi
   CU.cold= kesejukan kabin; CU.ice / CU.wet = ais dan air pada kaca sebenar kapal sendiri (shader dalam b17glb.js) */
const CU={in:0,tb:0,cold:0,ice:0,wet:0,wk:1,x:0,y:0,r:0,ct:0,g:0,gt:4,sn:null,fl:0,t:0};
const cuCloud=()=>{let m=0;for(const c of clouds){if(c.userData.deck||c.userData.k2)continue;const p=c.position,sx=c.scale.x*.46,sy=c.scale.y*.44,d=(p.x*p.x)/(sx*sx)+(p.y*p.y)/(sy*sy)+(p.z*p.z)/(sx*sx);if(d<1)m=Math.max(m,1-d);}return Math.min(1,m*2.2);};
/* suhu di kabin: udara luar, sedikit lebih panas dari enjin/pemanas di hadapan */
function cuStep(dt){dt=Math.min(dt,.05);const fly=state==='play'||((state==='takeoff'||state==='landing')&&AL>25);CU.t+=dt;
  let cl=0;if(fly){cl=cuCloud();if(wxTr)cl=Math.max(cl,Math.exp(-Math.pow((wxTr.t-4)/2.1,2)));if((weather==='over'||weather==='fog')&&AL>420&&AL<3300)cl=Math.max(cl,.8);if(weather==='fog')cl=Math.max(cl,.38);if(state==='play')cl=Math.max(cl,RB.k*.85);}
  CU.in+=(cl-CU.in)*Math.min(1,dt*(cl>CU.in?2.4:.9));
  /* gelora: tenang di atas awan, kasar dalam awan dan dekat tanah; hembusan datang berselang-seli */
  const base=!fly?0:(weather==='fog'?.16:weather==='over'?.14:weather==='haze'?.05:.02)+(AL<2200?.16*(1-AL/2200):0)+CU.in*.46+RB.k*.42+TRP.k*.30;CU.gt-=dt;if(CU.gt<=0){CU.gt=rnd(2.5,8)/(1+base*2);if(base>.10){CU.g=rnd(.4,1)*Math.min(1,base*1.5);if(CU.g>.42){const s=Math.random()<.5?-1:1;for(const h of CGHD.concat(KRX)){h.sv+=s*rnd(.5,1.2)*CU.g*1.5;h.sxv+=rnd(-.8,.8)*CU.g;}if(RUT.on){RUT.sv+=s*rnd(.5,1.1)*CU.g*1.5;RUT.srv+=s*rnd(.3,.9)*CU.g*1.4;}if(AC&&!muted&&CU.g>.6){noiseBurst(.45,'lowpass',210,70,.10*CU.g);if(Math.random()<.6)cuCreak();}}}}
  CU.g*=Math.exp(-dt*1.1);CU.tb+=((base+CU.g*.55)-CU.tb)*Math.min(1,dt*1.8);
  /* gerak lembut kepala terhadap kabin (inersia), dalam meter; condong kecil dunia luar */
  const t=CU.t,q=CU.tb;CU.y=q*(Math.sin(t*4.1)*.010+Math.sin(t*7.7+1.2)*.006+Math.sin(t*1.3)*.010);CU.x=q*(Math.sin(t*3.3+2)*.007+Math.sin(t*6.1)*.004);CU.r=q*(Math.sin(t*.83)*.016+Math.sin(t*1.71+1)*.010);
  if(q>.22)shake=Math.max(shake,Math.min(.16,(q-.18)*.22));
  /* sejuk */
  const T=oat();CU.T=T;CU.cold=state==='menu'?0:clamp((2-T)/26,0,1);
  /* kaca: ais bila bawah beku dan lembap (cepat dalam awan), cair bila panas; air bila atas beku dalam awan/kabus/mendung */
  const holes=Math.min(1.2,holeS.length*.02),frz=T<0;
  const iw=!fly||!frz?0:clamp(.16+.34*clamp(-T/28,0,1)+CU.in*.62+(weather==='night'||weather==='dawn'?.12:0)+holes*.10,0,.80);
  CU.ice+=clamp(iw-CU.ice,-dt*(frz?.006:.05),dt*(.0035+CU.in*.030));
  const ground=state==='takeoff'||state==='landing',rain=weather==='fog'?.45:weather==='over'?.62:weather==='haze'?.06:weather==='dawn'?.14:0,dry=TDW&&(ground||RD.prac||tlKm<900||RD.on),ww=/* Cyrenaica musim panas: tiada hujan */dry?0:(ground||fly)&&T>-4?clamp(rain*(AL<3300?1:0)+CU.in*.55,0,1)*clamp((T+4)/5,0,1):0;
  {const r=RB.rn>.1&&T>(JV?-9:-4)?/* arus naik tropika membawa titisan air sejuk lampau setinggi ini */RB.rn:0;if(r>ww)CU.wet=Math.max(CU.wet,Math.min(r,CU.wet+dt*.6));}CU.wet+=(ww-CU.wet)*Math.min(1,dt*(ww>CU.wet?.5:.16));CU.ct+=dt*clamp((P.v||SPEED||0)/70,.05,1.25);
  if(REAL.on&&CUG1.has(cur)){CU.wk=Math.min(1,CU.wk+dt*.011*(1+CU.in*2));if(heat>.4)CU.wk=Math.max(0,CU.wk-dt*.03*heat);frost=CU.ice*CU.wk*1.25;}else if(!REAL.on)CU.wk+=((RUT.on?.55:1)-CU.wk)*Math.min(1,dt*.3);
  CUU.uCr.value=RUT.on||walk||REAL.on?1:0;   /* dari dalam, kaca jernih (He 111 dulu berkabus kelabu di depan sight) */
  CUU.uFr.value=CU.ice;CUU.uRn.value=CU.wet;CUU.uCT.value=CU.ct;CUU.uWk.value=CU.wk;const li=clamp(.10+hemi.intensity*.62+(SX.night?0:sunL.intensity*.34),.08,1.02);CUU.uCL.value.setRGB(li,li,li*1.02);
  cuSound(dt);cuMist(dt);}
/* stesen berkaca: ais mengganggu bidikan dan boleh dilap. Pipi, radio dan B-Stand terbuka */
const CUG1=new Set(DE?[1,2,3,5]:[1,4,5]);
function cuWipe(){CU.wk=0;}
/* hujan memukul badan: hanya bila benar-benar basah; angin kasar dalam awan */
function cuSound(dt){if(!AC)return;if(!CU.sn){if(!noiseBuf)return;const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;const h=AC.createBiquadFilter();h.type='highpass';h.frequency.value=1500;const l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=5200;const g=AC.createGain();g.gain.value=0;s.connect(h);h.connect(l);l.connect(g);g.connect(MXB.a);s.start();
    const s2=AC.createBufferSource();s2.buffer=noiseBuf;s2.loop=true;s2.playbackRate.value=.5;const b=AC.createBiquadFilter();b.type='bandpass';b.frequency.value=170;b.Q.value=.7;const g2=AC.createGain();g2.gain.value=0;s2.connect(b);b.connect(g2);g2.connect(MXB.a);s2.start();CU.sn={g,g2,b};}
  const on=!paused&&!muted&&state!=='menu'&&state!=='end'?1:0,t=AC.currentTime,inn=ext?.35:1;if(PB.on){const r=!muted&&PB.fall&&PB.fall.w===1?1:0;CU.sn.g.gain.setTargetAtTime(r*(.016+.004*Math.sin(t*.7)),t,.5);CU.sn.g2.gain.setTargetAtTime(0,t,.3);return;}CU.sn.g.gain.setTargetAtTime(on*Math.max(CU.wet,RB.rn*1.5)*(.020+.010*Math.sin(CU.t*2.3))*inn*clamp((P.v||0)/50,.25,1),t,.25);CU.sn.g2.gain.setTargetAtTime(on*Math.min(.16,CU.tb*.17)*(1+.4*Math.sin(CU.t*3.1))*inn,t,.2);CU.sn.b.frequency.setTargetAtTime(150+70*Math.sin(CU.t*1.7),t,.2);}
function cuCreak(){const n=2+(Math.random()*2|0);for(let i=0;i<n;i++)setTimeout(()=>{if(state==='play'&&!muted)noiseBurst(.10,'bandpass',rnd(320,620),rnd(180,300),.035);},i*rnd(70,140));}
/* dalam awan: wap masuk ikut tingkap terbuka dan hanyut ke belakang, dekat dinding sahaja */
const CUO=DE?[[-.74,.42,-.80],[.74,.42,-.80],[0,.78,-1.9]]:[[-.80,.22,2.36],[.80,.22,2.36]];
function cuMist(dt){if(CU.in<.30||!(RUT.on||REAL.on||walk)||paused)return;CU.fl-=dt;if(CU.fl>0)return;CU.fl=.30/(CU.in+.1);const o=CUO[Math.random()*CUO.length|0];_cuV.set(o[0]*rnd(.86,.98),o[1]+rnd(-.16,.16),(o[2]+rnd(-.2,.2))/BZ);_cuD.set(-Math.sign(o[0])*rnd(.1,.5),rnd(-.3,.1),rnd(1.4,2.6));hdPuff(_cuV,_cuD,.13*CU.in);}
const _cuV=new THREE.Vector3(),_cuD=new THREE.Vector3();
/* menggigil: datang berbabak, lebih kerap bila lebih sejuk; hilang bila bertempur (adrenalin) */
function cuShiver(R,dt){R.cq=R.cq===undefined?rnd(0,7):R.cq-dt;if(R.cq<=0){if(R.cb){R.cb=0;R.cq=rnd(5,13)/(.35+CU.cold);}else{R.cb=CU.cold>.42?1:0;R.cq=R.cb?rnd(1.8,3.8):4;}}const w=R.cb&&!R.gun&&!(R.out>.2)&&state==='play'?Math.min(1.3,CU.cold*(1+ripCold(R.p))):0;R.sh=(R.sh||0)+(w-(R.sh||0))*Math.min(1,dt*3);return R.sh;}
