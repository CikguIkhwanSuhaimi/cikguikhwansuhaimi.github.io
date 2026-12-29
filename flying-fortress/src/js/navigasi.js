/* ---------- NAVIGASI SEBENAR: Ray (B-17), Karl (He 111) ----------
   Ramalan angin tidak pernah tepat, jadi kapal betul-betul hanyut dari laluan (NV.off, unit peta ke kanan). Zon flak, lapangan musuh dan bahan api ikut kedudukan sebenar itu.
   Navigator ambil bearing dua stesen radio (nada paling senyap = arah stesen), garis bersilang = kedudukan, kemudian beri haluan. Tersalah ukur = kapal ikut salah. */
const NV={off:0,c:0,wx:0,wy:0,lg:0,sf:0,oe:0,de:0,nf:0,due:false,dt:0,on:false,st:0,A:null,B:null,a:[0,0],P:null,F:null,h:0,hd:0,wr:0,fx:null,dg:false,strict:false,dn:0,n:0,msg:'',P1:null,wp:null,tn:1};
const NVK0=DE?5:6,NVK1=DE?0:5;   /* pengganti bila navigator cedera parah: Frank di carta (US), Willi dengan bearing radio (DE) */
let NVK=NVK0,NVN=DE?'Karl':'Ray';
const NVS=(TDW?[['BENGHAZI',20.07,32.12],['MALTA',14.5,35.9],['CAIRO',31.2,30.05],['ATHENS',23.7,38.0],['BARI',16.87,41.12],['SOFIA',23.32,42.7],['BUCHAREST',26.1,44.43]]:LBR?[['MOROTAI',128.32,2.05],['NOEMFOOR',134.87,-1.02],['MENADO',124.84,1.49],['DAVAO',125.61,7.07],['BALIKPAPAN',116.83,-1.27],['SANDAKAN',118.12,5.84],['JESSELTON',116.07,5.98]]:JV?[['SOERABAJA',112.75,-7.25],['BATAVIA',106.83,-6.17],['PALEMBANG',104.75,-2.98],['SINGAPORE',103.80,1.35],['BANDJERMASIN',114.60,-3.32],['MAKASSAR',119.42,-5.14],['MEDAN',98.67,3.58]]:DE?[['CALAIS',1.86,50.95],['RADIO PARIS',2.35,48.85],['CHERBOURG',-1.62,49.64],['DROITWICH',-2.1,52.3],['HILVERSUM',5.17,52.22],['BREST',-4.49,48.39]]:
  [['CROMER',1.3,52.93],['CALAIS',1.86,50.95],['HILVERSUM',5.17,52.22],['RADIO PARIS',2.35,48.85],['RENNES',-1.68,48.1],['BREMEN',8.8,53.08],['HAMBURG',9.99,53.55],['LANGENBERG',7.13,51.35],['FRANKFURT',8.68,50.11],['LEIPZIG',12.37,51.34],['MUNICH',11.58,48.14],['BERLIN',13.4,52.52]]);
const nvLeg=s=>{let i=1;while(i<4&&s>rcum[i])i++;return i;},nvDeg=r=>((Math.round(r*57.29578)%360)+360)%360,nv3=d=>String(d%360).padStart(3,'0');
function nvAt(o){const q=routeAt(rs),v=o===undefined?NV.off:o;q.x+=q.hy*v;q.y-=q.hx*v;return q;}
/* anggaran navigator: kedudukan terakhir + hanyutan yang dia sangka */
function nvEst(){return nvAt(clamp(NV.oe+(NV.c+NV.de)*(rs-NV.sf),-60,60));}
function nvReset(){const s=()=>(Math.random()+Math.random()+Math.random()-1.5)*.13;Object.assign(NV,{off:0,c:0,wx:s(),wy:s(),lg:1,sf:0,oe:0,de:0,nf:rnd(26,40),due:false,dt:0,wr:0,fx:[],n:0,dn:0});if(NV.on)nvOff();}
const nvLead=()=>SG.sep||!!(mis&&mis.pos==='lead'&&mis.slot==='lead')||TRN.on;
/* gerak sepanjang laluan sejauh d unit; pulang jarak hadapan yang betul-betul diperoleh */
function nvMove(d){if(TRN.on)return d;const i=nvLeg(rs);if(i!==NV.lg){const a=routeAt(Math.max(0,rcum[i-1]-.01)),b=routeAt(rcum[i-1]+.01),rx=a.hy,ry=-a.hx,al=(rx*b.hx+ry*b.hy)*NV.off;NV.off*=rx*b.hy-ry*b.hx;NV.oe=NV.off;NV.sf=rs;NV.de=0;NV.c=0;NV.lg=i;d+=clamp(al,0,12);}
  const q=routeAt(rs),dr=NV.wx*q.hy-NV.wy*q.hx,end=rstate==='in'?sT:routeL,left=end-rs;let c=NV.c;
  if(NV.n&&c!==-NV.de){const e=NV.oe+(c+NV.de)*(rs-NV.sf);if(Math.abs(e)<.4||e*NV.oe<0){NV.oe=e;NV.sf=rs;c=NV.c=-NV.de;}}   /* pada anggarannya sudah kembali ke garisan: luruskan haluan */
  /* dekat sasaran dan pangkalan: nampak tanda di bawah, betulkan dengan mata */
  if(left<24)c=clamp(-NV.off/Math.max(left*.5,2.5),-1.2,1.2)-dr;const t=dr+c,k=1/Math.hypot(1,t);NV.off+=t*k*d;NV.wr=Math.max(NV.wr,Math.abs(NV.off));
  if(left<9&&Math.abs(NV.off)>2){NV.off-=Math.sign(NV.off)*Math.min(Math.abs(NV.off),d*.7);return 0;}   /* tersasar: kena berpusing cari sasaran dahulu, masa dan minyak habis */
  return d*k;}
/* pembetulan daripada satu kedudukan: hanyutan dikira daripada beza dua kedudukan */
function nvFix(o,rel){const ds=rs-NV.sf;if(ds>6)NV.de=clamp((o-NV.oe)/ds-NV.c,-.2,.2);else if(NV.n===0&&rs>8)NV.de=clamp(o/rs,-.2,.2);const c0=NV.c;NV.oe=o;NV.sf=rs;NV.n++;const left=Math.max(14,Math.min(rcum[nvLeg(rs)]-rs,34));NV.c=clamp(rel===undefined?clamp(-o/left,-.35,.35)-NV.de:rel-NV.de,-.6,.6);NV.nf=rs+rnd(34,50);NV.due=false;NV.dt=0;srbTurn(NV.c-c0);}
function nvAI(q){const c=crw(NVK),sk=nvLead()?Math.min(1,(c&&c.sk?c.sk.lead:.6)*(c&&c.hurt?.7:1)+trS('nav')):.72,bad=weather==='fog'||weather==='over'||weather==='night'?1.5:1,sd=(.8+3.4*(1-sk))*bad*(q||1)*(nvLead()&&NVK!==NVK0?1.8:1);nvFix(NV.off+(Math.random()+Math.random()+Math.random()-1.5)*1.7*sd);}
/* ---- pilih dua stesen yang garisnya bersilang elok ---- */
function nvPair(P){const L=(curTh==='fic'?AFS.map(a=>[a.nm.toUpperCase(),a.x,a.y]):NVS.map(s=>[s[0],GLX(s[1]),GLY(s[2])])).map(s=>({n:s[0],x:s[1],y:s[2],b:Math.atan2(s[1]-P.x,s[2]-P.y),d:Math.hypot(s[1]-P.x,s[2]-P.y)})).filter(s=>s.d>12);let b=null,bs=-9;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const v=Math.abs(Math.sin(L[i].b-L[j].b))*1.5-(L[i].d+L[j].d)/260+rnd(0,.12);if(v>bs){bs=v;b=[L[i],L[j]];}}return b;}
/* siapa memegang carta sekarang */
function nvWho(){const a=crw(NVK0),b=crw(NVK1),k=a&&a.dead&&b&&!b.dead&&!(b.ox>0)?NVK1:NVK0;if(k===NVK)return;if(NV.on)nvOff();NVK=k;NVN=k===NVK0?(DE?'Karl':'Ray'):DE?'Willi':'Frank';if(state!=='play'||k===NVK0||TRN.on)return;const n=a.name;NV.nf=Math.max(NV.nf,rs+14);NV.due=false;
  setTimeout(()=>{if(state==='play')radio(DE?'Willi: Karl cannot work. I will take bearings on my set.':'Frank: Ray cannot work. I will take over his chart.');},5200);setTimeout(()=>{if(state==='play'&&nvLead())radio('Pilot: Do your best. Just get us home.');},9400);tlAdd(NVN+' took over from '+n);}
/* ---- buka, langkah, tutup ---- */
const nvView=()=>RUT.on&&RUT.k===NVK&&!RUT.tk&&!(RUT.gun&&(rutNear()||NV.on&&NV.gt>1.5))&&!ext;
const nvCan=()=>state==='play'&&!(RB.C&&RB.C.st==='pick')&&NET.role!=='client'&&(rstate==='in'||rstate==='out')&&nvView()&&!stnOn()&&!BS.on&&!BS.wait&&!rutBomb()&&rutOk()&&!SG.jump&&!(HELP&&HELP.go&&HELP.k===NVK);
function nvOpen(){if(!nvCan())return;NV.on=true;NV.P=nvAt();const p=nvPair(NV.P);NV.A=p[0];NV.B=p[1];NV.a=p.map(s=>s.b+(Math.random()<.5?-1:1)*rnd(.5,1.1));NV.F=null;NV.P1=null;NV.hd=0;NV.ns=((weather==='fog'||weather==='night'||weather==='over'?1:.35)+(NVK!==NVK0?1.6:crw(NVK).hurt?.9:0))*rnd(-1,1)*.017;NV.rs0=rs;NV.bad='';
  const i=nvLeg(rs);NV.wp={x:rpts[i].x,y:rpts[i].y,n:i===2?'TARGET':i===4?'HOME':'TURN'};{const q=routeAt(rs),e=nvEst();NV.E={x:e.x,y:e.y};NV.h=Math.atan2(q.hx,q.hy);NV.lh=NV.h;}document.body.classList.add('rgo','nvo');nvStage(1);sfxClunk(.3);}
function nvOff(){if(!NV.on)return;NV.on=false;document.body.classList.remove('rgo','nvo');nvHush();if(RUT.on)RUT.lt=1e4;}
function nvStage(s){NV.st=s;$('nvD').style.display=s<3?'':'none';$('nvgo').textContent=s<3?'MARK':s===3?'GIVE TO PILOT':'DONE';if(NV.on&&RUT.on)rutTask(nvTask(),RUT);nvTxt();nvSize();requestAnimationFrame(nvSize);}
function nvTxt(){const s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;},S=NV.st;s('nvn',S===1?'STATION 1 · '+NV.A.n:S===2?'STATION 2 · '+NV.B.n:S===3?'NEW HEADING':'ON THE CHART');
  s('nvi',gpTx(NV.bad||(S<3?'Turn until the tone fades away, then tap MARK.':S===3?'You are where the lines cross. Drag the arrow to the '+(NV.wp.n==='TARGET'?'target':NV.wp.n==='HOME'?'home field':'next turn')+'.':NV.msg)));}
const nvKm=u=>{const k=Math.abs(u)*KMU;return DE?Math.round(k)+' km':Math.round(k*.621)+(Math.round(k*.621)===1?' mile':' miles');};
function nvGo(){if(!NV.on)return;NV.bad='';const S=NV.st;
  if(S<3){const s=S===1?NV.A:NV.B,e=Math.abs(nvHalf(NV.a[S-1]-s.b));if(NV.strict&&e>.055){NV.bad='The tone is still loud. Keep turning until it fades.';nvTxt();sfxClunk(.2);return;}sfxClunk(.45);
    if(S===2){const a=NV.a[0],b=NV.a[1],x=Math.sin(a-b);if(Math.abs(x)<.12){NV.bad='Those lines never cross. Take the bearing again.';nvTxt();return;}const dx=NV.B.x-NV.A.x,dy=NV.B.y-NV.A.y,t=(dx*Math.cos(b)-dy*Math.sin(b))/x;NV.F={x:NV.A.x+Math.sin(a)*t,y:NV.A.y+Math.cos(a)*t};}
    nvStage(S+1);return;}
  if(S===3){const q=routeAt(NV.rs0),F=NV.F,o=(F.x-q.x)*q.hy-(F.y-q.y)*q.hx,rel=angD(NV.h,Math.atan2(q.hx,q.hy)),want=Math.atan2(NV.wp.x-F.x,NV.wp.y-F.y);NV.er=Math.hypot(F.x-NV.P.x,F.y-NV.P.y);NV.eh=Math.abs(angD(NV.h,want));if(NV.strict&&NV.eh>.12){NV.bad='Not quite. Point the arrow at the ring.';nvTxt();sfxClunk(.2);return;}
    const tr=(NV.P.x-q.x)*q.hy-(NV.P.y-q.y)*q.hx,sd=Math.abs(tr)*KMU<3?'We were on course.':'We were '+nvKm(tr)+(tr>0?' right':' left')+' of course.';NV.msg=(NV.er*KMU<3?'Perfect fix. ':'Your fix was '+nvKm(NV.er)+' out. ')+sd;NV.P1=NV.P;NV.dn++;NV.fx.push(NV.er*KMU);
    if(!TRN.on){if(nvLead()){nvFix(o+(NV.off-tr),clamp(Math.tan(clamp(rel,-1,1)),-.6,.6));radio(NVN+': New heading for you, skipper.');{const c1=NV.c0||0;setTimeout(()=>{if(state==='play')radio(EV.t<EV.dur&&EV.amp>.05?(EV.dir>0?'Pilot: Coming left to the new heading.':'Pilot: Coming right to the new heading.'):'Pilot: That is the heading we have. Good to know.');},2600);}tlAdd('New heading from the navigator');}
      else{const big=Math.abs(tr)*KMU>7&&Math.abs(o-tr)*KMU<9;nvAI(big?.35:1);radio(big?'Pilot: Lead checked it. He says you are right. We are turning back on course.':'Pilot: Lead says we are close enough. Good work anyway.');if(big)tlAdd('Navigator corrected the lead');}}
    nvStage(4);return;}
  nvOff();}
const nvHalf=a=>{let d=angD(a,0);if(d>Math.PI/2)d-=Math.PI;if(d<-Math.PI/2)d+=Math.PI;return d;};   /* garis sama kalau songsang 180 darjah */
function nvStep(dt){nvWho();const b=$('nvbtn'),v=nvCan()?'block':'none';if(b.style.display!==v)b.style.display=v;b.classList.toggle('sig',NV.due);
  if(state!=='play'){if(NV.on)nvOff();return;}
  if(NET.role!=='client'&&!TRN.on&&(rstate==='in'||rstate==='out')){const end=rstate==='in'?sT:routeL;if(!NV.due&&rs>=NV.nf&&end-rs>30){NV.due=true;NV.dt=0;}
    if(NV.due&&!NV.on){const G=hdBrain(NVK);if(!(G&&G.gun&&rutNear())&&!pilAI(NVK)&&!(RUT.tk&&RUT.k===NVK))NV.dt+=dt;const c=crw(NVK);if(NV.dt>16||end-rs<24){if(c&&!c.dead||!nvLead())nvAI();else{NV.due=false;NV.nf=rs+40;}}}}
  NV.gt=NV.on&&RUT.gun?(NV.gt||0)+dt:0;if(!NV.on)return;if(!nvView()||rutBomb()||rstate!=='in'&&rstate!=='out'){nvOff();if(RUT.gun)show(NVN.toUpperCase()+' IS ON HIS GUN');return;}
  tcCap(.12);if(NV.st<3){const s=NV.st===1?NV.A:NV.B;NV.tn=Math.pow(Math.abs(Math.sin(NV.a[NV.st-1]-s.b-NV.ns)),.55);}nvSound();nvDraw();if((NV.fr=(NV.fr||0)+1)%15===1)nvSize();}
/* tangan navigator: tombol gelung radio semasa mencari, pensel semasa melukis */
function nvTask(){const T=RUTA.find(a=>a.k===NVK).T,f=w=>{for(const t of T)for(const v of t[2])if(v[2]===w)return[t,v];return null;},k=NVK===0?f('knob'):DE?null:NV.st<3?f('knob')||f('plot')||f('point')||f('hold'):f('plot')||f('point')||f('knob')||f('hold');
  if(!k){const t=T.find(t=>/map|chart|course/i.test(t[1]))||T[0];return[t[0],'Working on the map',[[t[2][0][0],600,...t[2][0].slice(2)]],''];}return[k[0][0],NV.st<3?'Turning the radio compass':'Working on the chart',[[k[1][0],600,...k[1].slice(2)]],''];}
/* ---- lukis carta ---- */
function nvCv(cv){const r=Math.min(3,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W)return null;if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r);}const g=cv.getContext('2d');g.setTransform(r,0,0,r,0,0);return[g,W,H];}
function nvFit(W,H){const p=NV.st<3?[NV.E,NV.wp,NV.A,NV.B]:[NV.F,NV.wp,NV.P1||NV.F],m=NV.st<3?26:30;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const q of p){a=Math.min(a,q.x);b=Math.max(b,q.x);c=Math.min(c,q.y);d=Math.max(d,q.y);}const k=Math.min((W-m*2)/Math.max(16,b-a),(H-m*2)/Math.max(12,d-c)),x=(a+b)/2,y=(c+d)/2;NV.vw={k,x,y,W,H};return[u=>(u-x)*k+W/2,v=>H/2-(v-y)*k];}
function nvDraw(){const C=nvCv($('nvmap'));if(!C)return;const[g,W,H]=C,[X,Y]=nvFit(W,H),S=NV.st;g.fillStyle='#b9c8c6';g.fillRect(0,0,W,H);g.lineJoin='round';
  LAND.forEach(p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.closePath();g.fillStyle='#e8dfbf';g.fill();g.strokeStyle='#8a7a55';g.lineWidth=1.2;g.stroke();});
  g.strokeStyle='rgba(60,80,95,.16)';g.lineWidth=1;const u=25;for(let x=Math.floor((NV.vw.x-W/2/NV.vw.k)/u)*u;X(x)<W;x+=u){g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke();}for(let y=Math.floor((NV.vw.y-H/2/NV.vw.k)/u)*u;Y(y)>0;y+=u){g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke();}
  AFS.forEach(a=>{const x=X(a.x),y=Y(a.y);if(x<0||y<0||x>W||y>H)return;g.strokeStyle='rgba(176,40,30,.6)';g.lineWidth=1.3;g.beginPath();g.arc(x,y,4,0,7);g.moveTo(x-6,y);g.lineTo(x+6,y);g.stroke();});
  g.setLineDash([7,5]);g.strokeStyle='rgba(30,70,150,.8)';g.lineWidth=2;g.beginPath();rpts.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y)));g.stroke();g.setLineDash([]);
  const tx=(t,x,y,c)=>{g.font='700 13px HUD,sans-serif';const w=g.measureText(t).width,q=clamp(x-w/2,5,W-w-5),z=clamp(y,15,H-6);g.fillStyle='rgba(240,232,205,.88)';g.fillRect(q-3,z-12,w+6,16);g.fillStyle=c;g.textAlign='left';g.fillText(t,q,z);};
  const ln=(s,a,on)=>{const d=900;g.strokeStyle=on?'#c03a1c':'#2a2620';g.lineWidth=on?2.4:1.8;g.beginPath();g.moveTo(X(s.x-Math.sin(a)*d),Y(s.y-Math.cos(a)*d));g.lineTo(X(s.x+Math.sin(a)*d),Y(s.y+Math.cos(a)*d));g.stroke();};
  if(S>=1)ln(NV.A,NV.a[0],S===1);if(S>=2)ln(NV.B,NV.a[1],S===2);
  if(S<3){for(const[s,i]of[[NV.A,1],[NV.B,2]]){const x=X(s.x),y=Y(s.y),on=S===i;g.fillStyle=on?'#c03a1c':'#2a2620';g.beginPath();g.moveTo(x,y-7);g.lineTo(x+6,y+5);g.lineTo(x-6,y+5);g.fill();tx(s.n,x,y+(y>H-30?-11:19),on?'#a02a10':'#2a2620');}
    const x=X(NV.E.x),y=Y(NV.E.y),r=clamp((3+(NV.rs0-NV.sf)*.07)*NV.vw.k,9,70);g.strokeStyle='rgba(30,70,150,.75)';g.lineWidth=1.6;g.setLineDash([3,4]);g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.setLineDash([]);}
  const wx=X(NV.wp.x),wy=Y(NV.wp.y);g.strokeStyle='#b0241c';g.lineWidth=2.6;g.beginPath();g.arc(wx,wy,9,0,7);g.stroke();if(S>=3)tx(NV.wp.n,wx,wy+(wy>H-34?-15:26),'#8a1c16');
  if(S>=3){const x=X(NV.F.x),y=Y(NV.F.y),h=NV.h,l=Math.max(60,Math.hypot(wx-x,wy-y)-14),ex=x+Math.sin(h)*l,ey=y-Math.cos(h)*l;g.strokeStyle='#1d5a2c';g.fillStyle='#1d5a2c';g.lineWidth=3.4;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();g.beginPath();g.moveTo(ex+Math.sin(h)*11,ey-Math.cos(h)*11);g.lineTo(ex+Math.cos(h)*7,ey+Math.sin(h)*7);g.lineTo(ex-Math.cos(h)*7,ey-Math.sin(h)*7);g.fill();
    g.fillStyle='#2a2620';g.beginPath();g.arc(x,y,5,0,7);g.fill();if(S===3)tx('HEADING '+nv3(nvDeg(h))+'°',x,y+(y>H/2?-14:26),'#1d5a2c');
    if(NV.P1&&S===4){const px=X(NV.P1.x),py=Y(NV.P1.y);g.strokeStyle='#1f58b0';g.lineWidth=2.4;g.beginPath();g.arc(px,py,9,0,7);g.stroke();tx('YOU WERE HERE',px,py+(py>H-34?-15:26),'#1f58b0');}}
  if(S<3){const D=nvCv($('nvdial'));if(D){const[c,w,h]=D,a=NV.a[S-1]*57.29578,k=5.2,bg=c.createLinearGradient(0,0,w,0);bg.addColorStop(0,'#0c0e09');bg.addColorStop(.5,'#3a3216');bg.addColorStop(1,'#0c0e09');c.fillStyle=bg;c.fillRect(0,0,w,h);c.textAlign='center';c.font='700 14px HUD,sans-serif';
      for(let f=Math.ceil(a-w/2/k);f<a+w/2/k;f++){if(f%2)continue;const x=w/2+(f-a)*k,m=f%10===0,al=1-Math.abs(x-w/2)/(w/2)*.8;c.fillStyle=`rgba(243,236,216,${al})`;c.fillRect(x-.75,h-(m?24:12),1.5,m?24:12);if(m)c.fillText(nv3(((f%360)+360)%360),x,20);}c.fillStyle='#ffc24a';c.fillRect(w/2-1.25,6,2.5,h-6);}
    const t=nv3(nvDeg(NV.a[S-1]))+'°';if($('nvf').textContent!==t)$('nvf').textContent=t;$('nvm').firstChild.style.width=(100*Math.max(.02,NV.tn*(.96+.04*Math.random()))).toFixed(0)+'%';}}
/* nada stesen: kuat bila gelung tersasar, hilang bila tepat */
function nvSound(){if(!AC||muted||AC.state!=='running')return;if(!NV.au){const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1300;f.Q.value=.6;const a=AC.createGain();a.gain.value=0;n.connect(f).connect(a).connect(MXB.s);n.start();const o=AC.createOscillator();o.frequency.value=520;const b=AC.createGain();b.gain.value=0;o.connect(b).connect(MXB.s);o.start();NV.au={n,o,a,b,f};}
  const A=NV.au,t=AC.currentTime,on=NV.st<3;A.a.gain.setTargetAtTime(on?.022:0,t,.05);A.b.gain.setTargetAtTime(on?.1*NV.tn*NV.tn:0,t,.04);A.o.frequency.setTargetAtTime(NV.st===2?610:520,t,.05);}
function nvHush(){const A=NV.au;if(!A)return;NV.au=null;for(const q of[A.n,A.o])try{q.stop();q.disconnect();}catch(e){}for(const q of[A.a,A.b,A.f])q.disconnect();}
function nvSize(){document.documentElement.style.setProperty('--rgh',$('nvui').offsetHeight+'px');}
$('nvbtn').addEventListener('click',nvOpen);$('nvx').addEventListener('click',nvOff);$('nvgo').addEventListener('click',nvGo);
{const drag=(c,dn,mv)=>{let id=null,x=0;c.addEventListener('pointerdown',e=>{id=e.pointerId;x=e.clientX;try{c.setPointerCapture(id);}catch(_){}e.preventDefault();dn&&dn(e);});c.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;mv(e,e.clientX-x);x=e.clientX;});for(const v of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(v,()=>{id=null;});};
  drag($('nvdial'),null,(e,d)=>{if(NV.st<3){NV.a[NV.st-1]-=d*(Math.abs(d)>6?.0062:.0030);NV.bad&&(NV.bad='',nvTxt());}});
  const pt=e=>{if(NV.st!==3||!NV.vw)return;const r=$('nvmap').getBoundingClientRect(),w=NV.vw,x=(e.clientX-r.left-w.W/2)/w.k+w.x,y=(w.H/2-(e.clientY-r.top))/w.k+w.y;if(Math.hypot(x-NV.F.x,y-NV.F.y)*w.k>14){NV.h=Math.atan2(x-NV.F.x,y-NV.F.y);if(NV.bad){NV.bad='';nvTxt();}}};drag($('nvmap'),pt,pt);}
addEventListener('resize',()=>NV.on&&nvSize());

/* ---------- KAD KERJA: beritahu pemain ada sesuatu berlaku pada kru lain, tekan sekali terus ke mata dia ---------- */
const JB={k:-1,i:'',t:0,n:{},cd:0,go:0};
function jbFind(){if(!UT.on){if(RB.need&&RB.S&&RB.S.st)return['ant',RGK,'REEL IN THE ANTENNA'];if(HB.on)return['hb',RGK,'LIVE BOMB IN THE BAY'];if(MC.on)return['bcn',RGK,'TWO HOME SIGNALS'];if(RB.C&&RB.C.st==='pick')return['fld',NVK,'HOME IS CLOSED · FIND A FIELD'];}if(CDF.due&&!CDF.on)return['cd',RGK,'FIRE THE FLARES'];if(RG.j&&!RG.on)return RG.j.k==='sos'?['rgs',RGK,'SEND THEIR POSITION']:['rg',RGK,'SIGNAL COMING IN'];if(!JU.on){const q=(JU.is||[]).find(q=>q[4]<10&&q[3]);if(q)return['eg'+q[0],EGK,q[3]];}if(NV.due&&!NV.on)return['nv',NVK,'POSITION CHECK'];for(const o of RIP)if(!o.kb&&o.at&&o.at.length&&!o.seen)return['rip'+o.id,o.at[0][0],'HOLE IN THE SKIN · LOOK OUT'];const nm=k=>CREW[k]&&CREW[k].name;
  if(OV.nw&&!OV.on&&obSee(OV.nw[0]))return['ob'+obKey(OV.nw[0],OV.nw[1]),obBest(OV.nw[0]),OV.nw[1]==='down'?'SHIP GOING DOWN':'SHIP IN TROUBLE'];if(HELP&&HELP.t>=0&&HELP.k!==undefined&&nm(HELP.v))return['help'+HELP.v,HELP.k,'HELPING '+nm(HELP.v).toUpperCase()];if(GJ.on)return['gj',1,'HIS GUN IS STUCK'];if(!DE&&BB.cr)return['cr',BB.cr.k,'CRANKING THE BALL TURRET'];if(BT.run)return['bt',BT.run.k,'RUNNING AMMUNITION'];return null;}
function jbStep(dt){const e=$('jobc');if(JB.go>0){JB.go-=dt;if(JB.o==='cd'&&cdCan()){JB.go=0;cdOpen();}else if((JB.o==='rg'||JB.o==='rgs')&&rgCan()){JB.go=0;rgOpen();}else if(JB.o==='nv'&&nvCan()){JB.go=0;nvOpen();}else if(JB.o&&JB.o.slice(0,2)==='eg'&&juCan()){JB.go=0;juOpen();}else if(JB.o&&JB.o.slice(0,2)==='ob'&&obCan()){JB.go=0;obOpen();}else if(JB.o&&JB.o.slice(0,3)==='rip'&&loCan()){JB.go=0;loOpen();}}
  let f=null;if(state==='play'&&NET.role!=='client'&&!TRN.on&&!ext&&!RUT.tk&&!RG.on&&!NV.on&&!JU.on&&!MD.on&&!OV.on&&!CDF.on&&!BS.on&&!BS.wait&&!BC.on&&!rutBomb()&&!rutNear()&&!paused&&!firing&&!(mt<4)){f=jbFind();if(f&&(RUT.on&&RUT.k===f[1]||RUTA.findIndex(a=>a.k===f[1])<0||crw(f[1]).dead))f=null;}
  if(f&&f[0]!==JB.i){if((JB.n[f[0]]||0)>=(f[0]==='rg'||f[0]==='nv'||f[0]==='rgs'?9:2))f=null;else{JB.i=f[0];JB.k=f[1];JB.t=0;JB.n[f[0]]=(JB.n[f[0]]||0)+1;e.innerHTML=`<b>${crw(f[1]).name.toUpperCase()}</b><span>${f[2]}</span>`;}}
  if(!f){JB.i='';}else{JB.t+=dt;if(JB.t>18)f=null;}const v=f?'block':'none';if(e.style.display!==v)e.style.display=v;
  if(f&&!bsLs()){let y=0;if(TC.v){const q=$('hctx');y=q.offsetTop+q.offsetHeight+8;}for(const i of['rgbtn','nvbtn','egbtn','mdbtn','obbtn','cdbtn','lobtn']){const q=$(i);if(q.style.display==='block')y=Math.max(y,q.offsetTop+q.offsetHeight+8);}const t=y&&(RUT.on||TC.v)?y+'px':'';if(e.style.top!==t)e.style.top=t;}else if(e.style.top)e.style.top='';}
$('jobc').addEventListener('click',()=>{const i=RUTA.findIndex(a=>a.k===JB.k);if(i<0||!rutOk())return;JB.o=JB.i;JB.go=3;sfxClunk(.3);if(RUT.on&&RUT.k===JB.k)return;rutStart(i);});
