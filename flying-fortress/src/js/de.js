/* ---------- Luftwaffe 1940: He 111H dengan KG 53, Battle of Britain ----------
   Model: FlightGear (GPL v2) — He 111 oleh Emmanuel Baranger, Spitfire oleh Vivian Meazza dll., Hurricane IIb. */
const DRUM=75;
const HE_CREDIT='He 111H: FlightGear "Heinkel He 111" by Emmanuel Baranger (helijah), GPL v2; crew figure by Bertrand Augras · Spitfire: FlightGear Spitfire by Vivian Meazza et al., GPL v2 · Hurricane: FlightGear Hurricane IIb, GPL v2 (stand-in for the Mk I) · Bf 109G: "Croatian BF-109G" by 42manako, CC BY 4.0 (stand-in for the Bf 109E)';
const SPIT={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3(),nopilot:1},HURRI={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3(),nopilot:1};
FMOD.spit=SPIT;FMOD.hurri=HURRI;FMOD.bfE=BF109;
/* kedudukan sebenar (meter, hidung -z): pangsi senapang, mata gunner, arah rehat */
const HEG={piv:{0:[0,1.223,-2.022],1:[0,-1.045,.247],2:[-.82,.40,-.77],3:[.82,.40,-.77],5:[.174,-.174,-8.257]},
  rest:{0:[0,.12,1],1:[0,-.2,1],2:[-1,.05,.1],3:[1,.05,.1],5:[0,-.3,-1]}};
/* pukulan pada He 111: badan, sayap tirus, nasel, ekor (koordinat dunia relatif, meter) */
function heHit(x,y,z){const ax=Math.abs(x);
  if(ax<.95&&y>-1.35&&y<1.45&&z>-8.8&&z<7.6)return true;
  if(ax<11.3&&y>-.62&&y<.32){const t=ax/11.3;if(z>-5.0+1.9*t&&z<-.5-1.0*t)return true;}
  if(Math.abs(ax-2.68)<.75&&y>-1.2&&y<.35&&z>-8.3&&z<-2.4)return true;
  if(ax<4.4&&y>-.35&&y<.35&&z>5.9&&z<8.4)return true;
  if(ax<.3&&y>0&&y<2.9&&z>6&&z<8.6)return true;
  return false;}
/* ---- teater Battle of Britain (peta Eropah sebenar) ---- */
const BOBT=[
 GLT('Channel Convoy off Dover',1.45,51.02,1.0,.9,'Jul 1940','Kanalkampf. A coastal convoy in the Strait of Dover. RAF fighters arrive minutes after the radar plot.'),
 GLT('Dover Harbour',1.32,51.12,1.6,1.0,'Jul - Aug 1940','Naval harbour under the white cliffs, heavy AA from the shore batteries.'),
 GLT('Hawkinge Airfield',1.15,51.11,1.3,1.0,'12 Aug 1940','Small fighter field above Folkestone, minutes from the coast.'),
 GLT('Manston Airfield',1.35,51.34,1.4,1.05,'12 Aug 1940','Forward RAF fighter field on the Kent coast, the closest to France.'),
 GLT('Portland Naval Base',-2.44,50.56,1.6,1.15,'11 Aug 1940','Royal Navy anchorage on the Dorset coast, a long sea crossing from France.'),
 GLT('Kenley Sector Station',-0.09,51.30,2.0,1.45,'18 Aug 1940','Sector airfield south of London, Bofors guns around the field.'),
 GLT('Biggin Hill Sector Station',0.03,51.33,2.0,1.45,'30 Aug 1940','The most bombed airfield of Fighter Command.'),
 GLT('Hornchurch Sector Station',0.20,51.54,2.0,1.5,'31 Aug 1940','Spitfire base on the Thames estuary. The Bf 109 escort is near its fuel limit here.'),
 GLT('Thames Haven Oil Tanks',0.50,51.51,2.1,1.4,'5 Sep 1940','Oil storage on the Thames estuary.'),
 GLT('North Weald Airfield',0.15,51.72,2.1,1.6,'3 Sep 1940','Hurricane sector station north-east of London, past the comfortable range of the escort.'),
 Object.assign(GLT('London Docks',-0.03,51.50,2.8,1.85,'7 Sep 1940','Black Saturday: the first mass raid on the docks. The heaviest AA of the battle, barrage balloons over the city.'),{from:Date.UTC(1940,8,1)}),
 Object.assign(GLT('Supermarine Works, Woolston',-1.38,50.90,2.2,1.6,'24 Sep 1940','The Spitfire factory at Southampton, defended by 10 Group squadrons.'),{from:Date.UTC(1940,8,10)}),
 Object.assign(GLT('Bristol Aeroplane Works, Filton',-2.58,51.52,2.0,1.95,'25 Sep 1940','Deep raid to the aircraft works at Bristol, far beyond the reach of the Bf 109 escort.'),{from:Date.UTC(1940,8,15)})];
const BOBAF=[GLA('Tangmere',-0.73,50.85,3),GLA('Westhampnett',-0.75,50.86,1),GLA('Kenley',-0.09,51.30,3),GLA('Biggin Hill',0.03,51.33,3),GLA('Croydon',-0.12,51.36,2),GLA('Hornchurch',0.20,51.54,3),
 GLA('North Weald',0.15,51.72,3),GLA('Northolt',-0.42,51.55,2),GLA('Debden',0.27,52.0,2),GLA('Duxford',0.13,52.09,2),GLA('Middle Wallop',-1.57,51.15,3),GLA('Manston',1.35,51.34,1),
 GLA('Hawkinge',1.15,51.11,1),GLA('Gravesend',0.40,51.42,2),GLA('Exeter',-3.41,50.73,2),GLA('Filton',-2.58,51.52,1)];
const THB={BASE:{x:GLX(3.08),y:GLY(50.57)},LAND:EURLAND,TGT:BOBT,AFS:BOBAF,COAST:[{nm:'CAP GRIS-NEZ',x:GLX(1.58),y:GLY(50.87)},{nm:'DOVER',x:GLX(1.33),y:GLY(51.13)},{nm:'DUNGENESS',x:GLX(0.97),y:GLY(50.91)},{nm:'BEACHY HEAD',x:GLX(0.25),y:GLY(50.73)}],
  MW:690,MH:500,KMU:2,ESCB:235,ESCK:25,COR:28,ARA:62,ARB:16,nm:'Battle of Britain 1940'};
const BEVENTS=[{nm:'Kanalkampf',d:D43(1940,7,10),tg:['Channel'],k:1.0},{nm:'Adlertag',d:D43(1940,8,13),tg:['Manston','Hawkinge','Portland'],k:1.3},{nm:'The Greatest Day',d:D43(1940,8,15),tg:['Hawkinge','Manston'],k:1.35},
 {nm:'The Hardest Day',d:D43(1940,8,18),tg:['Kenley','Biggin'],k:1.55},{nm:'Black Saturday',d:D43(1940,9,7),tg:['London'],k:1.45},{nm:'Battle of Britain Day',d:D43(1940,9,15),tg:['London'],k:1.65},{nm:'Filton raid',d:D43(1940,9,25),tg:['Bristol'],k:1.3}];
/* ---- dialog: nama kru B-17 -> kru He 111 ikut tugas, istilah pihak lawan ditukar ---- */
const DESLOT={Hank:1,Jack:3,Zeke:2,Eddie:3,Walt:0,Frank:5,Ray:5,Dan:0,Navigator:5,Bombardier:5};
const deNm=n=>{const s=DESLOT[n];return s===undefined?n:(CREW[s]&&CREW[s].name)||n;};
const DEW=[[/\bMe 109s\b/g,'Spitfires'],[/\bMe 109\b/g,'Spitfire'],[/\bFocke-Wulfs\b/g,'Spitfires'],[/\bFocke-Wulf\b/g,'Spitfire'],[/\b(?:FW|Fw) ?190s\b/g,'Hurricanes'],[/\b(?:FW|Fw) ?190\b/g,'Hurricane'],[/\b190s\b/g,'Hurricanes'],
 [/\bMesserschmitts\b/g,'Hurricanes'],[/\bMesserschmitt\b/g,'Hurricane'],[/\b109s\b/g,'Spitfires'],[/\b109\b/g,'Spitfire'],[/\bJerries\b/g,'Tommies'],[/\bJerry\b/g,'Tommy'],[/\bKrauts\b/g,'Tommies'],[/\bKraut\b/g,'Tommy'],[/\bHuns\b/g,'Tommies'],
 [/\bLuftwaffe\b/g,'RAF'],[/\b(Mustangs|Thunderbolts|P-51s|P-47s)\b/g,'@MES'],[/\b(Mustang|Thunderbolt|P-51|P-47)\b/g,'@ME'],[/\b(?:[Oo]ur )?[Ll]ittle friends\b/g,'our fighters'],[/\bLittle friend\b/g,'Escort'],
 [/\bFortress 1\b/g,'Anton'],[/\bFORTRESS 1\b/g,'ANTON'],[/\bFORTRESS\b/g,'HEINKEL'],[/\beighteen thousand\b/g,'five thousand five hundred metres'],[/\b(Eagle|Falcon|Swallow|Hawk)\b/g,m=>({Eagle:'Berta',Falcon:'Caesar',Swallow:'Dora',Hawk:'Emil'}[m])],[/\bFlying Fortress(es)?\b/g,'Heinkel$1'],[/\bFortresses\b/g,'Heinkels'],[/\bfortresses\b/g,'Heinkels'],[/\bFortress\b/g,'Heinkel'],[/\bfortress\b/g,'Heinkel'],[/\bB-17s\b/g,'He 111s'],[/\bB-17\b/g,'He 111'],
 [/\bfifties\b/g,'guns'],[/\bfifty\b/g,'MG'],[/\bThurleigh\b/g,'Lille'],[/\bthe Eighth\b/g,'the Geschwader'],[/\bBombardier\b/g,'Observer'],[/\bball turret\b/g,'gondola'],[/\btop turret\b/g,'dorsal gun'],[/\btail gun(ner)?\b/g,'dorsal gun$1'],
 [/\b(Germany|German|Germans|England|English)\b/g,m=>({Germany:'England',German:'English',Germans:'English',England:'France',English:'French'}[m])],[/@MES/g,'Messerschmitts'],[/@ME/g,'Messerschmitt']];
function deTx(msg){if(!DE||typeof msg!=='string')return msg;let s=msg;
  s=s.replace(/^(?:(Sgt|Cpl|Pvt|Lt)\. )?([A-Za-z]+):/,(a,r,n)=>{const k=DESLOT[n];if(k===undefined)return a;const c=CREW[k];return (r&&c?c.full:deNm(n))+':';}).replace(/\b(Hank|Jack|Zeke|Eddie|Walt|Frank|Ray|Dan)\b/g,n=>deNm(n));
  for(const [r,t] of DEW)s=s.replace(r,t);return s;}
/* ---- turret: lima kedudukan MG 15 (B-Stand atas, C-Stand gondola, dua tingkap sisi, A-Stand hidung) ---- */
function deSetup(){if(!DE)return;
  const NM={0:'DORSAL',1:'VENTRAL',2:'LEFT BEAM',3:'RIGHT BEAM',5:'NOSE'};for(const k in NM)TURRETS[k].n=NM[k];
  RINGS.splice(0,RINGS.length,0,1,2,3,5);REFL.length=0;
  AMCAP.fill(DRUM);portals.forEach((g,k)=>{if(g)g.visible=false;portals[k]=null;});
  for(const k in HEG.rest)GREST[k]=HEG.rest[k];
  for(const k in HEG.piv){const p=HEG.piv[k];GUNPOS[k][0]=p[0];GUNPOS[k][1]=p[1];GUNPOS[k][2]=p[2];}
  ENGX.splice(0,4,-2.68,-2.68,2.68,2.68);
  TAIL0=.164;WPIV.set(0,-2.81,-4.92);GLB.parkY=2.81;
  const L={0:'1 DORSAL',1:'2 VENTR',2:'3 BEAM-L',3:'4 BEAM-R',5:'5 NOSE'};
  document.querySelectorAll('#turrets button').forEach(b=>{const i=+b.dataset.i;if(GOFF.has(i))b.style.display='none';else b.textContent=L[i];});
  const tb=$('turrets');if(tb)tb.style.gridTemplateColumns='repeat(5,1fr)';
  const tl=$('tlview');if(tl)tl.style.visibility='hidden';
  const st=document.createElement('style');st.textContent='#rld{pointer-events:auto;display:none;position:absolute;right:16px;bottom:calc(232px + env(safe-area-inset-bottom));padding:12px 14px;border-radius:4px;border:2px solid #e8c25a;background:rgba(30,24,6,.8);color:#ffd27a;font:bold 13px "Courier New",monospace;letter-spacing:1px}#rld.emp{animation:pg .7s ease-in-out infinite}body.ext #rld{display:none!important}';document.head.appendChild(st);
  const rb=document.createElement('button');rb.id='rld';rb.textContent='RELOAD';$('clr').after(rb);
  rb.addEventListener('pointerdown',e=>{e.preventDefault();deReload();});
  GINFO[0]='Heinkel He 111H. Crew of five or six, five MG 15 machine guns on hand-held mounts, each fed from a 75-round saddle drum. About 2,000 kg of bombs, top speed around 400 km/h, mission altitude 4-5 km. Fast in 1939, but in 1940 the Spitfire and the Hurricane catch it easily.';
  GINFO[5]='Messerschmitt Bf 109E. The escort. Two 20 mm cannon and two machine guns, faster than the Hurricane, but its fuel only gives it a few minutes over London. (Model: Bf 109G as a stand-in.)';
  GINFO[6]='Supermarine Spitfire. Eight .303 machine guns, the best RAF fighter of 1940. Usually sent against the escort, but it will come for the bombers too.';
  GINFO[7]='Hawker Hurricane. Eight .303 machine guns. More numerous than the Spitfire and the main bomber killer of the battle, often attacking head-on. (Model: Hurricane IIb as a stand-in for the Mk I.)';
  dispE.userData.rk='spit';dispT.userData.rk='hurri';
}
function deReload(){if(!DE||state!=='play')return;const S=STN[cur];if(S.jam>0||S.rl>0||S.ammo>=DRUM)return;S.ammo=0;S.rl=2.6;sndClick();firing=false;$('fire').classList.remove('on');show('Changing drum');}
/* ---- muat model ---- */
function deGeo(file,cb){
  const dec=(b,T)=>{const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new T(u.buffer);};
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap(b));
  fetch(file).then(r=>{if(!r.ok)throw new Error(file+' '+r.status);return r.json();}).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))];
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;T[f]=t;});
      const M={};for(const k in J.mats){const d=J.mats[k];const m=new THREE.MeshBasicMaterial({map:d.tex?T[d.tex]:null,color:new THREE.Color(d.c[0],d.c[1],d.c[2]),transparent:!!d.blend,opacity:d.c[3]});m.name=k;M[k]=m;}
      const S=new THREE.Group();for(const n in J.meshes){const o=J.meshes[n],g=new THREE.Group();g.name=n;g.position.fromArray(o.t);
        o.prims.forEach(p=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(dec(p.pos,Float32Array),3));G.setAttribute('normal',new THREE.BufferAttribute(dec(p.nrm,Float32Array),3));G.setAttribute('uv',new THREE.BufferAttribute(dec(p.uv,Float32Array),2));G.setIndex(new THREE.BufferAttribute(dec(p.idx,Uint32Array),1));g.add(new THREE.Mesh(G,M[p.mat]));});
        S.add(g);}
      cb(S,J);});
  }).catch(e=>console.warn('model',file,e));
}
const heZ=o=>{o.g.scale(1,1,1/BZ);o.g.computeBoundingSphere();o.g.computeBoundingBox();return o;};
function heLoad(){deGeo('he111geo.json',(S,J)=>{try{
  const get=n=>S.getObjectByName(n),mg=n=>{const o=get(n).clone();o.position.set(0,0,0);return heZ(glbMerge(o));};
  HE.hull=heZ(glbMerge(get('hull')));HE.lo=heZ(glbMerge(get('hull_lo')));HE.gear=heZ(glbMerge(get('gear')));HE.int=heZ(glbMerge(get('int')));HE.crew=heZ(glbMerge(get('crew')));HE.gun=mg('gun');
  HE.hubs=['propL','propR'].map(n=>{const p=get(n).position;return new THREE.Vector3(p.x,p.y,p.z/BZ);});HE.props=[mg('propL'),mg('propR')];
  /* mata gunner (meter): di belakang breech, sedikit atas paksi laras */
  const NT={0:[0,1.36,-2.78],1:[0,-.93,-.42],2:[-.42,.47,-.77],3:[.42,.47,-.77],5:[.17,-.05,-7.58]};
  for(const k in NT){const T=TURRETS[k];T.p[0]=NT[k][0];T.p[1]=NT[k][1];T.p[2]=NT[k][2];TV[k].set(T.p[0],T.p[1],T.p[2]);}
  for(const k in HEG.piv)GPIV[k][0]=[HEG.piv[k][0],HEG.piv[k][1],HEG.piv[k][2]/BZ];
  HE.on=true;B17S.forEach(g=>heApplyTo(g));
  gearGroup.children.slice().forEach(c=>gearGroup.remove(c));gearGroup.add(new THREE.Mesh(HE.gear.g,glbMats(HE.gear.src,'orig',true)));
  const loM=glbMats(HE.lo.src,'orig',false);sqShips.forEach(f=>{f.m.geometry=HE.lo.g;f.m.material=loM;});
  if(typeof AFX!=='undefined'&&AFX.park){AFX.park.geometry=HE.lo.g;AFX.park.material=loM;AFX.gear.geometry=HE.gear.g;AFX.gear.material=glbMats(HE.gear.src,'orig',false);}
  setTurret(cur,false);
}catch(e){console.warn('HE',e);}});}
function heApplyTo(g){if(!HE.on)return;const own=g===bomber,body=g.children[0];
  body.geometry=HE.hull.g;body.material=glbMats(HE.hull.src,'orig',own);
  g.children.slice().forEach(c=>{if(c!==body&&c.isMesh&&c.material&&c.material.polygonOffset)g.remove(c);});
  if(g.userData.doors)g.userData.doors.forEach(d=>d.visible=false);
  if(g.userData.glows)g.userData.glows.forEach(s=>s.visible=false);
  g.userData.props.forEach((pg,k)=>{const j=k<2?0:1,h=HE.hubs[j];pg.children.slice().forEach(c=>{if(c.material!==propDiscMat)pg.remove(c);});
    pg.add(new THREE.Mesh(HE.props[j].g,glbMats(HE.props[j].src,'orig',false)));pg.position.copy(h);pg.userData.heOff=(k===1||k===3);pg.visible=!pg.userData.heOff;});
  g.userData.eng.forEach((e,k)=>{const h=HE.hubs[k<2?0:1];e.set(h.x,h.y+.1,h.z+2.6/BZ);});
  g.userData.gunPiv.forEach((pv,k)=>{pv.children.slice().forEach(c=>pv.remove(c));
    if(GOFF.has(k)){pv.userData.off=true;pv.visible=false;return;}
    pv.position.set(GPIV[k][0][0],GPIV[k][0][1],GPIV[k][0][2]);pv.add(new THREE.Mesh(HE.gun.g,glbMats(HE.gun.src,'orig',false)));});
  if(!g.userData.heInt){const im=new THREE.Mesh(HE.int.g,glbMats(HE.int.src,'orig',own));g.userData.gunGrp.add(im);g.userData.heInt=im;
    const cm=new THREE.Mesh(HE.crew.g,glbMats(HE.crew.src,'orig',false));cm.userData.lod=1;g.userData.gunGrp.add(cm);g.userData.crew=cm;}
  g.userData.liv=null;
}
/* langkah setiap frame: dua enjin dalam empat slot, peluru dram, LOD dalaman */
function deStep(dt){if(!DE)return;
  for(const T of fleet){if(!T.e)continue;T.e[1]=T.e[0];T.e[3]=T.e[2];T.fire[1]=T.fire[3]=false;if(T.spread){T.spread[1]=T.spread[3]=false;}}
  const S=STN[cur];
  if(S&&S.rl>0){S.rl-=dt;if(S.rl<=0){S.rl=0;S.ammo=DRUM;sndClick();}}
  const rb=$('rld');if(rb){const sh=state==='play'&&!ext&&!ckOn&&S&&(S.ammo<DRUM||S.rl>0);const d=sh?'block':'none';if(rb.style.display!==d)rb.style.display=d;
    if(sh){const t=S.rl>0?'RELOADING':S.ammo===0?'RELOAD!':'RELOAD';if(rb.textContent!==t)rb.textContent=t;rb.classList.toggle('emp',S.ammo===0&&!(S.rl>0));}}
  if(HE.on)for(const g of B17S){const im=g.userData.heInt;if(im)im.visible=g.visible&&g.position.distanceToSquared(camera.position)<260*260;}
  if(mg15){const r=rec[1];mg15.userData.rcv.position.z=r*.05;const dr=mg15.userData.drum,u=S&&S.rl>0?Math.sin(Math.min(1,(2.6-S.rl)/2.6)*Math.PI):0;dr.position.set(0,u*-.22,u*.12);dr.rotation.x=u*.9;dr.visible=!(S&&S.rl>.9&&S.rl<1.7);}
}
/* MG 15 pandangan pertama: laras berjaket berlubang, dram pelana 75 butir, kreiskorn */
let mg15=null;
function deGunMode(G,F){if(!DE)return;
  if(!mg15){mg15=new THREE.Group();const fore=new THREE.Group(),rcv=new THREE.Group(),drum=new THREE.Group();mg15.add(fore,rcv);rcv.add(drum);mg15.userData.rcv=rcv;mg15.userData.drum=drum;
    const part=(geo,mat,x,y,z,gr)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);gr.add(m);return m;};
    part(new THREE.BoxGeometry(.052,.075,.34),gunMat,0,0,.02,rcv);part(new THREE.BoxGeometry(.044,.02,.3),dkM,0,.046,.02,rcv);
    part(new THREE.CylinderGeometry(.018,.022,.12,10).rotateX(.35),gunMat,0,-.09,.13,rcv);   // pemegang pistol
    part(new THREE.BoxGeometry(.03,.07,.05),gunMat,0,-.02,.22,rcv);part(new THREE.CylinderGeometry(.03,.03,.02,12).rotateX(Math.PI/2),gunMat,0,-.02,.255,rcv);  // pad bahu
    [-1,1].forEach(sd=>{part(new THREE.CylinderGeometry(.06,.06,.05,20).rotateZ(Math.PI/2),gunMat,sd*.05,.05,-.02,drum);part(new THREE.CylinderGeometry(.022,.022,.052,10).rotateZ(Math.PI/2),dkM,sd*.05,.05,-.02,drum);});
    part(new THREE.BoxGeometry(.05,.03,.07),gunMat,0,.03,-.02,drum);
    part(new THREE.CylinderGeometry(.024,.024,.42,12).rotateX(Math.PI/2),gunMat,0,0,-.36,fore);
    for(let k=0;k<7;k++)for(let a=0;a<6;a++){const th=a/6*Math.PI*2+(k%2?.5:0);const h=part(new THREE.BoxGeometry(.011,.011,.022),dkM,Math.cos(th)*.0245,Math.sin(th)*.0245,-.2-k*.045,fore);h.rotation.z=th;}
    part(new THREE.CylinderGeometry(.011,.011,.26,8).rotateX(Math.PI/2),gunMat,0,0,-.68,fore);part(new THREE.CylinderGeometry(.02,.014,.06,10).rotateX(Math.PI/2),gunMat,0,0,-.83,fore);
    part(new THREE.CylinderGeometry(.004,.004,.06,6),gunMat,0,.05,-.5,fore);   // tiang kreiskorn
    barrels.add(mg15);}
  gunGroups.forEach(g=>g.visible=false);mountBar.visible=false;beltGrp.visible=false;hands.forEach(h=>h.visible=false);
  mg15.visible=true;mg15.scale.setScalar(G*.85);mg15.position.set(0,-.34*F,-.95);
  const tp=new THREE.Vector3(0,0,-.86*G*.85).add(mg15.position);MZ.xd=0;MZ.x1=0;MZ.y=tp.y;MZ.z=tp.z;flashes[1].position.set(0,tp.y,tp.z+.1);
}
function deFLoad(){fmLoad(SPIT,'spitgeo.json');fmLoad(HURRI,'hurrigeo.json');fmLoad(BF109,'bfgeo.json');}
deSetup();
