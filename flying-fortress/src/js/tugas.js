/* ---------- SATU PANEL UNTUK TUGAS PERISTIWA ----------
   ant = gulung antena sebelum ribut (operator radio), fld = pilih padang lain (navigator), hb = bom tersangkut (operator radio di ruang bom). Setiap tugas: siapa, bila boleh, badan panel, tekan, lepas. */
const UT={on:false,id:'',h:'',fr:0,dn:''};
const utSee=k=>RUT.on&&RUT.k===k&&!RUT.tk&&!(RUT.gun&&!RUT.hw)&&!ext,utFree=k=>state==='play'&&!NET.role&&utSee(k)&&(!stnOn()||UT.on)&&!paused&&!(rutBomb()&&!bombDropped)&&rutOk()&&!SG.jump&&!(HELP&&HELP.go&&HELP.k===k);
const utKm=k=>DE?Math.round(k)+' km':Math.round(k*.621)+' mi';
const UTD={
 ant:{k:()=>RGK,b:'REEL IN ANTENNA',n:'LONG ANTENNA',due:()=>RB.need,ok:()=>RB.need&&RB.an.u>0,ff:.30,open(){rutTask(rbATask(),RUT);UT.cr=UT.ca=UT.cv=0;},
  i:()=>RB.an.sl>0?'It slipped. Turn slower.':RB.k>.25?'We are inside the storm. Get it in now.':'Turn the crank round and round. Too fast and the wire slips, so watch the pull.',
  h:()=>`<div class="utk"><button class="crk" data-a="reel" data-g aria-label="Turn the crank"><i id="utK"></i></button><div><div class="utr"><span>STILL OUT</span><b id="utA"></b></div><div class="utb"><i id="utB"></i></div><div class="utr"><span>PULL ON THE WIRE</span></div><div class="utb red"><i id="utC"></i></div></div></div>`,
  u(){const a=RB.an;utS('utA',DE?Math.round(a.u*70)+' m':Math.round(a.u*250)+' ft');utW('utB',a.u);utW('utC',a.tn,a.tn>.80);$('utK').style.transform=`rotate(${(UT.ca*57.3).toFixed(0)}deg)`;},
  mv(a,g){const d=Math.max(0,g.da);UT.cv+=d;UT.ca+=g.da>0?g.da:g.da*.2;},
  step(dt){const h=UT.dn==='reel';if(UT.pd&&h){UT.ca+=dt*5;if(rbReel(dt,true))utOff();return;}UT.cr+=(UT.cv/6.283/dt-UT.cr)*Math.min(1,dt*7);UT.cv=0;const r=clamp(UT.cr/1.1,0,2.2);if(rbReel(dt,h&&r>.12,r))utOff();}},
 fld:{k:()=>NVK,b:'WHERE TO LAND',n:'WHERE TO LAND',due:()=>!!RB.C&&RB.C.st==='pick',ok:()=>!!RB.C&&RB.C.st==='pick',ff:.12,open(){rutTask(nvTaskF(),RUT);},
  i(){const C=RB.C;return C.ak?`${RGN} is calling ${C.F[C.ak.i].n}.`:!rbOk()&&!TRN.on?`${RGN} has no radio. You have to guess.`:C.F.every(f=>f.kn)?'Pick one. Watch the fuel.':`${RGN} can ask one field at a time. Asking costs time and fuel.`;},
  h(){const C=RB.C,no=!rbOk()&&!TRN.on;return RB.C.F.map((f,i)=>{const fu=rbFu(f.km),bad=fu<3,sh=f.kn&&f.w==='shut',all=C.F.every(o=>o.kn&&o.w==='shut');return `<div class="utf${sh?' dn':''}"><b>${f.n.toUpperCase()}</b><em class="${f.kn?f.w:''}">${f.kn?({open:'OPEN',low:'LOW CLOUD, RAIN',shut:'CLOSED'})[f.w]:C.ak&&C.ak.i===i?'CALLING':'NOT ASKED'}</em><small>${utKm(f.km)}<span class="${bad?'bad':''}">${bad?'Not enough fuel':fu+'% fuel left there'}</span></small><button data-a="ask${i}" ${f.kn||C.ak||no?'disabled':''}>ASK</button><button class="go" data-a="go${i}" ${sh&&!all?'disabled':''}>GO THERE</button></div>`;}).join('');},
  key(){const C=RB.C;return C.F.map(f=>f.n+(f.kn?1:0)+utKm(f.km)+rbFu(f.km)).join()+(C.ak?C.ak.i:'')+rbOk();},
  dn(a){const i=+a.slice(-1);if(a.startsWith('ask'))rbAsk(i);else{rbGo(i);if(!TRN.on)utOff();}UT.h='';}},
 hb:{k:()=>RGK,b:'STUCK BOMB',n:'STUCK BOMB',due:()=>HB.on,ok:()=>HB.on&&!(CDF.due&&!CDF.ok&&UT.id!=='hb'),ff:.35,open(){rutTask(hbTask(),RUT);},
  i:()=>HB.msg||(!hbAt()?'Getting out to the bomb...':HB.ph==='pin'?DE?'The charging plug is sparking. Pull it in the gap, when the lamp goes dark.':'The little propeller arms the bomb. Push the pin in when the hole is at the top.':HB.ph==='free'?'Lean on the bar. Let go in the green.':hbBad()?'Houses below. Wait.':'Clear below. Let it go.'),
  key:()=>HB.ph,
  h:()=>HB.ph==='pin'?`<div class="utc"><div class="utd ${DE?'de':''}"><i id="utV"></i><u></u></div><div class="utx"><div class="utr"><span>FUSE</span><b id="utA"></b></div><div class="utb red"><i id="utB"></i></div></div></div><button class="utg" data-a="pin">${DE?'PULL THE PLUG':'PUSH THE PIN IN'}</button>`
   :HB.ph==='free'?`<div class="utr"><span>HOOK</span><b id="utA"></b></div><div class="utb ok"><i id="utB"></i></div><div class="utr"><span>PULL ON THE BAR</span></div><div class="utb zone"><u></u><i id="utC"></i></div><button class="utg" data-a="pry">HOLD, THEN LET GO</button>`
   :`<div class="utr"><span>BELOW US</span><b id="utA"></b></div><button class="utg" data-a="let">LET IT GO</button>`,
  u(){if(HB.ph==='pin'){const v=$('utV');if(DE)v.style.opacity=Math.max(.08,Math.min(1,.5-Math.cos(HB.an)*.7));else v.style.transform=`rotate(${(HB.an*57.3).toFixed(0)}deg)`;v.parentNode.classList.toggle('on',hbWin());utS('utA',HB.ar>=1?'LIVE':Math.round(HB.ar*100)+'% armed');utW('utB',HB.ar,HB.ar>.7);}
   else if(HB.ph==='free'){utS('utA',Math.round(HB.fr*100)+'% open');utW('utB',HB.fr);utW('utC',HB.L,HB.L>.88);}else{utS('utA',HB.bl||'FIELDS');$('utA').classList.toggle('bad',hbBad());}
   const b=$('utp').querySelector('.utg');if(b&&b.disabled!==!hbAt())b.disabled=!hbAt();},
  dn(a){if(!hbAt())return;if(a==='pin')hbPin();else if(a==='pry')HB.h=true;else hbLet();},up(a){if(a==='pry'&&HB.h)hbPry();},step(){if(!HB.on)utOff();}}};
const utS=(i,v)=>{const e=$(i);if(e&&e.textContent!==v)e.textContent=v;},utW=(i,v,bad)=>{const e=$(i);if(!e)return;e.style.width=(100*clamp(v,0,1)).toFixed(1)+'%';e.classList.toggle('bad',!!bad);};
/* navigator bekerja pada carta */
function nvTaskF(){const o=NV.st;NV.st=3;const t=nvTask();NV.st=o;return[t[0],'Looking for another field',t[2],''];}
/* pemain di panel: badan kekal pada kerja itu */
const utTask=k=>!UT.on||RUT.k!==k||PIL.on&&PIL.dec==='go'?null:/^(ice|prp|pin|blt|lnk|lvl|oxc)$/.test(UT.id)?rwBody(UT.id):UT.id==='hb'?hbTask():UT.id==='bcn'?RUTA.find(q=>q.k===RGK).T[0]:UT.id==='ant'?rbATask():nvTaskF();
const utCan=id=>{const d=UTD[id];return d.ok()&&utFree(d.k());},utFind=()=>Object.keys(UTD).find(utCan)||'';
function utOpen(){const id=utFind();if(!id||UT.on)return;UT.on=true;UT.id=id;UT.h='';UT.dn='';document.body.classList.add('rgo','uto');UTD[id].open();utUi();utSize();requestAnimationFrame(utSize);sfxClunk(.3);}
function utOff(){if(!UT.on)return;UT.on=false;UT.dn='';rwShut();HB.h=false;document.body.classList.remove('rgo','uto');if(RUT.on&&!RWT.kp)RUT.lt=1e4;}
function utUi(){const d=UTD[UT.id];if(!d||!d.ok())return;utS('utn',d.n);utS('uti',gpTx(d.i()));const k=UT.id+(d.key?d.key():'');if(UT.h!==k){UT.h=k;$('utp').innerHTML=d.h();$('utp').className=UT.id;requestAnimationFrame(utSize);}if(d.u)d.u();}
function utSize(){document.documentElement.style.setProperty('--rgh',$('utui').offsetHeight+'px');}
function utDn(a){const d=UTD[UT.id];if(!UT.on||!d)return;UT.dn=a;if(d.dn)d.dn(a);if(UT.on)utUi();}
function utUp(){const a=UT.dn;UT.dn='';UT.g=null;if(!UT.on||!a)return;const d=UTD[UT.id];if(d.up)d.up(a);}
function utStep(dt){const b=$('utbtn'),id=UT.on?'':utFind(),v=id?'block':'none';if(b.style.display!==v)b.style.display=v;if(id){utS('utbtn',UTD[id].b);b.classList.toggle('sig',UTD[id].due());}
  if(!UT.on)return;const d=UTD[UT.id];if(state!=='play'||!d.ok()||!utSee(d.k())&&!(RUT.on&&RUT.k===d.k()&&PIL.on)){utOff();return;}tcCap(d.ff);if(d.step)d.step(dt);if(!UT.on)return;if((UT.fr=(UT.fr+1)%60)%2===0)utUi();if(UT.fr%15===1)utSize();}
/* controller: A tekan dan lepas pada butang terpilih */
function utPad(hit,rep,dt,down){const R=$('utui');if(GP.foc&&(!GP.foc.isConnected||!R.contains(GP.foc)))GP.foc=null;if(!GP.foc){const L=gpItems(R).filter(e=>e.id!=='utx');if(L[0])gpFocus(L[0],false);}
  if(rep('vext')||rep('ly-'))gpMove(R,0,-1);else if(rep('vck')||rep('ly+'))gpMove(R,0,1);else if(rep('vgun')||rep('lx-'))gpMove(R,-1,0);else if(rep('vcrew')||rep('lx+'))gpMove(R,1,0);
  const on=down('use')||down('fire'),a=GP.foc&&GP.foc.dataset.a;if(on&&!UT.pd){UT.pd=1;if(a&&!GP.foc.disabled){utDn(a);gpBuzz(.15,.35,45);}else if(GP.foc&&GP.foc.id==='utx')utOff();}else if(!on&&UT.pd){UT.pd=0;utUp();}if(hit('back')){gpFocus(null);utOff();}return true;}
$('utbtn').addEventListener('click',utOpen);$('utx').addEventListener('click',utOff);$('utp').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;e.preventDefault();b.classList.add('ho');UT.g=null;if(b.dataset.g!==undefined){const r=b.getBoundingClientRect(),p=b.parentNode.getBoundingClientRect();UT.g={a:b.dataset.a,id:e.pointerId,x0:e.clientX,y0:e.clientY,cx:r.left+r.width/2,cy:r.top+r.height/2,w:Math.max(60,p.width-r.width),dx:0,dy:0,da:0,an:null,s0:0};}utDn(b.dataset.a);});
/* gerakan sebenar: tarik, tolak, pusing. d.mv(a,g): g.dx g.dy sejak disentuh, g.da pusingan sejak kali terakhir (radian) */
addEventListener('pointermove',e=>{const g=UT.g;if(!g||!UT.on||UT.dn!==g.a||e.pointerId!==g.id)return;g.dx=e.clientX-g.x0;g.dy=e.clientY-g.y0;const x=e.clientX-g.cx,y=e.clientY-g.cy;if(Math.hypot(x,y)>14){const n=Math.atan2(y,x);g.da=g.an===null?0:angD(n,g.an);g.an=n;}else{g.da=0;g.an=null;}const d=UTD[UT.id];if(d&&d.mv)d.mv(g.a,g);});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{document.querySelectorAll('#utp .ho').forEach(b=>b.classList.remove('ho'));if(UT.dn&&!UT.pd)utUp();});addEventListener('resize',()=>UT.on&&utSize());
