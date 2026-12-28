/* ---------- PEMERHATI FORMASI: Walt dari ekor (B-17), Otto dari gondola (He 111) ----------
   Ketua hanya tahu apa yang dilaporkan. Lapor kapal mana, apa jadi, berapa payung terjun. Laporan betul mengubah keputusan ketua dan peluang diselamatkan; laporan salah mengurangkan kepercayaan. */
const OBL=DE?'Otto':'Walt',OBR=DE?'Hank':'Walt',OBKS=DE?[1,2,3,0]:[4,1,2,3],obR=k=>HDSP[k]||OBR,OBW=[['fire','ON FIRE'],['eng','ENGINE OUT'],['lag','FALLING BEHIND'],['down','GOING DOWN']];
const obSay={fire:'is on fire',eng:'has an engine out',lag:'is falling behind',down:'is going down'};
/* keadaan sebenar sesebuah kapal sekarang */
function obTrue(w){const S=new Set();if(!w.ok||w.state==='lost'||w.state==='gone'){if((OV.dn.get(w)||-999)>mt-75&&w.endk==='shot')S.add('down');return S;}if(w.fire&&w.fire.some(Boolean))S.add('fire');if(w.e&&w.e.some(v=>v<=0))S.add('eng');if((w.fd||0)>60||w.left)S.add('lag');return S;}
const obKey=(w,k)=>wingmen.indexOf(w)+k;
/* kapal yang betul-betul nampak dari tempat dia: di belakang atau tepi */
const obFar=w=>w.m.position.length()<2600&&w.state!=='gone'&&!(weather==='fog'&&w.m.position.length()>420);
/* siapa yang ada tingkap menghala ke situ: ekor untuk belakang, bola atau gondola untuk bawah, pinggang untuk sisi, dorsal untuk atas */
function obDir(p){const h=Math.hypot(p.x,p.z)||1,el=Math.atan2(p.y,h)*57.3,b=Math.atan2(Math.abs(p.x),p.z)*57.3,sd=p.x<0?2:3;   /* b: 0 = tepat di belakang */
  const L=DE?[b<75&&el<4&&el>-60?1:-1,b>42&&b<128&&el>-38&&el<38?sd:-1,b<115&&el>2?0:-1]:[b<62&&el>-9&&el<30?4:-1,b>44&&b<130&&el>-32&&el<36?sd:-1,el<-6?1:-1];return L.filter(k=>k>=0&&!GOFF.has(k)&&!crw(k).dead);}
const obBest=w=>{if(!w.m||!obFar(w))return-1;const d=OV.dk&&OV.dk.get(w);if(d!==undefined)return crw(d).dead?-1:d;const L=obDir(w.m.position);return L.length?L[0]:-1;};
const obSee=w=>obBest(w)>=0;
function obNews(){for(const w of wingmen){if(!w.m)continue;for(const k of obTrue(w))if(!OV.rp.has(obKey(w,k)))return[w,k];}return null;}
function obReset(){OV.rp=new Set();OV.dn=new Map();OV.dk=new Map();OV.vs=[];OV.t={};OV.cr=1;OV.sel=0;OV.wh='';OV.ch=0;OV.kn=new Map();OV.nOk=OV.nBad=0;if(OV.on)obOff();}
const obView=()=>RUT.on&&OBKS.includes(RUT.k)&&!RUT.tk&&!rutNear()&&!ext;
const obCan=()=>state==='play'&&NET.role!=='client'&&(rstate==='in'||rstate==='out')&&obView()&&!stnOn()&&!BS.on&&!rutBomb()&&rutOk()&&!SG.jump&&!(HELP&&HELP.go&&HELP.k===RUT.k);
function obOpen(){if(!obCan())return;OV.on=true;OV.wh='';OV.ch=0;OV.msg='';OV.mt=0;document.body.classList.add('rgo','obo');rutTask(obTask(),RUT);obUi();obSize();requestAnimationFrame(obSize);sfxClunk(.3);}
function obOff(){if(!OV.on)return;OV.on=false;document.body.classList.remove('rgo','obo');if(RUT.on)RUT.lt=1e4;}
const OBAT=DE?{0:'seat',1:'gon',2:'gun',3:'gun'}:{1:'gun',2:'gun',3:'gun',4:'gun'},OBLK=DE?{0:[0,1.4,12],1:[0,-.7,12],2:[-14,.2,2],3:[14,.2,2]}:{1:[0,-3,12],2:[-14,.2,6],3:[14,.2,6],4:[0,.6,40]};
const obTask=()=>[OBAT[RUT.k],'Watching the formation',[[OBLK[RUT.k],600]],''];
/* hantar laporan: dibandingkan dengan keadaan sebenar */
function obSend(w,k,ch,ai,by){const OBR=obR(by===undefined?RUT.k:by),T=obTrue(w),ok=T.has(k),nm=w.name;OV.rp.add(obKey(w,k));radio(`${OBR}: ${nm} ${obSay[k]}.`);
  if(!ok){OV.nBad++;OV.rp.delete(obKey(w,k));OV.cr=Math.max(.2,OV.cr-.35);OV.last={ok:false};setTimeout(()=>{if(state==='play')radio('Pilot: Say again? He looks fine from up here.');},3000);return false;}
  OV.nOk++;if(!ai)CZ.s.om=1;OV.last={ok:true,e:0};if(k==='lag'||k==='eng'){OV.kn.set(w,mt);if(FRM.dec>3)FRM.dec=rnd(1.5,3);}
  if(k==='down'){const c=NY.ch.slice().reverse().find(c=>c.n===nm);if(c){c.rep=ch;OV.last.e=Math.abs(ch-c.ch);}setTimeout(()=>{if(state!=='play')return;radio(ch?`${OBR}: I count ${NUMW[ch]} chute${ch>1?'s':''}.`:`${OBR}: No chutes. I do not see any chutes.`);if(ch)setTimeout(()=>{if(state==='play')radio('Pilot: Mark their position on the chart.');},3400);},2600);}
  else if(!ai)setTimeout(()=>{if(state==='play')radio('Pilot: Good eyes. Passing it to the lead.');},3000);
  return true;}
/* ketua: laporan segar menaikkan peluang dia memperlahankan kumpulan */
const obLead=w=>{const t=OV.kn&&OV.kn.get(w);return t!==undefined&&mt-t<120?.16*OV.cr:-.07;};
function obStep(dt){const b=$('obbtn'),v=obCan()&&(RUT.k===OBK||OV.nw&&obBest(OV.nw[0])===RUT.k)?'block':'none';if(b.style.display!==v)b.style.display=v;if(!OV.rp)obReset();if(state!=='play'){if(OV.on)obOff();return;}
  if(NET.role!=='client'){for(const w of wingmen)if(w.m&&!w.ok&&w.endk==='shot'&&!OV.dn.has(w)){OV.dn.set(w,mt);const L=obDir(w.m.position);OV.dk.set(w,L.includes(OBK)?OBK:L.length?L[0]:OBK);}
    OV.nw=obNews();b.classList.toggle('sig',!!OV.nw&&RUT.on&&obBest(OV.nw[0])===RUT.k);
    /* dia sendiri melapor bila pemain tidak buat: lambat atau terlepas ikut kemahiran dan keadaan */
    if(OV.nw&&!OV.on&&!TRN.on){const[w,k]=OV.nw,i=obKey(w,k),bk=obBest(w),c=crw(bk<0?OBK:bk),sk=Math.min(1,((c.sk&&c.sk.lead)||.5)+trS('obs'));if(OV.t[i]===undefined)OV.t[i]=rnd(6,12)+14*(1-sk)+(RUT.on&&RUT.k===bk?8:0);OV.t[i]-=dt*(krFoe&&krFoe()?.45:1);
      if(OV.t[i]<=0){if(!c.dead&&bk>=0&&Math.random()<.55+.35*sk){const r=k==='down'?NY.ch.slice().reverse().find(c=>c.n===w.name):null,n=r?clamp(r.ch+(Math.random()<.35*(1-sk)?(Math.random()<.5?-1:1):0),0,DE?5:10):0;obSend(w,k,n,true,bk);}else OV.rp.add(i);}}}
  if(!OV.on)return;if(!obView()||rutBomb()||rstate!=='in'&&rstate!=='out'){obOff();if(rutNear())show(crw(RUT.k).name.toUpperCase()+' IS ON HIS GUN');return;}
  ff=Math.min(ff,.12);if(OV.mt>0&&(OV.mt-=dt)<=0)OV.msg='';if((OV.fr=(OV.fr||0)+1)%6===0)obUi();if(OV.fr%15===1)obSize();}
function obUi(){const s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;};s('obn','FORMATION REPORT');s('obi',gpTx(OV.msg||'Drag to look around. Tap a ship, then what you see.'));
  const h=wingmen.map((w,i)=>`<button data-s="${i}" class="${OV.sel===i?'on':''}">${w.name}</button>`).join('');if(OV.h1!==h){OV.h1=h;$('obs').innerHTML=h;$('obs').style.gridTemplateColumns=`repeat(${wingmen.length},1fr)`;}
  const k=OBW.map(q=>`<button data-w="${q[0]}" class="${OV.wh===q[0]?'on':''}">${q[1]}</button>`).join('');if(OV.h2!==k){OV.h2=k;$('obw').innerHTML=k;}
  const d=OV.wh==='down';if($('obc').classList.contains('off')===d)$('obc').classList.toggle('off',!d);s('obt',OV.ch===0?'No chutes':OV.ch+(OV.ch===1?' chute':' chutes'));const g=$('obgo');if(g.disabled!==!OV.wh)g.disabled=!OV.wh;}
/* nama pada setiap kapal yang dia pandang: huruf di ekor memang boleh dibaca dari jarak ini. Tekan nama = pilih kapal itu */
const _obV=new THREE.Vector3(),_obR=new THREE.Raycaster(),_obD=new THREE.Vector3();
/* garis pandang sebenar: dinding, rangka dan bumbung kapal sendiri menghalang, kaca dan udara tidak. Satu kapal setiap beberapa bingkai */
function obRay(){if((OV.rf=(OV.rf||0)+1)%4)return;const n=wingmen.length,i=(OV.ri=((OV.ri||0)+1)%n),w=wingmen[i];if(!w.m)return;if(!OV.ob){OV.ob=[];P.m.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh)return;const m=o.material;if(!Array.isArray(m)&&(!m||m.transparent||m.visible===false))return;let q=o,ok=true;while(q&&q!==P.m){if(q.userData&&q.userData.gunPiv||q.type==='Bone')ok=false;q=q.parent;}if(ok)OV.ob.push(o);});}
  const vs=o=>{while(o){if(!o.visible)return false;if(o===P.m)return true;o=o.parent;}return false;};let c=0;for(const dy of[0,3]){_obD.copy(w.m.position);_obD.y+=dy;_obD.sub(camera.position).normalize();_obR.set(camera.position,_obD);_obR.near=.35;_obR.far=16;if(!OV.ob.some(o=>vs(o)&&_obR.intersectObject(o,false).some(h=>{const m=Array.isArray(o.material)?o.material[h.face&&h.face.materialIndex||0]:o.material;return m&&!m.transparent&&m.visible!==false;})))c++;}OV.vs[i]=c>0;}
function obTags(){const B=$('obtg');if(!OV.on){if(B.firstChild)B.innerHTML='';return;}while(B.children.length<wingmen.length){const b=document.createElement('button'),i=B.children.length;b.addEventListener('click',()=>{OV.sel=i;sfxClunk(.2);obUi();});B.append(b);}
  camera.updateMatrixWorld();obRay();const h=innerHeight-(bsLs()?0:$('obui').offsetHeight),W=innerWidth-(bsLs()?$('obui').offsetWidth:0);wingmen.forEach((w,i)=>{const b=B.children[i];let on=!!w.m&&(w.ok||(OV.dn.get(w)||-999)>mt-60)&&obFar(w)&&OV.vs[i];if(on){_obV.copy(w.m.position);_obV.y+=w.m.position.length()*.012+3.5;_obV.project(camera);const x=(_obV.x+1)/2*innerWidth,y=(1-_obV.y)/2*innerHeight;on=_obV.z<1&&x>26&&x<W-26&&y>104&&y<h-8;if(on)b.style.transform=`translate(${x.toFixed(0)}px,${y.toFixed(0)}px) translate(-50%,-100%)`;}
    const v=on?'block':'none';if(b.style.display!==v)b.style.display=v;if(b.textContent!==w.name)b.textContent=w.name;b.classList.toggle('on',OV.sel===i);});}
function obGo(){if(!OV.on||!OV.wh)return;const w=wingmen[OV.sel];if(OV.rp.has(obKey(w,OV.wh))){OV.msg='You already reported that.';OV.mt=4;obUi();return;}const ok=obSend(w,OV.wh,OV.ch);OV.msg=ok?'Report sent.':'That was wrong. Look again.';OV.mt=5;OV.wh='';OV.ch=0;sfxClunk(.4);obUi();}
function obSize(){document.documentElement.style.setProperty('--rgh',$('obui').offsetHeight+'px');}
$('obs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){OV.sel=+b.dataset.s;sfxClunk(.2);obUi();}});$('obw').addEventListener('click',e=>{const b=e.target.closest('button');if(b){OV.wh=b.dataset.w;sfxClunk(.2);obUi();requestAnimationFrame(obSize);}});
$('obm').addEventListener('click',()=>{OV.ch=Math.max(0,OV.ch-1);obUi();});$('obp').addEventListener('click',()=>{OV.ch=Math.min(DE?5:10,OV.ch+1);obUi();});$('obgo').addEventListener('click',obGo);$('obx').addEventListener('click',obOff);$('obbtn').addEventListener('click',obOpen);addEventListener('resize',()=>OV.on&&obSize());
/* controller untuk panel jurutera, perawat dan pemerhati */
function gpExtra(hit,rep,dt,down){const id=JU.on?'egui':OV.on?'obui':CDF.on?'cdui':WT.on?'wtui':'';
  if(MD.on){GP.ma=down('use')||down('fire');if(hit('back'))mdOff();return true;}
  if(UT.on)return utPad(hit,rep,dt,down);
  if(!id)return false;const R=$(id);if(GP.foc&&(!GP.foc.isConnected||!R.contains(GP.foc))){const o=GP.fk;GP.foc=null;const m=o&&gpItems(R).find(e=>gpKey(e)===o);if(m)gpFocus(m,false);}
  if(!GP.foc){const L=gpItems(R).filter(e=>!/x$/.test(e.id));if(L[0])gpFocus(L[0],false);}
  if(rep('vext')||rep('ly-'))gpMove(R,0,-1);else if(rep('vck')||rep('ly+'))gpMove(R,0,1);else if(rep('vgun')||rep('lx-'))gpMove(R,-1,0);else if(rep('vcrew')||rep('lx+'))gpMove(R,1,0);
  if(JU.on)for(const[k,d]of[['prev',-1],['next',1]])if(hit(k)){const n=EGI.length,i=EGI.indexOf(JU.sel);JU.sel=EGI[(i+d+n)%n];JU.msg='';juUi();}
  if(OV.on){const lx=GP.lx,ly=GP.ly;GP.lx=GP.ly=0;gpLook(dt);GP.lx=lx;GP.ly=ly;}
  if(WT.on&&WT.j&&!WT.j.ai&&WT.j.ph==='swing'){if(hit('use')||hit('fire')){wtHeave();return true;}}
  if(hit('use')&&GP.foc){GP.fk=gpKey(GP.foc);gpTap(GP.foc);gpBuzz(.15,.35,45);}if(hit('back')){gpFocus(null);if(JU.on)juOff();else if(CDF.on)cdOff();else if(WT.on)wtOff();else obOff();}return true;}
function gpExtraM(p){if(RM.on){if(JL.on&&!RM.ui){jlMarks(p);return true;}if(GP.foc)p(GP.foc,'use');return true;}if(MD.on){p($('mdx'),'back');return true;}if(JU.on){p($('egx'),'back');const B=$('egd').children;p(B[0],'prev');p(B[B.length-1],'next');return true;}if(OV.on){p($('obx'),'back');return true;}if(WD.on){p($('wdb')||$('wdf')||GP.foc,'use');return true;}if(WT.on){p($('wtx'),'back');p(WT.j&&WT.j.ph==='swing'?$('wtg').lastChild:GP.foc,'use');return true;}if(UT.on){p($('utx'),'back');if(GP.foc)p(GP.foc,'use');return true;}if(CDF.on){p($('cdx'),'back');if(GP.foc)p(GP.foc,'use');return true;}return false;}
