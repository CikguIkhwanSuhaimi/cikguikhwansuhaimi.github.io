/* ---------- ISYARAT: warna pengenalan hari itu (flare) dan panggilan kecemasan untuk kapal yang jatuh ke laut ----------
   Flare: bila menghampiri pantai sendiri semasa pulang, seseorang mesti menembak dua warna yang betul untuk jam itu. Ketua formasi biasanya buat; kapal yang bersendirian mesti buat sendiri.
   Terlepas atau salah = flak kita sendiri menembak sehingga mereka kenal kita. Ditembak oleh Dan (melalui hatch terbuka) atau Willi (stesen atas), dengan pistol sebenar di tangan.
   Kecemasan: kedudukan yang dihantar ialah ANGGARAN navigator, jadi ketepatan carta menentukan sama ada bot penyelamat mencari di tempat yang betul. */
const CDF={on:false,due:false,ok:false,done:false,t:0,ai:0,ld:0,fk:0,fT:0,nx:0,say:0,s:[],rows:[],at:0,sC:0,fl:[],pst:null,wk:0,fire:0,msg:'',mt:0,bad:0,h:''};
const CDC=[['R','RED',0xff3a24,'#e8402a'],['G','GREEN',0x46ff6a,'#3fae52'],['Y','YELLOW',0xffcf3a,'#f0b92e'],['W','WHITE',0xf4f2e6,'#f3ecd8']],cdOf=k=>CDC.find(c=>c[0]===k);
const cdMin=()=>{const s=tlClock();return(+s.slice(0,2))*60+(+s.slice(2));},cdHM=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
/* jadual hari ini: warna bertukar setiap tiga jam */
function cdMake(){const b=Math.floor(cdMin()/180)*180,P=[];for(const x of CDC)for(const y of CDC)if(x!==y)P.push(x[0]+y[0]);const L=[];for(let i=0;i<3;i++){const j=Math.random()*P.length|0;L.push(P.splice(j,1)[0]);}const k=Math.random()*3|0;CDF.rows=L.map((c,i)=>({a:(b+(i-k)*180+1440)%1440,c}));CDF.at=k;}
/* titik laluan pulang di atas pantai sendiri */
function cdCoast(){let P=null;const e=routeAt(routeL-.1);for(const p of LAND)if(pip(e.x,e.y,p)){P=p;break;}if(!P)return routeL-30;for(let s=routeL-1;s>sT;s-=1){const q=routeAt(s);if(!pip(q.x,q.y,P))return s+1;}return routeL-30;}
function cdReset(){for(const f of CDF.fl){scene.remove(f.s);f.s.material.dispose();}Object.assign(CDF,{due:false,ok:false,done:false,t:0,ai:0,ld:0,fk:0,fT:0,nx:0,s:[],rows:[],sC:0,fl:[],wk:0,fire:0,msg:'',bad:0});if(CDF.on)cdOff();SOS.q=null;SOS.t=0;}
const cdView=()=>RUT.on&&RUT.k===RGK&&!RUT.tk&&!RUT.gun&&!ext;
const cdCan=()=>state==='play'&&NET.role!=='client'&&CDF.due&&!CDF.ok&&!RB.need&&cdView()&&!stnOn()&&!paused&&!rutBomb()&&rutOk()&&!SG.jump&&!(HELP&&HELP.go&&HELP.k===RGK);
/* badan: Dan berdiri di bawah hatch terbuka, Willi di stesen atas; tangan kanan memegang pistol */
const CDT=[DE?'seat':'win','Firing the flares',[DE?[[-.62,1.62,-1.30],600,'suar',[-.25,1.13,-2.10],0]:[[-.05,2.2,-.7],600,'suar',[.13,.93,-1.40],0]],''];
const cdTask=()=>CDT,cdWork=k=>k===RGK&&CDF.wk>0&&!CDF.on?CDT:null;
function cdPistol(){if(CDF.pst||!ACT.length)return;const g=new THREE.Group(),m=new THREE.MeshPhongMaterial({color:0x4a4d4c,specular:0x777777,shininess:40}),w=new THREE.MeshPhongMaterial({color:0x4d3020,specular:0x221a14,shininess:12}),b=new THREE.MeshPhongMaterial({color:0x8d7640,specular:0x998855,shininess:50});
  const A=(q,mt,x,y,z,r)=>{const o=new THREE.Mesh(q,mt);o.position.set(x,y,z);if(r)o.rotation.set(...r);g.add(o);};
  A(new THREE.CylinderGeometry(.021,.021,.135,16,1,true),m,0,.085,-.030);A(new THREE.CylinderGeometry(.0245,.0245,.016,16),b,0,.148,-.030);A(new THREE.CylinderGeometry(.0225,.0205,.046,14),m,0,.006,-.030);A(new THREE.CylinderGeometry(.0085,.0085,.050,10),m,0,.000,-.030,[0,0,Math.PI/2]);A(new THREE.SphereGeometry(.0185,12,8).scale(1,.9,1.5),m,0,.006,-.004);A(new THREE.BoxGeometry(.007,.022,.010),m,0,.030,.012,[-.5,0,0]);A(new THREE.CylinderGeometry(.0165,.019,.095,10),w,0,-.004,.030,[1.25,0,0]);A(new THREE.TorusGeometry(.017,.0032,6,14),m,0,-.022,-.010,[0,Math.PI/2,0]);
  g.visible=false;ACT[0].W.add(g);CDF.pst=g;}
const _cdV=new THREE.Vector3(),_cdD=new THREE.Vector3();
function cdHeld(){const R=hdBrain(RGK),A=krAct(RGK);return R&&A&&R.cur===CDT&&Math.abs(R.to-R.s)<.05&&(A.iR||0)>.9?A:null;}
/* dua bola warna keluar dari satu titik di dunia */
function cdShoot(o,code,big){[...code].forEach((k,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:cdOf(k)[2],blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));s.position.copy(o);s.scale.set(1,1,1);scene.add(s);CDF.fl.push({s,v:new V3(rnd(-2,2)+(i?5:-5),rnd(24,29),rnd(2,6)),t:-i*.35,b:big||1});});dlAdd(o,1.4,30,3200,.5);if(AC&&!muted){noiseBurst(.22,'lowpass',900,220,.16);}}
function cdFx(dt){for(let i=CDF.fl.length-1;i>=0;i--){const f=CDF.fl[i];f.t+=dt;if(f.t<0){f.s.visible=false;continue;}f.s.visible=true;f.v.y-=9.8*dt*.75;f.v.z+=((WD.on?0:34)-f.v.z)*dt*(WD.on?.1:.45);f.s.position.addScaledVector(f.v,dt);const q=(1.5+Math.min(1.6,f.t*1.4)+Math.sin(f.t*31)*.2)*f.b;f.s.scale.set(q,q,1);f.s.material.opacity=clamp(1.3-f.t/5.5,0,1);if(f.t>7){scene.remove(f.s);f.s.material.dispose();CDF.fl.splice(i,1);}}}
const cdRight=c=>c===CDF.rows[CDF.at].c;
/* kesan satu tembakan */
function cdFire(code,ai){if(!ai)CZ.s.cm=1;const A=cdHeld();if(A&&CDF.pst){CDF.pst.localToWorld(_cdV.set(0,.17,-.03));}else{_cdV.set(0,1.6,DE?-2.4:-1.4);P.m.localToWorld(_cdV);}cdShoot(_cdV,code);if(!ai&&RUT.on){shake=Math.max(shake,.10);vib(30);}CDF.fire=.25;
  if(cdRight(code)){CDF.ok=true;CDF.due=false;CDF.wk=0;tlAdd('Recognition flares fired');if(!TRN.on){radio(RGN+': Flares away.');const w=CDF.fk>0;CDF.fk=0;setTimeout(()=>{if(state==='play')radio(w?'Pilot: They stopped. They know us now.':'Pilot: Good. Nobody is shooting at us.');},3600);}return true;}
  CDF.bad++;if(!TRN.on)radio(RGN+': Wrong colors! Loading again!');if(CDF.fk>0)CDF.fT=Math.max(0,CDF.fT-4);return false;}
/* ---- setiap bingkai ---- */
function cdStep(dt){const b=$('cdbtn'),v=cdCan()?'block':'none';if(b.style.display!==v)b.style.display=v;b.classList.toggle('sig',CDF.due);cdFx(dt);cdPistol();
  if(CDF.pst){const A=cdHeld(),on=!!A;CDF.pst.visible=on&&!(HELP&&HELP.go&&HELP.k===RGK);if(on){A.G.updateMatrixWorld(true);kbPalm(A,1,_cdD);CDF.pst.position.copy(_cdD);CDF.fire=Math.max(0,CDF.fire-dt);CDF.pst.rotation.set(DE?.80:.06,0,DE?.10:-.05);CDF.pst.position.y+=.012;CDF.pst.rotation.x+=CDF.fire*1.1;}}
  if(state!=='play'){if(CDF.on)cdOff();if(state!=='landing'&&!WD.on&&(CDF.rows.length||SOS.q||CDF.fl.length))cdReset();return;}
  ssStep(dt);if(NET.role==='client')return;
  if(!TRN.on&&rstate==='out'&&!CDF.done){if(!CDF.sC){CDF.sC=cdCoast();CDF.say=0;}
    if(!CDF.due&&!CDF.ok&&rs>=CDF.sC-Math.min(75,(CDF.sC-sT)*.9)){cdMake();CDF.due=true;CDF.t=0;const c=crw(RGK),sk=c&&c.sk?c.sk.lead:.6;CDF.ai=rnd(9,15)+9*(1-Math.min(1,sk+trS('radio')));CDF.ld=!nvLead()&&Math.random()<.86?rnd(6,13):0;if(c&&!c.dead)radio(RGN+': Our coast is ahead. I need the flares for this hour.');}
    if(CDF.due){CDF.t+=dt;ff=Math.min(ff,1);const c=crw(RGK),R=hdBrain(RGK),bz=c.dead||c.ox>0||HELP&&HELP.k===RGK||R&&R.gun&&rutNear();
      if(CDF.ld&&CDF.t>CDF.ld){const w=wingmen.find(w=>w.sl===0&&w.ok)||wingmen.find(w=>w.ok);CDF.ld=0;if(w&&w.m){w.m.getWorldPosition(_cdV);_cdV.y+=2.4;cdShoot(_cdV,CDF.rows[CDF.at].c,2);CDF.due=false;CDF.ok=true;CDF.wk=0;if(CDF.on)cdOff();radio('Pilot: Lead has fired the flares. They know us.');}}
      /* dia sendiri buat bila pemain tidak buat: berjalan ke hatch, muat, tembak */
      if(CDF.due&&!CDF.on){if(!bz&&!(RUT.on&&RUT.k===RGK&&RG.on)){CDF.ai-=dt;if(CDF.ai<5&&!CDF.wk){CDF.wk=1;if(R&&!R.gun)rutNext(R);}if(CDF.ai<=0&&(cdHeld()||CDF.ai<-7)){const sk=c.sk?c.sk.lead:.6;let k=CDF.rows[CDF.at].c;if(Math.random()>.80+.18*sk)k=k[1]+k[0];if(!cdFire(k,1))CDF.ai=rnd(6,9);if(R)R.lt=1e4;}}else CDF.wk=0;}}
    /* belum kenal kita di atas pantai sendiri: flak kita bermula sebagai amaran, makin rapat */
    if(CDF.due&&rs>=CDF.sC-1&&CDF.t>16&&!CDF.fk){CDF.fk=1;CDF.fT=0;CDF.nx=.4;radio('Pilot: Our own guns are shooting at us! Where are those flares?');show('OWN FLAK · FIRE THE FLARES');tlAdd('Fired on by our own flak');}
    if(CDF.fk){CDF.fT+=dt;if((CDF.nx-=dt)<=0){CDF.nx=rnd(.9,1.7);const e=Math.max(95,300-CDF.fT*8),z=-SPEED*.3;for(let i=0;i<2;i++)flakBurst(rnd(-e,e),rnd(-e*.5,e*.5),rnd(-e,e)+z,true);}if(CDF.fT>30){CDF.fk=0;CDF.due=false;CDF.done=true;CDF.wk=0;if(CDF.on)cdOff();radio('Control: Hold your fire! Hold your fire! They are ours!');}}
    if(CDF.ok)CDF.done=true;}
  if(!CDF.on)return;if(!cdView()&&!(RUT.on&&RUT.k===RGK&&PIL.on)||rutBomb()){cdOff();return;}
  ff=Math.min(ff,.12);if(CDF.mt>0&&(CDF.mt-=dt)<=0){if(CDF.ok&&!CDF.due){cdOff();return;}CDF.msg='';}if((CDF.fr=(CDF.fr||0)+1)%6===0)cdUi();if(CDF.fr%15===1)cdSize();}
/* ---- panel ---- */
function cdOpen(){if(!cdCan())return;CDF.on=true;CDF.s=[];CDF.msg='';CDF.mt=0;CDF.wk=0;document.body.classList.add('rgo','cdo');rutTask(CDT,RUT);cdUi();cdSize();requestAnimationFrame(cdSize);sfxClunk(.3);}
function cdOff(){if(!CDF.on)return;CDF.on=false;document.body.classList.remove('rgo','cdo');if(RUT.on)RUT.lt=1e4;}
function cdUi(){const s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;},full=CDF.s.length===2;s('cdn','COLORS OF THE DAY');s('cdi',gpTx(CDF.msg||(full?'Loaded. Tap FIRE when you are sure.':'Find the time now in the table, then load both colors in the same order.')));
  const dot=k=>`<i style="background:${cdOf(k)[3]}"></i><span>${cdOf(k)[1]}</span>`,h=`<div class="now"><span>TIME NOW</span><b>${cdHM(cdMin())}</b></div>`+CDF.rows.map(r=>`<div><b>${cdHM(r.a)} - ${cdHM((r.a+180)%1440)}</b><em>${dot(r.c[0])}</em><em>${dot(r.c[1])}</em></div>`).join('');if(CDF.h!==h){CDF.h=h;$('cdt').innerHTML=h;}
  const L=CDF.s.join('');if(CDF.h2!==L){CDF.h2=L;$('cdl').innerHTML=[0,1].map(i=>CDF.s[i]?`<div class="on"><i style="background:${cdOf(CDF.s[i])[3]}"></i>${cdOf(CDF.s[i])[1]}</div>`:`<div>${i?'SECOND':'FIRST'}</div>`).join('');}
  const g=$('cdgo');if(g.disabled!==!full)g.disabled=!full;}
function cdPick(k){if(CDF.ok)return;if(CDF.s.length>=2)CDF.s=[];CDF.s.push(k);CDF.msg='';sfxClunk(.35);cdUi();}
function cdGo(){if(!CDF.on||CDF.s.length<2||CDF.ok)return;const c=CDF.s.join('');CDF.s=[];const ok=cdFire(c);CDF.msg=ok?'Right colors. They know us now.':'Wrong colors. Check the time and load again.';CDF.mt=ok?1.8:5;cdUi();}
function cdSize(){document.documentElement.style.setProperty('--rgh',$('cdui').offsetHeight+'px');}
$('cdc').innerHTML=CDC.map(c=>`<button data-k="${c[0]}"><i style="background:${c[3]}"></i>${c[1]}</button>`).join('');$('cdc').addEventListener('click',e=>{const b=e.target.closest('button');if(b)cdPick(b.dataset.k);});
$('cdgo').addEventListener('click',cdGo);$('cdx').addEventListener('click',cdOff);$('cdbtn').addEventListener('click',cdOpen);addEventListener('resize',()=>CDF.on&&cdSize());

/* ================= KAPAL DI LAUT ================= */
const SOS={q:null,t:0};
/* baru jatuh: peluang diselamatkan asal rendah, sehingga kedudukan dihantar */
function ssNew(w){const bad=weather==='fog'||weather==='night';w.sv=clamp(rnd(.10,.28)-(bad?.06:0),.05,.3);w.ss='none';if(NET.role==='client'||TRN.on)return;SOS.q=w;SOS.t=0;setTimeout(()=>{if(state==='play'&&SOS.q===w)radio('Pilot: Radio, send their position!');},4200);}
function ssStep(dt){const w=SOS.q;if(!w||NET.role==='client')return;SOS.t+=dt;const c=crw(RGK);if(!RG.j&&!rutBomb()&&SOS.t>3.5&&c&&!c.dead&&!(NY.mute>0)&&!RB.rd)rgNew('sos');if(SOS.t>150)ssLost();}
function ssLost(){const w=SOS.q;SOS.q=null;if(RG.j&&RG.j.k==='sos')RG.j=null;if(!w||w.self)return;tlAdd('No position sent for '+w.name);radio('Pilot: Did anybody get their position out?');}
/* q = mutu Morse; ralat = beza anggaran navigator dengan kedudukan sebenar */
function ssSent(q){const w=SOS.q;SOS.q=null;if(!w)return;const a=nvEst(),b=nvAt(),e=Math.hypot(a.x-b.x,a.y-b.y)*KMU+(1-q)*9,bad=weather==='fog'||weather==='night',ok=e<11;w.er=e;w.ss=ok?'exact':'off';w.sv=clamp(w.sv+(ok?.62-.022*e:.16)*(bad?.72:1)-(SOS.t>60?.12:0),.08,.95);
  if(w.self){radio(RGN+': Our position is out. They answered.');tlAdd('Our own position sent');return;}
  radio(RGN+': I have sent their position. The rescue boat is on its way.');tlAdd('Position of '+w.name+' sent');setTimeout(()=>{if(state==='play')radio(ok?'Control: We have them. The boat is picking them up now.':'Control: The boat is at your position. There is nothing there.');},15000);}
