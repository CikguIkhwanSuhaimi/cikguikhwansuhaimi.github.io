/* ---------- CO-OP (hos berkuasa, rakan jadi gunner) ---------- */
const r1=v=>Math.round(v*10)/10,q2=v=>Math.round(v*100)/100;
const BUILD='2026.12.24-b';
const PEERMODE=()=>typeof Peer!=='undefined';

/* --- PeerJS: bilik tanpa sign-in (versi laman sendiri). Hos = bintang; presence dipantulkan kepada semua --- */
function peerJoin(role,code){
  return new Promise((resolve,reject)=>{
    const id='ffgunner-'+code.toLowerCase();let done=false;
    const merge=(d,patch)=>{for(const k in patch){if(patch[k]===null)delete d[k];else d[k]=patch[k];}};
    const R={name:code,cache:[],onPeers:()=>()=>{},emit:async()=>{},on:()=>()=>{},connected:()=>true,onConnection:()=>()=>{},presence:async()=>{},peers:()=>R.cache,leave:async()=>{}};
    const mk=(pid,pr)=>({peer:pid,isMe:false,sameTab:false,presence:pr,kind:'viewer',guest:false});
    const fail=e=>{if(!done){done=true;reject(e&&e.type?{code:e.type}:{code:'error'});}};
    if(role==='host'){
      const pe=new Peer(id);const conns=new Map(),PR={};
      pe.on('error',fail);
      pe.on('open',()=>{PR[id]={};done=true;resolve(R);
        setInterval(()=>{const L=Object.keys(PR).map(k=>[k,PR[k]]);R.cache=L.map(([k,v])=>Object.assign(mk(k,v),{isMe:k===id,sameTab:k===id}));
          const msg={l:L};conns.forEach(c=>{if(c.open)try{c.send(msg);}catch(e){}});},70);});
      pe.on('connection',c=>{conns.set(c.peer,c);PR[c.peer]=PR[c.peer]||{};
        c.on('data',d=>{if(d&&d.p)merge(PR[c.peer],d.p);});
        c.on('close',()=>{conns.delete(c.peer);delete PR[c.peer];});c.on('error',()=>{});});
      R.presence=async patch=>{merge(PR[id],patch);};
      R.leave=async()=>{try{pe.destroy();}catch(e){}};
    }else{
      const pe=new Peer();let me='';
      pe.on('error',fail);
      pe.on('open',pid=>{me=pid;const c=pe.connect(id);
        c.on('open',()=>{if(done)return;done=true;resolve(R);});
        c.on('data',d=>{if(d&&d.l)R.cache=d.l.map(([k,v])=>Object.assign(mk(k,v),{isMe:k===me,sameTab:k===me}));});
        c.on('close',()=>{R.cache=[];});c.on('error',()=>{});
        R.presence=async patch=>{if(c.open)try{c.send({p:patch});}catch(e){}};
        R.leave=async()=>{try{pe.destroy();}catch(e){}};});
      setTimeout(()=>fail({type:'no-room'}),9000);
    }
  });
}
async function netApi(){
  if(NET.api!==undefined)return NET.api;
  try{NET.api=(typeof claude!=='undefined'&&claude.use)?await claude.use('room'):null;}catch(e){NET.api=null;}
  return NET.api;
}
function netCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ';let s='';for(let i=0;i<4;i++)s+=A[(Math.random()*A.length)|0];return s;}
function netNick(v){v=String(v||'').replace(/[^A-Za-z0-9 ]/g,'').trim().slice(0,12);return v||('Gunner'+((Math.random()*90+10)|0));}
async function netOpen(role,code,nick){
  let api=null;if(!PEERMODE()||(typeof claude!=='undefined'&&claude.use))api=await netApi();
  if(!api&&!PEERMODE())return 'Co-op is not available here. Open the page from your claude.ai artifact link while signed in, or use the hosted website version.';
  try{if(api)NET.room=await api.join('ff-'+code.toLowerCase());else{
    let tries=0;for(;;){try{NET.room=await peerJoin(role,code);break;}catch(e){if(role==='host'&&e&&e.code==='unavailable-id'&&tries++<6){code=netCode();continue;}throw e;}}
  }}catch(e){return role==='client'?'Could not find that room. Check the code and try again.':'Could not open the room ('+(e&&e.code||'error')+').';}
  NET.role=role;NET.code=code;NET.nick=nick;NET.started=false;NET.sn=[];NET.lastQ=-1;NET.asg={};NET.rem={};NET.occ=new Set();NET.hostT=performance.now();NET.want=-1;NET.seat=role==='host'?0:-1;NET.rdy=false;NET.out=false;NET.sreq=-1;NET.rq=NET.an=null;NET.me='';LOB.h=null;LOB.sw=LOB.nt=LOB.res=null;LOB.kk={};LOB.cd=0;LOB.ntSeen=LOB.swSeen=0;
  netBar();return '';
}
function netClose(){
  try{if(NET.room){NET.room.presence({h:null,c:null});NET.room.leave();}}catch(e){}
  netClearProxies();NET.role=null;NET.room=null;NET.started=false;NET.asg={};NET.rem={};NET.occ=new Set();lobBar({});
}
function netBar(){}
function netFx(k,x,y,z,a){if(NET.role!=='host')return;NET.fxq.push([++NET.fxSeq,k,r1(x),r1(y),r1(z),q2(a||0)]);if(NET.fxq.length>8)NET.fxq.shift();}
function netTurretFree(k,peer){if(k===cur&&NET.role==='host')return false;for(const p in NET.asg)if(p!==peer&&NET.asg[p]===k)return false;return true;}
function netTakenBy(k){for(const p in NET.asg)if(NET.asg[p]===k)return NET.rem[p]&&NET.rem[p].n||'a gunner';return null;}
/* --- hos --- */
function packE(o,fl){const m=o.m,p=m.position,q=m.quaternion;return [o.nid,r1(p.x),r1(p.y),r1(p.z),q2(q.x),q2(q.y),q2(q.z),q2(q.w),fl];}
function netScore(){
  const L=[];const nm=k=>{if(k===cur&&NET.role==='host')return NET.nick||'Host';for(const p in NET.asg)if(NET.asg[p]===k)return NET.rem[p]&&NET.rem[p].n||'Gunner';return null;};
  CREW.forEach((c,k)=>{const n=nm(k);if(n)L.push([n,c.kills|0]);});
  if(NET.role==='host'||L.length)L.sort((a,b)=>b[1]-a[1]);
  return L;
}
function hostSnap(){
  const fl=fighters.filter(f=>f.m&&f.m.parent).sort((a,b)=>a.m.position.lengthSq()-b.m.position.lengthSq()).slice(0,34);
  const f=fl.map(o=>{if(!o.nid)o.nid=++NET.nid;return packE(o,(o.state==='fly'?0:1)|(o.fire?2:0)|(o.leak?4:0)|(o.burst>0&&o.state==='fly'?8:0)|(o.ace?16:0)|(o.dm&&o.dm.eng>.3?32:0)|(o.dm&&o.dm.wl>.35?64:0)|(o.dm&&o.dm.wr>.35?128:0)|(o.dm&&o.dm.tail>.45?256:0)|(o.engOut?512:0));});
  const e=escorts.filter(o=>o.m.parent).map(o=>{if(!o.nid)o.nid=++NET.nid;return packE(o,(o.state==='fly'?0:1)|((time-(o.firedAt||-9))<.25?2:0)|(o.leak?4:0));});
  const g=wingmen.map(w=>{const p=w.m.position,q=w.m.quaternion;let fl=(w.m.parent&&w.m.visible?1:0)|(w.ok?2:0);
    for(let i=0;i<4;i++){if(w.fire[i])fl|=4<<i;if(w.e[i]<65)fl|=64<<i;if(w.e[i]<=0)fl|=1024<<i;}
    if(w.leak[0])fl|=16384;if(w.leak[1])fl|=32768;if(w.state==='lost')fl|=65536;if(w.soft)fl|=131072;
    return [fl,r1(p.x),r1(p.y),r1(p.z),q2(q.x),q2(q.y),q2(q.z),q2(q.w),(w.hull/4)|0,(w.tail/4)|0,(w.wl/4)|0,(w.wr/4)|0];});
  const ga=[];CREW.forEach((c,k)=>{let d=null;if(k===cur&&firing&&state==='play'){d=camera.getWorldDirection(nDir2);}else if(NET.occ.has(k)){for(const pp in NET.rem){const r=NET.rem[pp];if(r.k===k&&r.f&&r.dir)d=r.dir;}}else if(c.burst>0&&c.aimV&&c.aimT>0){d=c.aimV;}if(d)ga.push([k,q2(d.x),q2(d.y),q2(d.z)]);});
  if(state==='play'&&!RUT.on)NET.seat=cur;
  return {fc:FCID,mm:mis?[camp.th,mis.t,mis.vi,mis.vo]:0,q:++NET.seq,rt:rstate,ga,st:state,w:weather,dl:mis&&mis.dl&&!mis.dl.done?[+mis.dl.x.toFixed(2),mis.dl.end]:0,v:r1(SPEED),al:Math.round(AL),fu:+fuel.toFixed(3),fd:wxTr?+scene.fog.density.toFixed(5):0,rs:+rs.toFixed(3),tc:[+TC.h.toFixed(4),+TC.c.toFixed(1),TC.cap,TC.why,tcU()],k:stats.kills,hc:cur,
    p:[Math.round(P.hp),Math.round(P.wl),Math.round(P.wr),Math.round(P.hull),Math.round(P.tail),P.e.map(Math.round),P.fire.map(x=>x?1:0),P.leak.map(x=>x?1:0)],
    f,e,g,a:NET.asg,kn:CREW.map(c=>c.kills|0),sq:sqPack(),s2:sqPack2(),rd:NET.rdq,fx:NET.fxq,wf:NET.wf.splice(0),b:BUILD,sb:state==='end'?netScore():undefined};
}
function netHostTick(dt){
  NET.tH-=dt;
  const peers=NET.room.peers();
  const alive=new Set();NET.occ=new Set();
  for(const pr of peers){
    if(pr.isMe)continue;const c=pr.presence&&pr.presence.c;if(!c||c.v!==BUILD||LOB.kk[pr.peer])continue;
    alive.add(pr.peer);
    const lby=state==='menu'||state==='end',want=lby?-1:c.t|0;let k=NET.asg[pr.peer];
    if(want>=0&&want<8&&k!==want&&netTurretFree(want,pr.peer)&&CREW[want]&&!CREW[want].dead)NET.asg[pr.peer]=k=want;
    const r=NET.rem[pr.peer]||(NET.rem[pr.peer]={ft:0});r.k=NET.asg[pr.peer];r.y=+c.y||0;r.p=+c.p||0;r.f=c.f?1:0;r.n=netNick(c.n);if(lby){r.st=0;lobHostC(pr.peer,c,r);}else if(want>=0)r.st=1;else if(r.st){r.st=0;delete NET.asg[pr.peer];r.k=undefined;}
  }
  for(const p in NET.asg)if(!alive.has(p))delete NET.asg[p];
  for(const p in NET.rem)if(!alive.has(p))delete NET.rem[p];
  for(const p in NET.asg)if(NET.rem[p]&&NET.rem[p].st)NET.occ.add(NET.asg[p]);   /* belum masuk atau sudah keluar: AI pegang senapang itu */
  if(state==='play'||state==='down')for(const p in NET.rem){
    const r=NET.rem[p];if(r.k===undefined||CREW[r.k]===undefined)continue;
    const T=TURRETS[r.k];if(!T)continue;
    const yaw=T.yl<Math.PI?clamp(r.y,-T.yl,T.yl):r.y,pit=clamp(r.p,T.pl[0]*D,T.pl[1]*D);
    nEul.set(pit,T.b+yaw,0,'YXZ');nDir.set(0,0,-1).applyEuler(nEul);
    const g=CREW[r.k];g.aimV=g.aimV||new V3();g.aimV.copy(nDir);g.aimT=Math.max(g.aimT||0,.35);r.dir=r.dir||new V3();r.dir.copy(nDir);
    if(r.f&&state==='play'){r.ft-=dt;let n=0;while(r.ft<=0&&n++<4){
      nOri.set(T.p[0],T.p[1],T.p[2]).addScaledVector(nDir,2.0);nDir2.copy(nDir);nDir2.x+=rnd(-1,1)*.004;nDir2.y+=rnd(-1,1)*.004;nDir2.normalize();
      spawnBullet('p',nOri,nDir2,720,1.25,1,g);stats.shots++;r.ft+=1/ROF;}}
    else r.ft=Math.min(r.ft,0);
  }
  if(NET.tH<=0){NET.tH=.1;
    try{let hs=(state==='play'||state==='down'||state==='landing')?hostSnap():{q:++NET.seq,st:state,b:BUILD,lb:lobState()};if(hs.f){while(JSON.stringify(hs).length>3700&&hs.f.length>6)hs.f.length-=4;}NET.room.presence({h:hs});}catch(e){}
    lobBar(lobBarS(NET.asg,-1));
    netBar();
  }
}
const nEul=new THREE.Euler(),nDir=new V3(),nDir2=new V3(),nOri=new V3(),nQa=new THREE.Quaternion(),nQb=new THREE.Quaternion();
/* --- rakan --- */
function netClearProxies(){
  fighters.slice().forEach(f=>{if(f.nid&&f.net){scene.remove(f.m);}});
  for(let i=fighters.length-1;i>=0;i--)if(fighters[i].net)fighters.splice(i,1);
  for(let i=escorts.length-1;i>=0;i--)if(escorts[i].net){scene.remove(escorts[i].m);escorts.splice(i,1);}
}
function netClientTick(dt){
  NET.tC-=dt;
  const peers=NET.room.peers();const me=peers.find(p=>p.isMe&&p.sameTab);if(me)NET.me=me.peer;
  const hp=peers.find(p=>!p.isMe&&p.presence&&p.presence.h);
  if(hp){const h=hp.presence.h;NET.hostT=performance.now();
    if(h.q!==NET.lastQ){NET.lastQ=h.q;netIngest(h);}
  }
  if(NET.tC<=0){NET.tC=1/15;
    try{NET.room.presence({c:{t:NET.started?(NET.want>=0?NET.want:cur):-1,s:NET.sreq,sn:NET.sreqN||0,rd:NET.rdy?1:0,rq:NET.rq||null,an:NET.an||null,fc:FCID,y:r2(userYaw),p:r2(userPitch),f:(firing&&state==='play')?1:0,n:NET.nick,v:BUILD}});}catch(e){}
    netBar();
  }
  if(!NET.started&&LOB.on&&performance.now()-NET.hostT>12000){lobClose();netClose();showCoop('The host closed the room.');return;}
  if(NET.started&&performance.now()-NET.hostT>6000){netLeaveMission('The host left the game.');}
}
const r2=v=>Math.round(v*1000)/1000;
function netIngest(h){
  if(h.b!==BUILD){if(!NET.verBad){NET.verBad=1;NET.msg='Version mismatch: the host runs another version. Refresh this page (reload) to update.';const el=$('coopmsg');if(el)el.textContent=NET.msg;show&&state==='play'&&show(NET.msg);}netBar();return;}
  NET.verBad=0;if(!h.lb&&LOB.h&&LOB.h.lb&&h.st==='play')h.lb=LOB.h.lb;LOB.h=h;{const fc=h.fc||h.lb&&h.lb.fc;if(fc&&fc!==FCID){if(!NET.fcT){NET.fcT=1;if(!lobSide(fc))lobToast('The host flies another campaign. Switch air force or front on the main menu, then join again.');}return;}if(fc)try{sessionStorage.removeItem('ffjoin');}catch(e){}}
  if(h.lb&&NET.me&&h.lb.kk&&h.lb.kk[NET.me]){lobClose();netClose();showCoop('The host removed you from the room.');return;}
  if(h.lb&&!h.f&&NET.me&&h.lb.p&&h.lb.p[NET.me])NET.seat=h.lb.p[NET.me][0];
  if(h.st==='menu'||h.st==='end')NET.out=false;
  const t=performance.now()/1000;
  if(h.st==='play'||h.st==='down'||h.st==='landing'){
    if(!NET.started&&h.st==='play'&&h.f&&!NET.out&&NET.me){NET.started=true;netClientStart(h);}
  }else if(NET.started&&(h.st==='end'||h.st==='menu')){netLeaveMission(h.st==='end'?('Mission over. Back to the lobby.'):'');return;}
  if(!NET.started||!h.f)return;
  const S={t,f:new Map(h.f.map(a=>[a[0],a])),e:new Map(h.e.map(a=>[a[0],a])),g:h.g,h};
  NET.sn.push(S);if(NET.sn.length>4)NET.sn.shift();
  /* data peristiwa */
  for(const r of h.rd||[]){if(r[0]>NET.seenRd){NET.seenRd=r[0];radio(r[1]);}}
  for(const x of h.fx||[]){if(x[0]>NET.seenFx){NET.seenFx=x[0];netFxPlay(x);}}
  P.hp=h.p[0];P.wl=h.p[1];P.wr=h.p[2];P.hull=h.p[3];P.tail=h.p[4];P.e=h.p[5].slice();P.fire=h.p[6].map(x=>!!x);P.leak=h.p[7].map(x=>!!x);
  AL=h.al;rs=h.rs;if(h.tc){TC.h=h.tc[0];TC.c=h.tc[1];TC.cap=h.tc[2];TC.why=h.tc[3];TC.hu=h.tc[4];}rstate=h.rt||rstate;stats.kills=h.k;if(h.kn){YOU.kills=h.kn[cur]|0;}
  SPEED=h.v;P.v=h.v;if(h.mm){const w=rstate==='in'||rstate==='form'?`TO TARGET ${Math.max(0,Math.round((sT-rs)*KMU))} km`:rstate==='bomb'?'BOMB RUN':rstate==='out'?`RETURN ${Math.max(0,Math.round((routeL-rs)*KMU))} km`:'BASE',t='CO-OP<br><small>'+w+'</small>';if(NET.wv!==t){NET.wv=t;$('wave').innerHTML=t;}}
  if(h.dl&&mis){if(!mis.dl||mis.dl.done)mis.dl={p:1};mis.dl.x=h.dl[0];mis.dl.end=h.dl[1];weather=h.w;}
  else if(h.w!==weather||mis&&mis.dl&&!mis.dl.done){if(mis&&mis.dl)mis.dl.done=1;weather=h.w;stars.material.opacity=1;applyWeather(weather);}
  if(h.fu!==undefined)fuel=h.fu;if(h.fd)scene.fog.density=h.fd;else if(NET.fdOn)applyWeather(weather);NET.fdOn=!!h.fd;
  const mine=h.a&&NET.me?h.a[NET.me]:undefined;
  if(mine!==undefined&&mine!==cur&&performance.now()-NET.wantT>800){setTurret(mine,false);NET.want=mine;}
  lobBar(lobBarS(h.a,h.hc));
  if(h.st==='landing'&&state==='play'){NET.landMsg=1;startLanding();}
  if(h.st==='down'&&state==='play'){state='down';downT=0;firing=false;P.ok=false;P.state='lost';downSign=Math.random()<.5?-1:1;show('FORTRESS 1 IS DOWN!');shake=1;sndBoom(.5);}
}
function netFxPlay(x){
  const p=tmp3.set(x[2],x[3],x[4]);
  if(x[1]==='e')explode(p,x[5]||1,false);
  else if(x[1]==='b'){bombPct=x[5]|0;dropBombs();}
  else if(x[1]==='t'){placeTarget();}
  else if(x[1]==='r'){const k=1/(Math.hypot(x[2],x[3])||1),u=new V3(x[2]*k*4,x[3]*k*4,x[4]/BZ),v=new V3(0,x[3]*.3,x[4]/BZ);P.m.updateMatrixWorld(true);P.m.localToWorld(u);P.m.localToWorld(v);ripNew(ripTry(u,v,x[5]));}
  else if(x[1]==='h'){{const sp=surfPt(p);if(sp&&Math.random()<.8){const lp=bomber.worldToLocal(sp);lp.y+=lp.y>0?.04:-.04;addHole(lp,false);}}sparks(p,3,0);sndHitMe(1);shake=Math.max(shake,.35);if(x[5]>=1.3)hurtFlash=Math.max(hurtFlash,.6);}
}
function netClientStart(h){
  const mine0=h.a&&h.a[NET.me],used0=new Set(Object.values(h.a||{}));used0.add(h.hc);if(mine0===undefined&&!lobSeats().some(i=>!used0.has(i))){NET.started=false;NET.out=true;lobToast('Every seat is taken on this flight.');return;}
  lobClose();if(h.mm){applyTheatre(h.mm[0]);mis={t:h.mm[1],wx:h.w,vi:h.mm[2],vo:h.mm[3],slot:'lead',pos:'lead',fr:[],rcl:0};buildRoute(h.mm[1],h.mm[2],h.mm[3]);}
  weather=h.w;startGame();NET.seenFx=(h.fx&&h.fx.length)?h.fx[h.fx.length-1][0]:0;NET.seenRd=(h.rd&&h.rd.length)?h.rd[h.rd.length-1][0]:0;
  const used=new Set(Object.values(h.a||{}));used.add(h.hc);let k=mine0!==undefined?mine0:[NET.seat,3,2,4,5,7,6,1,0].find(i=>i>=0&&!used.has(i)&&!GOFF.has(i));if(k===undefined)k=0;
  NET.want=k;setTurret(k,false);firing=false;NET.landMsg=0;
  wingmen.forEach(w=>{if(!w.m.parent)scene.add(w.m);});
  $('coopmsg')&&($('coopmsg').style.display='none');
}
function netLeaveMission(msg){
  NET.started=false;NET.rdy=false;NET.want=-1;LOB.resOn=true;NET.sn=[];netClearProxies();firing=false;NET.lastWf=null;
  fighters.length=0;escorts.length=0;
  menuBoot();setMenuLook(true,false);showCoop(msg);
}
function netMk(list,mkf,store,rt,key){
  const sn=NET.sn,L=sn[sn.length-1];if(!L)return;
  let A=L,B=L;for(let i=sn.length-1;i>0;i--){if(sn[i-1].t<=rt){A=sn[i-1];B=sn[i];break;}if(i===1){A=B=sn[0];}}
  if(sn.length>1&&rt>=L.t){A=B=L;}
  const k=A===B?1:clamp((rt-A.t)/(B.t-A.t),0,1);
  const seen=new Set();
  L[key].forEach((b,id)=>{seen.add(id);
    let o=list.find(x=>x.nid===id);
    if(!o){o={nid:id,net:true,m:mkf(),state:'fly',ace:false,r:6.5,hp:8,max:8,kind:key==='e'?'escort':'enemy',fire:false,leak:false,burst:0,tgt:null};scene.add(o.m);o.m.position.set(b[1],b[2],b[3]);o.m.quaternion.set(b[4],b[5],b[6],b[7]);list.push(o);}
    const a=A[key].get(id)||b,c=B[key].get(id)||b;
    o.m.position.set(a[1]+(c[1]-a[1])*k,a[2]+(c[2]-a[2])*k,a[3]+(c[3]-a[3])*k);
    nQa.set(a[4],a[5],a[6],a[7]);nQb.set(c[4],c[5],c[6],c[7]);o.m.quaternion.copy(nQa).slerp(nQb,k);
    const fl=b[8];o.state=(fl&1)?'dead':'fly';o.fire=!!(fl&2);o.leak=!!(fl&4);o.burst=(fl&8)?1:0;o.ace=!!(fl&16);o.nd=fl;if(key==='e'){o.efire=!!(fl&2);o.fire=false;}
  });
  for(let i=list.length-1;i>=0;i--){const o=list[i];if(o.net&&!seen.has(o.nid)){scene.remove(o.m);list.splice(i,1);}}
}
function netClientApply(dt){
  if(!NET.sn.length)return;
  const rt=performance.now()/1000-.16;
  netMk(fighters,()=>makeFighter('enemy'),null,rt,'f');
  netMk(escorts,()=>makeFighter('escort'),null,rt,'e');
  const sn=NET.sn,L=sn[sn.length-1];
  sqUnpack(L.h&&L.h.sq,dt);sqUnpack2(L.h&&L.h.s2,dt);
  L.g.forEach((b,i)=>{const w=wingmen[i];if(!w)return;
    if(b[0]&1){if(!w.m.parent)scene.add(w.m);}w.m.visible=!!(b[0]&1);w.ok=!!(b[0]&2);
    {const fl=b[0];for(let k=0;k<4;k++){w.fire[k]=!!(fl&(4<<k));w.e[k]=(fl&(1024<<k))?0:((fl&(64<<k))?50:100);}
     w.leak[0]=!!(fl&16384);w.leak[1]=!!(fl&32768);w.state=(fl&65536)?'lost':((fl&1)?'form':'gone');w.soft=!!(fl&131072);
     if(b.length>8){w.hull=b[8]*4;w.tail=b[9]*4;w.wl=b[10]*4;w.wr=b[11]*4;}}
    if(b[0]&1){const p=w.m.position;p.x+=(b[1]-p.x)*Math.min(1,dt*9);p.y+=(b[2]-p.y)*Math.min(1,dt*9);p.z+=(b[3]-p.z)*Math.min(1,dt*9);nQb.set(b[4],b[5],b[6],b[7]);w.m.quaternion.slerp(nQb,Math.min(1,dt*9));}});
  for(const f of fighters){if(!f.net)continue;const pg=f.m.userData.prop;if(pg)pg.rotation.z+=dt*40;
    if(f.state==='fly'&&(f.fire||f.leak)&&Math.random()<dt*14){const p=f.m.position;spawnPart(f.fire?'fire':'smoke',p.x,p.y,p.z,0,0,0,rnd(3,5),8,1.4,SPEED);}
    {const n=f.nd|0;if(f.state==='fly'&&n>=32&&camera.position.distanceTo(f.m.position)<1500){
      if((n&32)&&Math.random()<dt*14){const e=fEmit(f,0,.2,3.4);spawnPart('smoke',e.x,e.y,e.z,0,rnd(0,1),0,2.4,6,1.6,SPEED);}
      if((n&512)&&Math.random()<dt*18){const e=fEmit(f,0,0,2);spawnPart('smoke',e.x,e.y,e.z,0,rnd(0,1.5),0,2.6,7,2,SPEED);}
      if((n&64)&&Math.random()<dt*14){const e=fEmit(f,-rnd(1.5,3.5),0,-.2);spawnPart('trail',e.x,e.y,e.z,0,0,0,1.8,5,1.6,SPEED);}
      if((n&128)&&Math.random()<dt*14){const e=fEmit(f,rnd(1.5,3.5),0,-.2);spawnPart('trail',e.x,e.y,e.z,0,0,0,1.8,5,1.6,SPEED);}
      if((n&256)&&Math.random()<dt*5){const e=fEmit(f,0,.5,-4);spawnPart('smoke',e.x,e.y,e.z,0,0,0,1.1,3,.9,SPEED);}}
     if(pg&&(n&512))pg.rotation.z-=dt*34;}
    if(f.state==='fly'&&f.burst&&Math.random()<dt*22){tmp.copy(f.m.position);tmp2.set(0,0,0).sub(tmp).normalize();spawnBullet('c',tmp,tmp2,620,1.6,0,null);}
  }
  for(const e of escorts){if(!e.net)continue;const pg=e.m.userData.prop;if(pg)pg.rotation.z+=dt*40;
    if(e.leak&&Math.random()<dt*14){const p=e.m.position;spawnPart('trail',p.x,p.y,p.z-1,0,0,0,1.8,7,2.2,SPEED);}
    if(e.efire&&Math.random()<dt*11){tmp.set(0,0,1).applyQuaternion(e.m.quaternion);nOri.copy(e.m.position).addScaledVector(tmp,3);nDir2.copy(tmp).multiplyScalar(600);spawnBulletV('ca',nOri,nDir2,1.0,0,null);}}
  for(const a of (L.h&&L.h.wf&&L.h.wf!==NET.lastWf?L.h.wf:[])){const w=wingmen[a[0]];if(!w||!w.m.visible)continue;nOri.set(GUNPOS[a[1]][0],GUNPOS[a[1]][1],GUNPOS[a[1]][2]).add(w.m.position);nDir2.set(a[2],a[3],a[4]).normalize();spawnBullet('ca',nOri,nDir2,650,.95,0,null);}
  NET.lastWf=L.h&&L.h.wf;
  const ga=(L.h&&L.h.ga)||[];NET.ga=NET.ga||{};
  for(const a of ga){if(a[0]===cur)continue;NET.ga[a[0]]=(NET.ga[a[0]]||0)+dt*13;nDir.set(a[1],a[2],a[3]).normalize();
    while(NET.ga[a[0]]>=1){NET.ga[a[0]]--;nOri.copy(TV[a[0]]).addScaledVector(nDir,2);nDir2.copy(nDir);nDir2.x+=rnd(-1,1)*.004;nDir2.y+=rnd(-1,1)*.004;spawnBullet('cp',nOri,nDir2.normalize(),720,1.25,0,null);}}
}
/* --- menu --- */
function showCoop(msg){
  document.body.classList.add('menu');$('screen').classList.add('menu');$('screen').classList.remove('off');
  if(NET.role){lobOpen(msg);return;}lobClose();let sv='';try{sv=localStorage.getItem('kubuNick')||'';}catch(e){}const nick=NET.nick||netNick(sv);
  $('card').innerHTML=`<div id="cpx"><div class="mtitle">CO-OP</div><p class="sub" style="text-align:center;margin:6px 0 0">${DE?'Up to 5 gunners in one He 111':'Up to 8 gunners in one B-17'}</p>
  <p id="coopmsg">${msg||''}</p><label for="cp_nick">Your name</label><input id="cp_nick" maxlength="12" autocomplete="off" value="${nick}">
  <button id="cp_host" class="pri">HOST A CREW</button><div class="or">or join a friend</div><label for="cp_code">Room code</label><input id="cp_code" maxlength="4" placeholder="ABCD" autocomplete="off" autocapitalize="characters" spellcheck="false"><button id="cp_join">JOIN</button><button id="cp_back" class="ghost">BACK</button></div>`;
  const say=t=>{$('coopmsg').textContent=t;};
  const nk=()=>{const v=netNick($('cp_nick').value);try{localStorage.setItem('kubuNick',v);}catch(e){}return v;};
  if($('cp_host'))$('cp_host').addEventListener('click',async()=>{const n=nk();say('Opening room...');const c=netCode();const er=await netOpen('host',c,n);if(er){say(er);return;}showCoop('Room open. Share the code with your crew.');});
  if($('cp_join'))$('cp_join').addEventListener('click',async()=>{const n=nk();const c=($('cp_code').value||'').toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==4){say('Enter the 4-letter code.');return;}say('Joining...');const er=await netOpen('client',c,n);if(er){say(er);return;}showCoop('');});
  if($('cp_back'))$('cp_back').addEventListener('click',showMenu);
}
function netTick(dt){
  if(!NET.role||!NET.room)return;
  if(NET.role==='host')netHostTick(dt);else netClientTick(dt);if(NET.role)lobTick();
}

/* senapang pandangan pertama dilukis selepas dunia (depth dikosongkan) supaya tak menembusi badan kapal sendiri */
let _ltT=0;
function renderMain(){if(RM.on&&state!=='down')rmStop();if(RMK.on){rmDraw();return;}mzDraw();if(!GX.ok){renderScn();return;}gxPre();lgPre();gxVapCam();gxSsr();byStep();rbPre();renderScn();rbPost();gxPost();gxAfter();}
function renderScn(){
  if(!((GLB.on||HE.on)&&FPV&&barrels.visible&&!ckOn)){renderer.render(scene,camera);return;}
  barrels.traverse(o=>o.layers.set(1));
  if(performance.now()-_ltT>2000){_ltT=performance.now();scene.traverse(o=>{if(o.isLight)o.layers.enable(1);});}
  camera.layers.set(0);renderer.render(scene,camera);
  const ac=renderer.autoClear,bg=scene.background;renderer.autoClear=false;scene.background=null;renderer.clearDepth();
  camera.layers.set(1);renderer.render(scene,camera);
  camera.layers.set(0);renderer.autoClear=ac;scene.background=bg;
}
function frame(now){
  requestAnimationFrame(frame);
  const raw=Math.min(0.1,(now-last)/1000);last=now;
  ema=ema*.95+raw*.05;qT+=raw;
  if(SET.gq==='auto'&&qT>3&&ema>0.034&&QL.lv>0){QL.lv--;qualLv(QL.lv);qT=0;ema=.025;}
  QL.t-=raw;if(QL.t<=0){QL.t=.5;const el=$('fps');if(el){el.style.display=SET.fps?'block':'none';if(SET.fps)el.textContent=Math.round(1/Math.max(.001,ema))+' FPS · '+['LOW','MEDIUM','HIGH'][QL.lv]+(SET.gq==='auto'?' (AUTO)':'');}}
  let dt=Math.min(0.05,raw);
  if(hitstop>0){hitstop-=dt;dt*=0.12;}
  if(kcT>0&&state==='play'&&NET.role!=='host'&&NET.role!=='client')dt*=.38;
  gpStep(raw);
  if(!paused)update(dt);else if(typeof photo!=='undefined'&&photo)photoView();
  renderMain();gcTick(raw);ldStep();
}
gxInit();byInit();lgInit();setTurret(0,false);
WORLD.add(sunL.target);   /* sasaran ikut dunia: tanpa ini, bila TILT beralih (ekor rendah di darat) arah cahaya tersasar sampai 30 darjah */
[SKY,sun,sunL,hemi,ground,seaMesh,lightsMesh,stars,...cloudIM,...fars.filter(f=>f.far).map(f=>f.m)].forEach(o=>{if(o)WORLD.attach(o);});WFL.attach(ambCT);
try{if(DE){heLoad();deFLoad();}else{glbLoad();p51Load();}vehLoad();}catch(e){}
/* kualiti grafik: Auto turun HIGH->MEDIUM->LOW bila purata bingkai > 34 ms selama 3 s */
const QL={lv:2,t:0};
function qualLv(l){const D=window.devicePixelRatio||1;QL.lv=l;if(l===2){pr=Math.min(D,2);qual=1;}else if(l===1){pr=Math.min(D,1.4);qual=1;}else{pr=1;qual=.5;}resize();}
function applyQual(){qualLv(SET.gq==='low'?0:SET.gq==='med'?1:2);qT=0;}
{const d=document.createElement('div');d.id='fps';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(2px + env(safe-area-inset-top));z-index:60;font:bold 11px "Courier New",monospace;color:#9fe08a;background:rgba(0,0,0,.45);padding:1px 6px;border-radius:3px;pointer-events:none;display:none';document.body.appendChild(d);}
applyQual();
requestAnimationFrame(frame);
