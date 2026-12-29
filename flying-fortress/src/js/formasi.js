/* ---------- FORMASI HIDUP: slot kosong diisi, ketua diganti, dan ketua putuskan sama ada menunggu kapal rosak ----------
   Slot ikut SQSLOT: 0 ketua, 1 kiri, 2 kanan, 3 ketua elemen kedua, 4 kirinya, 5 kanannya. n kapal mengisi slot 0..n-1.
   FRM.p = laju kumpulan (1 = 90 m/s). T.fd = meter tertinggal dari slot sendiri, T.fy = meter di bawah slot. */
const FRM={p:1,pt:1,s:0,on:false,t:0,wait:0,dec:0,said:{},led:null,mine:0};
const frmPos=i=>i<=2?'lead':i===3?'second':'tail';
function frmInit(){const ok=wingmen.filter(w=>w.ok),n=ok.length;let me=Math.min({lead:0,second:3,tail:4}[mis&&mis.pos]??0,n);
  Object.assign(FRM,{p:1,pt:1,s:0,on:false,t:0,wait:0,dec:0,said:{},led:null,mine:0});P.sl=me;P.fd=P.fy=0;P.mv=null;
  const S=[0,1,2,3,4,5].filter(i=>i!==me).slice(0,n);wingmen.forEach(w=>{w.sl=-1;w.fd=w.fy=w.avo=w.avs=0;w.mv=null;w.left=0;});
  ok.forEach((w,k)=>{w.sl=S[k];const a=SQSLOT[w.sl],b=SQSLOT[me];w.base.set(a[0]-b[0],a[1]-b[1],a[2]-b[2]);});}
const frmIn=T=>T.isPlayer?!SG.sep&&!SG.div&&(T.fd||0)<520&&!T.left:T.ok&&T.state==='form'&&!T.sep&&!T.dtch&&!T.left&&(T.fd||0)<520;
const frmMem=()=>[P,...wingmen].filter(frmIn);   /* termasuk yang lewat masih mengejar (slotnya dikekalkan) */
function frmLead(){const M=frmMem();return M.find(T=>T.sl===0)||null;}
/* pindah slot: gerak perlahan 14-20 s. Kalau kita yang pindah, semua yang lain bergeser dalam bingkai kita */
function frmMove(T,to){const h=frmArc(T.sl,to,[P,...wingmen].filter(o=>o!==T&&(o.isPlayer||(o.ok&&o.state==='form'))).map(o=>o.sl)),a=SQSLOT[T.sl],b=SQSLOT[to],d=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),dur=clamp(d.length()/5,9,20);T.sl=to;
  if(T.isPlayer){FRM.me={d,h,t:0,T:dur};mis.pos=frmPos(to);EV.t=0;EV.dur=dur*.45;EV.dir=d.x<0?1:-1;EV.amp=clamp(Math.abs(d.x)/12,1.5,6)*D;}
  else T.mv={d,h,t:0,T:dur};}
const frmEase=k=>k*k*(3-2*k),frmDip=k=>Math.sin(Math.PI*k);
/* tukar tempat: pilih lengkung ke atas atau ke bawah yang paling selamat daripada kapal di slot lain */
function frmArc(from,to,occ){const a=SQSLOT[from],b=SQSLOT[to];let bh=-14,bd=-1;for(const h of [-10,12,-22,24,-34,38]){let mn=1e9;for(let i=1;i<20;i++){const k=i/20,e=frmEase(k),x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e+h*frmDip(k),z=a[2]+(b[2]-a[2])*e;
  for(const o of occ){if(o===from||o===to)continue;const s=SQSLOT[o];if(!s)continue;mn=Math.min(mn,Math.hypot(x-s[0],(y-s[1])*2.2,z-s[2]));}}
  if(mn>=46)return h;if(mn>bd){bd=mn;bh=h;}}return bh;}
function frmSlide(dt){const go=(m,fn)=>{const k0=m.t/m.T,a=frmEase(k0);m.t=Math.min(m.T,m.t+dt);const k1=m.t/m.T;fn(frmEase(k1)-a,(frmDip(k1)-frmDip(k0))*m.h);return m.t>=m.T;};
  for(const w of wingmen)if(w.mv){if(w.state!=='form'){w.mv=null;continue;}const m=w.mv;if(go(m,(k,y)=>{w.base.addScaledVector(m.d,k);w.base.y+=y;}))w.mv=null;}
  if(FRM.me){const m=FRM.me;if(go(m,(k,y)=>{wingmen.forEach(w=>{if(w.state==='form'){w.base.addScaledVector(m.d,-k);w.base.y-=y;}});sqShips.forEach(f=>{f.bx-=m.d.x*k;f.bz-=m.d.z*k;f.m.position.y-=m.d.y*k+y;});}))FRM.me=null;}}
/* kapal yang tercicir tak lagi pegang slotnya: kalau slot itu sudah diisi, dia balik ke hujung barisan */
function frmOut(){const M=frmMem(),occ=new Set(M.map(T=>T.sl));for(const T of [P,...wingmen]){if(!(T.isPlayer||(T.ok&&T.state==='form')))continue;
  if(T.left&&(T.fd||0)<150){T.left=0;continue;}
  if(M.includes(T)||T.mv||(T.isPlayer&&FRM.me))continue;if(occ.has(T.sl)){let n=M.length;while(occ.has(n)||[P,...wingmen].some(o=>o!==T&&o.sl===n&&(o.isPlayer||o.ok)))n++;if(n<6){frmMove(T,n);occ.add(n);}}}}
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
const frmCap=T=>.62+.38*juPow(T)/4;
function frmDecide(dt){   /* ketua: perlahankan kumpulan untuk kapal rosak, atau teruskan */
  const M=frmMem().filter(T=>!T.jn||T.sl===0||rstate==='out'),ld=frmLead(),C=M.filter(T=>frmCap(T)<.97).sort((a,b)=>frmCap(a)-frmCap(b)),lag=C.filter(T=>T.fd>70);
  if(!C.length){FRM.pt=1;FRM.s=0;FRM.said.slow=0;return;}
  if(ld&&frmCap(ld)<FRM.pt)FRM.pt=frmCap(ld);   /* ketua sendiri rosak: kumpulan ikut lajunya */
  if(!lag.length&&FRM.pt===1)return;
  if(!FRM.dec){FRM.dec=rnd(4,8);return;}FRM.dec-=dt;if(FRM.dec>0)return;if(udHold(lag[0])){FRM.dec=1.2;return;}FRM.dec=rnd(28,42);if(!ld||!lag.length)return;
  const w=lag[0],cap=Math.min(...lag.map(frmCap)),foes=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort').length,home=routeL-rs<140,esc=escorts.length>0;
  let p=rstate==='out'?.72:.22;p-=Math.min(.4,foes*.07);if(esc)p+=.15;if(home)p+=.2;if(cap<.75)p-=.35;if(fuel<.25)p-=.2;if(lag.length>1)p+=.12;if(w.fd>330)p-=.15;if(FRM.pt<1)p+=.25;if(!w.isPlayer)p+=obLead(w)+udLag();
  const L=ld.isPlayer?'Pilot':ld.name;
  if(Math.random()<clamp(p,.03,.95)){const nw=Math.max(cap-.012,.79);if(FRM.pt>nw){FRM.pt=nw;if(rstate==='out'&&AL>4300)FRM.s=w.sink>0?Math.min(2.5,w.sink):0;
      if(!FRM.said.slow){FRM.said.slow=1;tlAdd(`Group slows down for ${w.isPlayer?'us':w.name}`);
        radio(ld===w?`${L}: ${w.isPlayer?'We are the slow one. The others stay with us.':'I am losing power. Stay with me, all of you.'}`:w.isPlayer?`${L}: Stay with us. We are slowing down for you.`:ld.isPlayer?'Pilot: Throttling back for our cripple. We all go home together.':`${L}: Throttling back. We all go home together.`);}}}
  else if(ld!==w&&!w.left){FRM.pt=rstate==='bomb'?FRM.pt:Math.min(1,frmCap(ld));FRM.s=0;FRM.said.slow=0;if(w.fd>150){w.left=1;tlAdd(w.isPlayer?'The group leaves us behind':`${w.name} is left behind`);
      radio(w.isPlayer?`${L}: We cannot slow down. Good luck. Stay low.`:ld.isPlayer?'Pilot: I cannot slow the whole group for one ship. Good luck to them.':`${L}: We cannot slow down. Good luck. Stay low.`);}}}
/* kapal yang tertinggal melintasi kapal lain: kekal 15 m di atas atau di bawah sampai lepas, supaya sayap tak bertindih.
   Arah (T.avs) dikunci selama bertindih, jadi kapal yang sedang turun tak menyeberang aras kapal lain di tengah jalan. */
function frmAvoid(dt){const A=[P,...wingmen,...sqShips].filter(T=>T.isPlayer||(T.ok&&T.state==='form'&&!T.jn&&!T.jo));
  for(const T of A){if(T.isPlayer)continue;let hi=-1e9,lo=1e9,n=0;const p=T.m.position,av=T.avo||0,y0=p.y-av;for(const o of A){if(o===T)continue;const q=o.m.position;if(Math.abs(p.x-q.x)>37||Math.abs(p.z-q.z)>58||Math.abs(p.y-q.y)>19)continue;
      if(!o.isPlayer&&((T.fd||0)<(o.fd||0)||((T.fd||0)===(o.fd||0)&&T.m.id<o.m.id)))continue;n++;hi=Math.max(hi,q.y);lo=Math.min(lo,q.y);}
    let w=0;if(n){if(!T.avs)T.avs=p.y>=(hi+lo)/2?1:-1;w=T.avs>0?Math.max(0,hi+15-y0):Math.min(0,lo-15-y0);w=clamp(w,-60,60);}else T.avs=0;
    const d=clamp((w-av)*Math.min(1,dt*(n?1.1:.25)),-8*dt,8*dt);if(Math.abs(d)<1e-5)continue;T.avo=av+d;if(T.sq)p.y+=d;else T.base.y+=d;}}
function frmStep(dt){
  FRM.on=state==='play'&&(rstate==='in'||rstate==='out'||rstate==='bomb'||rstate==='finish')&&NET.role!=='client';if(state!=='play'){FRM.me=null;return;}
  if(!FRM.on)return;frmSlide(dt);frmAvoid(dt);FRM.p+=(FRM.pt-FRM.p)*Math.min(1,dt*.18);
  if(FRM.s>0&&AL<4300)FRM.s=0;
  frmOut();if(rstate==='in'||rstate==='out'){frmClose(dt);frmDecide(dt);}
  if(SG.on&&!SG.sep&&!SG.div&&!SG.bailSaid&&P.fd<60&&Math.abs(P.fy)<60){SG.on=false;SG.t=0;P.left=0;tlAdd('Back in formation');radio('Pilot: We are back in the box. Thank you, lead.');}}
