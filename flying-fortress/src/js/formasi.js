/* ---------- FORMASI HIDUP: slot kosong diisi, ketua diganti, dan ketua putuskan sama ada menunggu kapal rosak ----------
   Slot ikut SQSLOT: 0 ketua, 1 kiri, 2 kanan, 3 ketua elemen kedua, 4 kirinya, 5 kanannya. n kapal mengisi slot 0..n-1.
   FRM.p = laju kumpulan (1 = 90 m/s). T.fd = meter tertinggal dari slot sendiri, T.fy = meter di bawah slot. */
const FRM={p:1,pt:1,s:0,on:false,t:0,wait:0,dec:0,said:{},led:null,mine:0};
const frmPos=i=>i<=2?'lead':i===3?'second':'tail';
function frmInit(){const ok=wingmen.filter(w=>w.ok),n=ok.length;let me=Math.min({lead:0,second:3,tail:4}[mis&&mis.pos]??0,n);
  Object.assign(FRM,{p:1,pt:1,s:0,on:false,t:0,wait:0,dec:0,said:{},led:null,mine:0});P.sl=me;P.fd=P.fy=0;P.mv=null;
  const S=[0,1,2,3,4,5].filter(i=>i!==me).slice(0,n);wingmen.forEach(w=>{w.sl=-1;w.fd=w.fy=0;w.mv=null;w.left=0;});
  ok.forEach((w,k)=>{w.sl=S[k];const a=SQSLOT[w.sl],b=SQSLOT[me];w.base.set(a[0]-b[0],a[1]-b[1],a[2]-b[2]);});}
const frmIn=T=>T.isPlayer?!SG.sep&&!SG.div&&(T.fd||0)<520&&!T.left:T.ok&&T.state==='form'&&!T.sep&&!T.dtch&&!T.left&&(T.fd||0)<520;
const frmMem=()=>[P,...wingmen].filter(frmIn);   /* termasuk yang lewat masih mengejar (slotnya dikekalkan) */
function frmLead(){const M=frmMem();return M.find(T=>T.sl===0)||null;}
/* pindah slot: gerak perlahan 14-20 s. Kalau kita yang pindah, semua yang lain bergeser dalam bingkai kita */
function frmMove(T,to){const a=SQSLOT[T.sl],b=SQSLOT[to],d=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),dur=clamp(d.length()/5,9,20);T.sl=to;
  if(T.isPlayer){FRM.me={d,t:0,T:dur};mis.pos=frmPos(to);EV.t=0;EV.dur=dur*.45;EV.dir=d.x<0?1:-1;EV.amp=clamp(Math.abs(d.x)/12,1.5,6)*D;}
  else T.mv={d,t:0,T:dur};}
const frmEase=k=>k*k*(3-2*k);
function frmSlide(dt){const go=(m,fn)=>{const a=frmEase(m.t/m.T);m.t=Math.min(m.T,m.t+dt);fn(frmEase(m.t/m.T)-a);return m.t>=m.T;};
  for(const w of wingmen)if(w.mv){if(w.state!=='form'){w.mv=null;continue;}const m=w.mv;if(go(m,k=>w.base.addScaledVector(m.d,k)))w.mv=null;}
  if(FRM.me){const m=FRM.me;if(go(m,k=>{wingmen.forEach(w=>{if(w.state==='form')w.base.addScaledVector(m.d,-k);});sqShips.forEach(f=>{f.bx-=m.d.x*k;f.bz-=m.d.z*k;f.m.position.y-=m.d.y*k;});}))FRM.me=null;}}
function frmClose(dt){   /* isi slot kosong, satu pergerakan setiap kali */
  const M=frmMem(),n=M.length;if(n<2)return;const occ=new Set(M.map(T=>T.sl));let e=-1;for(let i=0;i<n;i++)if(!occ.has(i)){e=i;break;}
  if(e<0){FRM.wait=0;return;}
  if(M.some(T=>T.mv)||FRM.me)return;
  if(!FRM.wait){FRM.wait=e===0?rnd(5,9):rnd(9,20);return;}   /* masa untuk sedar dan menyusun semula */
  FRM.wait-=dt;if(FRM.wait>0)return;FRM.wait=0;
  let m;if(e===0){m=[2,1,3,4,5].map(i=>M.find(T=>T.sl===i&&!T.jn&&T.fd<150&&T.e.every(v=>v>0))).find(Boolean)||M.slice().sort((a,b)=>a.sl-b.sl)[0];}   /* timbalan ketua: kanan, kiri, kemudian elemen kedua */
  else m=M.filter(T=>T.sl>e&&!T.jn).sort((a,b)=>b.sl-a.sl)[0];
  if(!m)return;frmMove(m,e);
  if(e===0){tlAdd(m.isPlayer?'We take over the lead':`${m.name} takes over the lead`);radio(m.isPlayer?'Pilot: Our lead is gone. We have the lead now. Form up on me.':`${m.name}: I have the lead. Form up on me.`);if(m.isPlayer)show('YOU HAVE THE LEAD');}
  else if(m.isPlayer)radio(pick(['Pilot: There is a gap in the box. Moving up to fill it.','Pilot: Closing up. We take the empty slot.']));
  else if(Math.random()<.7)radio(`${m.name}: ${pick(['Closing up. Taking the empty slot.','I see the gap. Moving up.'])}`);}
const frmCap=T=>.62+.38*T.e.filter(v=>v>0).length/4;
function frmDecide(dt){   /* ketua: perlahankan kumpulan untuk kapal rosak, atau teruskan */
  const M=frmMem().filter(T=>!T.jn||T.sl===0||rstate==='out'),ld=frmLead(),C=M.filter(T=>frmCap(T)<.97).sort((a,b)=>frmCap(a)-frmCap(b)),lag=C.filter(T=>T.fd>70);
  if(!C.length){FRM.pt=1;FRM.s=0;FRM.said.slow=0;return;}
  if(ld&&frmCap(ld)<FRM.pt)FRM.pt=frmCap(ld);   /* ketua sendiri rosak: kumpulan ikut lajunya */
  if(!lag.length&&FRM.pt===1)return;
  if(!FRM.dec){FRM.dec=rnd(4,8);return;}FRM.dec-=dt;if(FRM.dec>0)return;FRM.dec=rnd(28,42);if(!ld||!lag.length)return;
  const w=lag[0],cap=Math.min(...lag.map(frmCap)),foes=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort').length,home=routeL-rs<140,esc=escorts.length>0;
  let p=rstate==='out'?.72:.22;p-=Math.min(.4,foes*.07);if(esc)p+=.15;if(home)p+=.2;if(cap<.75)p-=.35;if(fuel<.25)p-=.2;if(lag.length>1)p+=.12;if(w.fd>330)p-=.15;if(FRM.pt<1)p+=.25;
  const L=ld.isPlayer?'Pilot':ld.name;
  if(Math.random()<clamp(p,.03,.95)){const nw=Math.max(cap-.012,.79);if(FRM.pt>nw){FRM.pt=nw;if(rstate==='out'&&AL>4300)FRM.s=w.sink>0?Math.min(2.5,w.sink):0;
      if(!FRM.said.slow){FRM.said.slow=1;tlAdd(`Group slows down for ${w.isPlayer?'us':w.name}`);
        radio(ld===w?`${L}: ${w.isPlayer?'We are the slow one. The others stay with us.':'I am losing power. Stay with me, all of you.'}`:w.isPlayer?`${L}: Stay with us. We are slowing down for you.`:ld.isPlayer?'Pilot: Throttling back for our cripple. We all go home together.':`${L}: Throttling back. We all go home together.`);}}}
  else if(ld!==w&&!w.left){FRM.pt=rstate==='bomb'?FRM.pt:Math.min(1,frmCap(ld));FRM.s=0;FRM.said.slow=0;if(w.fd>150){w.left=1;tlAdd(w.isPlayer?'The group leaves us behind':`${w.name} is left behind`);
      radio(w.isPlayer?`${L}: We cannot slow down. Good luck. Stay low.`:ld.isPlayer?'Pilot: I cannot slow the whole group for one ship. Good luck to them.':`${L}: We cannot slow down. Good luck. Stay low.`);}}}
function frmStep(dt){
  FRM.on=state==='play'&&(rstate==='in'||rstate==='out'||rstate==='bomb'||rstate==='finish')&&NET.role!=='client';if(state!=='play'){FRM.me=null;return;}
  if(!FRM.on)return;frmSlide(dt);FRM.p+=(FRM.pt-FRM.p)*Math.min(1,dt*.18);
  if(FRM.s>0&&AL<4300)FRM.s=0;
  if(rstate==='in'||rstate==='out'){frmClose(dt);frmDecide(dt);}
  if(SG.on&&!SG.sep&&!SG.div&&!SG.bailSaid&&P.fd<60&&Math.abs(P.fy)<60){SG.on=false;SG.t=0;P.left=0;tlAdd('Back in formation');radio('Pilot: We are back in the box. Thank you, lead.');}}
