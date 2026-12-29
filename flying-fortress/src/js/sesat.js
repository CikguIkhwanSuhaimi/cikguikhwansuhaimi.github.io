/* ---------- KAPAL SESAT: tumpang formasi lain, dan escort teman kapal rosak ----------
   sqShips[12..17] (q=2) tidur sehingga diperlukan:
   'grp'  = formasi lain dari aliran pengebom memintas dari belakang bila kita keseorangan. Ketua mereka putuskan perlahan atau tidak.
   'solo' = kapal sesat menyelam dari belakang untuk masuk slot kosong formasi kita.
   Semua ialah kapal penuh skuad.js (gunner, kerosakan, sasaran). */
const VG={k:'',z:0,p:1,in:false,dec:false,t:0,gx:0,solos:0,sT:40,n:0,hd:0};
function vgReset(){Object.assign(VG,{k:'',z:0,p:1,in:false,dec:false,t:rnd(5,12),gx:0,solos:0,sT:DE?rnd(3,24):rnd(20,50),n:0,hd:0});}
const vgShips=()=>sqShips.filter(f=>f.q>=2&&f.state==='form'),vgSoloF=()=>sqShips[12].q===3&&sqShips[12].state==='form'?sqShips[12]:null;   /* q=2 formasi lain (13..17), q=3 kapal sesat (12) */
function vgWake(f,i){initComp(f);f.st.fill(0);f.q=2;f.sl=i;f.state='form';f.ok=true;f.gone=false;f.fd=0;f.mv=null;f.t=0;f.dy=0;f.said=1;f.avo=f.avs=0;f.brk=null;f.jo=null;f.ox=f.oz=f.oh=0;f.vel.set(0,0,0);f.m.rotation.set(0,0,0);f.name='the other formation';sqGeo(f);f.m.visible=true;if(!f.m.parent)scene.add(f.m);}
function vgPut(f,x,y,z){f.bx=x;f.bz=z;f.m.position.set(x,y,z);f.oy=y;f.base.x=x;f.base.z=z;}
function vgClear(){sqShips.forEach(f=>{if(f.q===2&&f.state==='form'){f.state='gone';f.ok=false;scene.remove(f.m);}});VG.k='';VG.in=false;VG.dec=false;}
function vgGroup(){VG.k='grp';VG.n=3+(Math.random()*3|0);VG.z=rnd(2900,3500);VG.gx=(Math.random()<.5?-1:1)*rnd(90,240);const gy=rnd(40,150);VG.p=1.7;VG.in=VG.dec=false;VG.hd=0;const me=SQSLOT[VG.n];
  for(let i=0;i<VG.n;i++){const f=sqShips[13+i],s=SQSLOT[i];vgWake(f,i);f.v=99;vgPut(f,s[0]-me[0]+VG.gx,s[1]-me[1]+gy,s[2]-me[2]+VG.z);if(Math.random()<.25){f.hull=rnd(55,85);f.wl=rnd(60,100);recomputeHp(f);}}}
/* slot belakang yang benar-benar kosong (jangan sekali-kali slot kapal lain atau kita) */
function vgFree(){const M=frmMem(),o=new Set(M.map(T=>T.sl));o.add(P.sl);let n=M.length;while(o.has(n))n++;return n;}
function vgSolo(){VG.solos++;const f=sqShips[12],n=Math.min(5,vgFree()),s=SQSLOT[n],me=SQSLOT[P.sl];vgWake(f,n);f.q=3;f.in=false;f.fd=rnd(3000,3500);f.ox=(Math.random()<.5?-1:1)*rnd(60,260);f.oh=rnd(90,220);f.v=110;
  vgPut(f,s[0]-me[0]+f.ox,s[1]-me[1]+f.oh,s[2]-me[2]+f.fd);if(Math.random()<.5){f.hull=rnd(50,85);f.tail=rnd(55,100);const i=DE?(Math.random()<.5?0:2):Math.random()*4|0;f.e[i]=rnd(35,64);recomputeHp(f);}f.dec=false;}
/* laju dan kedudukan kapal q=2 (dipanggil dari sqStep) */
function vgShip(f,dt,cp,work){
  if(f.q===3){const far=f.fd>1900,p=FRM.p+clamp(f.fd/90,-.05,f.oh>4?.27:.05);f.v+=(90*(far?1.7:Math.min(cp+(work===4?.28:.14),p))-f.v)*Math.min(1,dt*(far?1:.35));f.fd+=(90*FRM.p-f.v)*dt;f.bz+=(P.v-f.v)*dt;f.sink=FRM.s;
    if(f.fd<1500){const r=dt/Math.max(10,f.fd/16),a=Math.min(1,r*1.6);f.bx-=f.ox*a;f.ox*=1-a;f.m.position.y-=f.oh*a;f.oh*=1-a;}return;}
  const p=VG.p+clamp(f.fd/250,-.03,.05);f.v+=(90*(VG.z>2000?p:Math.min(cp+(work===4?.25:.12),p))-f.v)*Math.min(1,dt*(VG.z>2000?1:.35));f.fd+=(90*VG.p-f.v)*dt;f.bz+=(P.v-f.v)*dt;
  /* paras: turun atau naik ke slot sebenar di sebelah kita, maks 7 m/s */
  if(VG.z<2100){const y=SQSLOT[f.sl][1]-SQSLOT[Math.min(5,VG.n)][1]+(VG.in?0:VG.dec?60:22),er=f.m.position.y-y;f.sink=(VG.dec&&!VG.in?0:(P.sink||0))+clamp(er/14,-2.5,7);}else f.sink=0;}
function vgStep(dt){
  if(JV&&!LBR)return;if(NET.role==='client'||!FRM.on)return;const S=sqShips.filter(f=>f.q===2&&f.state==='form'),so=vgSoloF(),fly=rstate==='in'||rstate==='out',left=(routeL-rs)*KMU,wx=weather==='fog'?.35:weather==='night'?.25:weather==='over'?.7:1;
  if(VG.k&&!S.length){VG.k='';VG.in=false;}
  if(so){const f=so;if(!f.dec&&f.fd<900&&f.fd>0){f.dec=true;radio('Pilot: A lost ship is closing in from behind. Make room, he is flying with us.');tlAdd('A lost ship joins our formation');}
    if(f.dec&&!f.in&&f.fd<18){f.in=true;radio('Pilot: He is in the slot. Welcome aboard.');}
    if(f.fd<60&&!f.mv&&!FRM.me){const n=vgFree();if(n!==f.sl&&n<6)sqMoveTo(f,n);}
    if(SG.on&&SG.sep){f.bz-=46*dt;if(f.bz<-6000){f.state='gone';f.ok=false;scene.remove(f.m);}}}
  if(!VG.k){
    if(!fly)return;
    if(SG.on&&!SG.div&&SG.cloudT<=0){VG.t-=dt;if(VG.t<=0){VG.t=rnd(16,26)*tcW();if(left>240&&Math.random()<.8*wx)vgGroup();}}
    else if(!SG.on&&!so&&VG.solos<1){VG.sT-=dt;if(VG.sT<=0){VG.sT=rnd(30,45);if(left>240&&frmMem().length<6&&Math.random()<(stats.lost||SQ.lost?.22:.09)*wx)vgSolo();}}
    return;}
  /* formasi lain */
  VG.z+=(P.v-90*VG.p)*dt;
  if(VG.z<1500||VG.dec){const tx=VG.in||!VG.dec?0:VG.gx>=0?70:-70,ax=clamp(tx-VG.gx,-6*dt,6*dt);VG.gx+=ax;S.forEach(f=>{f.bx+=ax;});}
  if(!VG.hd&&VG.z<1900){VG.hd=1;radio('Walt: Bombers behind us, and they are friendly! A whole formation!');setTimeout(()=>{if(state==='play'&&VG.k==='grp')radio('Pilot: Formation coming up behind us. I will try to tuck in under them.');},4500);}
  if(!VG.dec){VG.p=VG.z>2000?1.7:VG.z>900?1.24:Math.max(P.v/90+.06,1.24-.26*(1-VG.z/900));
    if(VG.z<320){VG.dec=true;const foes=fighters.filter(f=>f.state==='fly').length,pj=(P.v>=79?.85:P.v>=71?.6:.12)-foes*.04+(rstate==='out'?.08:-.05);
      if(!SG.on||SG.div)VG.in=false;else VG.in=Math.random()<clamp(pj,.05,.95);
      radio(VG.in?'Pilot: They are slowing down for us. We have company again.':'Pilot: They cannot wait for us. There they go.');tlAdd(VG.in?'Joined another formation':'Another formation passes us');}}
  else if(VG.in){VG.p+=(clamp(P.v/90+clamp(VG.z/500,-.08,.08),.74,1.08)-VG.p)*Math.min(1,dt*.6);
    if(P.v<65||VG.z<-420){VG.in=false;radio('Pilot: We are losing them. Too slow again.');tlAdd('Fell behind the other formation');}
    else if(!SG.on||SG.div)VG.in=false;}
  else{VG.p+=(1.1-VG.p)*Math.min(1,dt*.3);if(VG.z<-4200){vgClear();VG.t=rnd(40,70)*tcW();}}}
/* ---- escort teman kapal tercicir: seorang turun mengelilingi kapal itu selagi minyak cukup ---- */
const EG={cool:8,c:new V3(),gc:new V3(),far:false};
const egLag=T=>T.isPlayer?(SG.on&&!SG.div&&!VG.in)||(T.fd||0)>160:T.ok&&T.state==='form'&&(T.fd||0)>160&&!(T.q>=2);
function egStep(dt){
  if(NET.role==='client'||state!=='play')return;EG.cool-=dt;
  /* bila kita tercicir, escort lain kekal dengan formasi, bukan dengan kita */
  EG.far=false;if(SG.on&&!VG.in){let n=0;EG.gc.set(0,0,0);for(const w of wingmen)if(w.ok&&w.state==='form'&&!w.sep){EG.gc.add(w.m.position);n++;}if(n){EG.gc.multiplyScalar(1/n);EG.far=true;}}
  for(const e of escorts){if(!e.gd)continue;e.gT-=dt;const T=e.gd,d=T.m.position.length();
    if(e.state!=='fly'||!T.ok||T.state!=='form'||!egLag(T)||d>2300||e.gT<=0){if(e.state==='fly'&&T.ok&&e.gT<=0)radio('Mustang: My fuel is low. He is on his own now.');e.gd=null;e.tgt=null;EG.cool=rnd(25,40)*tcW();}}
  if(EG.cool>0||!escorts.length||!(rstate==='in'||rstate==='out')||escorts.some(e=>e.gd))return;
  const q=nvAt();if(Math.hypot(q.x-BASE.x,q.y-BASE.y)>escRange()*.94)return;
  const C=fleet.concat(sqShips).filter(T=>egLag(T)&&T.m.position.length()<1700);if(!C.length)return;
  EG.cool=rnd(18,30)*tcW();const foes=fighters.filter(f=>f.state==='fly'&&f.mode==='approach').length;if(Math.random()>.8-foes*.05)return;
  const T=C.find(x=>x.isPlayer)||C.sort((a,b)=>a.hp-b.hp)[0],L=escorts.filter(e=>e.state==='fly'&&!e.leak&&!e.tgt),e=L[L.length-1];if(!e)return;
  e.gd=T;e.gT=rnd(65,120);radio(T.isPlayer?'Mustang: Big friend, we see you. One of us is staying with you.':'Mustang: I have your cripple. Staying with him.');tlAdd(T.isPlayer?'An escort stays with us':'An escort covers a straggler');}
/* pusat rondaan setiap escort */
const egC=e=>e.gd?e.gd.m.position:EG.far?EG.gc:EG.c;
/* ---- nasib kapal skuadron lain selepas hilang dari pandangan ---- */
function sqFate(f){const w=f.e.filter(v=>v>0).length*(DE?2:1)/(DE?2:1),k=DE?(w>=4?.9:.5):w>=4?.93:w===3?.82:w===2?.5:.12,near=rstate==='finish'||rs>routeL*.85,r=Math.random();
  const h=clamp(k*(rstate==='in'?.75:1)+(near?.25:0)-(f.hp<40?.15:0),.05,.97);if(r<h)SQ.late++;else if(r<h+(1-h)*.45)SQ.sea++;else SQ.strag++;}
/* tamat perjalanan: kapal yang masih jauh tertinggal ada nasib sendiri */
function sqSettle(){if(NET.role==='client')return;for(const f of sqShips)if(f.q<2&&f.state==='form'&&f.ok&&f.fd>350){f.ok=false;f.gone=true;f.state='gone';sqFate(f);}}
function sqNews(){if(SG.sep)return;const L=[];if(SQ.late)L.push(Math.random()<.65?'Control: A straggler from the other squadrons just landed. Shot up, but home.':'Control: One of the missing ships made an emergency landing near the coast. The crew is safe.');
  if(SQ.sea)L.push('Control: One of the missing ships is down in the sea. The rescue boat is on its way.');
  L.forEach((t,i)=>setTimeout(()=>{if(state==='landing'||state==='end'){radio(t);}},9000+i*9000));}
