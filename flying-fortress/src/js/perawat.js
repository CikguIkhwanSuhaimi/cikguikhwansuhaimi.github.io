/* ---------- PERAWAT: bukan jawatan tetap. Sesiapa yang paling dekat pergi menolong; kalau pemain sedang di mata dia, pemain yang buat ----------
   Luka: tekan sampai darah berhenti, balut keliling, ikat dengan ketegangan yang betul. Oksigen: sambung hos, buka injap.
   c.bl = darah yang tinggal (1 = penuh), c.bq = mutu balutan. Kedua-duanya menentukan berapa lama dia di hospital. */
const mdQ=c=>c.bl===undefined?1:c.bl;
const mdAt=()=>!!(HELP&&HELP.go&&RUT.on&&RUT.k===HELP.k&&!RUT.tk&&!ext&&RUT.cur===HELP.T&&Math.abs(RUT.to-RUT.s)<.06);
const mdCan=()=>state==='play'&&NET.role!=='client'&&!stnOn()&&!BS.on&&!rutBomb()&&rutOk()&&!SG.jump&&mdAt();
/* helper komputer menunggu sekejap bila pemain ada di situ dan boleh ambil alih */
const mdHold=()=>MD.on||mdCan()&&(MD.w||0)<5;
function mdOpen(){if(!mdCan())return;const H=HELP;Object.assign(MD,{on:true,H,ph:0,f:1,cx:0,cy:0,tx:0,ty:0,dn:false,an:null,tu:0,q:[],ls:0,pu:0,pd:0,hx:-.72,hy:.55,hg:false,va:0,t:0,mg:''});document.body.classList.add('rgo','mdo');mdTxt();mdSize();requestAnimationFrame(mdSize);sfxClunk(.3);}
function mdOff(){if(!MD.on)return;MD.on=false;MD.w=5;document.body.classList.remove('rgo','mdo');MD.dn=false;}
function mdTxt(){const s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;},H=MD.H,n=CREW[H.v].name.toUpperCase(),P=MD.ph;
  s('mdn',H.w?['STOP THE BLEEDING','BANDAGE','TIE IT OFF'][P]:['PLUG IN HIS HOSE','OPEN THE VALVE'][P]);s('mds',n);
  s('mdi',gpTx(MD.mg||(H.w?['Hold your finger on the wound. The ship moves, so stay on it.','Circle around his arm to wrap it. Not too fast, or it comes loose.','Drag right to pull the knot, let go in the green.'][P]:['Drag the hose to the socket under his mask.','Turn the valve around twice.'][P])));}
/* kedudukan luka bergerak ikut goncangan kapal */
function mdWound(t){return[Math.sin(t*.9)*.10+Math.sin(t*2.3)*.05+(MD.sx||0),Math.sin(t*1.3+1)*.12+(MD.sy||0)];}
function mdStep(dt){const b=$('mdbtn'),can=mdCan(),v=can?'block':'none';if(b.style.display!==v)b.style.display=v;MD.w=can?(MD.w||0)+dt:MD.on?0:HELP?MD.w:0;
  /* darah: semua yang luka dan belum dibalut */
  if(state==='play'&&NET.role!=='client')for(const c of CREW){if(!c.hurt){c.bl=1;c.bq=undefined;continue;}if(!c.bd)c.bl=Math.max(.12,mdQ(c)-(c.hurt===2?.011:.005)*dt*(MD.on&&MD.H.w&&CREW[MD.H.v]===c?MD.f:1));}
  if(!MD.on)return;if(state!=='play'||HELP!==MD.H||!mdAt()&&!(HELP===MD.H&&RUT.on&&RUT.k===HELP.k)||rutBomb()){mdOff();return;}
  ff=Math.min(ff,.12);MD.t+=dt;const H=MD.H,c=CREW[H.v];H.age=Math.min(H.age,40);
  MD.sx=(MD.sx||0)*Math.exp(-dt*3)+rnd(-1,1)*shake*.12;MD.sy=(MD.sy||0)*Math.exp(-dt*3)+rnd(-1,1)*shake*.12;
  if(GP.on)mdPad(dt);
  if(H.w){
    if(MD.ph===0){const w=mdWound(MD.t),on=MD.dn&&Math.hypot(MD.cx-w[0],MD.cy-w[1])<.26;MD.ok=on;MD.f=clamp(MD.f+(on?-.30:.16)*dt,0,1);if(MD.f<=0){MD.ph=1;MD.dn=false;MD.an=null;MD.tu=0;MD.ls=0;sfxClunk(.3);mdTxt();mdSize();}}
    else if(MD.ph===2&&!MD.dn&&MD.pu>.12){const p=MD.pu;if(p<.52)mdMsg('Too loose. Pull harder.');else if(p>.80)mdMsg('Too tight. His hand goes numb. Again.');else{const e=1-Math.abs(p-.66)/.14*.35;c.bq=clamp((.55+.45*(1-MD.ls))*e,.2,1);mdDone(true);return;}MD.pu=0;MD.ba=(MD.ba||0)+1;}
  }else{c.ox=Math.max(c.ox,2);if(MD.ph===0){if(!MD.dn&&Math.hypot(MD.hx-.55,MD.hy+.10)<.16){MD.hx=.55;MD.hy=-.10;MD.ph=1;MD.an=null;MD.tu=0;sfxClunk(.5);mdTxt();mdSize();}}else if(MD.tu>=2){mdDone(true);return;}}
  if(MD.mt>0&&(MD.mt-=dt)<=0){MD.mg='';mdTxt();}mdDraw();if((MD.fr=(MD.fr||0)+1)%15===1)mdSize();}
function mdMsg(m){MD.mg=m;MD.mt=3;mdTxt();sfxClunk(.2);}
function mdDone(ok){const H=MD.H;mdOff();MD.n=(MD.n||0)+1;MD.last={w:!!H.w,q:H.w?CREW[H.v].bq:1,t:MD.t,ba:MD.ba||0,bl:mdQ(CREW[H.v])};MD.ba=0;sfxClunk(.5);hdEnd(ok);}
/* jari: sentuhan pada kanvas (-1..1) */
function mdPt(e,k){const r=$('mdc').getBoundingClientRect(),s=Math.min(r.width,r.height)/2;mdMove((e.clientX-r.left-r.width/2)/s,(e.clientY-r.top-r.height/2)/s,k);}
function mdMove(x,y,k){const H=MD.H,ox=MD.cx;MD.cx=x;MD.cy=y;if(k===0){MD.an=Math.atan2(y,x);MD.x0=x;if(!H.w&&MD.ph===0)MD.hg=Math.hypot(x-MD.hx,y-MD.hy)<.42;return;}
  if(H.w&&MD.ph===1||!H.w&&MD.ph===1){if(Math.hypot(x,y)<.16)return;mdTurn(Math.atan2(y,x));}
  else if(H.w&&MD.ph===2)MD.pu=clamp((x-MD.x0)/1.25,0,1);else if(!H.w&&MD.ph===0&&MD.hg){MD.hx=clamp(x,-1.2,1.2);MD.hy=clamp(y,-.9,.9);}}
function mdTurn(a){if(MD.an===null){MD.an=a;MD.ta=MD.t;return;}const d=angD(a,MD.an);MD.an=a;if(Math.abs(d)>1.2)return;const n=performance.now(),v=Math.abs(d)/Math.max(.008,(n-(MD.tn||n-16))/1000);MD.tn=n;MD.sd=Math.sign(d)||MD.sd;MD.tu+=Math.abs(d)/6.2832;
  if(MD.H.w){if(v>17)MD.ls=Math.min(1,MD.ls+Math.abs(d)*.045);if(MD.tu>=4){MD.ph=2;MD.dn=false;MD.pu=0;sfxClunk(.3);mdTxt();mdSize();}}}
/* controller: stick kanan jadi tangan */
function mdPad(dt){const H=MD.H,L=Math.hypot(GP.sx,GP.sy);if(H.w&&MD.ph===0){MD.cx=clamp(MD.cx+GP.sx*1.8*dt+GP.lx*.7*dt,-1,1);MD.cy=clamp(MD.cy+GP.sy*1.8*dt+GP.ly*.7*dt,-1,1);if(L>.05||GP.ma)MD.pdv=1;if(MD.pdv)MD.dn=!!GP.ma;}
  else if(MD.ph===1){if(L>.45)mdTurn(Math.atan2(GP.sy,GP.sx));else MD.an=null;}
  else if(H.w){if(GP.sx>.03){MD.dn=true;MD.pdv=1;MD.pu=clamp(MD.pu+GP.sx*.75*dt,0,1);}else if(MD.pdv&&GP.ma){MD.dn=false;MD.pdv=0;}}
  else{if(L>.03||Math.hypot(GP.lx,GP.ly)>.03){MD.dn=true;MD.pdv=1;MD.hx=clamp(MD.hx+(GP.sx*1.5+GP.lx*.6)*dt,-1.2,1.2);MD.hy=clamp(MD.hy+(GP.sy*1.5+GP.ly*.6)*dt,-.9,.9);}else if(MD.pdv){MD.dn=false;MD.pdv=0;}}}
/* ---- lukisan ---- */
function mdDraw(){const C=nvCv($('mdc'));if(!C)return;const[g,W,H]=C,s=Math.min(W,H)/2,X=x=>W/2+x*s,Y=y=>H/2+y*s,A=MD.H;g.clearRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
  const ring=(x,y,r,k,c)=>{g.strokeStyle='rgba(243,236,216,.18)';g.lineWidth=5;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle=c;g.beginPath();g.arc(x,y,r,-1.5708,-1.5708+6.2832*clamp(k,0,1));g.stroke();};
  if(A.w){const cl=DE?'#6d7468':'#7b5636',cd=DE?'#525a4f':'#5d3f27',o=MD.ph===0?mdWound(MD.t):[0,0];g.save();g.translate(o[0]*s,o[1]*s);
    /* lengan baju mendatar, tangan di kanan */
    g.fillStyle=cl;g.beginPath();g.moveTo(-20-W/2,Y(-.46));g.bezierCurveTo(X(-.6),Y(-.52),X(.2),Y(-.42),X(1.0),Y(-.30));g.lineTo(X(1.0),Y(.30));g.bezierCurveTo(X(.2),Y(.44),X(-.6),Y(.52),-20-W/2,Y(.46));g.fill();
    g.strokeStyle=cd;g.lineWidth=2;for(const x of[-1.15,-.72,.62]){g.beginPath();g.moveTo(X(x),Y(-.44));g.quadraticCurveTo(X(x+.12),Y(0),X(x),Y(.44));g.stroke();}
    g.fillStyle=cd;g.beginPath();g.roundRect(X(.95),Y(-.33),s*.16,s*.66,4);g.fill();g.fillStyle='#c79a76';g.beginPath();g.roundRect(X(1.10),Y(-.25),s*.62,s*.50,s*.2);g.fill();g.strokeStyle='#a47a59';g.lineWidth=1.5;for(const y of[-.10,.02,.14]){g.beginPath();g.moveTo(X(1.42),Y(y));g.lineTo(X(1.70),Y(y));g.stroke();}
    g.fillStyle='#6e1712';g.beginPath();g.ellipse(X(0),Y(0),s*(.17+.10*(1-mdQ(CREW[A.v]))),s*.13,0,0,7);g.fill();g.fillStyle='#4a0f0c';g.beginPath();g.ellipse(X(0),Y(0),s*.09,s*.035,.2,0,7);g.fill();
    if(MD.ph>=1){const n=MD.ph===1?MD.tu:4;for(let i=0;i<Math.ceil(n*2);i++){const k=clamp(n*2-i,0,1),x=-.30+i*.075;g.fillStyle=i%2?'#efe6d0':'#e2d7bd';g.beginPath();g.moveTo(X(x),Y(-.43));g.lineTo(X(x+.12),Y(-.43));g.lineTo(X(x+.16),Y(-.43+.86*k));g.lineTo(X(x+.04),Y(-.43+.86*k));g.fill();}}
    g.restore();
    if(MD.ph===0){const w=mdWound(MD.t);ring(X(w[0]),Y(w[1]),s*.34,1-MD.f,MD.ok?'#8fd06a':'#ffc24a');if(MD.dn||GP.on){g.fillStyle='rgba(243,236,216,.35)';g.beginPath();g.arc(X(MD.cx),Y(MD.cy),s*.15,0,7);g.fill();}}
    else if(MD.ph===1){ring(X(0),Y(0),s*.80,MD.tu/4,MD.ls>.4?'#ff8a5a':'#ffc24a');const a=MD.an===null?MD.t*2.2:MD.an;g.fillStyle='#efe6d0';g.beginPath();g.arc(X(Math.cos(a)*.80),Y(Math.sin(a)*.80),s*.11,0,7);g.fill();g.strokeStyle='#b9ab88';g.lineWidth=2;g.stroke();}
    else{const x=X(-1),w=s*2,y=Y(.72),h=14;g.fillStyle='rgba(12,14,10,.85)';g.beginPath();g.roundRect(x-3,y-3,w+6,h+6,9);g.fill();g.fillStyle='rgba(243,236,216,.16)';g.fillRect(x,y,w,h);g.fillStyle='#7fb35c';g.fillRect(x+w*.52,y,w*.28,h);g.fillStyle='#fff';g.fillRect(x+w*MD.pu-2,y-5,4,h+10);
      const p=MD.pu*.22;g.strokeStyle='#d8cba8';g.lineWidth=7;g.beginPath();g.moveTo(X(-.05),Y(-.05));g.quadraticCurveTo(X(-.25-p),Y(-.35),X(-.45-p),Y(-.62));g.moveTo(X(.05),Y(-.05));g.quadraticCurveTo(X(.25+p),Y(-.35),X(.45+p),Y(-.62));g.stroke();g.fillStyle='#efe6d0';g.beginPath();g.arc(X(0),Y(-.05),s*.09*(1.4-MD.pu*.6),0,7);g.fill();}
  }else{/* topeng, soket, hos dan injap */
    const f=MD.ph===1?clamp(MD.tu/2,0,1):0;g.fillStyle='#2f332b';g.beginPath();g.roundRect(X(.34),Y(-.86),s*.95,s*.62,s*.22);g.fill();g.fillStyle='#454b3f';g.beginPath();g.roundRect(X(.45),Y(-.76),s*.72,s*.34,s*.14);g.fill();g.fillStyle='#8a8f80';g.beginPath();g.arc(X(.55),Y(-.10),s*.15,0,7);g.fill();g.fillStyle='#14160f';g.beginPath();g.arc(X(.55),Y(-.10),s*.09,0,7);g.fill();g.fillStyle='#8a8f80';g.fillRect(X(.51),Y(-.30),s*.08,s*.12);
    g.strokeStyle='#5d6455';g.lineWidth=s*.13;g.beginPath();g.moveTo(-10,Y(.9));g.bezierCurveTo(X(-1.2),Y(.9),X(MD.hx-.5),Y(MD.hy+.6),X(MD.hx-.10),Y(MD.hy));g.stroke();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=2;g.setLineDash([3,6]);g.stroke();g.setLineDash([]);g.fillStyle='#c9b46a';g.beginPath();g.arc(X(MD.hx),Y(MD.hy),s*.10,0,7);g.fill();
    if(MD.ph===1){g.save();g.translate(X(-.55),Y(-.12));ring(0,0,s*.50,f,'#8fd06a');g.rotate(MD.an===null?MD.t*1.2:MD.an);g.strokeStyle='#c8362a';g.lineWidth=9;g.beginPath();g.arc(0,0,s*.33,0,7);g.stroke();for(let i=0;i<4;i++){g.rotate(1.5708);g.beginPath();g.moveTo(0,0);g.lineTo(s*.33,0);g.stroke();}g.restore();}
    else ring(X(.55),Y(-.10),s*.22+Math.sin(MD.t*5)*2,0,'#ffc24a');}}
function mdSize(){document.documentElement.style.setProperty('--rgh',$('mdui').offsetHeight+'px');}
$('mdbtn').addEventListener('click',mdOpen);$('mdx').addEventListener('click',mdOff);addEventListener('resize',()=>MD.on&&mdSize());
{const c=$('mdc');let id=null;c.addEventListener('pointerdown',e=>{if(!MD.on)return;id=e.pointerId;try{c.setPointerCapture(id);}catch(_){}e.preventDefault();MD.dn=true;mdPt(e,0);});c.addEventListener('pointermove',e=>{if(e.pointerId===id&&MD.on)mdPt(e,1);});for(const v of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(v,()=>{if(id===null)return;id=null;MD.dn=false;if(MD.ph===1)MD.an=null;});}
/* hospital: balutan elok dan cepat = pulang awal; lambat = lebih lama */
const mdOut=(g,n)=>{const q=g.bq===undefined?.6:g.bq,b=mdQ(g);return g.hurt===2?Math.max(1,n+(b<.5?1:0)-(q>.8&&b>.7?1:0)):q>.8&&b>.75?0:n;};
