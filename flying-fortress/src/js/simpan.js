/* ================= SIMPAN MISI DI TENGAH PENERBANGAN (SMP) =================
   Gambar keadaan disimpan sendiri setiap 20 saat dan bila telefon keluar dari permainan. Pemain boleh sambung esok.
   Tidak disimpan semasa larian bom, serangan rendah, bom tersangkut dan keluar pesawat: simpanan terakhir sebelum itu kekal.
   Simpanan dibuang bila kapal jatuh, mendarat atau misi dibatalkan: tiada ulang semula. */
const SMP={o:null,go:0,t:0},SMV=1,SMK=()=>CAMPKEY+'F';
const smPl=v=>v===null||typeof v!=='object'&&typeof v!=='function';
/* salin data biasa sahaja (nombor, teks, senarai, objek biasa); objek 3D, Set dan Map dilangkau */
/* objek dalaman yang mengandungi benda 3D dilangkau SELURUHNYA, supaya objek hidup tidak diganti dengan salinan yang tidak lengkap */
function smFl(o,d=4,skip='',top=1){if(Array.isArray(o)){if(!d)return undefined;const r=[];for(const v of o){const c=smPl(v)?(v===undefined?null:v):smFl(v,d-1,'',0);if(c===undefined)return undefined;r.push(c);}return r;}
  if(!o||Object.getPrototypeOf(o)!==Object.prototype||!d)return undefined;const r={};
  for(const k in o){if(skip.includes(' '+k+' '))continue;const v=o[k];if(v===undefined)continue;if(smPl(v)){if(!(typeof v==='number'&&!isFinite(v)))r[k]=v;}else{const c=smFl(v,d-1,'',0);if(c!==undefined)r[k]=c;else if(!top)return undefined;}}return r;}
const smIn=(o,s)=>{if(s)for(const k in s)o[k]=s[k];};
const SMC='hull tail wl wr hp e fire fireT spread leak sink st'.split(' '),SMW='ok state abs abt name soft endk cause sv ss sep dtch cst'.split(' '),SMQ='ok state gone fd fy said'.split(' '),SMG='hurt dead kills claims off sub fired hit bd wt cold tr'.split(' ');
const smPk=(o,K)=>{const r={};for(const k of K){const v=o[k];if(v===undefined)continue;r[k]=Array.isArray(v)?v.slice():v;if(!smPl(r[k])&&!Array.isArray(r[k]))delete r[k];}return r;};
/* modul yang ingat apa yang sudah berlaku dalam misi */
const SMM=()=>({NV:[NV,' on A B a P F fx P1 wp msg dt due '],WS:[WS,' k q wq '],RG:[RG,' on j ans opt ex trn seq '],JU:[JU,' on ev q wk r hs is msg '],EB:[EB,''],PLN:[PLN,' tn d q ex '],RWT:[RWT,' tb msg h gk tl ts to lh on oq ls kp '],SRB:[SRB,' a last tq rd tx mk es '],NY:[NY,' ch elY elP '],SG:[SG,' jump res '],FRM:[FRM,' led me '],CZ:[CZ,''],SQ:[SQ,' dead nm ship '],
  SA:[SA,' hz '],SU:[SU,' q st fr lid '],CDF:[CDF,' on s rows fl pst '],SPR:[SPR,' f '],MC:[MC,' on L '],DUD:[DUD,''],WRL:[WRL,' nq '],JB:[JB,' i go '],DF:[DF,' sT '],flk:[flk,''],RB:[RB,' an rd bl el T R sv sv0 ls need fl f2 k g '],FLK:[FLK,' tr sh bl cone cs ']});
const smOk=()=>state==='play'&&!PLN.tn&&(rstate==='in'||rstate==='out')&&!NET.role&&!TRN.on&&!endless&&!coopQ&&!RD.on&&!HB.on&&!WT.on&&!PGY.on&&!wxTr&&!SG.div&&!SG.res&&!!mis&&!!camp&&!!SMP.o&&P.ok;
function smSave(){if(!smOk())return false;try{
  const air=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort'),M={},L=SMM();for(const k in L)M[k]=smFl(L[k][0],4,L[k][1]);
  const S={v:SMV,camp,o:SMP.o,mis:smFl(mis,5),wx:weather,rs,rstate,wstate,mt,rpts:rpts.map(p=>({x:p.x,y:p.y})),rcum,routeL,sT,windV:{x:windV.x,y:windV.y},windX,AL,fuel,fuelSaid,fuelShort,boxSaid,hurtY,o2T,
    bd:bombDropped,bp:bombPct,lq:[tlKm,tlMin,tlCi,tlCo,tlFirst],esc:escPlan,ew:escWait,eo:escOn,TC:{h:TC.h,q:TC.q,nx:air.length?TC.q+.2:TC.nx,T0:TC.T0},
    P:Object.assign(smPk(P,SMC),{fd:P.fd,fy:P.fy}),W:wingmen.map(w=>Object.assign(smPk(w,SMC),smPk(w,SMW),{b:[w.base.x,w.base.y,w.base.z],g:w.gunners.map(g=>[g.kills,g.claims||0])})),
    Q:sqShips.map(f=>Object.assign(smPk(f,SMC),smPk(f,SMQ))),dd:[...SQ.dead],C:CREW.map(g=>smPk(g,SMG)),am:STN.map(s=>[s.ammo,s.rl||0,s.jam||0,s.ck]),aw:ammoWarn,yk:[YOU.kills,YOU.claims||0],
    af:afs.map(a=>({n:a.n+air.filter(f=>f.af===a).length,t:a.t,said:a.said,ret:a.ret,S:a.S,L:a.L})),st:smFl(stats),tc:TRP.C.map(c=>smFl(c)),cur,M,nm:mis.home?'':TGT[mis.t].n};
  localStorage.setItem(SMK(),JSON.stringify(S));return true;}catch(e){console.warn('simpan',e);return false;}}
function smGet(){try{const s=JSON.parse(localStorage.getItem(SMK())||'null');return s&&s.v===SMV&&s.camp&&s.mis?s:null;}catch(e){return null;}}
function smDel(){try{localStorage.removeItem(SMK());}catch(e){}}
/* sambung: bina misi seperti biasa, kemudian letak semula setiap keadaan */
function smLoad(){const S=smGet();if(!S)return false;camp=S.camp;saved=camp;ensureCamp();SMP.go=1;try{launch(S.o,S.mis.vi,S.mis.vo);}finally{SMP.go=0;}
  SMP.o=S.o;for(const k in mis)delete mis[k];Object.assign(mis,S.mis);rpts=S.rpts;rcum=S.rcum;routeL=S.routeL;sT=S.sT;rs=S.rs;rstate=S.rstate;wstate=S.wstate;mt=S.mt;windV=S.windV;windX=S.windX;AL=S.AL;ground.position.y=-AL;
  fuel=S.fuel;fuelSaid=S.fuelSaid;fuelShort=S.fuelShort;boxSaid=S.boxSaid;hurtY=S.hurtY;o2T=S.o2T;bombDropped=S.bd;bombPct=S.bp;[tlKm,tlMin,tlCi,tlCo,tlFirst]=S.lq;escPlan=S.esc;escOn=false;escWait=S.eo?1e4:S.ew;if(S.eo)for(const p of[escPlan.in,escPlan.out])p.d=Math.min(p.d,20);
  smIn(P,S.P);SPEED=P.v=90;S.W.forEach((s,i)=>{const w=wingmen[i];if(!w)return;const g=s.g,b=s.b;delete s.g;delete s.b;smIn(w,s);w.base.set(b[0],b[1],b[2]);w.jn=null;w.m.position.copy(w.base);g.forEach((k,j)=>{if(w.gunners[j]){w.gunners[j].kills=k[0];w.gunners[j].claims=k[1];}});
    if(!w.ok||w.state!=='form'){if(w.state!=='form'||!w.ok){w.ok=false;w.state='gone';}scene.remove(w.m);}else if(w.sep)w.m.visible=false;});
  S.Q.forEach((s,i)=>{const f=sqShips[i];if(!f)return;smIn(f,s);if(!f.ok||f.gone||f.state!=='form'){f.ok=false;f.state='gone';scene.remove(f.m);}});SQ.dead=new Set(S.dd);
  S.C.forEach((s,i)=>CREW[i]&&smIn(CREW[i],s));S.am.forEach((a,i)=>{const s=STN[i];if(s){s.ammo=a[0]===null?1e9:a[0];s.rl=0;s.jam=a[2];if(a[3]!==undefined&&a[3]!==null)s.ck=a[3];}});ammoWarn=S.aw;YOU.kills=S.yk[0];YOU.claims=S.yk[1];
  S.af.forEach((s,i)=>afs[i]&&smIn(afs[i],s));for(const k in S.st)stats[k]=S.st[k];TRP.C=S.tc;const L=SMM();for(const k in L)smIn(L[k][0],S.M[k]);
  smIn(TC,S.TC);ASM.psi=PLN.psi||0;TC.c=1;TC.calm=0;TC.hc=0;TC.ex=null;TC.ed=1;SX.rz=undefined;SX.t=0;weather=S.wx;if(mis.dl&&!mis.dl.done)dawnSet();else applyWeather(weather);
  recSent={kills:stats.kills|0,mine:YOU.kills|0,aces:stats.aceK|0,shots:stats.shots|0,hits:stats.hits|0};
  try{baySync();}catch(e){}$('bombinfo').textContent='';setTurret(CREW[S.cur]&&!CREW[S.cur].off?S.cur:0,false);SMP.t=0;show(tcHM(TC.h)+' · BACK ON THE MISSION');return true;}
const smTx=S=>{const t=S.nm||(TGT[S.mis.t]||{n:''}).n,k=S.rstate==='in'?`${Math.max(0,Math.round((S.sT-S.rs)*KMU))} km to ${t}`:`${Math.max(0,Math.round((S.routeL-S.rs)*KMU))} km from home`;return tcHM(S.TC.h)+' · '+k;};
setInterval(()=>{if(!paused)smSave();},20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)smSave();});addEventListener('pagehide',()=>smSave());
/* butang simpan dan keluar di skrin jeda */
{const b=document.createElement('button');b.id='psave';b.textContent='SAVE AND LEAVE';b.style.display='none';$('pquit').parentNode.insertBefore(b,$('pquit'));b.addEventListener('click',()=>{const p=paused;paused=false;const ok=smSave()||!!smGet();paused=p;if(!ok){$('pnote').textContent='Nothing to save yet. Wait until the group is on course.';return;}try{recAdd();}catch(e){}location.reload();});}
const smPause=()=>{const b=$('psave'),v=!NET.role&&!TRN.on&&!endless&&!coopQ&&(state==='play'||state==='landing');b.style.display=v?'':'none';if(!v)return;const now=smOk(),S=now?null:smGet();$('pnote').textContent=now?'The flight can be continued another day.':S?'You cannot stop in the middle of this. Leaving goes back to '+tcHM(S.TC.h)+'.':'';};
