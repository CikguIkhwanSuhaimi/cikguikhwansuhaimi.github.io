/* ---------- SUSUNAN HUD: pemilih pandangan GUNNER / CREW / COCKPIT / EXTERIOR ---------- */
let hudK='';
function hudStep(){const ck=state==='play'?ckView:state==='takeoff'||state==='landing'?SET.tlv!=='turret'&&!RUT.on:false,m=ext?'extbtn':RUT.on?'crewbtn':ck?'tlview':'sgun',nf=$('fire').style.display==='none',k=m+nf+(HPF.ads?'a':'');if(k===hudK)return;hudK=k;
  for(const i of['sgun','crewbtn','tlview','extbtn'])$(i).classList.toggle('act',i===m);document.body.classList.toggle('nofire',nf);}
function extOff(){if(!ext)return;ext=false;extI=0;document.body.classList.remove('ext');$('extn').textContent='';$('extz').style.display='none';}
$('extn').addEventListener('click',()=>$('extbtn').click());
$('sgun').addEventListener('click',()=>{extOff();if(RUT.on)rutEnd();if(state==='play'){if(ckView){ckView=false;setTurret(cur,false);}}else if((state==='takeoff'||state==='landing')&&SET.tlv!=='turret'){SET.tlv='turret';saveSet();}});
/* pemilih: tekan pandangan lain terus bertukar, tidak perlu keluar dahulu */
for(const i of['crewbtn','tlview'])$(i).addEventListener('click',()=>extOff(),true);
$('radar').style.pointerEvents='auto';$('radar').addEventListener('click',()=>$('mapbtn').click());
