/* ================= KERJA RUTIN YANG BETUL-BETUL ADA KESAN (sm*) =================
   Dulu semua ini hanya gerak tangan dan dialog. Sekarang:
   minyak  = enjin tidak minum sama banyak; satu sayap jadi berat (JU.ub, panel ENGINES yang sama). Dibiarkan: kapal sukar dipegang, minyak lebih cepat habis, bom kurang tepat.
   oxc = orang di hidung memanggil semua orang seorang demi seorang. Seorang yang topengnya beku tidak sedar; kalau tiada yang bertanya dia pengsan dan senapangnya senyap.
   lnk = tali peluru atau dram diperiksa. Peluru senget yang tidak dijumpai menyekat senapang pada tembakan pertama.
   lvl = dua buih pada teropong bom mesti di tengah sebelum bomb run. Dibiarkan: teropong hanyut dan bom tersasar.
   Kalau pemain tidak buat, orangnya buat sendiri ikut kemahiran dan masa lapang. */
const SMF=5,smW=()=>DE?[2,3]:[2,3,4],smF=()=>RUT.on&&RUT.k===SMF&&!RUT.tk;
function smReset(){Object.assign(RWT,{lk:[0,0,0,0,0,0,0,0].map(()=>rnd(0,.25)),lb:[0,0,0,0,0,0,0,0],ls:[],lp:0,kp:0,lv:0,lx:rnd(.45,.8)*(Math.random()<.5?-1:1),ly:rnd(.45,.8)*(Math.random()<.5?-1:1),lh:0,la:rnd(30,60),ld:0,ov:-1,ot:0,oc:0,on:[],oq:-1,ow:0,hv:0});}
smReset();
/* ---- minyak ---- */
const smDif=()=>JU.tk[0]-JU.tk[1],smHv=()=>!TRN.on&&Math.abs(smDif())>.11&&JU.xa===0;
function smFuel(dt){const d=smDif();if(TRN.on||!smHv()||P.leak[0]||P.leak[1]||P.e.some(v=>v<=0)){if(RWT.hv&&Math.abs(d)<.03){RWT.hv=0;radio('Pilot: That is better. She flies straight again.');}return;}
  if(!RWT.hv){RWT.hv=1;radio(`Pilot: She is heavy on the ${d>0?'left':'right'}. Somebody even out that fuel.`);tlAdd('One wing heavy with fuel');czHit('balx',false,'Nobody evened out the fuel','One wing hung low, she burned more and was hard to hold steady');}}
/* ---- oksigen ---- */
const smOut=k=>RWT.ov===k&&RWT.ot>70;
const smOxOk=()=>rwOk()&&(TRN.on?TRN.rw==='oxc':RWT.oc>0||UT.on&&UT.id==='oxc');
/* dipanggil dahulu sebelum juruterbang memanggil sendiri: kalau pemain orang hidung, itu kerjanya */
function smCall(dt){if(!smF()||NET.role||TRN.on||rwBusy())return RWT.oc=0,false;if(UT.on&&UT.id==='oxc')return true;if(RWT.oc===0){RWT.oc=50;return true;}RWT.oc-=dt;if(RWT.oc>0)return true;RWT.oc=0;return false;}
function smPick(){const f=k=>k!==SMF&&CREW[k]&&!GOFF.has(k)&&!CREW[k].dead&&!CREW[k].hurt&&!(CREW[k].ox>0)&&!(k===cur&&!RUT.on)&&!(RUT.on&&RUT.k===k),L=hdList().filter(f);return L.length?pick(L):-1;}
/* dijumpai: seorang pergi kepadanya. me = pemain yang bertanya */
function smFound(me){const v=RWT.ov;if(v<0)return;const g=CREW[v],late=RWT.ot>70;RWT.ov=-1;RWT.ot=0;g.ox=0;if(late){g.gugup=Math.max(g.gugup||0,8);if(!TRN.on)czHit('oxl',false,`${g.name} was out before anybody asked`,'His gun was silent, and he is still dizzy');}
  else if(me)czHit('oxc',true,`You noticed that ${g.name} did not answer`,'Somebody reached him in time');
  if(hdStart(v))return;g.ox=14;setTimeout(()=>{if(state==='play'&&!g.dead){g.ox=0;radio(`${g.name}: ...what happened? I am back. I am back.`);}},12000);}
/* ---- peluru ---- */
const smBad=(k,p)=>state==='play'&&!TRN.on&&mis?(RWT.lb[k]?1:0):Math.random()<p?1:0;
function smLk0(k){RWT.lk[k]=0;RWT.lb[k]=0;}
const smGk=()=>RUT.on&&smW().includes(RUT.k)&&!GOFF.has(RUT.k)&&KJ.ok&&!RUT.gun?RUT.k:-1;
const smLnk=()=>rwOk()&&(TRN.on?TRN.rw==='lnk':smGk()>=0&&(RWT.lk[smGk()]>.55||UT.on&&UT.id==='lnk'));
const smBox=k=>{const T=RUTA.find(a=>a.k===k).T.find(t=>t[0]==='box'),q=T[2][0].slice();q[1]=600;return[T[0],T[1],[q],''];};
/* ---- aras teropong ---- */
const smLvO=()=>rwOk()&&(TRN.on?TRN.rw==='lvl':!RWT.lv&&rstate==='in'&&!bombDropped&&!mis.recalled&&!PLN.jet&&rs>sT*.35);
const smLvG=()=>RWT.lv||TRN.on||NET.role||RD.on||!mis;
/* mula bomb run dengan teropong senget */
function smBomb(){if(smLvG())return 0;czHit('lvx',false,'Nobody levelled the bombsight','It drifted on the bomb run and the bombs fell wide');return 1;}
/* tugas badan */
const smBody=id=>id==='lnk'?(RWT.tl&&RWT.tl[0]===RUT.k?RWT.tl[1]:(RWT.tl=[RUT.k,smBox(RUT.k)])[1]):id==='lvl'?(RWT.ts=RWT.ts||(()=>{const T=RUTA.find(a=>a.k===SMF).T.find(t=>t[0]==='sight'),q=T[2][0].slice();q[1]=600;if(DE){q[0]=[-.21,-.25,-7.49];q[2]='knob';q[3]=[-.215,-.30,-7.42];q[4]=0;}return['sight','Levelling the sight',[q],''];})()):(RWT.to=RWT.to||['seat','Calling the crew',[[DE?[.1,-.6,-9]:[0,-.5,-12],600]],'']);
/* ---- setiap bingkai (dipanggil rwtStep, bukan dalam boot camp) ---- */
function smStep(dt,gm,bz,pc,ht){
  smFuel(dt);
  /* topeng beku: dia sendiri tidak sedar */
  if(RWT.ov<0){if(AL>4200&&oat()<-12&&!HELP&&!bz&&Math.random()<dt*.0016){const v=smPick();if(v>=0){RWT.ov=v;RWT.ot=0;}}}
  else{const v=RWT.ov,g=CREW[v];RWT.ot+=dt;if(g.dead||g.hurt||AL<3050||RUT.on&&RUT.k===v||v===cur&&!RUT.on){if(RWT.ot>70)g.ox=0;RWT.ov=-1;}else if(RWT.ot>70){g.ox=Math.max(g.ox,9);if(RWT.ot>260)smFound(false);}}
  /* peluru senget dalam tali: getaran kapal */
  for(const k of smW()){const g=CREW[k];if(!g||GOFF.has(k)||g.dead)continue;const o=RWT.lk[k];RWT.lk[k]=Math.min(1.2,o+gm/75*pc);if(o<=.55&&RWT.lk[k]>.55)RWT.lb[k]=Math.random()<.35?1:0;
    const pov=RUT.on&&RUT.k===k||k===cur&&!RUT.on;if(RWT.lk[k]>.6){if(pov){if(!bz)rwSay('l'+k,g.name+': Time to look through my ammunition.');}else if(!ht&&Math.random()<dt*(.025+.08*g.sk.lead))smLk0(k);}}
  /* aras teropong */
  if(smLvO()&&!(UT.on&&UT.id==='lvl')){const g=crw(SMF),me=smF();if(me)rwSay('v','Frank: The sight is not level. Give me a minute with it.');if(!me&&(rs>sT*.8||!ht)&&!g.dead&&!(g.ox>0)&&(RWT.la-=dt*(rs>sT*.7?4:DE?2:1))<=0){if(Math.random()<.45+.5*g.sk.lead)RWT.lv=1;else RWT.la=rnd(25,50);}}}
/* ================= PANEL ================= */
const smNm=()=>CREW.map((c,k)=>k).filter(k=>k!==SMF&&!GOFF.has(k)&&!CREW[k].dead);
Object.assign(UTD,{
 lvl:{k:()=>SMF,b:'LEVEL THE SIGHT',n:'LEVEL THE SIGHT',due:smLvO,ok:smLvO,ff:.20,open(){rutTask(smBody('lvl'),RUT);RWT.lh='';RWT.ld=0;},
  i:()=>RWT.msg||'Twist the two knobs until both bubbles sit in the middle, and keep them there.',
  h:()=>`<div class="sml">${[['SIDE TO SIDE','smX','kx'],['NOSE TO TAIL','smY','ky']].map(q=>`<div><span>${q[0]}</span><div class="smt"><u></u><i id="${q[1]}"></i></div><button class="knb" data-a="${q[2]}" data-g aria-label="${q[0]}"><i id="${q[1]}k"></i></button></div>`).join('')}</div><div class="utb ok"><i id="smD"></i></div>`,
  u(){for(const[i,v,n]of[['smX',RWT.lx,RWT.kx],['smY',RWT.ly,RWT.ky]]){const e=$(i);if(!e)continue;e.style.left=(50+v*42).toFixed(1)+'%';e.classList.toggle('ok',Math.abs(v)<.15);$(i+'k').style.transform=`rotate(${((n||0)*57.3).toFixed(0)}deg)`;}utW('smD',RWT.ld/2);},
  dn(a){RWT.lh=a;},up(){RWT.lh='';},mv(a,g){const k=a==='kx'?'lx':'ly';RWT[a]=(RWT[a]||0)+g.da;RWT[k]=clamp(RWT[k]+g.da*.17,-1,1);RWT.kc=(RWT.kc||0)+Math.abs(g.da);if(RWT.kc>.35){RWT.kc=0;sfxClunk(.06);}},
  step(dt){const t=performance.now()/1000,h=UT.pd?RWT.lh:'';RWT.lx=clamp(RWT.lx+dt*((h==='kx'?-Math.sign(RWT.lx)*.42:0)+.035*Math.sin(t*.9)+shake*.4*Math.sin(t*9)),-1,1);RWT.ly=clamp(RWT.ly+dt*((h==='ky'?-Math.sign(RWT.ly)*.42:0)+.035*Math.sin(t*.7+2)+shake*.4*Math.sin(t*8+1)),-1,1);
    RWT.ld=Math.abs(RWT.lx)<.15&&Math.abs(RWT.ly)<.15?RWT.ld+dt:Math.max(0,RWT.ld-dt*2);if(RWT.ld>=2){RWT.lv=1;RWT.ok=(RWT.ok||0)+1;sfxClunk(.5);vib(25);if(!TRN.on){radio('Frank: Bubbles are in the middle. The sight is level.');tlAdd('Bombsight levelled');czHit('lvl',true,'You levelled the bombsight','It holds the target without drifting');}utOff();}}},
 oxc:{k:()=>SMF,b:'OXYGEN CHECK',n:'OXYGEN CHECK',due:smOxOk,ok:smOxOk,ff:.20,open(){rutTask(smBody('oxc'),RUT);RWT.on=smNm().map(()=>0);RWT.oq=-1;RWT.ow=0;RWT.of=0;if(!TRN.on)radio('Frank: Oxygen check. Answer when I say your name.');},
  i:()=>RWT.msg||(RWT.on.includes(3)?'He does not answer. Send somebody to him.':RWT.oq>=0?'Listening...':'Tap a man and wait for his answer. A frozen mask gives no warning.'),
  key:()=>RWT.on.join('')+RWT.oq,
  h:()=>`<div class="smo">${smNm().map((k,i)=>{const s=RWT.on[i]||0;return `<button data-a="c${i}" class="${s===2?'ok':s===3?'bad':''}" ${s===2||RWT.oq>=0||s!==3&&RWT.on.includes(3)?'disabled':''}><b>${CREW[k].name.toUpperCase()}</b><i>${s===2?'OKAY':s===3?'SEND HELP':RWT.oq===i?'...':'CALL'}</i></button>`;}).join('')}</div>`,
  dn(a){const i=+a.slice(1),k=smNm()[i];if(RWT.oq>=0||k===undefined)return;if(RWT.on[i]===3){RWT.on[i]=2;RWT.of=1;smFound(true);radio('Frank: No answer from him. Somebody go and look.');UT.h='';return;}if(RWT.on[i])return;RWT.oq=i;RWT.ow=RWT.ov===k?2.8:1;sfxClunk(.15);UT.h='';},
  step(dt){const L=smNm();if(RWT.oq>=0){if((RWT.ow-=dt)<=0){const i=RWT.oq,k=L[i],g=CREW[k];RWT.oq=-1;UT.h='';if(RWT.ov===k||g.ox>0&&!HELP){if(RWT.ov!==k){RWT.ov=k;RWT.ot=99;}RWT.on[i]=3;vib(40);}else{RWT.on[i]=2;if(!(HELP&&HELP.v===k))radio(`${g.name}: ${TNE[k]}, ${pick(['oxygen okay.','okay.','oxygen fine.','check.'])}`);}}}
    else if(RWT.on.length&&RWT.on.every(v=>v===2)){if(!TRN.on){if(!RWT.of)radio('Frank: Everybody answered. The masks are good.');RWT.oc=0;o2T=rnd(95,150);}RWT.ok=(RWT.ok||0)+1;TRN.rw==='oxc'&&(TRN.rw='');utOff();}}},
 lnk:{k:()=>smGk()<0?2:smGk(),b:DE?'CHECK THE DRUMS':'CHECK THE BELT',n:DE?'SPARE DRUM':'AMMUNITION BELT',due:smLnk,ok:smLnk,ff:.30,open(){const k=RUT.k;RWT.lp=0;const n=9,b=TRN.on?2:RWT.lb[k]?1+(Math.random()<.4):0;RWT.ls=Array(n).fill(0);for(let i=0;i<b;){const j=1+Math.random()*(n-2)|0;if(!RWT.ls[j]){RWT.ls[j]=Math.random()<.5?1:-1;i++;}}RWT.lf=b?1:0;RWT.tl=null;rutTask(smBody('lnk'),RUT);},
  i:()=>RWT.msg||(RUT.lt<3.4||RUT.mv?'Getting it out...':'Look along the rounds. Push any crooked one back into line, then close it up.'),
  key:()=>RWT.ls.join()+(RUT.lt<3.4||RUT.mv),
  h:()=>{const w=RUT.lt<3.4||RUT.mv;return `<div class="smr">${RWT.ls.map((v,i)=>`<button data-a="r${i}" data-g class="${v>0?'up':v<0?'dn':''}" ${w?'disabled':''} aria-label="Round ${i+1}"><i></i></button>`).join('')}</div><button class="utg" data-a="cl" ${w?'disabled':''}>CLOSE IT UP</button>`;},
  dn(a){if(a==='cl'){const k=RUT.k,L=RWT.ls.some(Boolean);if(!TRN.on){RWT.lk[k]=0;RWT.lb[k]=L?1:0;if(!L)czHit('lnk'+k,true,'You looked through the ammunition','That gun will not jam on a crooked round');}else if(L){rwMs('One is still crooked. Look again.',2);return;}RWT.ok=(RWT.ok||0)+1;RWT.kp=1;if(RUT.cur)RUT.cur[2][0][1]=DE?9.4:10.6;utOff();RWT.kp=0;return;}
    if(UT.pd)this.fix(a);else if(!RWT.ls[+a.slice(1)])rwMs('That one is fine.',1);},
  mv(a,g){const v=RWT.ls[+a.slice(1)];if(!v)return;const e=$('utp').querySelector(`[data-a="${a}"] i`),y=clamp(g.dy*v,0,17);if(e)e.style.transform=`translateY(${(v>0?-9+y*.55:8-y*.5).toFixed(1)}px) rotate(${(v*5*(1-y/17)).toFixed(1)}deg)`;if(y>=16)this.fix(a);},
  up(a){const e=$('utp').querySelector(`[data-a="${a}"] i`);if(e)e.style.transform='';},
  fix(a){const i=+a.slice(1);if(RWT.ls[i]){RWT.ls[i]=0;sfxClunk(.25);vib(22);rwMs('Straight again.',1.2);UT.h='';}else rwMs('That one is fine.',1);},
  step(){const m=DE?4.1:4.6,o=(DE?KJ.D:KJ.B)[RUT.k];if(o){o.bad=RWT.lf;if(!DE)o.off=RWT.ls.some(Boolean)?.020:0;}if(RUT.cur===smBody('lnk')&&RUT.lt>m)RUT.lt=m;}}});
{const s=document.createElement('style');s.textContent=`.sml{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:8px 0 10px;text-align:center}.sml span{font-size:12px;letter-spacing:.08em;opacity:.75}.smt{position:relative;height:30px;border-radius:15px;background:linear-gradient(#8fae4e,#5f7a2f);border:1.5px solid rgba(242,236,220,.4);overflow:hidden}.smt u{position:absolute;left:42%;right:42%;top:0;bottom:0;border-left:2px solid #14180e;border-right:2px solid #14180e}.smt i{position:absolute;top:4px;width:40px;height:19px;margin-left:-20px;border-radius:12px;background:radial-gradient(circle at 35% 30%,#fffff0,#dfeeb0 60%,#a9c46a);box-shadow:0 1px 2px rgba(0,0,0,.4)}.smt i.ok{box-shadow:0 0 0 2px #fffbe0}
.knb{position:relative;width:112px;height:112px;margin:10px auto 0;display:block;border-radius:50%;border:0;padding:0;background:repeating-conic-gradient(#8f939a 0 5deg,#54575c 5deg 10deg);box-shadow:0 5px 12px rgba(0,0,0,.55);touch-action:none}.knb i{position:absolute;inset:9px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#c4c7cc,#7b7f86 60%,#4c4f54)}.knb i:after{content:"";position:absolute;left:50%;top:5px;width:5px;height:26px;margin-left:-2.5px;border-radius:3px;background:#14180e}.knb.ho{outline:3px solid var(--amber)}
.smb{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}.smb button{height:56px;border-radius:12px;border:1.5px solid rgba(242,236,220,.34);background:rgba(255,255,255,.06);color:var(--ink);font-size:20px;touch-action:none}.smb button.ho{border-color:var(--amber);background:rgba(255,194,74,.18)}
.smo{display:grid;grid-template-columns:repeat(${DE?3:4},1fr);gap:8px;margin-top:10px}.smo button{min-height:56px;border-radius:12px;border:1.5px solid rgba(242,236,220,.34);background:rgba(255,255,255,.05);color:var(--ink);font-family:"HUD",sans-serif;padding:6px 2px;touch-action:none}.smo b{display:block;font-size:15px}.smo i{display:block;font-style:normal;font-size:12px;opacity:.75;margin-top:2px}.smo .ok{border-color:rgba(127,191,106,.8)}.smo .ok i{color:#9fd487;opacity:1}.smo .bad{border-color:#ff7a4a;background:rgba(255,90,60,.2)}.smo .bad i{color:#ffb08a;opacity:1}.smo button:disabled:not(.ok){opacity:.5}
.smr{display:grid;grid-template-columns:repeat(9,1fr);gap:0;margin:14px 0 12px;background:linear-gradient(transparent 42%,#4b4d45 42%,#4b4d45 58%,transparent 58%)}.smr button{position:relative;height:84px;background:none;border:0;padding:0;touch-action:none}.smr i{position:absolute;left:50%;top:6px;width:15px;height:70px;margin-left:-7.5px;border-radius:8px 8px 2px 2px/22px 22px 2px 2px;background:linear-gradient(#8a4b2c 0 26%,#d8a043 26% 92%,#8f6a28 92%);box-shadow:inset -4px 0 5px rgba(0,0,0,.35)}.smr .up i{transform:translateY(-9px) rotate(5deg)}.smr .dn i{transform:translateY(8px) rotate(-5deg)}
@media (orientation:landscape) and (max-height:560px){.smo{grid-template-columns:repeat(3,1fr);gap:6px}.smo button{min-height:48px}.knb{width:92px;height:92px;margin-top:6px}.crk{width:116px;height:116px}.utk{grid-template-columns:116px 1fr}.smr button{height:78px}}`;document.head.appendChild(s);}
