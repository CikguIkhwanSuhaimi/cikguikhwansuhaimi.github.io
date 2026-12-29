/* ================= PENYELENGGARAAN SEMASA TERBANG (RWT) =================
   Kerja rutin yang memang dibuat kru pengebom, dan apa jadi kalau dibiarkan:
   prp = minyak pekat dalam hab kipas pada suhu bawah -10: putaran kipas dinaik turunkan supaya minyak panas mengalir. Dibiarkan: putaran bergoyang, dan kipas tidak boleh dikunci bila enjin mati.
   ice = ais dalam karburetor bila terbang dalam awan (Jumo He 111 pancutan minyak, tiada masalah ini). Dibiarkan: enjin hilang kuasa, kemudian mati.
   pin = pin keselamatan bom ditarik di ruang bom sebelum sasaran (bom Jerman dicas elektrik, tiada pin). Dibiarkan: bom jatuh tetapi tidak meletup.
   blt = minyak senapang membeku: baut ditarik beberapa kali. Dibiarkan: senapang tersekat pada tembakan pertama.
   Kalau pemain tidak buat, orangnya buat sendiri ikut kemahiran dan masa lapang. */
const RWT={m:0,cp:0,pd:0,pi:0,L:0,h:0,sel:0,ic:[0,0,0,0],icd:0,ia:0,ii:-1,wa:-1,pins:0,pn:0,pa:0,pq:0,gf:[0,0,0,0,0,0,0,0],ga:0,gn:0,gk:-1,msg:'',mt:0,s:{},me:0};
const rwN=()=>EGI.length,rwPN=()=>BAY.tot||(LB4?12:DE?8:6),rwCold=()=>oat()<-10;
function rwtReset(){Object.assign(RWT,{m:0,cp:rnd(0,.12),pd:0,pi:0,L:0,h:0,sel:0,ic:[0,0,0,0],icd:rnd(14,40),ia:0,ii:-1,wa:-1,pins:0,pn:0,pa:0,pq:0,gf:[0,0,0,0,0,0,0,0].map(()=>rnd(0,.15)),ga:0,gn:0,gk:-1,msg:'',mt:0,s:{},me:0,pd2:0,tp:null,sv:0,L:0});smReset();}
const rwOk=()=>state==='play'&&!NET.role&&(TRN.on||!!mis&&!RD.on&&!(mis.ty==='low'));
const rwBusy=()=>rutNear()||queue.length>0||rutBomb()||flakRate>.9||plnEm()||SRB.rd>0&&srbMin()<4;
/* orang komputer hanya berhenti bekerja bila betul-betul diserang, bukan setiap kali ada berita */
const rwHot=()=>rutNear()||rutBomb()||flakRate>.9||plnEm();
const rwPrp=()=>rwOk()&&(TRN.on?TRN.rw==='prp':RWT.cp>.55&&!P.fire.some(Boolean)),rwIce=()=>rwOk()&&RWT.ii>=0&&P.e[RWT.ii]>0;
const rwPin=()=>rwOk()&&!DE&&(TRN.on?TRN.rw==='pin':rstate==='in'&&!bombDropped&&!PLN.jet&&!mis.recalled&&RWT.pins<rwPN()&&RWT.pd);
const rwGk=()=>RUT.on&&RUT.k<8&&!GOFF.has(RUT.k)&&(HH(RUT.k)||!DE&&RUT.k===4)?RUT.k:-1,rwBlt=()=>rwOk()&&(TRN.on?TRN.rw==='blt':rwGk()>=0&&RWT.gf[rwGk()]>.55&&!(STN[rwGk()].rl>0));
const rwSay=(k,m)=>{if(RWT.s[k]&&mt-RWT.s[k]<240||TRN.on)return;RWT.s[k]=mt||1;if(lineOk(m))radio(m);};
const rwMs=(m,t)=>{RWT.msg=m;RWT.mt=t||2;};
/* badan: orang yang sama, tempat yang sama */
const rwBay=()=>{const T=RUTA.find(a=>a.k===RGK).T.find(t=>t[0]==='bay')||RUTA.find(a=>a.k===RGK).T[0];return[T[0],'Pulling the bomb pins',[[T[2][0][0],600,...T[2][0].slice(2)]],''];};
const rwBody=id=>/^(lnk|lvl|oxc)$/.test(id)?smBody(id):id==='pin'?(RWT.tb=RWT.tb||rwBay()):id==='blt'?krGt(RUT.k):EGT.ck;
/* ---- selesai ---- */
function rwDone(id,me,k){if(id==='prp'){RWT.cp=0;RWT.pi=0;RWT.pd=0;if(!TRN.on){tlAdd('Propellers exercised');if(me)czHit('prp',true,'You kept the oil in the propellers warm','They will stop when an engine dies');}}
  else if(id==='ice'){const i=RWT.ii;RWT.ic[i]=0;RWT.ii=-1;RWT.wa=-1;RWT.icd=rnd(35,70);if(!TRN.on){tlAdd(`Ice cleared from ${ENGU(i).toLowerCase()}`);radio(EGR+': The ice is gone. She is pulling again.');if(me)czHit('ice',true,'You gave the engine warm air in time','No power lost, we kept our place in the group');}}
  else if(id==='pin'){if(!TRN.on){tlAdd('Bomb pins pulled');radio(RGN+': All pins are out. The bombs are live.');if(me)czHit('pin',true,'You pulled every pin','Every bomb that hits will explode');}}
  else if(id==='blt'){RWT.gf[k]=0;STN[k].jam=0;STN[k].jamT=0;if(!TRN.on&&me){czHit('blt'+k,true,'You worked the bolt loose','That gun will fire when they come');}}}
/* ---- setiap bingkai ---- */
function rwtStep(dt){if(RWT.mt>0&&(RWT.mt-=dt)<=0)RWT.msg='';if(!rwOk())return;if(TRN.on){return;}const gm=tcOld()?dt*ff*40*KMU/60:dt*TC.c/60;RWT.m+=gm;const cold=rwCold(),pc=mis.pc?1.4:1;
  RWT.cp=clamp(RWT.cp+(cold?gm/52*pc:-gm/20),0,1.4);const c=crw(EGK),bz=rwBusy(),ht=rwHot(),wet=weather==='over'||weather==='fog'||CU.in>.5||RB.k>.1||JV&&weather!=='clear';
  smStep(dt,gm,bz,pc,ht);
  /* kipas */
  if(RWT.cp>.55&&!(UT.on&&UT.id==='prp')){if(!RWT.pd){RWT.pd=rnd(22,40);if(!bz)rwSay('p',EGR+': Time to work the propellers. The oil is getting thick.');}else if(!ht&&!(RUT.on&&RUT.k===EGK)&&!c.dead&&(RWT.pd-=dt)<=0){if(Math.random()<.55+.4*juSkill())rwDone('prp');else RWT.pd=rnd(30,60);}}
  if(RWT.cp>1&&!RWT.s.pw){RWT.s.pw=1;radio('Pilot: The propellers are hunting up and down. What is wrong with them?');tlAdd('Cold oil in the propellers');}
  /* ais karburetor */
  if(!DE&&RWT.ii<0&&wet&&AL>1200){if((RWT.icd-=gm)<=0){const L=EGI.filter(i=>P.e[i]>40&&JU.pw[i]===1&&!P.fire[i]);if(L.length&&!bz){RWT.ii=pick(L);RWT.ic.fill(0);RWT.ia=rnd(16,30);}else RWT.icd=4;}}
  if(RWT.ii>=0){const i=RWT.ii;if(P.e[i]<=0){RWT.ii=-1;RWT.icd=30;}else{const on=UT.on&&UT.id==='ice';if(RWT.wa!==i)RWT.ic[i]=Math.min(1,RWT.ic[i]+dt/75*(on?.6:1));if(RWT.ic[i]>.22)rwSay('i',EGR+': One engine is losing power. I think it is ice.');
      if(RWT.ic[i]>.3&&!on&&!(RUT.on&&RUT.k===EGK)&&!c.dead&&!ht&&(RWT.ia-=dt)<=0){if(Math.random()<.4+.55*juSkill())rwDone('ice');else RWT.ia=rnd(14,26);}
      if(RWT.ic[i]>=1){JU.sv[i]=P.e[i];juKill(i);JU.ft[i]=1;JU.wm[i]=0;JU.dry[i]=0;RWT.ic[i]=0;RWT.ii=-1;RWT.icd=60;RWT.sv=1;radio(`Pilot: ${ENGN(i)} just quit. She is full of ice.`);show(`${ENGU(i)}: iced up`);tlAdd(`${ENGU(i)} quit, ice in the carburetor`);czHit('icx',false,'Nobody cleared the ice',`${czEng(i)} quit. It can be started again when the ice melts`);if(UT.on&&UT.id==='ice')utOff();
        PLN.c[i]={t:9,s:2,f:0,d:0,ic:1};}}}
  /* pin bom */
  if(!DE&&rstate==='in'&&!RWT.pd2&&rs>sT*.30&&!bombDropped){RWT.pd2=1;RWT.pd=RWT.pd||1;RWT.pq=1;RWT.pa=rnd(40,70);rwSay('b',RGN+': Going into the bomb bay to pull the pins.');}
  if(RWT.pq&&rstate==='in'&&RWT.pins<rwPN()&&!bombDropped){const g=crw(RGK),R=hdBrain(RGK),on=RUT.on&&RUT.k===RGK,out=g.dead||g.ox>0||g.hurt===2,last=rs>sT*.72;if(!on&&(last||!ht&&!RG.j)&&!HB.on&&(RWT.pa-=dt)<=0){RWT.pa=out?7:3.2;if(!out&&!ht&&R&&!R.gun&&!R.mv&&R.cur!==rwBody('pin'))rutTask(rwBody('pin'),R);RWT.pins++;if(RWT.pins>=rwPN())rwDone('pin');}}
  /* senapang */
  for(let k=0;k<8;k++){if(GOFF.has(k)||!CREW[k])continue;const S=STN[k];if(!cold||S.jam>0&&!(UT.on&&UT.id==='blt')){RWT.gf[k]=Math.max(0,RWT.gf[k]-gm/30);continue;}if(k===cur&&firing)continue;if(CREW[k].burst>0){if(rwFire(k)){S.jam=1;S.jamT=rnd(5,9);CREW[k].burst=0;radio(CREW[k].name+': Gun jammed! Clearing it!');}RWT.gf[k]=0;continue;}RWT.gf[k]=Math.min(1.2,RWT.gf[k]+gm/(kitHot(k)?130:64)*pc);
    const pov=RUT.on&&RUT.k===k||k===cur&&!RUT.on;if(RWT.gf[k]>.6&&!pov&&!ht&&!CREW[k].dead&&Math.random()<dt*(.03+.09*CREW[k].sk.lead)){RWT.gf[k]=0;}
    if(RWT.gf[k]>.6&&pov&&!bz)rwSay('g'+k,CREW[k].name+': My gun is stiff. The oil is freezing.');}}
/* tembakan pertama pada senapang beku */
function rwFire(k){if(TRN.on||NET.role||!(RWT.gf[k]>.75||RWT.lb[k]))return false;if(RWT.lb[k]){smLk0(k);czHit('crk'+k,false,'Nobody looked through the ammunition','A crooked round jammed the gun');return true;}const f=RWT.gf[k];RWT.gf[k]=0;if(Math.random()>f)return false;czHit('frz'+k,false,'Nobody worked the bolt','The oil froze and the gun jammed on the first shot');return true;}
/* kuasa enjin: ais mengurangkan, minyak kipas pekat menggoyangkan */
const rwPow=i=>(RWT.ii===i?.5*RWT.ic[i]:0)+(RWT.cp>1?.05*(1+Math.sin(mt*1.3+i)):0);
/* kipas dengan minyak beku tidak boleh dikunci */
const rwFea=()=>RWT.cp>.85&&!TRN.on;
/* bom yang pinnya masih terpasang tidak meletup */
function rwBomb(p){if(DE||TRN.on||NET.role||!RWT.pd2||RD.on)return p;const n=rwPN(),l=n-RWT.pins;if(l<=0)return p;setTimeout(()=>{if(state==='play'){radio('Frank: Some of them did not go off. Somebody forgot the pins.');tlAdd(`${l} bombs fell with the pins still in`);}},14000);czHit('pnx',false,`${l} of ${n} bombs still had their pins`,'They hit the ground and did not explode');return Math.round(p*(1-l/n));}
/* ================= PANEL ================= */
const rwEng=i=>DE?(i<2?'LEFT':'RIGHT'):String(i+1);
Object.assign(UTD,{
 ice:{k:()=>EGK,b:'ICE IN ENGINE',n:'CARBURETOR ICE',due:rwIce,ok:rwIce,ff:.12,open(){rutTask(EGT.ck,RUT);RWT.wa=-1;},
  i:()=>RWT.msg||(RWT.wa>=0?RWT.wa===RWT.ii?'Hold it. The ice is melting.':'That one is fine. Warm air only steals her power.':'One engine is losing pressure. Give her warm air.'),
  h:()=>`<div class="rwe">${EGI.map(i=>`<button data-a="w${i}"><b>${rwEng(i)}</b><span class="utb"><i id="rwI${i}"></i></span></button>`).join('')}</div><div class="utr"><span>HOLD AN ENGINE FOR WARM AIR</span></div>`,
  u(){EGI.forEach(i=>{const v=P.e[i]<=0?0:clamp(.92-(RWT.ii===i?.72*RWT.ic[i]:0)-(RWT.wa===i&&RWT.ii!==i?.22:0)+.012*Math.sin(performance.now()/170+i*2),0,1);utW('rwI'+i,v,v<.72);});},
  dn(a){RWT.wa=+a.slice(1);},up(){RWT.wa=-1;},step(dt){const i=RWT.ii;if(i<0){utOff();return;}if(RWT.wa===i){RWT.ic[i]-=dt/3.4;if(RWT.ic[i]<=0){rwDone('ice',true);RWT.ok=(RWT.ok||0)+1;sfxClunk(.5);utOff();}}}},
 prp:{k:()=>EGK,b:'WORK THE PROPS',n:'COLD PROPELLERS',due:rwPrp,ok:rwPrp,ff:.20,open(){rutTask(EGT.ck,RUT);RWT.L=RWT.tg=RWT.hz=RWT.fw=RWT.h=0;},
  i:()=>RWT.msg||(RWT.fw?'Warm oil is in. Push the lever forward again.':'Pull the lever back slowly. The propeller answers late. Keep the needle in the green.'),
  key:()=>'p'+RWT.pi,
  h:()=>`<div class="utr"><span>${DE?'':'ENGINE '}${rwEng(EGI[Math.min(RWT.pi,rwN()-1)])}${DE?' ENGINE':''}</span><b>${RWT.pi} / ${rwN()} DONE</b></div><div class="utb zone" style="overflow:visible"><u></u><i class="ndl" id="rwP"></i></div><div class="utb ok" style="height:6px"><i id="rwO"></i></div><div class="utr"><span>FAST</span><span>SLOW</span></div><div class="slt"><button class="lvr" data-a="prp" data-g id="rwH" aria-label="Propeller lever"></button></div>`,
  u(){const e=$('rwP');if(e)e.style.left=(RWT.L*100).toFixed(1)+'%';utW('rwO',RWT.fw?1:RWT.hz/1.4);rwSl(RWT.tg);},
  dn(){RWT.h=UT.pd?1:0;if(UT.g)UT.g.s0=RWT.tg;},mv(a,g){RWT.tg=clamp(g.s0+g.dx/g.w,0,1);},up(){RWT.h=0;},
  step(dt){if(RWT.h){RWT.pp=1;RWT.tg=clamp(RWT.tg+dt*(RWT.fw?-.8:.5),0,1);}else if(UT.g)RWT.pp=0;else if(RWT.pp&&!RWT.fw)RWT.tg=Math.max(0,RWT.tg-dt*.06);const L0=RWT.L;RWT.L+=(RWT.tg-RWT.L)*Math.min(1,dt*1.7);if(RWT.L>.05)rwHum(1-RWT.L*.45);
    if(RWT.L>.90){shake=Math.max(shake,.10);if(L0<=.90)rwMs('Too slow, she shakes. Ease it forward.',1.8);RWT.hz=0;}else if(RWT.L>.60&&!RWT.fw){RWT.hz+=dt;if(RWT.hz>=1.4){RWT.fw=1;sfxClunk(.4);vib(25);}}
    if(RWT.fw&&RWT.L<.14){RWT.pi++;RWT.fw=RWT.hz=0;sfxClunk(.5);rwMs(RWT.pi>=rwN()?'All of them are moving freely.':'Good. The next one.',1.4);}if(RWT.pi>=rwN()){rwDone('prp',true);RWT.ok=(RWT.ok||0)+1;utOff();}}},
 pin:{k:()=>RGK,b:'BOMB PINS',n:'BOMB PINS',due:rwPin,ok:rwPin,ff:.20,open(){rutTask(rwBody('pin'),RUT);RWT.tp=RWT.tp&&RWT.tp.length===rwPN()?RWT.tp:Array.from({length:rwPN()},(_,i)=>i<RWT.pins?1:0);{let n=RWT.tp.filter(Boolean).length;for(let i=0;n<RWT.pins&&i<RWT.tp.length;i++)if(!RWT.tp[i]){RWT.tp[i]=1;n++;}}},
  i:()=>rwAt()?RWT.msg||'Drag the red tag off every bomb. A bomb with its pin in does not explode.':'Getting out to the bombs...',
  key:()=>RWT.tp.join('')+rwAt(),
  h:()=>`<div class="rwb">${RWT.tp.map((v,i)=>`<button data-a="t${i}" data-g class="${v?'ok':''}" ${v||!rwAt()?'disabled':''} aria-label="Bomb ${i+1}"><i></i><u></u></button>`).join('')}</div><div class="utr"><span>PINS OUT</span><b>${RWT.pins} / ${rwPN()}</b></div>`,
  dn(a){if(UT.pd)this.pull(a);},up(a){const e=$('utp').querySelector(`[data-a="${a}"] u`);if(e)e.style.transform='';},
  mv(a,g){const l=Math.hypot(g.dx,g.dy),e=$('utp').querySelector(`[data-a="${a}"] u`);if(e)e.style.transform=`translate(${(g.dx*.9).toFixed(0)}px,${(g.dy*.9).toFixed(0)}px)`;if(l>44){UT.g=null;this.pull(a);}},
  pull(a){const i=+a.slice(1);if(RWT.tp[i]||!rwAt())return;RWT.tp[i]=1;RWT.pins++;sfxClunk(.35);vib(18);UT.h='';if(RWT.pins>=rwPN()){rwDone('pin',true);RWT.ok=(RWT.ok||0)+1;utOff();}},step(){}},
 blt:{k:()=>TRN.on?2:rwGk()<0?2:rwGk(),b:'WORK THE BOLT',n:'STIFF GUN',due:rwBlt,ok:rwBlt,ff:.30,open(){const k=RUT.k;RWT.gk=k;RWT.gn=0;RWT.L=RWT.tg=RWT.fw=0;RWT.h=0;STN[k].jam=1;STN[k].jamT=99;rutTask(krGt(k),RUT);},
  i:()=>RWT.msg||'Pull the handle all the way back, then let it go. Three clean strokes.',
  h:()=>`<div class="utr"><span>HANDLE</span><b id="rwG"></b></div><div class="slt bk"><u></u><button class="hnd" data-a="blt" data-g id="rwH" aria-label="Bolt handle"></button></div>`,
  u(){rwSl(RWT.L);utS('rwG',RWT.gn+' / 3');},dn(){RWT.h=UT.pd?1:0;RWT.tg=0;},mv(a,g){RWT.tg=clamp(g.dx/g.w,0,1);if(RWT.L>.94&&!RWT.fw){RWT.fw=1;sfxClunk(.5);vib(20);}},up(){RWT.h=RWT.tg=RWT.fw=0;if(RWT.L>.90){RWT.gn++;sfxClunk(.9);vib(35);shake=Math.max(shake,.05);rwMs(RWT.gn>=3?'She moves freely now.':'Looser. Again.',1.6);}else if(RWT.L>.1){rwMs('Not far enough. All the way back.',1.6);sfxClunk(.3);}},
  step(dt){const k=RWT.gk;if(k<0||RUT.k!==k){utOff();return;}STN[k].jamT=99;const sp=[.55,.85,1.3][Math.min(2,RWT.gn)];if(RWT.h)RWT.L=Math.min(1,RWT.L+dt*sp);else RWT.L=RWT.tg>RWT.L?Math.min(RWT.tg,RWT.L+dt*sp*2.4):Math.max(RWT.tg,RWT.L-dt*7);if(RWT.gn>=3){rwDone('blt',true,k);RWT.ok=(RWT.ok||0)+1;RWT.gk=-1;utOff();}}}});
/* pemain sedang menarik baut: tangan dan pemegang kokang pada model ikut jarinya */
function rwBt(k){return UT.on&&UT.id==='blt'&&RUT.on&&RUT.k===k;}
const rwAt=()=>RUT.on&&RUT.k===RGK&&Math.abs(RUT.to-RUT.s)<.08&&!RUT.mv;
const rwSl=v=>{const e=$('rwH');if(e)e.style.left=`calc((100% - ${e.offsetWidth}px)*${v.toFixed(3)})`;};
/* panel ditutup separuh jalan: senapang tidak kekal tersekat */
function rwShut(){if(RWT.gk>=0){STN[RWT.gk].jam=0;STN[RWT.gk].jamT=0;RWT.gk=-1;}RWT.h=0;RWT.wa=-1;RWT.L=0;RWT.lh='';RWT.oq=-1;if(!TRN.on)RWT.oc=0;}
/* bunyi kipas diperlahankan */
let rwHt=0;function rwHum(v){if(!AC||muted||AC.currentTime<rwHt)return;rwHt=AC.currentTime+.10;tone(74*v,72*v,.13,.07,'sawtooth');}
{const s=document.createElement('style');s.textContent=`.rwe{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}.rwe button{min-height:76px;border-radius:12px;border:1.5px solid rgba(242,236,220,.34);background:rgba(255,255,255,.05);color:var(--ink);font:700 18px "HUD",sans-serif;padding:8px 9px;touch-action:none}.rwe button.ho,.rwe button:active{border-color:var(--amber);background:rgba(255,194,74,.16)}.rwe .utb{display:block;height:20px;margin-top:9px}
.rwb{display:grid;grid-template-columns:repeat(${LB4?6:DE?4:3},1fr);gap:8px;margin-top:10px}.rwb button{position:relative;height:58px;border-radius:12px;border:1.5px solid rgba(242,236,220,.30);background:rgba(255,255,255,.04);padding:0;touch-action:none}.rwb i{position:absolute;left:18%;right:18%;top:50%;height:16px;margin-top:-8px;border-radius:9px 4px 4px 9px;background:#5b6340}.rwb u{position:absolute;left:44%;top:6px;width:9px;height:24px;background:#e2492c;border-radius:2px}.rwb .ok u{display:none}.rwb .ok{border-color:rgba(127,191,106,.7)}.rwb .ok i{background:#7fbf6a}
.slt{position:relative;height:62px;margin-top:6px;border-radius:14px;background:linear-gradient(transparent 40%,rgba(0,0,0,.65) 40% 60%,transparent 60%),rgba(243,236,216,.07);touch-action:none}.slt u{position:absolute;left:78%;right:0;top:0;bottom:0;border-radius:0 14px 14px 0;background:rgba(127,191,106,.28)}.slt button{position:absolute;top:3px;height:56px;border:0;touch-action:none;padding:0}.lvr{width:58px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#5f86c9,#1f3f86 60%,#12254f);box-shadow:0 4px 9px rgba(0,0,0,.55)}.hnd{width:74px;border-radius:28px;background:linear-gradient(#8d9096,#4a4d52 45%,#2b2d30);box-shadow:0 4px 9px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.35)}.slt button.ho{filter:brightness(1.25)}
.utb.zone i.ndl{width:5px;margin-left:-2.5px;top:-5px;bottom:-5px;border-radius:3px;background:#fff6dc}
.utk{display:grid;grid-template-columns:132px 1fr;gap:16px;align-items:center;margin-top:8px}.crk{position:relative;width:132px;height:132px;border-radius:50%;border:2px solid rgba(243,236,216,.25);background:radial-gradient(circle,#3a3d34 0 16%,#1a1c16 17% 60%,#0f110c);padding:0;touch-action:none}.crk i{position:absolute;inset:0;border-radius:50%}.crk i:before{content:"";position:absolute;left:50%;top:14%;width:12px;height:38%;margin-left:-6px;border-radius:6px;background:#8c8f88}.crk i:after{content:"";position:absolute;left:50%;top:5%;width:38px;height:38px;margin-left:-19px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd37a,var(--amber) 55%,#a8701c)}.crk.ho{border-color:var(--amber)}
.utb.zone2 u{position:absolute;left:90%;right:0;top:0;bottom:0;background:rgba(127,191,106,.6)}@media (orientation:landscape) and (max-height:560px){.rwe button{min-height:62px}.rwb{grid-template-columns:repeat(6,1fr);gap:6px}.rwb button{height:46px}}`;document.head.appendChild(s);}
