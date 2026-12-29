/* ---------- TEROPONG BOM: pemain mengambil tempat bombardier semasa bomb run ----------
   Fizik sebenar, bukan skrip: sasaran bergerak di bawah (SPEED) dan hanyut ke sisi ikut angin; pemain mengekalkan silang pada sasaran.
   Setiap pembetulan mengajar teropong kadar gerakan (macam tombol kadar Norden); bom dilepaskan bila sudut pandang bertemu sudut jatuh yang dikira dari
   anggaran pemain itu sendiri. Salah kadar atau salah titik = bom jatuh pendek, panjang atau ke sisi, dan peratus dikira dari tempat bom betul-betul jatuh. */
const BS={on:false,wait:false,use:false,done:false,oth:false,rt:0,vx:0,x:0,cx:0,A:{x:0,z:0},R:{x:0,z:90},tr:0,uy:0,up:0,st:0,hint:0,res:null,hit:[],pend:null,fov:0,ang:0,drop:0,tm:0,G:0,said:false};
const BSI=[['SALVO','ALL TOGETHER',.06],['TRAIN','100 FT APART',.34],['TRAIN','250 FT APART',.85]];if(DE){BSI[1][1]='30 M APART';BSI[2][1]='75 M APART';}
const BSP=DE?[.12,-1.75,-7.9]:[0,-2.75,-10.35],BSK=5,BSF=17;   /* mata teropong di bawah hidung; medan pandang dalam bulatan (darjah) */
const _bsV=new THREE.Vector3(),_bsW=new THREE.Vector3();
const bsLead=()=>!!mis&&(mis.pos==='lead'||SG.sep);
const bsSolo=()=>!!mis&&(mis.slot==='lead'&&mis.pos==='lead'||SG.sep);
const bsMan=()=>{const c=CREW[BSK];return !!c&&!c.dead&&c.hurt!==2&&!(c.ox>0)&&!GOFF.has(BSK)&&!NET.occ.has(BSK)&&!(HELP&&HELP.go&&HELP.k===BSK);};
const bsCan=()=>state==='play'&&rstate==='bomb'&&!bombDropped&&!BS.on&&!BS.wait&&NET.role!=='client'&&!paused&&!!tgtG&&!(mis&&mis.radar)&&!SG.jump&&!!KRON.v&&rutOk()&&bsMan()&&bombT<BOMB_DROP-3;
/* balistik yang sama dengan updateBombs: masa jatuh dan berapa jauh bom ketinggalan di belakang kapal */
function bsFall(){const key=Math.round(ground.position.y/20);if(BS.fk===key)return BS.f;let y=-.4,z=0,vy=0,vz=0,t=0;const h=1/30,g=ground.position.y+120;while(y>g&&t<60){t+=h;vy-=(9.8+18.2*clamp((t-1.2)/1.6,0,1))*h;if(t>.6)vz+=2.5*h;y+=vy*h;z+=vz*h;}BS.fk=key;return BS.f={t,z:z+(DE?-4.4:-3.2)};}
/* mula bomb run: sasaran jarang tepat di hadapan; ketua kumpulan (AI atau pemain) membelokkan formasi ke arahnya */
function bsBegin(){BS.seen=false;Object.assign(BS,{on:false,wait:false,use:false,done:false,oth:false,rt:BOMB_DROP,res:null,pend:null,said:false,hit:[],fk:null,miss:0});BS.x=rnd(110,300)*(Math.random()<.5?-1:1);const sml=smBomb();BS.wd=windX*.55+(sml?rnd(5,8)*(Math.random()<.5?-1:1):0);BS.vx=BS.wd;BS.lx=rnd(-1,1)*18;BS.G=bsAI();if(sml)BS.G=Math.max(20,BS.G-13);if(!TRN.on&&smHv())BS.G=Math.max(20,BS.G-5);}
/* ketepatan bombardier AI: kerosakan, kehilangan, goncangan, angin, dan kemahirannya sendiri (Lt. asal = 0) */
function bsAI(){const bs=bsT?bsA/bsT:0,c=CREW[BSK],sk=c&&c.sk?((bsMan()?c.sk.lead:.15)-.5)*16:0;let p=Math.round(clamp(92-(100-P.hp)*.45-stats.lost*6-bs*26-Math.abs(windX)*.6+sk+rnd(-4,4),30,98));
  if(mis&&mis.slot==='lead'&&mis.pos==='lead')p=Math.min(98,p+5);if(mis&&mis.radar)p=Math.round(p*.45);if(tgtG&&tgtG.userData.smk)p=Math.round(p*.82);return p;}
/* gerak sisi: kelajuan sisi berubah perlahan kerana seluruh formasi mesti berpusing bersama */
function bsDrift(dt){if(!tgtG||rstate!=='bomb'&&!bombs.length)return;const F=bsFall(),own=BS.on&&bsLead()&&!bombDropped;
  if(!bombDropped){const lx=own?BS.A.x:BS.x,lv=own?BS.R.x:BS.vx,tl=Math.max(3,F.t+Math.max(0,BOMB_DROP-bombT)*.55),want=-(lx-(own?0:BS.lx))/tl;BS.cmd=clamp((want-lv)/7,-1,1);BS.vx+=clamp((want-lv)*.55,-1.15,1.15)*dt;if(own)BS.R.x+=clamp((want-lv)*.55,-1.15,1.15)*dt;BS.vx=clamp(BS.vx,-22,22);}
  const d=BS.vx*dt;BS.x+=d;tgtG.position.x=BS.x;if(cruiseGround&&groundTile)for(const t of[landTexD,landLightsTex])t.offset.x-=d/groundTile;}
function bsOpen(){if(!bsCan())return;const i=RUTA.findIndex(a=>a.k===BSK);BS.back=RUT.on?RUT.i:-1;BS.bcur=cur;if(!RUT.on||RUT.k!==BSK)rutStart(i);if(!RUT.on)return;BS.wait=true;BS.wt=0;}
function bsIn(){BS.wait=false;BS.on=BS.use=true;BS.tm=0;BS.st=1;BS.hint=0;BS.uy=userYaw;BS.up=userPitch;BS.fov=camera.fov;BS.near=camera.near;
  const c=CREW[BSK],e=1.25-.6*clamp(c&&c.sk?c.sk.lead:.5,0,1);   /* anggaran awal datang dari bombardier: makin mahir, makin dekat */
  const s=()=>(Math.random()<.5?-1:1)*rnd(.45,1);if(BS.seen){const t=bombT-BS.t1;BS.A.x+=BS.R.x*t;BS.A.z+=BS.R.z*t;}else{BS.seen=true;BS.A.x=tgtG.position.x+s()*230*e;BS.A.z=tgtG.position.z+s()*260*e;BS.R.x=BS.vx+s()*7*e;BS.R.z=SPEED+s()*11*e;}BS.kx=BS.kz=0;   /* keluar sekejap: giroskop terus menjejak dengan anggaran terakhir */
 
  rutFade();document.body.classList.add('bs');$('bsn').textContent=DE?'LOTFE 7':'NORDEN M-9';const T=TGT[mis?mis.t:0];$('bst').textContent=mis&&mis.sec?'SECONDARY TARGET':T?T.n.toUpperCase():'';$('bsl').textContent=bsSolo()?'YOU LEAD · ALL SHIPS DROP ON YOU':bsLead()?'YOU LEAD THE SQUADRON':'LEAD STEERS · YOU DROP';bsBtn();sfxClunk(.3);
  if(!BS.said){BS.said=true;radio(bsLead()?'Pilot: Bombardier, she is all yours. Take us in.':'Pilot: Stay with the lead. Use your own sight.');}}
function bsOut(){if(!BS.on&&!BS.wait)return;const w=BS.on;BS.on=BS.wait=false;document.body.classList.remove('bs');userYaw=userPitch=0;if(!w)return;BS.t1=bombT;rutFade();if(camera.view&&camera.view.enabled)camera.clearViewOffset();camera.fov=BS.fov;camera.near=BS.near;camera.updateProjectionMatrix();if(!bombDropped)BS.use=false;}
const bsBtn=()=>{const q=BSI[BS.tr];$('bsm').innerHTML='<b>'+q[0]+'</b><i>'+q[1]+'</i>';};
/* satu langkah: baca seretan, gerakkan anggaran, kira sudut jatuh */
function bsStep(dt){const b=$('bsbtn'),v=bsCan()?'block':'none';if(b.style.display!==v)b.style.display=v;
  if((BS.on||BS.wait)&&(state!=='play'||!RUT.on||RUT.k!==BSK||!tgtG||rstate!=='bomb'&&!bombDropped||SG.jump)){bsOut();return;}
  if(BS.wait){BS.wt+=dt;const A=krAct(BSK);if(!bsMan()||bombDropped){bsOut();return;}if(BS.wt>.35&&(A&&A.w>.85||BS.wt>1.3))bsIn();return;}
  if(!BS.on)return;if(!bombDropped&&!bsMan()){show(DE?'KARL IS HIT':'BOMBARDIER IS HIT');bsOut();return;}
  BS.tm+=dt;const F=bsFall(),H=-ground.position.y,dep=_bsV.set(BS.A.x-BSP[0],-H,BS.A.z-BSP[2]).length(),R=bsRad(),mp=2*dep*Math.tan(BSF/2*Math.PI/180)/(2*R),pr=innerHeight/((camera.fov||60)*Math.PI/180);
  if(!bombDropped){
    /* seretan jari: dunia ikut jari, jadi silang bergerak ke arah bertentangan */
    const k=1/Math.max(1e-4,SENS()),dx=(userYaw-BS.uy)*k,dy=(userPitch-BS.up)*k,ky=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0),kk=keys.ArrowLeft||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown,cz=Math.max(.35,Math.cos(BS.ang)),sx=kk?ky('ArrowRight','ArrowLeft')*130*dt:clamp(dx*mp,-400,400),sz=kk?ky('ArrowDown','ArrowUp')*130*dt:clamp(dy*mp/cz,-400,400);
    BS.A.x+=sx;BS.A.z+=sz;{const w=.32*clamp((BS.tm-1.2)/2.2,.08,1),m=9*dt;BS.R.x+=clamp(sx*w,-m,m);BS.R.z+=clamp(sz*w,-m,m);}   /* seretan pertama hanya mencari sasaran; selepas itu setiap pembetulan mengajar kadar */BS.R.x=clamp(BS.R.x,-28,28);BS.R.z=clamp(BS.R.z,45,125);if(sx||sz)BS.hint=1;
    BS.act=(BS.act||0)*Math.exp(-dt*.8)+Math.hypot(sx,sz);
    /* giroskop menahan teropong, tetapi flak dekat dan kapal rosak tetap menggoncangnya */
    const g=shake*150+(P.hp<60?(60-P.hp)*.25:0);BS.kx+=(rnd(-1,1)*g-BS.kx*1.6)*dt*6;BS.kz+=(rnd(-1,1)*g-BS.kz*1.6)*dt*6;
    BS.A.x+=(BS.R.x+BS.kx)*dt;BS.A.z+=(BS.R.z+BS.kz)*dt;}
  else{BS.A.x+=BS.vx*dt;BS.A.z+=SPEED*dt;}
  BS.uy=userYaw=0;BS.up=userPitch=0;
  BS.ang=Math.atan2(-(BS.A.z-BSP[2]),H);const nb=BAY.tot||8,zr=F.z-BS.R.z*BSI[BS.tr][2]*(nb-1)/2-BS.R.z*F.t;BS.drop=Math.atan2(-(zr-BSP[2]),H);BS.left=(zr-BS.A.z)/BS.R.z;
  if(!bombDropped&&BS.left<=0&&BS.tm>1.2)bsRelease();
  bsHud(R);}
function bsRelease(){if(bombDropped||!BS.on)return;BS.rt=bombT;bombDropped=true;dropBombs();show('Bombs away!');radio('Bombardier: BOMBS AWAY!');BS.pend=1.15;}
/* di mana bom akan jatuh berbanding sasaran: dikira dari gerakan SEBENAR, bukan anggaran pemain */
function bsScore(){const F=bsFall(),nb=BAY.tot||8,L=BSI[BS.tr][2],mx=-(BS.x+BS.vx*F.t),m0=F.z-tgtG.position.z-SPEED*F.t;let s=0;for(let i=0;i<nb;i++){const d=Math.hypot(mx,m0-SPEED*L*i);s+=98*Math.exp(-d*d/(330*330));}return{x:mx,z:m0-SPEED*L*(nb-1)/2,p:Math.round(clamp(s/nb,3,98))};}
/* dipanggil oleh dropBombs: pulangkan peratus gabungan, atau null kalau AI yang melepaskan */
function bsResult(){if(!BS.use||!BS.on&&!BS.res)return null;const r=BS.res=bsScore(),G=BS.G,w=bsSolo()?1:bsLead()?.6:.35;r.solo=w===1;r.lead=bsLead();r.w=w;return Math.round(r.p*w+G*(1-w));}
/* bom sendiri mencecah tanah */
function bsLand(b){if(!BS.res||!tgtG)return;const x=b.pos.x-tgtG.position.x,z=b.pos.z-tgtG.position.z;BS.hit.push([x,z]);tgtImpact(x,z,BS.hit.length===3);}
const bsDist=m=>DE?Math.round(m/10)*10+' m':(Math.round(m*3.2808/50)*50).toLocaleString('en-US')+' ft';
function bsEnd(){const H=BS.hit;if(!BS.res||!H.length||BS.done)return false;BS.done=true;let x=0,z=0;for(const q of H){x+=q[0]/H.length;z+=q[1]/H.length;}const d=Math.hypot(x,z),lz=Math.abs(z)>=Math.abs(x);
  /* sasaran bergerak ke +z di bawah kapal: bom yang mendarat di sebelah +z sasaran belum sampai = pendek */
  const tx=d<100?'ON THE AIMING POINT':lz?bsDist(Math.abs(z))+(z>0?' SHORT':' LONG'):bsDist(Math.abs(x))+(x>0?' RIGHT':' LEFT');BS.txt=tx;show('YOUR BOMBS · '+tx);tlAdd('Your bombs: '+tx.toLowerCase().replace(/ m\b/,' m'));
  radio(d<100?'Frank: Right on the aiming point!':d<240?'Frank: Close. Some of it hit the target.':lz?(z>0?'Frank: Short. We dropped too early.':'Frank: Long. We dropped too late.'):'Frank: Off to the side. I had the drift wrong.');return true;}
/* ---- paparan ---- */
const bsLs=()=>innerWidth>innerHeight&&innerHeight<=560,bsRad=()=>bsLs()?Math.min(innerWidth*.27,innerHeight*.445):Math.min(innerWidth*.455,innerHeight*.232),bsCy=()=>innerHeight*(bsLs()?.5:.405),bsCx=()=>innerWidth*(bsLs()?.30:.5);
function bsHud(R){const s=$('bsui').style,key=innerWidth+'x'+innerHeight;if(BS.key!==key){BS.key=key;s.setProperty('--r',R.toFixed(1)+'px');s.setProperty('--cy',bsCy().toFixed(1)+'px');s.setProperty('--cx',bsCx().toFixed(1)+'px');const d=document.documentElement.style;d.setProperty('--bcy',bsCy().toFixed(1)+'px');d.setProperty('--brr',R.toFixed(1)+'px');}
  const f=a=>clamp(a*180/Math.PI/36*100,0,100).toFixed(1)+'%';$('bsa').style.left=f(BS.ang);$('bsd').style.left=f(BS.drop);
  const L=Math.max(0,BS.left||0),t=bombDropped?'BOMBS AWAY':L>40?'RELEASE IN --':'RELEASE IN '+Math.ceil(L)+' s';if($('bsr').textContent!==t)$('bsr').textContent=t;$('bsr').classList.toggle('hot',!bombDropped&&L<5);
  {const d=Math.atan2(BS.R.x,BS.R.z)*57.3,a=Math.abs(d).toFixed(1),st=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;};st('bsi1','DRIFT '+a+'° '+(a<.1?'':d>0?'R':'L'));st('bsi2',DE?Math.round(BS.R.z*3.6)+' km/h':Math.round(BS.R.z*2.237)+' mph');
    const nb=BAY.tot||8,lf=bombDropped?bombs.filter(b=>b.own&&!b.junk&&!b.rel).length:nb,k=nb+':'+lf;if(BS.bk!==k){BS.bk=k;$('bsi4').innerHTML=Array.from({length:nb},(_,i)=>i<lf?'<i></i>':'<i class="x"></i>').join('');}}
  const w=((BS.cmd||0)*46).toFixed(1);$('bsp').style.transform=`translateX(${w}px)`;
  const h=gpTx(bombDropped?'WATCH THEM GO':BS.hint&&BS.tm>4?((BS.act||0)<14?'STEADY · HOLD IT THERE':'STILL DRIFTING · KEEP CORRECTING'):'DRAG TO HOLD THE CROSS ON THE TARGET');if($('bsh').textContent!==h)$('bsh').textContent=h;}
/* kamera teropong, selepas semua kamera lain */
function bsView(dt){bcStep(dt);if(!BS.on)return;if(BS.pend!==null){BS.pend-=dt;if(BS.pend<=0){BS.pend=null;const w=SET.bcam!=='off';bsOut();if(w)bcStart(true);return;}}
  GALT.value=Math.max(GALT.value,-ground.position.y*.97);   /* penapis kuning teropong memotong jerebu */
  if(weather!=='over'&&weather!=='fog')for(const im of cloudIM)im.material.uniforms.op.value*=.42;   /* awan cuaca baik nipis dilihat tegak ke bawah: sasaran masih nampak */
  const R=bsRad(),W=innerWidth,H=innerHeight;P.m.updateWorldMatrix(true,false);camera.position.set(BSP[0],BSP[1],BSP[2]);P.m.localToWorld(camera.position);camera.up.set(0,0,-1);camera.lookAt(_bsW.set(BS.A.x,ground.position.y+3,BS.A.z));camera.up.set(0,1,0);
  camera.fov=2*Math.atan(Math.tan(BSF/2*Math.PI/180)*H/2/R)*180/Math.PI;camera.near=.3;camera.setViewOffset(W,H,W/2-bsCx(),H/2-bsCy(),W,H);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);}
/* ================= KAMERA BOM: ikut bom dari ruang bom sampai meletup ================= */
const BC={on:false,b:null,t:0,sh:0,end:0,ri:-1,imp:0,p:new THREE.Vector3(),g:new THREE.Vector3()};
function bcStart(sight){if(BC.on||state!=='play'||NET.role==='client'||SG.jump||photo||walk)return;const L=bombs.filter(b=>b.own&&!b.junk);if(!L.length||!tgtG)return;BC.b=L[Math.min(L.length-1,L.length>>1)];BC.ri=RUT.on?RUT.i:-1;BC.f0=camera.fov;if(RUT.on)rutEnd(undefined,false,true);if(ckView)ckView=false;firing=false;$('fire').classList.remove('on');
  BC.on=true;BC.t=0;BC.sh=0;BC.end=0;BC.imp=0;BC.f1=camera.fov;ext=true;extI=0;document.body.classList.add('bcam');rutFade();}
function bcStop(){if(!BC.on)return;BC.on=false;ext=false;document.body.classList.remove('bcam','ext');camera.up.set(0,1,0);camera.fov=BC.f1;camera.updateProjectionMatrix();rutFade();if(state==='play'&&BC.ri>=0)rutStart(BC.ri);else if(state==='play')setTurret(cur,false);}
function bcStep(dt){if(!BC.on)return;const b=BC.b;if(state!=='play'||!ext||!tgtG||photo){bcStop();return;}BC.t+=dt;
  const live=bombs.includes(b),F=bsFall(),bt=b.rel?b.t:0,left=live?F.t-bt:-(BC.end+=dt),T=tgtG.position;
  const sh=left<4.6?2:bt>4.4?1:0;if(sh!==BC.sh){BC.sh=sh;rutFade();}
  if(sh===0){P.m.updateWorldMatrix(true,false);camera.position.set(DE?7.5:6.5,DE?-7.5:-7,DE?-13.5:-13);P.m.localToWorld(camera.position);_bsV.set(0,-.4,DE?-4.4:-3.2);P.m.localToWorld(_bsV);if(b.rel)_bsV.lerp(b.pos,clamp(bt/2.4,0,1)*.8);camera.lookAt(_bsV);}
  else if(sh===1){_bsV.set(T.x,T.y,T.z).sub(b.pos).normalize();camera.position.copy(b.pos).addScaledVector(_bsV,-7.5);camera.position.x+=1.6;camera.position.z+=2.4;_bsW.copy(b.pos).addScaledVector(_bsV,60);WORLD.updateMatrixWorld();WORLD.localToWorld(camera.position);WORLD.localToWorld(_bsW);camera.up.set(0,0,-1).transformDirection(WORLD.matrixWorld);camera.lookAt(_bsW);camera.up.set(0,1,0);}
  else{const h=BS.res&&BS.hit.length?BS.hit[0]:[0,0];WORLD.updateMatrixWorld();camera.position.set(T.x+980,T.y+430+BC.end*14,T.z+900);WORLD.localToWorld(camera.position);_bsW.set(T.x+clamp(h[0],-500,500)*.5,T.y+90,T.z+clamp(h[1],-500,500)*.5);WORLD.localToWorld(_bsW);camera.up.set(0,1,0).transformDirection(WORLD.matrixWorld);camera.lookAt(_bsW);camera.up.set(0,1,0);}   /* dunia condong bila kapal membelok pulang: kamera tanah ikut dunia, bukan kapal */
  camera.fov=innerHeight>innerWidth?(sh===2?58:66):46;camera.near=.3;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  if(!live&&BC.end>8.5||BC.t>50)bcStop();}
/* ---- butang ---- */
$('bsbtn').addEventListener('click',bsOpen);$('bsx').addEventListener('click',()=>{bsOut();});
$('bsm').addEventListener('click',()=>{if(bombDropped)return;BS.tr=(BS.tr+1)%BSI.length;bsBtn();sfxClunk(.25);});
$('bsgo').addEventListener('click',()=>{if(BS.on&&!bombDropped)bsRelease();});
$('bcx').addEventListener('click',bcStop);
addEventListener('keydown',e=>{if(e.repeat||state!=='play')return;if(e.key==='b'||e.key==='B'){if(BC.on)bcStop();else if(BS.on)bsRelease();else bsOpen();}});
