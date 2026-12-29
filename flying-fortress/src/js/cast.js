/* ---------- Pelakon pangkalan: kawan berlepas dan mendarat bersama kita (bingkai airfield, dirawak setiap misi) ----------
   Takeoff: 1-3 kapal berlepas dahulu (selang ~30 s: satu sedang roll, satu sudah naik), selebihnya menunggu di
   tempat menunggu tepi landasan, taxi masuk landasan selepas kita, kemudian roll dan naik.
   Landing: kapal rosak tembak flare merah dan mendarat dahulu, yang lain ikut giliran dengan jarak ~15-18 s di laluan
   luncur yang sama; yang belum giliran berlegar dalam circuit di atas padang (bank). Selepas berhenti: belok ke taxiway. */
const CAST={on:false,L:[],t:0};const _kq=new THREE.Quaternion(),_kv=new THREE.Vector3(),_kx=new THREE.Vector3(1,0,0),_ky=new THREE.Vector3(0,1,0),_kq2=new THREE.Quaternion();
function castGear(w,on){let g=w.m.userData.castG;if(!g&&on&&AFX.gear){g=new THREE.Mesh(AFX.gear.geometry,AFX.gear.material);w.m.add(g);w.m.userData.castG=g;}if(g)g.visible=!!on;}
function castPut(w,x,y,z,yaw,att,bank){const m=w.m;if(m.parent!==airfield)airfield.add(m);
  _kq.setFromAxisAngle(_ky,yaw);_kq2.setFromAxisAngle(_kx,att);_kq.multiply(_kq2);if(bank){_kq2.setFromAxisAngle(new THREE.Vector3(0,0,1),bank);_kq.multiply(_kq2);}
  _kv.copy(WPIV);const off=_kv.clone().sub(_kv.clone().applyQuaternion(_kq));m.position.set(x+off.x,y+off.y,z+off.z);m.quaternion.copy(_kq);}
function castHome(){for(const w of wingmen){if(w.m.parent===airfield)scene.attach(w.m);w.m.rotation.set(0,0,0);castGear(w,false);w.cst=null;}CAST.on=false;CAST.L.length=0;}
function castDust(w,v){if(state!=='takeoff'&&state!=='landing')return;if(tkPh==='park'||tkPh==='taxi')return;if(v<8||Math.random()>v/60)return;const p=w.m.getWorldPosition(_kv);
  spawnPart('smoke',p.x+rnd(-4,4),p.y-2.6,p.z+rnd(2,8),rnd(-1,1),rnd(.3,1.4),rnd(1,3),DE?5:3.2,DE?10:6,DE?2.6:1.4,state==='takeoff'?tkV:landV);}
/* ---- takeoff: iring-iringan. Setiap kapal keluar dari hardstand sendiri, ikut jalan perimeter, beratur dengan jarak,
   berhenti di garisan tunggu, masuk landasan bila kapal depan sudah jauh, sedia sekejap, kemudian berlepas. Kita salah satu daripadanya. ---- */
const TK0=40;   /* titik mula roll: 40 m dari ambang */
const TQ={L:[],me:-1};
function tkPlan(){   /* pilih hardstand berturutan pada sebelah yang sama; kedudukan kita ikut slot elemen */
  TQ.L=[];TQ.me=-1;if(!AFX.slots||!AFX.slots.length||!AFX.crv)return null;
  const W=wingmen.filter(w=>w.ok).sort(()=>Math.random()-.5).sort((a,b)=>(a===wingmen[0]?1:0)-(b===wingmen[0]?1:0)),n=W.length,pos=mis&&mis.pos||'tail';
  let nA=Math.min(n,pos==='lead'?(Math.random()<.7?0:1):pos==='second'?1+(Math.random()<.5?1:0):2+(Math.random()<.4?1:0));
  const again=endless&&typeof endLeg==='number'&&endLeg>0&&AFX.slots[endSlotV],SD=again?(AFX.slots[endSlotV].x<0?-1:1):1;
  const C=AFX.crv,Lc=C.getLength(),uT=(()=>{let b=0,bd=1e9;for(let i=0;i<1920;i++){const p=C.getPointAt(i/1920);if(p.z>-20&&Math.abs(p.x)<bd){bd=Math.abs(p.x);b=i/1920;}}return b;})(),cd=[];
  AFX.slots.forEach((s,i)=>{if(s.x*SD<40)return;const u=s.u!==undefined?s.u:txRing(s.x,s.z);let d=uT-u;if(d>.5)d-=1;if(d<-.5)d+=1;if(Math.abs(d)*Lc<150)return;cd.push({i,u,d,r:Math.abs(d)*Lc});});
  cd.sort((a,b)=>a.r-b.r);if(!cd.length)return null;
  let st=0;if(again){const k=cd.findIndex(x=>x.i===endSlotV);if(k<0)return null;nA=Math.min(nA,k);st=k-nA;}
  const Q=cd.slice(st,st+n+1);nA=Math.min(nA,Q.length-1);
  TQ.L=Q.map((x,k)=>({si:x.i,w:k===nA?null:W.pop(),T:taxiOutPlan(x),s:0,v:0,st:'slot',t0:0,ht:rnd(3,6)}));TQ.me=nA;TQ.sp=W;
  /* masa mula: yang di depan bergerak dahulu, yang belakang ikut selepas kapal depan lalu */
  TQ.L.forEach((q,k)=>{q.t0=k<nA?1+k*rnd(3,6):k===nA?1e9:rnd(2,6);});
  return new Set(TQ.L.map(q=>q.si));}
function castTakeoff(){castHome();CAST.on=true;CAST.t=0;const L=[];
  TQ.L.forEach(q=>{if(!q.w)return;q.w.cst={ph:'taxi',q};q.w.cut=true;q.w.m.visible=true;castGear(q.w,true);L.push(q.w);});
  (TQ.L.length?TQ.sp:wingmen.filter(w=>w.ok)).forEach((w,k)=>{w.cst={ph:'air',x:rnd(-30,30),z:-1700-k*400,v:66,y:rnd(35,70),yaw:rnd(-.05,.05)};castGear(w,false);w.m.visible=true;L.push(w);});
  CAST.L=L;tkQStep(0);castTakeStep(0);}
/* jarak yang sudah digolek kapal q di landasan (untuk giliran seterusnya) */
function tkRun(q){if(!q)return 1e9;if(!q.w)return tkPh==='roll'||tkPh==='climb'||tkPh==='fade'?airfield.position.z-TK0:-1;const c=q.w.cst;return !c?1e9:c.ph==='roll'||c.ph==='air'?-TK0-c.z:-1;}
function tkQStep(dt){for(let k=0;k<TQ.L.length;k++){const q=TQ.L[k],pv=k?TQ.L[k-1]:null,T=q.T;if(q.st==='gone')continue;
    if(q.st==='slot'){if(CAST.t<q.t0)continue;
      if(q.w){if(q.w.cut){q.w.cut=false;q.te=CAST.t+rnd(6,9);}if(CAST.t<q.te)continue;}
      if(pv&&pv.st!=='gone'&&pv.st!=='line'&&(pv.st==='slot'||T.L-(pv.T.L-pv.s)<55))continue;q.st='taxi';}
    if(q.st==='taxi'){let D=T.L;const clr=tkRun(pv)>420;if(!clr)D=Math.min(D,T.hold);
      if(pv&&(pv.st==='taxi'||pv.st==='slot'))D=Math.min(D,T.L-(pv.T.L-pv.s)-(DE?42:50));if(q.s>T.hold)D=T.L;
      const lf=Math.max(0,D-q.s),a=T.curve.getTangentAt(Math.min(1,q.s/T.L)),b=T.curve.getTangentAt(Math.min(1,(q.s+13)/T.L)),bend=Math.acos(clamp(a.dot(b),-1,1));
      const vt=Math.min(TX.v-6.4*Math.min(1,bend/.75),Math.sqrt(2*1.1*lf));q.v=q.v<vt?Math.min(vt,q.v+1.1*dt):Math.max(vt,q.v-2.6*dt);
      q.s=Math.min(T.L,q.s+q.v*dt);if(lf<.25&&D===T.L){q.s=T.L;q.v=0;q.st='line';}}
    else if(q.st==='line'&&q.w){q.ht-=dt;if(q.ht<=0){q.st='gone';q.w.cst={ph:'roll',x:0,z:-TK0,v:0,y:0,yaw:0};}}}}
const tkMe=()=>TQ.L[TQ.me];
function tkPose(q){const T=q.T,u=Math.min(1,q.s/T.L);T.curve.getPointAt(u,_tp);T.curve.getTangentAt(u,_tt);return{x:_tp.x,z:_tp.z-WPIV.z,psi:Math.atan2(-_tt.x,-_tt.z),v:q.v};}   /* laluan = kedudukan RODA utama; kapal dipusing pada WPIV, jadi titik bingkai ialah roda - WPIV.z (dulu tersasar sampai 11 m dari jalan bila menghadap belakang) */
function castTakeStep(dt){if(!CAST.on)return;CAST.t+=dt;if(dt)tkQStep(dt);
  for(const w of CAST.L){let c=w.cst;if(!c)continue;
    if(c.ph==='taxi'){const p=tkPose(c.q);castPut(w,p.x,AGH(),p.z,p.psi,tkAtt(p.v),0);continue;}
    if(c.ph==='roll'){c.v=Math.min(72,c.v+2.9*dt);c.z-=c.v*dt;if(c.v>TK_ROT){c.y+=Math.min(9,(c.v-TK_ROT)*.55)*dt;if(c.y>8)castGear(w,false);}if(c.y>40)c.ph='air';castDust(w,c.v);}
    else if(c.ph==='air'){c.v=Math.min(78,c.v+1.2*dt);c.z-=c.v*dt;c.y+=4.2*dt;c.yaw+=(-.25-c.yaw)*dt*.05;}
    castPut(w,c.x,AGH()+c.y,c.z,c.yaw,c.ph==='air'?.07:tkAtt(c.v),c.ph==='air'?c.yaw*-.6:0);
    if(c.ph==='air'&&c.z<-airfield.position.z-4500)w.m.visible=false;}}
/* ---- landing: litar. Kapal pecah (peel-off) atas padang -> downwind -> pusing final -> final ---- */
const LC={R:450,v:66,vin:72,zb:-250,Yov:300,gb:6,tmin:4,Dp:0,peel:false,eMe:0};
let LCK=0;const LB={b:0},GROT={on:false,x0:0,z0:0,ox:0,oy:0,x:0,z:0};   // LCK = jam pendaratan, LB.b = condong kita (kiri +), GROT = ofset tekstur tanah ikut kedudukan
function ldProf(tau){   // laluan lurus akhir: z dalam bingkai airfield, ketinggian, laju
  const Z0=67*TA-280;
  if(tau<0)return{z:Z0-67*tau,y:101.6+(-tau)*3.3,v:67,ph:'app'};
  if(tau<TA)return{z:Z0-67*tau,y:101.6*Math.pow(1-tau/TA,1.35),v:67,ph:'app'};
  const u=tau-TA,us=Math.min(u,67/6),v=Math.max(0,67-6*u);return{z:-280-(67*us-3*us*us),y:0,v,ph:v>0?'roll':'stop',u};}
/* kedudukan kapal ikut masa relatif sentuh-turun u (saat, negatif = sebelum); e = lanjutan final (saat); sx,sy = ofset formasi sebelum pecah */
function lcShip(e,sx,sy,u){
  const R=LC.R,v=LC.v,D=Math.PI*R/v,Z0=67*TA-280,Zs=Z0+67*e,Dd=(Zs-LC.zb)/v,uE=-TA-e,u2=uE-D,u1e=u2-Dd,u1s=u1e-D,Bk=Math.atan(v*v/(9.8*R));
  if(u>=uE){const p=ldProf(TA+u);return{x:0,y:p.y,z:p.z,psi:0,bank:0,v:p.v,ph:p.ph,u:p.u,gear:true,sec:'fin'};}
  if(u>=u2){const f=(u-u2)/D,a=Math.PI*f,yE=101.6+3.3*e,yS=yE+28;
    return{x:-R-R*Math.cos(a),z:Zs+R*Math.sin(a),y:yS+(yE-yS)*f,psi:Math.PI+a,bank:Bk*Math.min(1,(u-u2)/2.5,(uE-u)/2.5),v,ph:'app',gear:true,sec:'t2'};}
  if(u>=u1e){const f=(u-u1e)/Dd,yD0=LC.Yov-15,yS=101.6+3.3*e+28;
    return{x:-2*R,z:LC.zb+v*(u-u1e),y:yD0+(yS-yD0)*f,psi:Math.PI,bank:0,v,ph:'app',gear:u>u2-6,sec:'dw'};}
  if(u>=u1s){const f=(u-u1s)/D,a=Math.PI*f,b=sstep(0,5,u-u1s);
    return{x:-R+R*Math.cos(a)+sx*(1-b),z:LC.zb-R*Math.sin(a),y:LC.Yov-15*f+sy*(1-b),psi:a,bank:Bk*Math.min(1,(u-u1s)/2.5,(u1e-u)/2.5),v,ph:'app',gear:false,sec:'t1'};}
  {const tb=u1s-u,by=LC.Yov+sy,L=LC.fly?(1-sstep(18,30,tb))*sstep(0,8,tb):0;
  return{x:sx,z:LC.zb+LC.vin*tb,y:by+(60-by)*L,psi:0,bank:0,v:LC.vin,ph:'app',gear:false,sec:'in',tb};}}
const lcMe=()=>lcShip(LC.eMe,0,0,LCK-(LC.Dp+TA));
function castLanding(){castHome();LCK=0;LC.fly=(P.hull>60&&!SG.sep&&P.e.every(v=>v>0)&&stats.lost===0&&(stats.kills>=3||Math.random()<.2));LC.flyMsg=0;LC.Dp=0;LC.peel=false;LC.eMe=0;GROT.on=false;LB.b=0;LC.txMe=null;LC.tsMe=0;LC.cut=0;LC.endT=0;
  const W=wingmen.filter(w=>w.ok&&!w.sep);if(!W.length){LC.slotMe=txAssign(1)[0];return;}CAST.on=true;CAST.t=0;
  const dmg=w=>w.hp<55||(w.e&&w.e.some(v=>v<=0))||(w.fire&&w.fire.some(Boolean));
  const meD=afDamaged();const bad=W.filter(dmg),good=W.filter(w=>!dmg(w)).sort(()=>Math.random()-.5);
  /* giliran mendarat: yang rosak dahulu (kecuali kita yang paling teruk), kemudian rawak; kita di tengah-tengah */
  const pos=mis&&mis.pos||'tail',myIdx=meD?0:Math.min(good.length,pos==='lead'?0:pos==='second'?1:Math.min(2,good.length));
  const seq=[...bad,...good.slice(0,myIdx),'ME',...good.slice(myIdx)];if(meD){seq.splice(seq.indexOf('ME'),1);seq.unshift('ME');}
  const me=seq.indexOf('ME'),gap=()=>DE?rnd(26,52):rnd(12,17),dd=[];let off=0;
  for(let i=me-1;i>=0;i--){off+=gap();dd[i]=off;}dd[me]=0;off=0;for(let i=me+1;i<seq.length;i++){off-=gap();dd[i]=off;}
  const items=seq.map((s,i)=>({w:s==='ME'?null:s,d:dd[i],me:s==='ME',bad:s!=='ME'&&dmg(s)}));
  const circ=items.filter(it=>!it.bad&&(!it.me||!meD));
  const D=Math.PI*LC.R/LC.v,Z0=67*TA-280,base=TA+2*D+(Z0-LC.zb)/LC.v;
  let Tb0=0,accT=0;circ.forEach((it,i)=>{it.Ttd=TA-it.d;if(i===0)Tb0=it.Ttd-base;accT+=i?(DE?LC.gb+rnd(1,5):LC.gb):0;it.Tb=Tb0+accT;it.e=Math.max(0,((it.Ttd-it.Tb)-base)/(1+67/LC.v));});
  const meC=circ.find(it=>it.me);
  if(meC){LC.peel=true;LC.Dp=LC.tmin-Tb0+(LC.fly?34:0);LC.eMe=meC.e;}
  const sxs=[26,-32,52,-58,38,-44];
  items.forEach((it,i)=>{if(it.me)return;const w=it.w;w.m.visible=true;
    if(it.bad||!circ.includes(it)){w.cst={mode:'fin',Ttd:LC.Dp+TA-it.d,fl:dmg(w)&&it.d>0?0:-1};castGear(w,true);w.cst.g=1;}
    else{w.cst={mode:'lc',Ttd:LC.Dp+it.Ttd,e:it.e,sx:sxs[i%6]*rnd(.8,1.2),sy:rnd(-12,12),g:0};castGear(w,false);}});
  const sl=txAssign(items.length);LC.endT=0;
  items.forEach((it,i)=>{if(it.me){LC.slotMe=sl[i];return;}const c=it.w.cst;c.si=sl[i];c.tx=taxiPlan(TX.zs,sl[i]);c.Tpk=c.Ttd+67/6+c.tx.Ttot;LC.endT=Math.max(LC.endT,c.Tpk);});
  CAST.L=items.filter(it=>!it.me).map(it=>it.w);}
function castLandStep(dt){if(!CAST.on)return;
  for(const w of CAST.L){const c=w.cst;if(!c)continue;const u=LCK-c.Ttd;
    const p=c.mode==='fin'?(q=>({...q,x:0,psi:0,bank:0,gear:true,sec:'fin'}))(ldProf(TA+u)):lcShip(c.e,c.sx,c.sy,u);
    let x=p.x,z=p.z,yaw=p.psi;
    if(c.g!==(p.gear?1:0)){c.g=p.gear?1:0;castGear(w,!!c.g);}
    let spd=p.v;if(p.ph==='stop'&&c.tx){const q=taxiPose(c.tx,u-67/6);x=q.x;z=q.z;yaw=q.psi;spd=q.v;}
    const att=p.ph==='app'?(p.sec==='fin'?.035:.02):tkAtt(p.ph==='stop'?spd:p.v);
    w.m.visible=z<9000;
    castPut(w,x,AGH()+p.y,z,yaw,att,p.bank);
    if(p.ph==='roll'){castDust(w,p.v);if(!c.td){c.td=1;for(let i=0;i<6;i++){const q=w.m.getWorldPosition(_kv);spawnPart('smoke',q.x+rnd(-5,5),q.y-2.6,q.z,rnd(-2,2),rnd(.5,2),0,5,11,1.6,landV);}}}
    if(c.Tpk&&!c.pk&&LCK>c.Tpk){c.pk=1;afCrewTo(c.si);w.cut=true;}
    if(c.Ttd&&!c.sv&&LCK>c.Ttd){c.sv=1;afServe(c.si);}
    if(c.fl===0&&p.ph==='app'&&p.z<Z0f()-200){c.fl=1;castFlare(w);}
    {const wn=(w.name||'').split(' ')[0];if(wn&&c.rc===undefined)c.rc=Math.random()<.8?0:9;
     if(c.rc===0&&u>-18&&u<-10){c.rc=1;radio(`Control: ${wn}, cleared to land.`);}
     else if(c.rc===1&&u>-9&&u<-2){c.rc=2;radio(`${wn}: ${['Turning final.','Gear down, three greens.','Short final, runway in sight.'][(Math.random()*3)|0]}`);}}}}
/* ---- taxi: dari tempat berhenti ke hardstand (laluan melengkung, fungsi masa sahaja) ---- */
const TX={v:11,a:2.5,zs:-280-(67*(67/6)-3*(67/6)*(67/6)),tail:7};
function txRing(x,z){const c=AFX.crv,f=u=>{const p=c.getPointAt(((u%1)+1)%1);return(p.x-x)*(p.x-x)+(p.z-z)*(p.z-z);};let bu=0,bd=1e12;for(let i=0;i<480;i++){const d=f(i/480);if(d<bd){bd=d;bu=i/480;}}
  for(let h=1/960;h>2e-6;h/=2)for(const g of[-h,h]){const d=f(bu+g);if(d<bd){bd=d;bu+=g;}}return((bu%1)+1)%1;}
/* titik perimeter yang betul-betul setentang jalan keluar landasan z=zt pada sebelah S */
function txExit(S,zt){const c=AFX.crv;let bu=0,bd=1e12;for(let i=0;i<1920;i++){const p=c.getPointAt(i/1920);if(p.x*S<0)continue;const d=Math.abs(p.z-zt);if(d<bd){bd=d;bu=i/1920;}}return bu;}
function taxiPlan(zs,si){
  const s=AFX.slots[si],S=s.x<0?-1:1,pts=[],V=(x,z)=>new THREE.Vector3(x,0,z);let zt=zs-32;if(DE&&AFX.xz)zt=AFX.xz.reduce((a,z)=>Math.abs(z-zt)<Math.abs(a-zt)?z:a,AFX.xz[0]);
  new THREE.CubicBezierCurve3(V(0,zs+WPIV.z),V(0,zs-18+WPIV.z),V(S*16,zt),V(S*34,zt)).getPoints(7).forEach(p=>pts.push(p));
  if(AFX.crv){
    const uj=txExit(S,zt),us=s.u!==undefined?s.u:txRing(s.x,s.z),jp=AFX.crv.getPointAt(uj);
    for(let x=S*94;Math.abs(x)<Math.abs(jp.x)-44;x+=S*60)pts.push(V(x,zt));
    let d=us-uj;if(d>.5)d-=1;if(d<-.5)d+=1;
    const n=Math.max(2,Math.ceil(Math.abs(d)*AFX.crv.getLength()/35));
    for(let i=0;i<=n;i++)pts.push(AFX.crv.getPointAt((((uj+d*i/n)%1)+1)%1).clone());
    const rp=pts[pts.length-1],nx=s.x-rp.x,nz=s.z-rp.z;
    for(const k of [.3,.62,1])pts.push(V(rp.x+nx*k,rp.z+nz*k));
  }else{
    pts.push(V(S*100,zt-1));new THREE.QuadraticBezierCurve3(pts[pts.length-1],V(s.x*.8,zt-3),V(s.x,s.z)).getPoints(18).slice(1).forEach(p=>pts.push(p));
  }
  const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal'),L=curve.getLength(),a=TX.a,vm=TX.v,ta=vm/a,sa=.5*a*ta*ta,Tc=Math.max(0,(L-2*sa)/vm),Tm=2*ta+Tc;
  const te=curve.getTangentAt(1),psA=Math.atan2(-te.x,-te.z);let dp=s.ry-psA;while(dp>Math.PI)dp-=2*Math.PI;while(dp<-Math.PI)dp+=2*Math.PI;
  return{curve,L,ta,sa,Tc,Tm,psA,dp,Ttot:Tm+TX.tail,si};}
const _tp=new THREE.Vector3(),_tt=new THREE.Vector3();
function taxiPose(T,ts){ts=Math.max(0,ts);const a=TX.a,vm=TX.v;let s,v;
  if(T.L<=2*T.sa){const h=Math.sqrt(T.L/a);if(ts<h){s=.5*a*ts*ts;v=a*ts;}else if(ts<2*h){s=T.L-.5*a*(2*h-ts)*(2*h-ts);v=a*(2*h-ts);}else{s=T.L;v=0;}}
  else if(ts<T.ta){s=.5*a*ts*ts;v=a*ts;}else if(ts<T.ta+T.Tc){s=T.sa+vm*(ts-T.ta);v=vm;}else if(ts<T.Tm){const r=T.Tm-ts;s=T.L-.5*a*r*r;v=a*r;}else{s=T.L;v=0;}
  const u=Math.min(1,s/T.L);T.curve.getPointAt(u,_tp);T.curve.getTangentAt(u,_tt);
  let psi=Math.atan2(-_tt.x,-_tt.z);
  if(ts>T.Tm){const k=sstep(0,TX.tail-1,ts-T.Tm);psi=T.psA+T.dp*k;}
  return{x:_tp.x,z:_tp.z-WPIV.z,psi,v,park:ts>=T.Ttot};}
/* hardstand kosong paling dekat tempat keluar landasan, ikut urutan mendarat */
function txAssign(n){const used=AFX.used||new Set();let free=AFX.slots.map((s,i)=>i).filter(i=>!used.has(i));if(free.length<n)free=AFX.slots.map((s,i)=>i);
  free.sort((a,b)=>Math.hypot(AFX.slots[a].x,AFX.slots[a].z-TX.zs-30)-Math.hypot(AFX.slots[b].x,AFX.slots[b].z-TX.zs-30));return free.slice(0,n);}
const Z0f=()=>67*TA-280;
function castFlare(w){const q=w.m.getWorldPosition(new THREE.Vector3());for(let k=0;k<2;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xff2a1a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));s.scale.set(5,5,1);airfield.add(s);s.position.copy(airfield.worldToLocal(q.clone().add(new THREE.Vector3(-1,2,-6))));AFX.flares.push({s,loc:1,v:new THREE.Vector3(rnd(-3,-1)-k*2,rnd(20,26),rnd(-6,-2)),t:0});}
}

function afCrewTo(si){const s=AFX.slots&&AFX.slots[si];if(!s||!AFX.wk||!AFX.wk.length)return;let n=0;const o=AFX.wk.map((w,i)=>[Math.hypot(w.x-s.x,w.z-s.z),i]).sort((a,b)=>a[0]-b[0]);for(const [,i] of o){if(n>=4)break;const w=AFX.wk[i];if(w.cr)continue;w.cr=1;w.wait=0;const a=n*1.57+.6;w.tx=s.x+Math.cos(a)*13;w.tz=s.z+Math.sin(a)*13;n++;}}

/* ---- taxi keluar: hardstand (hidung ke jalan) -> jalan perimeter -> hujung landasan -> garis tengah ---- */
function taxiOutPlan(x){const s=AFX.slots[x.i],S=s.x<0?-1:1,C=AFX.crv,Lc=C.getLength(),V=(a,b)=>new THREE.Vector3(a,0,b),at=u=>C.getPointAt(((u%1)+1)%1).setY(0),pts=[];
  const R=at(x.u),n=V(s.x-R.x,s.z-R.z),nl=n.length();n.normalize();const sg=x.d<0?-1:1,rc=24;
  pts.push(V(s.x,s.z));if(nl>rc+10)pts.push(R.clone().addScaledVector(n,(nl+rc)/2));
  const r1=at(x.u+sg*rc/Lc);new THREE.QuadraticBezierCurve3(R.clone().addScaledVector(n,rc),R,r1).getPoints(6).forEach(p=>pts.push(p));
  let last=r1;for(let k=rc+9;k<x.r;k+=9){const p=at(x.u+sg*k/Lc);if(Math.abs(p.x)<31)break;pts.push(p);last=p;}
  const zr=last.z;new THREE.CubicBezierCurve3(last,V(S*9,zr+(zr-pts[pts.length-3].z)*.6),V(0,zr-2),V(0,zr-36)).getPoints(9).slice(1).forEach(p=>pts.push(p));
  for(let z=zr-50;z>-TK0+WPIV.z+6;z-=14)pts.push(V(0,z));pts.push(V(0,-TK0+WPIV.z));
  const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal');curve.arcLengthDivisions=Math.max(200,pts.length*8);const L=curve.getLength();
  let hold=L;for(let u=1;u>0;u-=2/L){if(Math.abs(curve.getPointAt(u).x)>=(DE?40:52)){hold=u*L;break;}}
  return{curve,L,hold,si:x.i};}
