/* ---------- OPERATOR RADIO: Dan (B-17) dan Willi (He 111) ----------
   Tala dail ke frekuensi, baca kod Morse, hantar kod dengan kekunci. Hasil kerja mengubah misi: amaran pejuang (arah dan lapangan sebenar), panggil escort yang lambat,
   bearing pulang (jimat bahan api), cuaca di depan, laporan bom. Kalau pemain tidak buat, operator AI cuba sendiri ikut kemahirannya. */
const RG={on:false,j:null,st:0,f:3600,nx:40,q:0,wn:0,fix:1,t:0,lk:0,pos:0,ltr:0,ans:'',opt:[],bad:0,sig:0,ks:0,kd:0,seq:'',ex:null,said:0,help:false,md:0,trn:null,un:.12};
const RGK=DE?0:7,RGN=DE?'Willi':'Dan',RGM={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Z:'--..'};
const RGJ={
  warn:{n:'FIGHTER WARNING NET',w:'FTR',d:'Take down the warning.'},
  wx:{n:'WEATHER SHIP',w:'QAM',d:'Take down the weather.'},
  esc:{n:'ESCORT CHANNEL',w:'',s:DE?'JG':'VIC',d:'Call the late escort.'},
  fix:{n:'HOMING STATION',w:'',s:'QDM',d:'Ask for a course home.'},
  sos:{n:'RESCUE CHANNEL',w:'',s:'SOS',d:'Send the position of the crew in the sea.'},
  strike:{n:'HOME BASE',w:'',s:'HIT',d:'Send the strike report.'}};
const rgView=()=>RUT.on&&RUT.k===RGK&&!RUT.tk&&!(RUT.gun&&(rutNear()||RG.on&&RG.gt>1.5))&&!ext;
const rgCan=()=>state==='play'&&!RB.need&&!HB.on&&!MC.on&&NET.role!=='client'&&rgView()&&!stnOn()&&!paused&&!rutBomb()&&!(NY.mute>0)&&!RB.rd&&rutOk()&&!SG.jump&&!(HELP&&HELP.go&&HELP.k===RGK);
/* ---- isyarat mana yang masuk akal sekarang ---- */
function rgFoe(){if(SRB.a)return{a:SRB.a,c:((Math.round(SRB.ang/(Math.PI/6))+12)%12)||12};if(!tcOld())return null;const p=nvAt();let b=null,bd=1e9;for(const a of afs){if(a.n<=0)continue;const dx=a.x-p.x,dy=a.y-p.y,d=Math.hypot(dx,dy);if(d<a.rad*1.7&&d<bd){bd=d;const f=dx*p.hx+dy*p.hy,r=dx*p.hy-dy*p.hx;b={a,c:((Math.round(Math.atan2(r,f)/(Math.PI/6))+12)%12)||12};}}return b;}
function rgPick(){const L=[];if(rstate==='in'||rstate==='out'){if(SRB.a&&!SRB.m&&SRB.tq-TC.q>srbQ(2)){SRB.m=1;return'warn';}if(tcOld()&&RG.wn<=0&&(rstate==='in'||plnDeep())&&rgFoe())L.push('warn','warn');const e=escPlan&&(rstate==='out'?escPlan.out:escPlan.in);if(!JV&&e&&!escOn&&!SG.sep&&(e.miss||e.d-escWait>25)&&!e.rg)L.push('esc','esc','esc');if(mis.fr&&mis.fr.length&&!mis.fr[0].rg)L.push('wx');}
  if(rstate==='out'){if(RG.fix===1&&Math.abs(NV.off)*KMU>4&&nvLead())L.push('fix');if(!mis.rgS&&bombDropped)return'strike';}return L.length?pick(L):null;}
function rgNew(k){const J=RGJ[k];RG.j={k,f:Math.round(rnd(320,600))*10,w:k==='strike'?(bombPct>=60?'HIT':DE?'TRF':'MIS'):J.s||J.w,s:!!J.s,t:0,ai:k==='sos'?rnd(12,20):k==='warn'&&!tcOld()?rnd(9,16):rnd(20,34)};RG.st=0;RG.pos=0;RG.bad=0;RG.lk=0;RG.seq='';RG.ans='';
  if(!TRN.on&&k!=='sos'&&!(RUT.on&&RUT.k===RGK)&&RG.said<2){RG.said++;radio(RGN+': I have a signal coming in.');}if(RG.on)rgStage(1);}
/* ---- kesan sebenar ---- */
function rgEffect(k,q){if(TRN.on)return;const me=RGN+': ';
  czRadio(k,q,1);if(k==='esc'&&escPlan){const e=rstate==='out'?escPlan.out:escPlan.in;CZ.s.ed=Math.max(1,Math.round((e.miss?90:(e.d-escWait)*.6)/12));}
  if(k==='warn'){const F=rgFoe();if(!tcOld()&&!F){radio(me+'Too late. That one is old news.');return;}srbRead(q);RG.wn=q>.6?110:60;const c=F?F.c:12;radio(me+`Fighters are climbing at ${c} o'clock. Stand by your guns.`);tlAdd('Fighter warning received'+(F?', '+F.a.nm:''));if(F)show('FIGHTERS FROM '+F.a.nm.toUpperCase()+' · '+c+" O'CLOCK");}
  else if(k==='esc'){const e=rstate==='out'?escPlan.out:escPlan.in;e.rg=1;if(e.miss){e.miss=false;e.d=escWait+rnd(45,80);}else e.d=escWait+(e.d-escWait)*.4;radio(me+'I reached the escort. They are coming as fast as they can.');tlAdd('Escort reached by radio');}
  else if(k==='fix'){RG.fix=0;if(DE&&(mcGo.f||Math.random()<(weather==='night'||weather==='over'||weather==='fog'?.55:.35))){mcStart(q);return;}nvFix(NV.off+rnd(-1,1)*(1.5-q));radio(me+'I have a bearing for home. That saves us fuel.');tlAdd('Bearing home by radio');}
  else if(k==='wx'){const f=mis.fr[0];if(f){f.rg=1;if(!tcOld()&&q>.4){const w={fog:'over',over:'haze',haze:'clear'}[f.wx];if(w&&w!==weather){f.wx=w;setTimeout(()=>{if(state==='play')radio(pick(['Pilot: Good. We go around the worst of it.','Pilot: Thank you, radio. I will take us past the thick part.']));},3600);srbTurn(rnd(.10,.2)*(Math.random()<.5?-1:1));tlAdd('Went around the worst of the weather');}}const d=Math.max(5,Math.round((f.f*routeL-rs)*KMU/10)*10);radio(me+'Weather ship reports a change ahead of us.');show((WXW[f.wx]||f.wx).toUpperCase()+' IN '+(DE?d+' km':Math.round(d*.621/5)*5+' miles'));tlAdd('Weather report received');}}
  else if(k==='sos')ssSent(q);
  else if(k==='strike'){mis.rgS=1;radio(me+'Strike report is sent. They know at home.');tlAdd('Strike report sent');stats.rgS=1;}}
function rgFail(k){czRadio(k,0,0);if(k==='sos'){ssLost();return;}if(RG.j&&RG.j.k==='strike')mis.rgS=1;if(!TRN.on)radio(RGN+': Too much static. I could not read it.');}
/* ---- setiap bingkai ---- */
function rgStep(dt){const b=$('rgbtn'),v=rgCan()?'block':'none';if(b.style.display!==v)b.style.display=v;b.classList.toggle('sig',!!RG.j);
  if(state!=='play'){if(RG.on)rgOff();if(state==='takeoff'||state==='menu'){RG.j=null;RG.nx=rnd(8,18);RG.wn=0;RG.fix=1;RG.said=0;}return;}
  RG.wn=Math.max(0,RG.wn-dt);
  if(NET.role!=='client'&&!TRN.on){const c=crw(RGK),ok=c&&!c.dead&&c.hurt!==2&&!(c.ox>0)&&!(NY.mute>0)&&!RB.rd&&!RB.need&&!HB.on&&!MC.on&&!(RB.C&&RB.C.st==='pick');
    if(!RG.j){if(!rutBomb()&&(RG.nx-=dt*(RG.on?2:1))<=0){const k=ok&&rgPick();RG.nx=k?rnd(26,52)*tcW():5;if(k)rgNew(k);}}
    else if(!RG.on){RG.j.t+=dt;if(RG.j.t>RG.j.ai&&!rutNear()){const J=RG.j,sk=Math.min(1,(c&&c.sk?c.sk.lead:.6)+trS('radio'));RG.j=null;if(ok&&Math.random()<.35+.5*sk)rgEffect(J.k,.5+.4*sk);else if(J.k==='warn')czRadio('warn',0,0);else if(J.k==='strike')mis.rgS=1;else if(J.k==='sos')ssLost();}}}
  RG.gt=RG.on&&RUT.gun?(RG.gt||0)+dt:0;if(!RG.on)return;if(!rgView()||rutBomb()||paused&&0||ext){rgOff();if(RUT.gun)show(RGN.toUpperCase()+' IS ON HIS GUN');return;}
  tcCap(.4);RG.t+=dt;rgPlay(dt);rgSound();
  const J=RG.j;if(!J){if(RG.st!==0)rgStage(0);rgDraw();return;}if(RG.st===0)rgStage(1);
  const d=Math.abs(RG.f-J.f);RG.sig=Math.exp(-d*d/420)*(.9+.1*Math.sin(RG.t*2.3));
  if(RG.st===1){RG.lk=d<9&&!RG.dg?RG.lk+dt:d<9?Math.min(.5,RG.lk+dt*.4):Math.max(0,RG.lk-dt*2);if(RG.lk>.9){RG.f=J.f;sfxClunk(.3);rgStage(J.s?3:2);}}
  else if(RG.st===3)rgKeyStep(dt);
  else if(RG.st===4){RG.md-=dt;if(RG.md<=0){const q=1-RG.bad/(J.w.length*2),K=J.k;RG.last={k:K,q,bad:RG.bad};RG.j=null;RG.nx=rnd(26,52)*tcW();if(q>=.34)rgEffect(K,q);else rgFail(K);RG.dn=(RG.dn||0)+1;rgStage(0);}}
  rgDraw();}
/* ---- peringkat: 0 dengar, 1 tala, 2 salin, 3 hantar, 4 siap ---- */
function rgStage(s){RG.st=s;RG.pos=0;RG.seq='';RG.ex=null;for(const[i,n]of[['rgT',s<=1],['rgC',s===2],['rgS',s===3],['rgD',s===4]])$(i).style.display=n?'':'none';
  if(s===2)rgLetter();if(s===4){RG.md=1.5;}if(RG.on&&RUT.on)rutTask(rgTask(),RUT);rgTxt();rgSize();requestAnimationFrame(rgSize);}
function rgTxt(){const J=RG.j,s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;};s('rgn',J?RGJ[J.k].n:DE?'FUG 10 SET':'LIAISON SET');
  s('rgi',gpTx(!J?'Nothing on the air. Stay on the set, a signal can come any time.':RG.st===1?'Tune to '+J.f.toLocaleString('en-US')+' kc':RG.st===2?'Listen, then tap the letter you heard.':RG.st===3?'Send it: short tap for a dot, hold for a dash.':RG.bad>J.w.length?'Hard to read. Part of it got through.':J.k==='sos'?'Sent. The position is where our navigator thinks we are.':J.s?'Sent. They have it.':'Message taken down.'));
  $('rgw').innerHTML=J&&RG.st>=2?[...J.w].map((c,i)=>`<b class="${RG.st===4||i<RG.pos?'on':i===RG.pos?'now':''}">${RG.st===3||RG.st===4||i<RG.pos?c:'?'}</b>`).join(''):'';}
function rgLetter(){const c=RG.j.w[RG.pos],L=Object.keys(RGM).filter(x=>x!==c).sort((a,b)=>Math.abs(RGM[a].length-RGM[c].length)-Math.abs(RGM[b].length-RGM[c].length)+(Math.random()-.5)*1.6).slice(0,2);RG.opt=[c,...L].sort(()=>Math.random()-.5);
  $('rgo').innerHTML=RG.opt.map(x=>`<button data-l="${x}"><b>${x}</b><i>${rgDots(RGM[x])}</i></button>`).join('');$('rgo').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>rgAns(b)));RG.ex={c,t:-.35,n:0};}
const rgDots=m=>[...m].map(x=>x==='.'?'<u></u>':'<s></s>').join('');
function rgAns(b){if(RG.st!==2)return;const c=RG.j.w[RG.pos];if(b.dataset.l!==c){RG.bad++;b.classList.add('no');b.disabled=true;sfxClunk(.25);RG.ex={c,t:-.3,n:0};return;}
  RG.pos++;RG.ok=(RG.ok||0)+1;if(RG.pos>=RG.j.w.length)rgStage(4);else{rgLetter();rgTxt();}}
/* main satu huruf Morse: ulang selepas senyap sebentar */
function rgPlay(dt){let on=false;const X=RG.ex;if(RG.st===2&&X){X.t+=dt;const m=RGM[X.c],u=RG.un;let t=0;for(const q of m){const d=q==='.'?u:u*3;if(X.t>=t&&X.t<t+d)on=true;t+=d+u;}if(X.t>t+1.5){X.t=0;X.n++;}}
  if(RG.st===3)on=RG.kd>0;RG.tone=on;$('rgl').classList.toggle('on',on);$('rgkl').classList.toggle('on',on);}
/* kekunci: tekan pendek = titik, tahan = sengkang; senyap = huruf selesai */
function rgKeyStep(dt){const J=RG.j,c=J.w[RG.pos],m=RGM[c];if(RG.kd>0){RG.kd+=dt;return;}if(!RG.seq)return;
  if(!m.startsWith(RG.seq)){RG.bad+=.5;RG.er=.8;RG.seq='';sfxClunk(.25);return;}
  if(RG.seq===m){RG.ks+=dt;if(RG.ks>.32){RG.seq='';RG.ks=0;RG.pos++;RG.ok=(RG.ok||0)+1;if(RG.pos>=J.w.length)rgStage(4);else rgTxt();}}else{RG.ks+=dt;if(RG.ks>2.6){RG.seq='';RG.ks=0;}}}
function rgKey(d){if(RG.st!==3)return;if(d){if(RG.kd<=0){RG.kd=.001;RG.ks=0;RG.k0=performance.now();}}else if(RG.kd>0){const T=Math.max(RG.kd,TRN.bot?0:(performance.now()-RG.k0)/1000);RG.seq+=T<.24?'.':'-';RG.kd=0;}$('rgkey').classList.toggle('on',d);}
/* ---- lukis dail dan tulisan ---- */
function rgDraw(){RG.er=Math.max(0,(RG.er||0)-1/60);const J=RG.j;
  if(RG.st<=1){const cv=$('rgdial'),r=Math.min(3,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r);}const g=cv.getContext('2d');g.setTransform(r,0,0,r,0,0);
    const bg=g.createLinearGradient(0,0,W,0);bg.addColorStop(0,'#0c0e09');bg.addColorStop(.5,'#3a3216');bg.addColorStop(1,'#0c0e09');g.fillStyle=bg;g.fillRect(0,0,W,H);g.textAlign='center';g.font='700 14px HUD,sans-serif';const k=.62;
    for(let f=Math.ceil((RG.f-W/2/k)/20)*20;f<RG.f+W/2/k;f+=20){if(f<3000||f>6200)continue;const x=W/2+(f-RG.f)*k,b=f%100===0,a=1-Math.abs(x-W/2)/(W/2)*.8;g.fillStyle=`rgba(243,236,216,${a})`;g.fillRect(x-.75,H-(b?26:14),1.5,b?26:14);if(b)g.fillText((f/1000).toFixed(1),x,22);}
    g.fillStyle='#ffc24a';g.fillRect(W/2-1.25,6,2.5,H-6);
    if(J){const x=W/2+(J.f-RG.f)*k;if(x<10||x>W-10){g.beginPath();const e=x<10?14:W-14,s=x<10?-1:1;g.moveTo(e+s*7,H/2);g.lineTo(e-s*4,H/2-8);g.lineTo(e-s*4,H/2+8);g.fill();}}
    const t=Math.round(RG.f).toLocaleString('en-US')+' kc';if($('rgf').textContent!==t)$('rgf').textContent=t;$('rgm').firstChild.style.width=(J?100*Math.max(.04,RG.sig*(.94+.06*Math.random())):3+4*Math.random()).toFixed(0)+'%';}
  else if(RG.st===3){const c=J.w[RG.pos],m=c?RGM[c]:'',h=c+m+RG.seq+(RG.er>0?'x':'');if(RG.hh!==h){RG.hh=h;$('rgq').innerHTML=c?`<b>${c}</b>`+[...m].map((x,i)=>(x==='.'?'<u':'<s')+(i<RG.seq.length?' class="on"':'')+(x==='.'?'></u>':'></s>')).join('')+(RG.er>0?'<em>Again</em>':''):'';}}}
/* tangan operator buat kerja sebenar pada meja */
function rgTask(){const t=RG.st===2?'pen':RG.st===3||RG.st===4&&RG.j&&RG.j.s?'key':RG.st===4?'pen':'knob',T=RUTA.find(a=>a.k===RGK).T[0],V=T[2].find(v=>v[2]===t)||T[2][0];return[T[0],RG.st===3?'Keying the message':RG.st===2?'Taking down the signal':'Tuning the set',[[V[0],600,...V.slice(2)]],''];}
/* ---- bunyi: desis statik jatuh bila isyarat kuat; nada 690 Hz ikut Morse ---- */
function rgSound(){if(!AC||muted||AC.state!=='running')return;if(!RG.au){const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.6;const a=AC.createGain();a.gain.value=0;n.connect(f).connect(a).connect(MXB.s);n.start();
    const o=AC.createOscillator();o.frequency.value=690;const b=AC.createGain();b.gain.value=0;o.connect(b).connect(MXB.s);o.start();const h=AC.createOscillator();h.type='triangle';h.frequency.value=1900;const w=AC.createGain();w.gain.value=0;h.connect(w).connect(MXB.s);h.start();RG.au={n,o,h,a,b,w,f};}
  const A=RG.au,t=AC.currentTime,s=RG.j?RG.sig:0,d=RG.j?RG.f-RG.j.f:999;A.a.gain.setTargetAtTime(RG.st>=2?.018:.075-.05*s,t,.05);A.b.gain.setTargetAtTime(RG.tone?.11:0,t,.004);
  A.h.frequency.setTargetAtTime(120+Math.min(2400,Math.abs(d)*26),t,.03);A.w.gain.setTargetAtTime(RG.st===1&&Math.abs(d)<90?.028*Math.min(1,s*2+.15):0,t,.04);}   /* lolongan heterodin: makin rendah makin tepat */
function rgHush(){const A=RG.au;if(!A)return;RG.au=null;for(const q of[A.n,A.o,A.h])try{q.stop();q.disconnect();}catch(e){}for(const q of[A.a,A.b,A.w,A.f])q.disconnect();}
/* ---- buka dan tutup ---- */
function rgSize(){document.documentElement.style.setProperty('--rgh',$('rgui').offsetHeight+'px');}
function rgOpen(){if(!rgCan())return;RG.on=true;RG.kd=0;RG.tone=false;RG.dg=false;document.body.classList.add('rgo');rgStage(RG.j?1:0);rgSize();sfxClunk(.3);}
function rgOff(){if(!RG.on)return;RG.on=false;RG.kd=0;document.body.classList.remove('rgo');rgHush();if(RUT.on)RUT.lt=1e4;}
$('rgbtn').addEventListener('click',rgOpen);$('rgx').addEventListener('click',rgOff);
{let id=null,x0=0;const c=$('rgdial');c.addEventListener('pointerdown',e=>{id=e.pointerId;x0=e.clientX;RG.dg=true;try{c.setPointerCapture(id);}catch(_){}e.preventDefault();});c.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;RG.f=clamp(RG.f-(e.clientX-x0)/.62*(Math.abs(e.clientX-x0)>7?1.7:.8),3000,6200);x0=e.clientX;});for(const v of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(v,()=>{id=null;RG.dg=false;});
  const k=$('rgkey');k.addEventListener('pointerdown',e=>{e.preventDefault();try{k.setPointerCapture(e.pointerId);}catch(_){}rgKey(true);});for(const v of['pointerup','pointercancel','lostpointercapture'])k.addEventListener(v,()=>rgKey(false));k.addEventListener('contextmenu',e=>e.preventDefault());}
addEventListener('resize',()=>RG.on&&rgSize());
