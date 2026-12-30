/* ---------- SUSUNAN HUD: pemilih pandangan GUNNER / CREW / COCKPIT / EXTERIOR ---------- */
let hudK='';
function hudStep(){tenStep();document.body.classList.toggle('ckv',!RUT.on&&!ext&&ckOn);const ck=state==='play'?ckView:state==='takeoff'||state==='landing'?SET.tlv!=='turret'&&!RUT.on:false,m=ext?'extbtn':RUT.on?'crewbtn':ck?'tlview':'sgun',nf=$('fire').style.display==='none',k=m+nf+(HPF.ads?'a':'');if(k===hudK)return;hudK=k;
  for(const i of['sgun','crewbtn','tlview','extbtn'])$(i).classList.toggle('act',i===m);document.body.classList.toggle('nofire',nf);}
function extOff(){if(!ext)return;ext=false;extI=0;document.body.classList.remove('ext');$('extn').textContent='';$('extz').style.display='none';}
$('extn').addEventListener('click',()=>$('extbtn').click());
$('sgun').addEventListener('click',()=>{extOff();if(RUT.on)rutEnd();if(state==='play'){if(ckView){ckView=false;setTurret(cur,false);}}else if((state==='takeoff'||state==='landing')&&SET.tlv!=='turret'){SET.tlv='turret';saveSet();}});
/* pemilih: tekan pandangan lain terus bertukar, tidak perlu keluar dahulu */
for(const i of['crewbtn','tlview'])$(i).addEventListener('click',()=>extOff(),true);
$('radar').style.pointerEvents='auto';$('radar').addEventListener('click',()=>$('mapbtn').click());

/* kemas kandungan kad: kumpulan pilihan jadi satu bar bersegmen, jadual dalam panel */
function cardTidy(){const c=$('card');if(!c)return;c.classList.toggle('basec',!!c.querySelector('.bh'));for(const p of c.querySelectorAll('p')){const L=[];let n=p.nextSibling;while(n&&(n.nodeType===3&&!n.data.trim()||n.nodeType===1&&n.matches('button.sm')&&n.dataset.k)){if(n.nodeType===1)L.push(n);n=n.nextSibling;}
    if(L.length<2||L.some(b=>b.dataset.k!==L[0].dataset.k))continue;p.classList.add('seglb');const d=document.createElement('div');d.className='seg';p.after(d);L.forEach(b=>d.append(b));}
  if($('screen').classList.contains('menu')||$('screen').classList.contains('brief'))return;c.querySelectorAll(':scope>table').forEach(t=>{const d=document.createElement('div');d.className='bx';t.before(d);d.append(t);});}
new MutationObserver(cardTidy).observe($('card'),{childList:true});cardTidy();

/* nombor versi di menu; kalau tab lama masih terbuka sedangkan versi baru sudah naik, tawarkan muat semula */

function verChk(){if(performance.now()-verT<20000){verShow();return;}verT=performance.now();fetch('ver.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v>VER){verChk.n=j.v;verShow();}}).catch(()=>{});}
function verShow(){const d=$('ver');if(!d||!verChk.n)return;d.style.opacity='1';d.innerHTML='<button id="verb" style="width:100%">UPDATE READY · TAP TO RELOAD</button>';$('verb').addEventListener('click',()=>location.reload());}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('ver'))verChk();});

/* arah skrin: pelayar hanya membenarkan kunci arah dalam skrin penuh atau aplikasi terpasang; kalau tidak boleh, minta pemain pusingkan telefon */
const ORI={t:0,ok:false};
async function oriSet(tap){const w=SET.ori,so=screen.orientation;try{if(w==='auto'){ORI.ok=false;if(so&&so.unlock)so.unlock();if(tap&&document.fullscreenElement&&ORI.fs){ORI.fs=false;await document.exitFullscreen();}}
    else if(so&&so.lock){const app=matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches;if(!app&&!document.fullscreenElement&&tap&&document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen({navigationUI:'hide'});ORI.fs=true;}await so.lock(w==='land'?'landscape':'portrait');ORI.ok=true;}}catch(e){ORI.ok=false;}setTimeout(oriHint,500);}
function oriHint(){const p=innerHeight>innerWidth,w=SET.ori,bad=matchMedia('(pointer:coarse)').matches&&(w==='land'&&p||w==='port'&&!p),e=$('orih');e.classList.toggle('on',bad);if(bad){e.lastChild.textContent=w==='land'?'Turn your phone sideways':'Turn your phone upright';clearTimeout(ORI.t);ORI.t=setTimeout(()=>e.classList.remove('on'),6000);}}
addEventListener('resize',()=>{if(SET.ori!=='auto')setTimeout(oriHint,300);});
/* melintang: buang jalur bar status telefon. Hanya selepas ketukan (syarat pelayar), sekali setiap kali telefon dipusing; kalau pemain keluar dari skrin penuh, jangan paksa */
function fsLand(){const D=document;if(SET.fsl===false||!bsLs()||D.fullscreenElement||ORI.lt||!D.fullscreenEnabled||!matchMedia('(pointer:coarse)').matches)return;if(Math.min(screen.width,screen.height)-innerHeight<6)return;ORI.lt=true;ORI.fs=true;D.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});}
document.addEventListener('pointerup',fsLand,true);addEventListener('resize',()=>{if(innerHeight>innerWidth)ORI.lt=false;});
/* status kiri: masa tenang hanya HULL; kill, bilangan kapal dan ketinggian keluar bila bertempur, berlepas, mendarat, atau bila nilainya berubah */
const TLQ={s:'',t:0,al:0,c:0,co:0};
function tenStep(){if(++TLQ.c%12===0){const v=innerHeight>innerWidth?Math.max(0,...['jobc','rgbtn','egbtn','mdbtn','cdbtn','nvbtn','obbtn','lobtn','utbtn'].map(i=>{const j=$(i);return j&&j.offsetHeight?j.offsetTop+j.offsetHeight+10:0;})):0;if(v!==TLQ.co){TLQ.co=v;document.documentElement.style.setProperty('--cot',v+'px');}}   /* tegak: teks amaran turun ke bawah kad kerja */
  const n=performance.now(),k=$('kills').textContent+$('fort').textContent+(P.hull|0)/10+'|'+state+rstate;if(k!==TLQ.s||Math.abs(AL-TLQ.al)>120){TLQ.s=k;TLQ.al=AL;TLQ.t=n;}if(state!=='play'||flakRate>=.6||hyp>0||document.body.classList.contains('bnd'))TLQ.t=n;const q=n-TLQ.t>8000;if(document.body.classList.contains('tlq')!==q)document.body.classList.toggle('tlq',q);}
document.addEventListener('pointerup',()=>{if(SET.ori!=='auto'&&!document.fullscreenElement&&!ORI.tr){ORI.tr=true;oriSet(true);}},true);
if(SET.ori!=='auto')oriSet(false);
