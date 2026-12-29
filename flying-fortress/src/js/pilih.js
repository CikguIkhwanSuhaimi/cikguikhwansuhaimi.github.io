/* ---------- FINISH atau TO GUNS: musuh datang semasa seseorang sedang membuat tugas di stesennya ----------
   Pemain: jalur kecil di atas panel, game tidak berhenti. Terus bekerja = FINISH. Kru komputer memilih sendiri ikut skill dan gugup. Senapang yang kosong betul-betul tidak menembak. */
const PIL={on:false,dec:'',t:0,sv:false,cl:0,id:'',w:null,h:'',a:{},sv2:false,u:0,dn:0};
const pilId=()=>RG.on?'rg':NV.on?'nv':JU.on?'eg':MD.on?'md':OV.on?'ob':CDF.on?'cd':WT.on?'wt':UT.on?'ut':'';
const PILG=DE?{0:'top gun',1:'belly gun',2:'left side gun',3:'right side gun',5:'nose gun'}:{0:'top turret',1:'ball turret',2:'left waist gun',3:'right waist gun',4:'tail gun',5:'chin turret',6:'cheek gun',7:'roof gun'};
/* kerja yang belum siap: [apa yang tinggal, apa yang hilang kalau ditinggalkan] */
function pilWork(id){if(id==='rg'){const J=RG.j;if(!J||RG.st===4)return null;const n=J.w.length-RG.pos;return[RG.st<2?'tune in, '+J.w.length+' letters':n+(n===1?' letter left':' letters left'),J.k==='sos'?'help comes late':J.k==='warn'?'warning lost':'message lost'];}
  if(id==='nv')return NV.st<3?[(3-NV.st)+(NV.st===2?' bearing left':' bearings left'),'stay off course']:NV.st===3?['draw the heading','stay off course']:null;
  if(id==='eg'){const q=(JU.is||[]).find(q=>q[4]<10&&q[1]);if(!q)return JU.q?['one moment','engine may fail']:null;const a=q[1];return a==='fire'?['put the fire out','the fire may spread']:a==='sl'?['slow the ship','the propeller tears off']:a==='ft'?['stop the engine','propeller runs loose']:a==='xf'?['save the fuel','fuel runs out']:['cool the engine','engine may fail'];}
  if(id==='md')return MD.H&&MD.H.w?[['stop the bleeding','wrap the bandage','tie it off'][MD.ph]||'almost done','he keeps bleeding']:['give him air','he stays out cold'];
  if(id==='ob')return OV.nw?['send the report','lead never knows']:null;
  if(id==='wt')return WTI.every(q=>WT.out[q[0]])?null:['throw it out','we sink faster'];
  if(id==='ut')return UT.id==='bcn'?['choose a signal','Willi chooses alone']:UT.id==='ant'?['reel it in','lightning finds the wire']:UT.id==='ice'?['clear the ice','the engine may quit']:UT.id==='prp'?['work the propellers','cold oil stays in them']:UT.id==='pin'?['pull the pins','those bombs will not explode']:UT.id==='blt'?['free the bolt','the gun may jam']:UT.id==='hb'?[HB.ph==='pin'?'make the fuse safe':HB.ph==='free'?'free the hook':'let it go',HB.pin?'the bomb stays on board':'the bomb goes live']:['pick a field','someone else picks'];
  if(id==='cd')return CDF.due?['fire the flares','our own flak may fire']:null;return null;}
function pilFoe(){let b=null,bd=2600*2600;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const d=f.m.position.lengthSq();if(d<bd){bd=d;b=f;}}return b?{p:b.m.position,d:Math.sqrt(bd)}:null;}
/* kru k kekal pada kerjanya walaupun musuh dekat */
const pilHold=k=>UT.on&&RUT.k===k&&!(PIL.on&&PIL.dec==='go')||WT.on&&RUT.k===k&&!(PIL.on&&PIL.dec==='go')||RUT.on&&RUT.k===k&&PIL.on&&PIL.dec!=='go'||pilAI(k);
const pilAI=k=>{const a=PIL.a[k];return(!!a&&a.t>0||!!WT.j&&WT.j.ai&&WT.j.k===k)&&!(RUT.on&&RUT.k===k);};
/* "tutup sisi saya": jiran mengutamakan sektor yang kosong itu */
function pilCover(k,first){BT.cv[k]=mt+2.5;if(!first)return;radio(crw(k).name+': I need one more minute! Cover my gun!');const f=btFoe(k,1500);if(!f)return;const J=CREW.map((c,i)=>i).filter(i=>i!==k&&!GOFF.has(i)&&!CREW[i].dead&&!(i===cur&&!RUT.on)&&!STN[i].jam&&!krAway(i)&&inArc(i,f.m.position));if(J.length){const i=pick(J);setTimeout(()=>{if(state==='play')radio(CREW[i].name+': I have your side.');},1900);}}
/* ---- keputusan pemain ---- */
function pilFin(){if(!PIL.on||PIL.dec)return;PIL.dec='fin';PIL.h='';pilCover(RUT.k,true);sfxClunk(.2);pilUi();}
function pilGo(){if(!PIL.on||PIL.dec==='go')return;const id=pilId(),dn=PIL.dec==='done';PIL.dec='go';
  if(!dn){if(id==='rg'&&RG.j){const j=RG.j.k;RG.j=null;RG.nx=rnd(18,34)*tcW();if(j==='sos')SOS.t=Math.max(SOS.t,45);else if(j!=='strike')tlAdd('Radio message lost');}
    if(id==='md'&&HELP){const H=HELP;HELP=null;if(H.w)CREW[H.v].wt=-16;else CREW[H.v].ox=Math.min(CREW[H.v].ox,24);}}
  rgOff();nvOff();juOff();mdOff();obOff();cdOff();wtOff();utOff();pilEnd();if(hfCan())hfTake();else if(RUT.on){RUT.fc=true;RUT.gun=true;rutNext();}}
function pilEnd(){PIL.on=false;PIL.h='';$('ftg').style.display='none';document.body.classList.remove('fg');}
/* ---- kru komputer ---- */
function pilJob(k){if(k===RGK){if(RG.j&&!RG.on)return'rg';if(CDF.due&&!CDF.on&&CDF.ai<6)return'cd';}if(k===NVK&&NV.due&&!NV.on)return'nv';if(k===EGK&&!JU.on){const q=(JU.is||[]).find(q=>q[4]<6&&q[1]&&q[1]!=='fire');if(q)return'eg';}return'';}
function pilBrain(dt,F){for(const k of new Set([RGK,NVK,EGK])){const a=PIL.a[k],pv=RUT.on&&RUT.k===k,c=crw(k);if(a){a.t-=dt;if(c.dead||pv||!F&&a.t>0&&a.t<90)a.t=Math.min(a.t,.01);if(a.t>0&&!a.no)pilCover(k,false);if(a.t<=0&&!a.end){a.end=1;if(!a.no&&!c.dead&&!pv)pilDone(k,a.id);}if(!F)a.cl=(a.cl||0)+dt;else a.cl=0;if(a.cl>10&&a.end)delete PIL.a[k];continue;}
    if(!F||pv||c.dead||c.ox>0||!thKn(k)||cur===k&&!RUT.on||TRN.on)continue;const id=pilJob(k);if(!id)continue;const s=c.sk||{lead:.6,nerve:.5},p=clamp(.18+.72*s.lead-.35*Math.min(1,(c.gugup||0)/2)*s.nerve+(id==='eg'?.15:0),.05,.92);
    if(Math.random()<p){PIL.a[k]={t:rnd(4,7)+5*(1-s.lead),id};pilCover(k,true);const R=hdBrain(k);if(R){R.gun=false;rutNext(R);}}
    else{PIL.a[k]={t:0,no:1,end:1,id};radio(c.name+': No time for this. I am going to my gun.');if(id==='rg'&&RG.j&&RG.j.k!=='sos'&&RG.j.k!=='strike'&&Math.random()<.6){RG.j=null;RG.nx=rnd(18,34)*tcW();tlAdd('Radio message lost');}}}}
/* badannya kekal membuat kerja itu */
function pilTask(k){const a=PIL.a[k];if(!a)return null;if(a.id==='cd')return CDT;const T=RUTA.find(q=>q.k===k).T;if(a.id==='rg')return T[0];if(a.id==='nv')return T.find(t=>t[2].some(v=>v[2]==='plot'||v[2]==='point'))||T[0];return juWork(k);}
function pilDone(k,id){const c=crw(k),s=c.sk?c.sk.lead:.6;if(id==='rg'&&RG.j){const j=RG.j.k;RG.j=null;RG.nx=rnd(26,52)*tcW();if(Math.random()<.55+.4*s)rgEffect(j,.5+.4*s);else if(j==='sos')ssLost();else if(j==='strike')mis.rgS=1;}
  else if(id==='nv'&&NV.due)nvAI(1.15);else if(id==='cd'&&CDF.due)CDF.ai=Math.min(CDF.ai,.1);else if(id==='eg'){const q=(JU.is||[]).find(q=>q[4]<6&&q[1]&&q[1]!=='fire');if(q)juDo(q[1],q[2]);}
  if(id!=='cd')radio(c.name+': Done! Going to my gun.');}
/* ---- setiap bingkai (sebelum otak kru) ---- */
function pilStep(dt){if(state!=='play'){if(PIL.on)pilEnd();PIL.sv=false;PIL.a={};return;}if(NET.role==='client')return;const F=pilFoe();pilBrain(dt,F);
  if(!F){PIL.cl+=dt;if(PIL.cl>9)PIL.sv=false;}else PIL.cl=0;
  const id=pilId(),w=id?pilWork(id):null,k=RUT.k;
  if(!PIL.on){if(F&&!PIL.sv&&w&&RUT.on&&k<8&&!GOFF.has(k)&&!TRN.on&&!rutBomb()&&thKn(k)){PIL.on=true;PIL.sv=true;PIL.dec='';PIL.t=0;PIL.id=id;PIL.h='';PIL.u=0;document.body.classList.add('fg');pilUi(F,w);gpBuzz(.5,.5,180);vib(40);}return;}
  if(!id||!RUT.on||id!==PIL.id||ext||rutBomb()){pilEnd();return;}
  PIL.t+=dt;pilCover(k,false);if(!w&&PIL.dec!=='done'){PIL.dec='done';PIL.dn=0;PIL.h='';if(F)radio(crw(k).name+': Done! Going to my gun.');}
  if(PIL.dec==='done'){PIL.dn+=dt;if(!F){pilEnd();return;}if(PIL.dn>2.2){pilGo();return;}}
  if(!PIL.dec&&PIL.t>7)pilFin();if(!F&&PIL.cl>3){pilEnd();return;}
  if((PIL.u-=dt)<=0){PIL.u=.2;pilUi(F,w);}}
const pilKm=d=>DE?(d<1000?Math.round(d/50)*50+' m':+(d/1000).toFixed(1)+' km'):d<1450?Math.round(d*1.0936/50)*50+' yd':+(d/1609).toFixed(1)+' mi';
function pilUi(F,w){F=F||pilFoe();w=w||pilWork(PIL.id);const e=$('ftg'),k=RUT.k,n=crw(k).name;if(e.style.display!=='block')e.style.display='block';
  if(F){_cdD.copy(F.p);P.m.worldToLocal(_cdD);const a=Math.atan2(_cdD.x,-_cdD.z),c=((Math.round(a/(Math.PI/6))+12)%12)||12;PIL.c=c;PIL.an=a;PIL.d=pilKm(F.d);}
  const d=PIL.dec,h=[d,n,w?w[0]+w[1]:''].join('|');if(PIL.h!==h){PIL.h=h;e.className=d==='fin'?'mini':'';
    const top=`<div class="a"><svg viewBox="0 0 42 42" aria-hidden="true">${Array.from({length:12},(_,i)=>`<circle cx="${(21+17.5*Math.sin(i*Math.PI/6)).toFixed(1)}" cy="${(21-17.5*Math.cos(i*Math.PI/6)).toFixed(1)}" r="${i%3?.9:1.6}" fill="#f2ecdc" opacity=".55"/>`).join('')}<path d="M21 14 L24 26 L21 24 L18 26Z" fill="#f2ecdc"/><circle id="fgp" r="4.6" fill="#ff6a48"/></svg><div class="n"><b id="fgc"></b>${d==='fin'?'':`<span>${d==='done'?'The work is done.':`The ${PILG[k]} is empty while ${n} works.`}</span>`}</div><div class="d" id="fgd"></div>`;
    e.innerHTML=top+(d==='fin'?'<button class="g" id="fgG">TO GUNS</button></div>':'</div><div class="b'+(d==='done'?' one':'')+'">'+(d==='done'?'':`<button id="fgF">FINISH<small>${w?w[0]:''}</small></button>`)+`<button class="g" id="fgG">TO GUNS<small>${d==='done'?'his gun is waiting':w?w[1]:''}</small></button></div>`);
    if($('fgF'))$('fgF').addEventListener('click',pilFin);$('fgG').addEventListener('click',pilGo);}
  const s=(i,v)=>{const q=$(i);if(q&&q.textContent!==v)q.textContent=v;};s('fgc',"FIGHTERS, "+(PIL.c||12)+" O'CLOCK");s('fgd',PIL.d||'');const q=$('fgp');if(q){q.setAttribute('cx',(21+15*Math.sin(PIL.an||0)).toFixed(1));q.setAttribute('cy',(21-15*Math.cos(PIL.an||0)).toFixed(1));}}
