/* ---------- SUSUNAN HUD: pemilih pandangan GUNNER / CREW / COCKPIT / EXTERIOR ---------- */
let hudK='';
function hudStep(){document.body.classList.toggle('ckv',!RUT.on&&!ext&&ckOn);const ck=state==='play'?ckView:state==='takeoff'||state==='landing'?SET.tlv!=='turret'&&!RUT.on:false,m=ext?'extbtn':RUT.on?'crewbtn':ck?'tlview':'sgun',nf=$('fire').style.display==='none',k=m+nf+(HPF.ads?'a':'');if(k===hudK)return;hudK=k;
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
