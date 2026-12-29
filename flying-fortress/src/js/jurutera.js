/* ---------- JURUTERA SEBENAR: Hank (B-17), Otto (He 111) ----------
   Suhu, minyak pelincir dan tangki kiri/kanan kapal sendiri dikira betul-betul. Enjin yang bocor minyak akan panas, kemudian mati. Kalau minyak habis, kipas tidak boleh dikunci dan menyeret kapal.
   Tiada skrip: juruterbang komputer ikut kemahiran dan masa tindak balas orangnya; pemain di panel membuat kerja yang sama dengan tangan yang sama. */
const juSkill=()=>{const c=crw(EGK);return clamp(trS('eng')+.35+.55*((c.sk&&c.sk.lead)||.5)+.1*(1-((c.sk&&c.sk.nerve)||.5)),0,1)*(c.hurt?.7:1);};
const juLbl=i=>DE?(i<2?'LEFT':'RIGHT'):String(i+1),juNm=i=>DE?(i<2?'left engine':'right engine'):'number '+(i+1),juS=i=>i<2?0:1;
function juReset(){for(const k of['h'])JU[k].fill(.3);JU.ol.fill(1);for(const k of['lk','fl','ft','sv','wm','bn','dry'])JU[k].fill(0);JU.pw.fill(1);JU.tk=[1,1];JU.cap=1;JU.ub=rnd(.09,.16)*(Math.random()<.5?-1:1);JU.uf=0;JU.xf=JU.xa=0;JU.ts=[0,0];JU.r={};JU.q=null;JU.sy={};JU.n={};JU.wk=null;JU.fc=undefined;if(JU.on)juOff();}
/* kuasa sebenar kapal: enjin hidup, kuasa diturunkan, penyejuk terbuka, kipas mati yang masih berpusing */
function juPow(T){if(!T.isPlayer)return T.e.filter(v=>v>0).length;let p=0;for(let i=0;i<4;i++){const j=DE?i&2:i;p+=T.e[i]>0?JU.pw[j]-JU.fl[j]*.03-rwPow(j):-(JU.wm[j]?.16:.02);}return Math.max(0,p*(EB.slow?.58:1));}
const juSay=(m,g)=>{if(state!=='play'||crw(EGK).dead||mt-JU.say<(g||7))return;JU.say=mt;radio(EGR+': '+m);};
/* peluru kena enjin: paip minyak boleh putus */
function juHit(i,amt){if(P.e[i]<=0||NET.role==='client'||TRN.on)return;if(Math.random()<.11*Math.min(2.2,amt/3)){const q=Math.random()<.4?rnd(.0012,.0025):rnd(.0035,.0085);if(!JU.lk[i]){JU.sy['o'+i]=mt+rnd(4,9);}JU.lk[i]=Math.min(.014,JU.lk[i]+q);}}
/* ---- bahan api: setiap sayap ada tangkinya sendiri; fuel = purata kedua-duanya ---- */
function juFuel(burn,dtf){const L=(P.e[0]>0)+(P.e[1]>0),R=(P.e[2]>0)+(P.e[3]>0),n=Math.max(1,L+R),k=JU.tk;if(JU.fc===undefined||Math.abs(JU.fc-fuel)>1e-5){const c=JU.fc===undefined||k[0]+k[1]<=0?1:0;if(c)k[0]=k[1]=fuel;else{const s=fuel*2/(k[0]+k[1]);k[0]*=s;k[1]*=s;}JU.cap=Math.max(1,k[0],k[1]);}
  const ub=TRN.on||NET.role?0:JU.ub||0,hv=smHv()?1.05:1;let b=[2*burn*L/n*(1+ub)*hv,2*burn*R/n*(1-ub)*hv];for(let s=0;s<2;s++){if(k[s]<b[s]&&JU.xa){b[1-s]+=b[s]-k[s];b[s]=k[s];}}   /* injap silang terbuka: enjin boleh minum dari tangki sebelah */
  for(let s=0;s<2;s++){k[s]=Math.max(0,k[s]-b[s]);if(P.leak[s])k[s]=Math.max(0,k[s]-.0018*dtf);}
  if(JU.xa){const f=JU.xa<0?1:0,t=1-f,m=Math.min((P.leak[0]||P.leak[1]||TRN.on?.0065:.078)*dtf,k[f],JU.cap-k[t],P.leak[0]||P.leak[1]?9:Math.max(0,(k[f]-k[t])/2));if(m>0){k[f]-=m;k[t]+=m;}}
  fuel=(k[0]+k[1])/2;JU.fc=fuel;}
/* ---- tindakan sebenar (dipanggil selepas tangannya sampai) ---- */
const juPair=(a,i,v)=>{a[i]=v;if(DE)a[i+1]=v;};
function juKill(i){P.e[i]=0;if(DE)P.e[i+1]=0;recomputeHp(P);}
function juDo(a,i){
  if(a==='fl'){JU.fl[i]=JU.fl[i]>.5?0:1;sfxClunk(.3);return;}
  if(a==='pw'){if(P.e[i]<=0)return;JU.pw[i]=JU.pw[i]<1?1:.72;sfxClunk(.3);return;}
  if(a==='sl'){ebSlow();return;}
  if(a==='ft'){if(ebGone(P,i)){JU.msg='That propeller is gone.';JU.mt=4;return;}if(ebRun(i)&&JU.ft[i]){sfxClunk(.5);ebTry(i);return;}if(JU.ft[i]){if(JU.bn[i]){JU.msg='That engine is burned out. Leave it off.';JU.mt=4;return;}if(JU.sv[i]<=0||JU.ol[i]<.12){JU.msg='It will not start again.';JU.mt=4;return;}if(JU.tk[juS(i)]<=0&&!JU.xa){JU.msg='No fuel on that side.';JU.mt=4;return;}
      juPair(P.e,i,JU.sv[i]);JU.ft[i]=JU.wm[i]=0;JU.sv[i]=0;JU.pw[i]=1;recomputeHp(P);sfxClunk(.5);tlAdd(`${ENGU(i)} started again`);juSay('She is running again.',0);plnRun(i);return;}
    let ct=0,wy=0;if(P.e[i]>0){wy=JU.h[i]>.72||P.fire[i]||P.e[i]<50;JU.sv[i]=P.e[i];juKill(i);ct=1;tlAdd(`${ENGU(i)} shut down`);}JU.ft[i]=1;if(ct)plnCut(i,wy);sfxClunk(.5);
    if(rwFea()&&JU.ol[i]>=.10){JU.wm[i]=1;JU.wf=1;JU.msg='The oil in the propeller is frozen stiff. It will not stop.';JU.mt=6;juSay('It will not feather. The oil in the propeller is too cold.',0);czHit('prx',false,'Nobody worked the propellers in the cold','The dead propeller would not stop and drags us back');return;}JU.wf=0;if(JU.ol[i]<.10){JU.wm[i]=1;JU.msg='No oil left. The propeller keeps turning and drags us.';JU.mt=6;juSay('No oil left. The propeller will not feather.',0);}else{JU.wm[i]=0;juSay(DE?'Shutting down the '+juNm(i)+'.':'Shutting down number '+(i+1)+'.',4);}return;}
  if(a==='bt'){if(!P.fire[i])return;juBottle(i,true);return;}
  if(a==='xf'){const me=JU.on&&!TRN.on,d=Math.abs(smDif());if(i&&d>.05&&!P.leak[0]&&!P.leak[1])JU.uf=me?1:0;if(!i&&JU.uf&&d<.02){JU.uf=0;czHit('bal',true,'You kept the fuel even','Both wings weigh the same and she is easy to hold');}JU.xa=JU.xf=i;sfxClunk(.4);if(i)juSay(i<0?'Moving fuel to the left side.':'Moving fuel to the right side.',5);return;}}
/* pemadam: enjin yang dimatikan dahulu (tiada minyak api mengalir) jauh lebih senang dipadamkan */
function juBottle(i,me){const off=P.e[i]<=0,p=me?(off?.90:.48):(crw(EGK).dead?.45:.44+.34*juSkill());P.fireT[i]=99;
  if(me&&JU.bc[i]>=1+(P.xb||0)){JU.msg='No bottles left for that engine.';JU.mt=5;P.fireT[i]=Math.min(P.fireT[i],3);return;}
  JU.bc[i]=(JU.bc[i]||0)+1;noiseBurst&&AC&&!muted&&noiseBurst(.9,'highpass',1800,600,.12);
  if(Math.random()<p){P.fire[i]=false;P.spread[i]=false;JU.bn[i]=1;try{addSoot(P,i);}catch(e){}if(P.e[i]>0){JU.sv[i]=P.e[i];juKill(i);}JU.ft[i]=1;JU.wm[i]=JU.ol[i]<.10?1:0;JU.bc[i]=0;radio(`Pilot: Fire is out. Feathering ${DE?'the '+(i<2?'left':'right')+' engine':'number '+(i+1)}.`);if(me){JU.msg='Fire is out.';JU.mt=4;}}
  else if(JU.bc[i]<1+(P.xb||0)){P.fireT[i]=rnd(4,7);radio('Pilot: First bottle did not hold it. Firing the next one.');}
  else{P.spread[i]=true;radio('Pilot: Fire is spreading to the wing!');if(me){JU.msg='It did not hold.';JU.mt=5;}}}
JU.bc=[0,0,0,0];
/* dipanggil gelung api kapal sendiri apabila masanya tamat */
function juFire(i){if(JU.on&&P.fireT[i]>-6&&juAt())return;juBottle(i,false);}
/* ---- fizik setiap bingkai ---- */
function juPhys(dt){const dead=EGI.filter(i=>P.e[i]<=0).length/EGI.length*4;
  for(const i of EGI){const on=P.e[i]>0;JU.ol[i]=Math.max(0,JU.ol[i]-JU.lk[i]*dt*(on?(JU.pw[i]<1?.5:1):JU.wm[i]?.7:.08));
    if(!on&&!JU.ft[i]&&!JU.wm[i])JU.wm[i]=1;if(!on&&JU.ft[i]&&JU.wm[i]&&JU.ol[i]>=.10&&!JU.wf)JU.wm[i]=0;
    let t=.12;if(on){t=.38+(climbV>0?.10:0)+.055*dead+(P.e[i]<65?(65-P.e[i])/65*.38:0)+(1-JU.ol[i])*(JU.ol[i]<.5?.95:.30)-.24*JU.fl[i]-(1-JU.pw[i])*.85;if(P.fire[i])t+=.5;}
    JU.h[i]+=(clamp(t,.05,1.25)-JU.h[i])*Math.min(1,dt/(on?26:40));
    if(on&&JU.h[i]>.8){const w=(JU.h[i]-.8)/.2*1.2*dt;P.e[i]=Math.max(0,P.e[i]-w);if(P.e[i]<=9&&JU.pw[i]===1&&JU.ol[i]<.2&&!TRN.on&&Math.random()<.45){ebBlow(i,'oil');}else if(P.e[i]<=9){juKill(i);JU.wm[i]=1;JU.bn[i]=1;show(`${ENGU(i)} seized!`);tlAdd(`${ENGU(i)} seized`);radio(`Pilot: ${ENGN(i)} is out. ${DE?'We cannot hold height on one engine.':'We are slowing down.'}`);if(Math.random()<.35)ignite(P,i);}}
    if(DE){P.e[i+1]=P.e[i];JU.wm[i+1]=JU.wm[i];JU.ft[i+1]=JU.ft[i];}
    if(JU.wm[i]&&!on)shake=Math.max(shake,.035);}
  /* tangki sebelah sayap kering: enjin sayap itu mati kelaparan, boleh dihidupkan semula bila ada minyak */
  for(let s=0;s<2;s++){const L=EGI.filter(i=>juS(i)===s&&P.e[i]>0);if(JU.tk[s]<=0&&!JU.xa&&fuel>0&&L.length){JU.ts[s]+=dt;if(JU.ts[s]>9){JU.ts[s]=0;const i=L[0];JU.sv[i]=P.e[i];juKill(i);JU.ft[i]=1;JU.dry[i]=1;radio(`Pilot: ${ENGN(i)} is starving! Out of fuel!`);show(`${ENGU(i)}: out of fuel`);}}else JU.ts[s]=0;}}
/* ---- masalah semasa, paling genting dahulu: [id, tindakan, enjin, teks kad] ---- */
function juIssues(){const O=[],live=EGI.filter(i=>P.e[i]>0).length;
  for(const i of EGI){const U=DE?juLbl(i)+' ENGINE':'ENGINE '+(i+1);if(P.fire[i]&&!P.spread[i])O.push(['f'+i,'fire',i,U+' ON FIRE',0]);
    if(P.e[i]>0){if(JU.lk[i]&&JU.ol[i]<.13+.16*juSkill()&&live>(DE?1:2))O.push(['s'+i,'ft',i,U+' LOSING OIL',2]);else if(JU.lk[i]&&JU.ol[i]<.93)O.push(['o'+i,null,i,U+' LOSING OIL',9]);
      if(JU.h[i]>.66&&JU.fl[i]<.5)O.push(['c'+i,'fl',i,U+' RUNNING HOT',5]);else if(JU.h[i]>.74&&JU.pw[i]===1)O.push(['p'+i,'pw',i,U+' RUNNING HOT',4]);}
    else if(ebRun(i)&&(EB.wn[i]||EB.ht[i]>.05)){if(!EB.slow)O.push(['w'+i,'sl',i,U+' PROPELLER LOOSE',0]);else O.push(['v'+i,'ft',i,U+' PROPELLER LOOSE',1]);}
    else if(!JU.ft[i])O.push(['d'+i,'ft',i,U+' IS DEAD',3]);
    if(P.e[i]>0&&JU.h[i]<.42&&!JU.lk[i]&&!TRN.on){if(JU.pw[i]<1)O.push(['q'+i,'pw',i,'',20]);else if(JU.fl[i]>.5)O.push(['k'+i,'fl',i,'',21]);}
    if(JU.ft[i]&&JU.dry[i]&&(JU.tk[juS(i)]>.01||JU.xa))O.push(['r'+i,'ft',i,'',10]);}
  for(let s=0;s<2;s++){const w=s?1:-1;if(P.leak[s]&&JU.tk[s]>.015&&JU.xa!==-w&&JU.tk[1-s]<JU.cap-.02)O.push(['l'+s,'xf',-w,'FUEL TANK LEAKING',1]);
    if(JU.tk[s]<.02&&JU.tk[1-s]>.04&&JU.xa!==w)O.push(['e'+s,'xf',w,(s?'RIGHT':'LEFT')+' TANK IS DRY',1]);}
  if(JU.xa&&!P.leak[0]&&!P.leak[1]&&Math.abs(JU.tk[0]-JU.tk[1])<.01)O.push(['z','xf',0,'FUEL IS EVEN',9.5]);
  if(!JU.xa&&!P.leak[0]&&!P.leak[1]&&Math.min(...JU.tk)>=.02&&Math.abs(smDif())>.05)O.push(['u','xf',smDif()>0?1:-1,'FUEL UNEVEN',8]);
  return O.sort((a,b)=>a[4]-b[4]);}
/* kru komputer: sedar, bertindak balas, pergi ke tempatnya, baru buat. Kalau dia di senapang, juruterbang buat dengan lebih lambat */
function juBrain(dt){const L=juIssues(),ids=new Set(L.map(q=>q[0]));for(const k in JU.r)if(!ids.has(k))delete JU.r[k];JU.is=L;if(JU.on||TRN.on){JU.wk=null;return;}
  const c=crw(EGK),sk=juSkill(),R=hdBrain(EGK),bz=c.dead?2.6:R&&R.gun||HELP&&HELP.k===EGK?1.9:1;
  for(const q of L){if(!q[1]||q[1]==='fire')continue;let t=JU.r[q[0]];if(t===undefined){t=JU.r[q[0]]=(q[0]==='z'?rnd(2,5):q[0]==='u'?(RUT.on&&RUT.k===EGK?rnd(45,70):rnd(20,60)*(1.6-sk)):q[4]>9?rnd(9,16):rnd(5,9)+9*(1-sk))*bz;}
    JU.r[q[0]]=t-dt;if(t<3.4&&t>0&&bz===1&&!JU.wk){JU.wk={a:q[1],id:q[0],t:0};if(R&&!R.gun)rutNext(R);}
    if(t-dt<=0){delete JU.r[q[0]];if(q[1]==='fl'&&!JU.fl[q[2]])juSay(ENGN(q[2])+' is running hot. Opening her up.',12);juDo(q[1],q[2]);JU.wk=null;if(R&&!R.gun)R.lt=1e4;break;}}
  if(JU.wk&&!ids.has(JU.wk.id))JU.wk=null;}
/* baris amaran sekali sahaja setiap masalah */
function juTalk(){for(const i of EGI){const t=JU.sy['o'+i];if(t&&mt>t&&P.e[i]>0){JU.sy['o'+i]=0;juSay(ENGN(i)+' is losing oil.',0);tlAdd(`${ENGU(i)} is losing oil`);}}}
/* tugas badannya: tangan betul-betul di pam bahan api atau di kawalan enjin */
function juWork(k){if(k!==EGK||!JU.wk||JU.on)return null;return juTaskOf(JU.wk.a==='xf'?'aux':'ck');}
if(DE){RUTA.find(a=>a.k===1).s.eng=2;RUTA.find(a=>a.k===1).s.fuel=2;   /* papan jam enjin di dinding kiri, tuil bahan api di dinding kanan: kedua-duanya memang ada dalam model */
  KRST[1].eng={p:[-.34,-.73,-.03],ry:Math.PI/2,po:'gun',s:.80};KRST[1].fuel={p:[.34,-.73,-.03],ry:-Math.PI/2,po:'gun',s:.80};}
const EGT=DE?{ck:['eng','Working the engine controls',[[[-.785,.23,-.09],600,'knob',[-.755,.215,-.075],0]],''],aux:['fuel','Turning the fuel valves',[[[.785,.16,-.11],600,'knob',[.742,.10,-.115],0]],'']}:
  {ck:['ck','Working the engine controls',[[[.03,.27,-7.42],600,'knob',[.025,.290,-7.42]]],''],aux:['aux','Turning the fuel valves',[[[-.47,.20,-4.62],600,'val',[-.47,.215,-4.62],0,0]],'']};
const juTaskOf=s=>EGT[s];
const juTask=()=>EGT[JU.q&&JU.q.a==='xf'||JU.at==='aux'?'aux':'ck'];
const juAt=()=>RUT.on&&RUT.k===EGK&&Math.abs(RUT.to-RUT.s)<.06;
/* ---- buka dan tutup panel ---- */
const juView=()=>RUT.on&&RUT.k===EGK&&!RUT.tk&&!(RUT.gun&&(rutNear()||JU.on&&JU.gt>1.5))&&!ext;
const juCan=()=>state==='play'&&!PLN.lock&&NET.role!=='client'&&juView()&&!stnOn()&&!BS.on&&!BS.wait&&!rutBomb()&&rutOk()&&!SG.jump&&!(HELP&&HELP.go&&HELP.k===EGK);
function juOpen(){if(!juCan())return;JU.on=true;JU.at='ck';JU.q=null;JU.msg='';JU.mt=0;JU.wk=null;JU.r={};const w=(JU.is||[]).find(q=>q[4]<10&&q[1]!=='xf');JU.sel=w?w[2]:EGI.includes(JU.sel)?JU.sel:EGI[0];document.body.classList.add('rgo','ego');rutTask(juTask(),RUT);juUi();juSize();requestAnimationFrame(juSize);sfxClunk(.3);}
function juOff(){if(!JU.on)return;JU.on=false;JU.q=null;document.body.classList.remove('rgo','ego');if(RUT.on)RUT.lt=1e4;}
function juPress(a,i){if(!JU.on||JU.q)return;JU.q={a,i,t:0};const n=a==='xf'?'aux':'ck';if(JU.at!==n||RUT.cur!==EGT[n]){JU.at=n;rutTask(juTask(),RUT);}juUi();}
/* ---- satu bingkai ---- */
function juStep(dt){const b=$('egbtn'),v=juCan()?'block':'none';if(b.style.display!==v)b.style.display=v;if(state!=='play'){if(JU.on)juOff();return;}
  if(NET.role!=='client'){juPhys(dt);if((JU.cd-=dt)<=0){JU.cd=.25;juBrain(.25);juTalk();b.classList.toggle('sig',(JU.is||[]).some(q=>q[4]<10));}}
  JU.gt=JU.on&&RUT.gun?(JU.gt||0)+dt:0;if(!JU.on)return;if(!juView()||rutBomb()){juOff();if(RUT.gun)show(EGN.toUpperCase()+' IS ON HIS GUN');return;}
  tcCap(.12);if(JU.mt>0&&(JU.mt-=dt)<=0)JU.msg='';
  if(JU.q&&juAt()){JU.q.t+=dt;if(JU.q.t>(JU.q.a==='xf'?1.5:.75)){const q=JU.q;JU.q=null;juDo(q.a,q.i);}}
  if((JU.fr=(JU.fr||0)+1)%3===0)juUi();if(JU.fr%15===1)juSize();}
/* ---- rupa panel ---- */
function juHint(){if(JU.msg)return JU.msg;if(JU.q&&!juAt())return JU.q.a==='xf'?'Walking to the fuel valves...':'Walking back to the engine controls...';const q=(JU.is||[]).find(q=>q[4]<11);if(!q)return JU.xa&&!P.leak[0]&&!P.leak[1]?'Fuel is going across. Watch the two tanks.':'All engines are running well.';const i=q[2],E=DE?(i<2?'The left engine':'The right engine'):'Engine '+(i+1);
  if(q[1]==='fire')return P.e[i]>0?E+' is on fire. Shut it down, then use the bottle.':E+' is on fire. Use the bottle now.';if(q[1]==='ft')return ebRun(i)?'The propeller is slower now. Keep trying to stop it.':P.e[i]>0?E+' is almost out of oil. Shut it down while the propeller can still be stopped.':JU.dry[i]?E+' has fuel again. Start it.':E+' is dead. Shut it down to stop the propeller.';if(q[0][0]==='o')return E+' is losing oil. Less power makes it last longer.';
  if(q[1]==='sl')return E+' has a runaway propeller. Slow the ship down, then stop it.';if(q[1]==='fl')return E+' is hot. Open its cooling flaps.';if(q[1]==='pw')return E+' is still hot. Take some power off.';if(q[0][0]==='l')return(q[2]>0?'The left':'The right')+' tank is leaking. Move the fuel to the other side.';if(q[0]==='u')return(q[2]>0?'The left':'The right')+' side is heavier. Send fuel across until both are even.';if(q[0]==='z')return'Both sides are even. Shut the valves.';if(q[0][0]==='e')return(q[2]<0?'The left':'The right')+' tank is dry. Send it some fuel.';return'';}
function juUi(){const s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;},i=JU.sel,on=P.e[i]>0,bz=!!JU.q;s('egn',DE?(i<2?'LEFT ENGINE':'RIGHT ENGINE'):'ENGINE '+(i+1));s('egi',juHint());
  const B=(id,t,sub,dis,cl)=>{const e=$(id),h=`<b>${t}</b><i>${sub}</i>`;if(e._h!==h){e._h=h;e.innerHTML=h;}if(e.disabled!==!!dis)e.disabled=!!dis;if(e.className!==(cl||''))e.className=cl||'';};
  B('egf','COOLING',JU.fl[i]>.5?'Open':'Closed',!on&&!JU.ft[i],JU.fl[i]>.5?'on':'');const rw=ebRun(i),gn=ebGone(P,i);if(rw)B('egp',EB.slow?'SPEED UP':'SLOW DOWN',EB.slow?'Ship is slow':'Whole ship',false,EB.slow?'on':'hot');else B('egp','POWER',JU.pw[i]<1?'Eased':'Full',!on,JU.pw[i]<1?'on':'');B('egs',on?'SHUT DOWN':rw?'STOP PROP':JU.ft[i]?'START':'SHUT DOWN',on?'Running':gn?'Propeller gone':rw?'Running away':JU.wm[i]?'Propeller loose':'Stopped',gn,!on&&JU.ft[i]&&!JU.wm[i]?'on':'');B('ege','FIRE BOTTLE',P.fire[i]?'ON FIRE':'Ready',!P.fire[i],P.fire[i]?'hot':'');
  for(const[id,v]of[['egl',-1],['eg0',0],['egr',1]])$(id).classList.toggle('on',JU.xa===v);$('egui').classList.toggle('bz',bz);
  EGI.forEach((j,n)=>{const c=$('egd').children[n];c.classList.toggle('on',j===i);c.classList.toggle('bad',P.fire[j]||P.e[j]>0&&(JU.h[j]>.8||JU.ol[j]<.2));juDial(c.firstChild,j);});juTank();}
/* jam bulat: jarum suhu, lengkung minyak di luar */
function juDial(cv,i){const C=nvCv(cv);if(!C)return;const[g,W,H]=C,x=W/2,y=H/2,r=Math.min(W,H)/2-3,a0=Math.PI*.78,a1=Math.PI*2.22,A=v=>a0+(a1-a0)*clamp(v,0,1);g.clearRect(0,0,W,H);g.lineCap='butt';
  g.fillStyle='#0b0d09';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(243,236,216,.28)';g.lineWidth=1.5;g.stroke();
  const arc=(u,v,c,w,q)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,q,A(u),A(v));g.stroke();};arc(0,.66,'rgba(143,208,106,.55)',4,r-5);arc(.66,.8,'rgba(255,194,74,.8)',4,r-5);arc(.8,1,'#d8431f',4,r-5);
  const o=JU.ol[i];g.strokeStyle='rgba(243,236,216,.14)';g.lineWidth=5;g.beginPath();g.arc(x,y,r-13,a0,a1);g.stroke();if(o>0)arc(0,o,o<.2?'#ff5a3c':o<.5?'#ffc24a':'#9fb8c8',5,r-13);
  const on=P.e[i]>0,h=JU.h[i],a=A(h)+(on?Math.sin(performance.now()/90+i*2)*.006:0);g.strokeStyle=on?'#f3ecd8':'rgba(243,236,216,.45)';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(x-Math.cos(a)*5,y-Math.sin(a)*5);g.lineTo(x+Math.cos(a)*(r-9),y+Math.sin(a)*(r-9));g.stroke();g.fillStyle='#f3ecd8';g.beginPath();g.arc(x,y,3.4,0,7);g.fill();
  g.textAlign='center';g.fillStyle=P.fire[i]?'#ff7a4a':on?'#f3ecd8':'rgba(243,236,216,.5)';g.font='700 14px HUD,sans-serif';g.fillText(P.fire[i]?'FIRE':on?juLbl(i):ebRun(i)?'LOOSE':'OFF',x,y+r-3);if(!on&&EB.ht[i]>.02&&ebRun(i)){arc(0,EB.ht[i],'#ff5a3c',6,r-22);}}
/* dua tangki: paras sebenar, arah minyak sedang dipindahkan */
function juTank(){const C=nvCv($('egt'));if(!C)return;const[g,W,H]=C,w=(W-54)/2;g.clearRect(0,0,W,H);g.font='700 13px HUD,sans-serif';for(let s=0;s<2;s++){const x=s?W-w:0,v=clamp(JU.tk[s]/JU.cap,0,1);g.fillStyle='rgba(243,236,216,.10)';g.beginPath();g.roundRect(x,0,w,H,7);g.fill();g.save();g.clip();g.fillStyle=v<.12?'#c9402a':P.leak[s]?'#d8862a':'#6f8f52';g.fillRect(x,0,w*v,H);g.restore();
    g.fillStyle='#f3ecd8';g.textAlign='left';g.fillText((s?'RIGHT TANK ':'LEFT TANK ')+Math.round(v*100)+'%',x+9,H/2+5);if(P.leak[s]&&JU.tk[s]>0){g.textAlign='right';g.fillText('LEAK',x+w-8,H/2+5);}}
  if(JU.xa){const t=performance.now()/260%3|0;g.fillStyle='#ffc24a';for(let j=0;j<3;j++){g.globalAlpha=j===(JU.xa>0?t:2-t)?1:.3;const x=W/2+(j-1)*13,d=JU.xa*5;g.beginPath();g.moveTo(x-d,H/2-6);g.lineTo(x+d,H/2);g.lineTo(x-d,H/2+6);g.fill();}g.globalAlpha=1;}}
function juSize(){document.documentElement.style.setProperty('--rgh',$('egui').offsetHeight+'px');}
$('egd').innerHTML=EGI.map(i=>`<button data-e="${i}" aria-label="${ENGU(i)}"><canvas></canvas></button>`).join('');$('egd').style.gridTemplateColumns=`repeat(${EGI.length},1fr)`;
$('egd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;JU.sel=+b.dataset.e;JU.msg='';sfxClunk(.2);juUi();});
$('egbtn').addEventListener('click',juOpen);$('egx').addEventListener('click',juOff);
for(const[id,a]of[['egf','fl'],['egp','pw'],['egs','ft'],['ege','bt']])$(id).addEventListener('click',()=>juPress(a==='pw'&&ebRun(JU.sel)?'sl':a,JU.sel));
for(const[id,v]of[['egl',-1],['eg0',0],['egr',1]])$(id).addEventListener('click',()=>{if(JU.xa!==v)juPress('xf',v);});
addEventListener('resize',()=>JU.on&&juSize());
/* balik ke pangkalan: enjin yang dimatikan elok boleh dibaiki, yang terbakar atau tersekat tidak */
function juHome(){for(const i of EGI)if(P.e[i]<=0&&JU.sv[i]>0&&!JU.bn[i]){juPair(P.e,i,JU.sv[i]);JU.sv[i]=0;}}
/* panel terbuka: pusat pandangan dialih ke ruang yang masih nampak, supaya benda yang dipegangnya tidak tersorok di belakang panel */
const PNV={k:0,on:false};
function pnView(dt){const o=(RG.on||NV.on||JU.on||MD.on||OV.on||CDF.on||WT.on||UT.on)&&RUT.on&&!BS.on;PNV.k+=clamp((o?1:0)-PNV.k,-dt*4,dt*4);if(PNV.k<=.001){if(PNV.on){PNV.on=false;PNV.k=0;if(camera.view&&camera.view.enabled&&!BS.on)camera.clearViewOffset();}return;}if(BS.on||!RUT.on){PNV.k=0;return;}
  const W=innerWidth,H=innerHeight,e=PNV.k*PNV.k*(3-2*PNV.k),L=bsLs(),U=$(RG.on?'rgui':NV.on?'nvui':JU.on?'egui':MD.on?'mdui':OV.on?'obui':CDF.on?'cdui':WT.on?'wtui':UT.on?'utui':PNV.id||'rgui');if(o){PNV.id=U.id;PNV.w=U.offsetWidth;PNV.h=U.offsetHeight;}camera.setViewOffset(W,H,L?(PNV.w||0)/2*e:0,L?0:(PNV.h||0)/2*e,W,H);PNV.on=true;}
