/* ================= MASA SEBENAR (TC) =================
   1x: kapal bergerak di atas peta pada laju sebenar (~324 km/j), satu saat = satu saat. Pemain memilih 1, 4, 16 atau 64 kali. Permainan menurunkan masa ke 1x sendiri bila ada pemburu, flak, sasaran, kebakaran atau tugas, kemudian naik semula.
   ff kekal sebagai faktor kemajuan lama (1 = 7.2 km/s x KMU/2); semua jarak, minyak dan jadual yang memakai ff jadi betul dengan sendirinya. TC.q = saat kemajuan (jam misi) untuk jadual pemburu.
   Matahari: kedudukan sebenar ikut tarikh, latitud, jam dan haluan kapal. */
const TCS=[1,4,16,64],TC={c:1,h:7.5,q:0,cap:99,cw:'',why:'',calm:9,rq:99,rw:'',T0:7.5,nx:0,jn:0};
const tcOld=()=>TRN.on||endless;
/* mis.pc = masa pendek (tetapan SHORT): masa berjalan sendiri seperti dahulu, peta terus bergerak semasa bertempur, tiada butang kelajuan */
const tcPc=()=>!!(mis&&mis.pc)&&!tcOld();
function tcPcCap(c,w){if(c>=99)return SRB.a?18:99;if(rstate==='bomb'||rstate==='form'||rstate==='finish'||RD.on||PLN.tn)return c;if(w==='TASK'||w==='DECISION')return c<=1?3:12;return c<=1?(w==='CONTACT'?9:12):Math.max(c,24);}
const tcU=()=>tcPc()?64:TCS.includes(SET.tc)?SET.tc:16;
/* kejadian rawak yang dikira ikut saat pemain: jarangkan bila misi jauh lebih panjang */
const tcW=()=>tcOld()?1:3.5;
const tcF=c=>c*.025/KMU;
/* pemburu tidak menyerang jauh di atas wilayah kita: mereka naik bila kapal hampir ke pantai */
const tcFoe=()=>tcOld()||JV||!mis||mis.recalled||(rs>rcum[1]-(TDW?90:30)/KMU&&rs<rcum[3]+45/KMU);
/* modul lain meminta had: nilai lama ff ditukar kepada kelajuan masa */
function tcCap(x,w){const c=x<=.12?1:x<=.32?4:x<=.6?8:4;if(c<TC.rq){TC.rq=c;TC.rw=w||'TASK';}}
/* km sebelum sasaran di mana larian bom bermula, dan km sebelum padang */
const tcBom=()=>(tcOld()?5:BOMB_DROP*.09/KMU),tcPad=()=>tcOld()?5:5/KMU;
function tcHold(fl,quiet){
  if(rstate==='bomb')return[1,'TARGET'];if(rstate==='form')return[1,'ASSEMBLY'];if(rstate==='finish')return[1,'HOME'];
  if(fl||queue.length)return[1,'CONTACT'];if(RD.on)return[1,'LOW LEVEL'];if(flakRate>=.75)return[1,'FLAK'];
  if(rstate==='in'&&(sT-rs)*KMU<18&&!mis.recalled)return[1,'TARGET'];
  if(PLN.tn)return[1,'TURNING HOME'];if(P.fire.some(v=>v))return[1,'FIRE'];if(P.sink>.4)return[1,'SINKING'];
  if(WS.q.length||WS.tst===.5)return[1,'ALERT'];if(flakRate>=.35)return[4,'FLAK'];if(thBusy())return[4,'GETTING READY'];return[99,''];}
function tcStep(dt,fl,quiet){
  if(tcOld()){ff+=((quiet?dkFf():1)-ff)*Math.min(1,dt*.8);TC.c=ff/tcF(1);TC.q+=dt*ff;TC.h+=dt*ff/3600*40*KMU;TC.why='';return;}
  let[c,w]=tcHold(fl,quiet);if(TC.rq<c){c=TC.rq;w=TC.rw;}TC.rq=99;if(tcPc())c=tcPcCap(c,w);
  if(c<99){TC.calm=0;TC.hc=c;TC.why=w;}else if((TC.calm+=dt)<5&&TC.hc){c=TC.hc;}else{TC.why='';TC.hc=0;}
  const t=Math.min(c,tcU());TC.cap=c;
  if(t<TC.c)TC.c=Math.max(t,TC.c*Math.exp(-dt*9)-dt*.5);else TC.c=Math.min(t,TC.c*Math.exp(dt*1.5)+dt*.4);
  ff=tcF(TC.c);TC.q+=dt*ff;TC.h+=dt*TC.c/3600;}
/* berlepas dan mendarat: jam berjalan 1x */
function tcTick(dt){if((state==='takeoff'||state==='landing'||state==='down')&&!paused){TC.h+=dt/3600;TC.c=1;}tcUi();}
/* ---- matahari ---- */
function tcLL(){const p=mis&&state==='play'&&rstate!=='form'?nvAt():BASE;if(curTh==='fic')return[0,51];if(TDW)return[p.x/28.4+8,p.y/37.1+29.6];if(JV)return[p.x/37.1+(LBR?107:97),p.y/37.1-(LBR?5.2:10.5)];return[p.x/34.3-5,p.y/55.6+47];}
const tcL0=()=>curTh==='fic'?0:TDW?BASE.x/28.4+8:JV?BASE.x/37.1+(LBR?107:97):BASE.x/34.3-5;
/* [tinggi, azimut dari utara ikut jam] rad; jam suria di pangkalan */
function tcSun(h,L){const d=new Date(camp?camp.date:Date.UTC(1943,6,1)),n=(d-Date.UTC(d.getUTCFullYear(),0,1))/864e5,dc=-.4091*Math.cos(6.2832*(n+10)/365.25),la=L[1]*D,H=((h+(L[0]-tcL0())/15)-12)*15*D,
  s=Math.sin(la)*Math.sin(dc)+Math.cos(la)*Math.cos(dc)*Math.cos(H),e=Math.asin(clamp(s,-1,1));return[e,Math.atan2(-Math.cos(dc)*Math.sin(H),Math.sin(dc)*Math.cos(la)-Math.cos(dc)*Math.sin(la)*Math.cos(H))];}
/* fasa cahaya: -1 malam, 0 gelap, 1 matahari di ufuk, 2 siang */
const tcX=e=>e>0?1+Math.min(1,e/.157):1+Math.max(-2,e/.122);
function tcRise(e){const L=[tcL0(),tcLL()[1]];for(let h=2.5;h<12;h+=.05)if(tcSun(h,L)[0]>=e)return h;return 7;}
/* jam berlepas: cukup lama untuk sampai sasaran sekitar tengah hari dan balik sebelum gelap bila boleh */
function tcPlan(){TC.c=1;TC.q=0;TC.nx=rnd(0,6);TC.jn=0;TC.calm=9;TC.hc=0;TC.rq=99;TC.why='';TC.ex=null;SX.rz=undefined;if(!mis){TC.h=TC.T0=7.5;return;}
  if(DE&&mis.wx==='night')TC.T0=20.6+rnd(0,.4);else if(mis.dl)TC.T0=tcRise(mis.dl.p?.0:-.10)-.05;else{const out=sT*KMU/300;TC.T0=clamp(12-out+rnd(-.6,.3),tcRise(.10),11);}
  TC.h=TC.T0;}
const _tcC=new THREE.Color();
function tcSunStep(dt){if(SX.night||!mis||!camp||tcOld()||!(state==='play'||state==='takeoff'||state==='landing'||state==='down'))return false;
  const S=tcSun(TC.h,tcLL()),e=S[0];TC.e=e;
  if(state==='play'&&rstate!=='form'){const q=routeAt(rs),T=S[1]-Math.atan2(q.hx,q.hy)-(ASM.on?0:PLN.A?PLN.s*PLN.A:0);if(SX.rz===undefined)SX.rz=T;if(!PLN.tn)SX.rz+=Math.tan(EV.b)*9.8/95*dt;const d=Math.atan2(Math.sin(T-SX.rz),Math.cos(T-SX.rz));SX.dT=d;const r=dt*(.014+.05*Math.min(1,TC.c/16));SX.rz+=clamp(d,-r,r);}
  else if(SX.rz===undefined)SX.rz=Math.atan2(SX.b.x,-SX.b.z);
  if((SX.t-=dt)>0&&TC.wn===wxN)return true;TC.wn=wxN;SX.t=.1;const nt=clamp(-tcX(e),0,1),y=nt>0?.55:Math.max(e,.035),c=Math.cos(y),az=nt>0?SX.rz+2.4:SX.rz;/* malam: bulan */sunDir.set(Math.sin(az)*c,Math.sin(y),-Math.cos(az)*c).normalize();sunL.position.copy(sunDir);sun.position.copy(sunDir).multiplyScalar(5000);
  /* petang: langit siang -> senja -> gelap, cahaya yang sama seperti subuh diterbalikkan */
  const dl=mis.dl&&!mis.dl.done;if(!dl){const x=tcX(e),k=weather+(x*50|0)+'_'+wxN;if(TC.ex!==k){const was=TC.ex;TC.ex=k;if((x<2||was&&TC.ed)&&!(wxTr&&!wxTr.done&&state==='play')&&WX[weather]&&!WX[weather].star&&!WX[weather].rl){TC.ed=x<2;if(x<0)wxLerp(WX.pre,WX.night,-x);else if(x<1)wxLerp(WX.pre,WX.dawn,x);else wxLerp(WX.dawn,WX[weather],x-1);stars.visible=x<.75;stars.material.opacity=clamp(1-x*1.35,0,1);rwLights.forEach(l=>{l.visible=x<1.5;});}}}
  if(!dl&&!nt)sunL.color.copy(SX.c).lerp(_tcC.setHex(0xffb870),clamp(1-(e-.06)/.34,0,1)*.55);return true;}
/* ---- kawalan di skrin: jam dan kelajuan masa ---- */
const tcHM=h=>String(Math.floor(h)%24).padStart(2,'0')+':'+String(Math.floor((h%1)*60)).padStart(2,'0');
function tcNext(d){if(tcPc()){show('SHORT MISSION: THE CLOCK RUNS BY ITSELF');return;}if(state!=='play'||NET.role==='client'||tcOld())return;const i=TCS.indexOf(tcU());SET.tc=TCS[d?clamp(i+d,0,3):(i+1)%4];saveSet();TC.calm=9;TC.tx='';vib(8);tcUi();}
{const b=document.createElement('button');b.id='tcb';b.setAttribute('aria-label','Time speed');b.innerHTML='<i></i><b></b><em></em>';$('hctx').insertBefore(b,$('hctx').firstChild);b.addEventListener('click',()=>tcNext());
  const s=document.createElement('style');s.textContent=`#tcb{display:none!important;align-items:center;gap:8px;pointer-events:auto;font-variant-numeric:tabular-nums;white-space:nowrap}body.tcv #tcb{display:inline-flex!important}#tcb i{font-style:normal;color:var(--ink);letter-spacing:.3px}#tcb b{color:var(--amber);min-width:27px;text-align:right}#tcb em{font-style:normal;font-size:12px;color:var(--dim);letter-spacing:.4px}#tcb em:empty{display:none}#tcb.ho b{color:#ff9a6a}
body.photo #tcb,body.trn #tcb,body.rgo #tcb,body.bs #tcb,body.bc #tcb{display:none!important}`;document.head.appendChild(s);}
addEventListener('keydown',e=>{if(e.code==='KeyT'&&!e.repeat&&!paused)tcNext();});
function tcUi(){const v=(state==='play'||state==='takeoff'||state==='landing')&&!tcOld()&&!!mis;if(TC.v!==v){TC.v=v;document.body.classList.toggle('tcv',v);}if(!v)return;
  if(state==='play'&&rstate!=='form'&&!SET.tch&&NET.role!=='client'&&TC.c>3){SET.tch=1;saveSet();show('TAP THE CLOCK TO CHANGE TIME SPEED');}
  if(tcPc()){const t=tcHM(TC.h);if(t!==TC.tx){TC.tx=t;const b=$('tcb');b.children[0].textContent=t;b.children[1].textContent='';b.children[2].textContent='';}return;}
  const u=NET.role==='client'&&TC.hu||tcU(),ho=TC.cap<u||state!=='play',sh=state!=='play'?1:Math.min(u,TC.cap),t=tcHM(TC.h)+'|'+sh+'|'+(ho&&state==='play'?TC.why:'');if(t===TC.tx)return;TC.tx=t;const b=$('tcb');b.children[0].textContent=tcHM(TC.h);b.children[1].textContent=sh+'×';b.children[2].textContent=ho&&state==='play'?TC.why:'';b.classList.toggle('ho',ho&&state==='play');}
