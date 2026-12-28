/* ---------- Luftwaffe 1940: He 111H dengan KG 53, Battle of Britain ----------
   Model: FlightGear (GPL v2) — He 111 oleh Emmanuel Baranger, Spitfire oleh Vivian Meazza dll., Hurricane IIb. */
const DRUM=75;
const HE_CREDIT='He 111H: FlightGear "Heinkel He 111" by Emmanuel Baranger (helijah), GPL v2; crew figure by Bertrand Augras · Spitfire: FlightGear Spitfire by Vivian Meazza et al., GPL v2 · Hurricane: FlightGear Hurricane IIb, GPL v2 (stand-in for the Mk I) · Bf 110: FlightGear "Messerschmitt Bf 110" by Emmanuel Baranger, GPL v2, 1940 day camouflage added · Bf 109G: "Croatian BF-109G" by 42manako, CC BY 4.0 (stand-in for the Bf 109E)';
const SPIT={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3(),nopilot:1},HURRI={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3(),nopilot:1};
const BF110={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3(),camo:1};
FMOD.spit=SPIT;FMOD.hurri=HURRI;FMOD.bfE=BF109;FMOD.zE=BF110;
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
const DEW=[[/\bOne-oh-nines\b/g,'Spitfires'],[/\bOne-oh-nine\b/g,'Spitfire'],[/\bMe 109s\b/g,'Spitfires'],[/\bMe 109\b/g,'Spitfire'],[/\bFocke-Wulfs\b/g,'Spitfires'],[/\bFocke-Wulf\b/g,'Spitfire'],[/\b(?:FW|Fw) ?190s\b/g,'Hurricanes'],[/\b(?:FW|Fw) ?190\b/g,'Hurricane'],[/\b190s\b/g,'Hurricanes'],
 [/\bMesserschmitts\b/g,'Hurricanes'],[/\bMesserschmitt\b/g,'Hurricane'],[/\b109s\b/g,'Spitfires'],[/\b109\b/g,'Spitfire'],[/\bJerries\b/g,'Tommies'],[/\bJerry\b/g,'Tommy'],[/\bKrauts\b/g,'Tommies'],[/\bKraut\b/g,'Tommy'],[/\bHuns\b/g,'Tommies'],
 [/\bLuftwaffe\b/g,'RAF'],[/\b(Mustangs|Thunderbolts|P-51s|P-47s)\b/g,'@MES'],[/\b(Mustang|Thunderbolt|P-51|P-47)\b/g,'@ME'],[/\b(?:[Oo]ur )?[Ll]ittle friends\b/g,'our fighters'],[/\bLittle friend\b/g,'Escort'],
 [/\bFortress 1\b/g,'Anton'],[/\bFORTRESS 1\b/g,'ANTON'],[/\bFORTRESS\b/g,'HEINKEL'],[/\beighteen thousand\b/g,'five thousand five hundred metres'],[/\b(Eagle|Falcon|Swallow|Hawk)\b/g,m=>({Eagle:'Berta',Falcon:'Caesar',Swallow:'Dora',Hawk:'Emil'}[m])],[/\bFlying Fortress(es)?\b/g,'Heinkel$1'],[/\bFortresses\b/g,'Heinkels'],[/\bfortresses\b/g,'Heinkels'],[/\bFortress\b/g,'Heinkel'],[/\bfortress\b/g,'Heinkel'],[/\bB-17s\b/g,'He 111s'],[/\bB-17\b/g,'He 111'],
 [/\bfifties\b/g,'guns'],[/\bfifty\b/g,'MG'],[/\bThurleigh\b/g,'Lille'],[/\bthe Eighth\b/g,'the Geschwader'],[/\bBombardier\b/g,'Observer'],[/\bball turret\b/g,'gondola'],[/\btop turret\b/g,'dorsal gun'],[/\btail gun(ner)?\b/g,'dorsal gun$1'],
 [/\b(Germany|German|Germans|England|English)\b/g,m=>({Germany:'England',German:'English',Germans:'English',England:'France',English:'French'}[m])],[/\bTwenty-one thousand feet\b/g,'6,400 metres'],[/\bTwenty thousand feet\b/g,'6,100 metres'],[/\bEighteen thousand feet\b/g,'5,500 metres'],[/\bFifteen thousand feet\b/g,'4,600 metres'],[/\bTwelve thousand feet\b/g,'3,700 metres'],[/\bTen thousand feet\b/g,'3,000 metres'],[/\bBall\b/g,'Gondola'],[/\bball\b/g,'gondola'],[/\b(Cheek|Chin)\b/g,'Nose'],[/\b(cheek|chin)\b/g,'nose'],[/\bbuncher beacon\b/g,'assembly beacon'],[/\b(Left|Right|left|right) waist\b/g,'$1 beam'],[/\bwaist\b/g,'beam'],[/\bWaist\b/g,'Beam'],[/(^|: )Top,/g,'$1Dorsal,'],[/(^|: )Ball,/g,'$1Ventral,'],[/(^|: )Chin,/g,'$1Nose,'],[/(^|: )Tail,/g,'$1Dorsal,'],[/(^|: )Cheek,/g,'$1Nose,'],[/(^|: )Radio,/g,'$1Dorsal,'],[/@MES/g,'Messerschmitts'],[/@ME/g,'Messerschmitt']];
function deTx(msg){if(JV)return jvTx(msg);if(TDW)return tdTx(msg);if(!DE||typeof msg!=='string'||msg.startsWith('News: '))return msg;let s=msg;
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
  document.querySelectorAll('#turrets button').forEach(b=>{const i=+b.dataset.i;if(GOFF.has(i))b.style.display='none';else{const q=L[i].split(' ');b.innerHTML='<i>'+q[0]+'</i>'+q[1].replace('-',' ');}});
  const tb=$('turrets');if(tb)tb.style.gridTemplateColumns='repeat(5,1fr)';
  const st=document.createElement('style');st.textContent='#rld{pointer-events:auto;display:none;position:absolute;right:16px;bottom:calc(232px + env(safe-area-inset-bottom));padding:12px 14px;border-radius:4px;border:2px solid #e8c25a;background:rgba(30,24,6,.8);color:#ffd27a;font:bold 13px "Courier New",monospace;letter-spacing:1px}#rld.emp{animation:pg .7s ease-in-out infinite}body.ext #rld{display:none!important}';document.head.appendChild(st);
  const rb=document.createElement('button');rb.id='rld';rb.textContent='RELOAD';$('clr').after(rb);
  rb.addEventListener('pointerdown',e=>{e.preventDefault();deReload();});
  GINFO[0]='Heinkel He 111H. Crew of five or six, five MG 15 machine guns on hand-held mounts, each fed from a 75-round saddle drum. About 2,000 kg of bombs, top speed around 400 km/h, mission altitude 4-5 km. Fast in 1939, but in 1940 the Spitfire and the Hurricane catch it easily.';
  GINFO[5]='Messerschmitt Bf 109E. The escort. Two 20 mm cannon and two machine guns, faster than the Hurricane, but its fuel only gives it a few minutes over London. (Model: Bf 109G as a stand-in.)';
  GINFO[6]='Supermarine Spitfire. Eight .303 machine guns, the best RAF fighter of 1940. Usually sent against the escort, but it will come for the bombers too.';
  GINFO[7]='Hawker Hurricane. Eight .303 machine guns. More numerous than the Spitfire and the main bomber killer of the battle, often attacking head-on. (Model: Hurricane IIb as a stand-in for the Mk I.)';
  dispE.userData.rk='spit';dispT.userData.rk='hurri';
}
function deReload(){if(!DE||state!=='play')return;const S=STN[cur];if(S.jam>0||S.rl>0||S.ammo>=DRUM)return;S.ammo=0;S.rl=btLoad(cur,2.6,1);S.r0=undefined;sndClick();firing=false;$('fire').classList.remove('on');show('Changing drum');}
/* ---- muat model ---- */
function deGeo(file,cb){
  const dec=ldArr;
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap(b));
  fetch(file).then(r=>{if(!r.ok)throw new Error(file+' '+r.status);return r.json();}).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))];
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.name=f;t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;T[f]=t;});
      const M={};for(const k in J.mats){const d=J.mats[k];const m=new THREE.MeshBasicMaterial({map:d.tex?T[d.tex]:null,color:new THREE.Color(d.c[0],d.c[1],d.c[2]),transparent:!!d.blend,opacity:d.c[3]});m.name=k;M[k]=m;}
      const S=new THREE.Group();for(const n in J.meshes){const o=J.meshes[n],g=new THREE.Group();g.name=n;g.position.fromArray(o.t);
        o.prims.forEach(p=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(dec(p.pos,Float32Array),3));G.setAttribute('normal',new THREE.BufferAttribute(dec(p.nrm,Float32Array),3));G.setAttribute('uv',new THREE.BufferAttribute(dec(p.uv,Float32Array),2));G.setIndex(new THREE.BufferAttribute(dec(p.idx,Uint32Array),1));g.add(new THREE.Mesh(G,M[p.mat]));});
        S.add(g);}
      CREWP.then(()=>cb(S,J));});
  }).catch(e=>console.warn('model',file,e));
}
const heZ=o=>{o.g.scale(1,1,1/BZ);o.g.computeBoundingSphere();o.g.computeBoundingBox();return o;};
function heLoad(){deGeo('he111geo.json',(S,J)=>{try{
  const get=n=>S.getObjectByName(n),mg=n=>{const o=get(n).clone();o.position.set(0,0,0);return heZ(glbMerge(o));};
  HE.hull=heZ(glbMerge(get('hull')));{const g=HE.hull.g,P=g.attributes.position,I=g.index.array;let ax=-1;   /* kaca kon di dalam gelang gondola dibuang: gelang terbuka, MG 15 keluar melalui bukaan (dulu badan senapang menembusi kaca) */
    const near=v=>Math.abs(P.getX(v))<.02&&P.getY(v)<-.6&&Math.hypot(P.getY(v)-(HEG.piv[1][1]-.13-.02),(P.getZ(v)*BZ)-(HEG.piv[1][2]-.20))<.05;for(let i=0;i<I.length;i+=3)if(near(I[i])||near(I[i+1])||near(I[i+2]))I[i+1]=I[i+2]=I[i];g.index.needsUpdate=true;}byHull(HE.hull);HE.lo=heZ(glbMerge(get('hull_lo')));HE.gear=heZ(glbMerge(get('gear')));HE.int=heZ(glbMerge(get('int')));HE.crew=heZ(glbMerge(get('crew')));HE.gun=mg('gun');
  HE.hubs=['propL','propR'].map(n=>{const p=get(n).position;return new THREE.Vector3(p.x,p.y,p.z/BZ);});HE.props=[mg('propL'),mg('propR')];
  /* mata gunner (meter): di belakang breech, sedikit atas paksi laras */
  const NT={0:[0,1.72,-2.78],1:[0,-.93,-.42],2:[-.42,.47,-.77],3:[.42,.47,-.77],5:[.17,-.05,-7.58]};
  for(const k in NT){const T=TURRETS[k];T.p[0]=NT[k][0];T.p[1]=NT[k][1];T.p[2]=NT[k][2];TV[k].set(T.p[0],T.p[1],T.p[2]);}
  for(const k in HEG.piv)GPIV[k][0]=[HEG.piv[k][0],HEG.piv[k][1]+({0:-.055,1:-.13,5:.065}[k]||0),(HEG.piv[k][2]+({0:-.16,5:.07}[k]||0))/BZ];   /* MG 15 dorsal dan hidung duduk DI ATAS rel, bukan menembusinya bila mendongak */   /* MG gondola diturunkan ke tengah bukaan: garis sight tidak lagi terkena bingkai atas */
 
  HE.on=true;B17S.forEach(g=>heApplyTo(g));
  gearGroup.children.slice().forEach(c=>gearGroup.remove(c));gearGroup.add(new THREE.Mesh(HE.gear.g,glbMats(HE.gear.src,'orig',true)));
  const loM=glbMats(HE.lo.src,'orig',false);sqShips.forEach(f=>{f.m.geometry=HE.lo.g;f.m.material=loM;});
  if(typeof AFX!=='undefined'&&AFX.park){AFX.park.geometry=HE.lo.g;AFX.park.material=loM;AFX.gear.geometry=HE.gear.g;AFX.gear.material=glbMats(HE.gear.src,'orig',false);}
  setTurret(cur,false);
}catch(e){console.warn('HE',e);}});}
/* kod fiuslaj KG 53 "Legion Condor": A1 + Balkenkreuz + huruf pesawat (warna Staffel: putih, 1. Staffel) + H. Kiri: A1 di depan; kanan: dicerminkan supaya A1 tetap ke hidung */
const HECODE=['A1+AH','A1+BH','A1+CH','A1+DH','A1+EH'],HECT=[];
function heCodeTex(k,img){if(HECT[k])return HECT[k];const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);
  const s=c.width/1024,L='ABCDE'[k];g.textBaseline='middle';g.lineJoin='round';
  const t=(x,y,txt,big,col)=>{g.font=`bold ${Math.round((big?44:34)*s)}px "DejaVu Sans",Arial,sans-serif`;g.textAlign='center';if(col!=='#121212'){g.lineWidth=4*s;g.strokeStyle='#121212';g.strokeText(txt,x*s,y*s);}g.fillStyle=col;g.fillText(txt,x*s,y*s);};
  /* kiri (jalur atas, hidung ke kiri imej): pusat salib (627,150) */
  t(565,151,'A1',0,'#121212');t(680,151,L,1,'#e8e6dc');t(712,151,'H',1,'#121212');
  /* kanan (jalur kedua, hidung ke kanan imej): pusat salib (383,290) */
  t(445,291,'A1',0,'#121212');t(298,291,L,1,'#e8e6dc');t(330,291,'H',1,'#121212');
  const tx=new THREE.CanvasTexture(c);tx.flipY=false;tx.encoding=img.__enc||THREE.LinearEncoding;tx.anisotropy=4;HECT[k]=tx;return tx;}
function heCodeMats(ms,k){if(k<0||k>4)return ms;return ms.map(m=>{if(!m.map||!m.map.image||!/he111_tex/.test(m.map.image.src||m.map.name||''))return m;const n=m.clone();n.onBeforeCompile=m.onBeforeCompile;if(m.customProgramCacheKey)n.customProgramCacheKey=m.customProgramCacheKey;const t=heCodeTex(k,m.map.image);t.encoding=m.map.encoding;t.flipY=m.map.flipY;t.wrapS=m.map.wrapS;t.wrapT=m.map.wrapT;n.map=t;return n;});}
function heApplyTo(g){if(!HE.on)return;const own=g===bomber,body=g.children[0];
  body.geometry=HE.hull.g;body.material=heCodeMats(glbMats(HE.hull.src,'orig',own),B17S.indexOf(g));
  g.children.slice().forEach(c=>{if(c!==body&&c.isMesh&&c.material&&c.material.polygonOffset)g.remove(c);});
  if(g.userData.doors)g.userData.doors.forEach(d=>d.visible=false);
  if(g.userData.glows)g.userData.glows.forEach(s=>s.visible=false);
  g.userData.props.forEach((pg,k)=>{const j=k<2?0:1,h=HE.hubs[j];pg.children.slice().forEach(c=>{if(!c.material.isDisc)pg.remove(c);else c.material=propDiscDE;});
    const hs=hubSplit(HE.props[j].g,.5),pm=glbMats(HE.props[j].src,'orig',false),hm=new THREE.Mesh(hs.hub,pm);hm.userData.hub=true;pg.add(new THREE.Mesh(hs.blade,pm),hm);pg.position.copy(h);pg.userData.heOff=(k===1||k===3);pg.visible=!pg.userData.heOff;});
  g.userData.eng.forEach((e,k)=>{const h=HE.hubs[k<2?0:1];e.set(h.x,h.y+.1,h.z+2.6/BZ);});
  g.userData.gunPiv.forEach((pv,k)=>{pv.children.slice().forEach(c=>pv.remove(c));
    if(GOFF.has(k)){pv.userData.off=true;pv.visible=false;return;}
    pv.position.set(GPIV[k][0][0],GPIV[k][0][1],GPIV[k][0][2]);{const gm=glbMats(HE.gun.src,'orig',false);for(const x of Array.isArray(gm)?gm:[gm])if(x.specular&&!x.userData.sd){x.userData.sd=1;x.specular.multiplyScalar(.25);}pv.add(new THREE.Mesh(HE.gun.g,gm));}});
  CGL=own?'h':'l';if(!g.userData.heInt){const im=new THREE.Mesh(HE.int.g,glbMats(HE.int.src,'orig',own));g.userData.gunGrp.add(im);g.userData.heInt=im;
    const cm=new THREE.Mesh(heCrewGeo(own),CREWM);cm.userData.lod=1;g.userData.gunGrp.add(cm);g.userData.crew=cm;
    if(own){const pm=new THREE.Mesh(hePilGeo(),CREWM);cm.add(pm);g.userData.heP=pm;}
    g.userData.fol=null;crewFollow(g,cm,[[(q=>{q.userData.fig.n=2;return q;})(mkFig('stand',0x635c48,0,'de')),-.42,CGEO.de_gun_l?-.73:-.78,-.77,Math.PI/2,.85,2],[(q=>{q.userData.fig.n=3;return q;})(mkFig('stand',0x6e6650,0,'de')),.42,CGEO.de_gun_l?-.73:-.78,-.77,-Math.PI/2,.85,3]]);}   // dua Bordschütze di tingkap sisi, badan ikut senapang
  g.userData.liv=null;
}
/* langkah setiap frame: dua enjin dalam empat slot, peluru dram, LOD dalaman */
function deStep(dt){if(!DE)return;
  for(const T of fleet){if(!T.e)continue;T.e[1]=T.e[0];T.e[3]=T.e[2];T.fire[1]=T.fire[3]=false;if(T.spread){T.spread[1]=T.spread[3]=false;}}
  const S=STN[cur];
  if(S&&S.rl>0&&(!RUT.on||RUT.tk)&&!ckOn){S.rl-=dt;if(S.rl<=0){S.rl=0;S.ammo=DRUM;sndClick();}}
  const rb=$('rld');if(rb){const sh=state==='play'&&!ext&&!ckOn&&(!RUT.on||RUT.tk)&&S&&!(S.jam>0)&&(S.ammo<DRUM||S.rl>0);const d=sh?'block':'none';if(rb.style.display!==d)rb.style.display=d;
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
function deFLoad(){fmLoad(BF110,'bf110geo.json');fmLoad(SPIT,'spitgeo.json');fmLoad(HURRI,'hurrigeo.json');fmLoad(BF109,'bfgeo.json');}
deSetup();
/* ---- kru He 111 guna figura kita (pakaian Luftwaffe), bukan figura FG ---- */
function heCrewGeo(noPil){const F=(p,c,n)=>{const q=mkFig(p,c,0,'de');q.userData.fig.n=n;return q;},lie=()=>{const g=new THREE.Group(),f=F('kneel',0x6e6650);f.rotation.x=-1.25;f.position.set(0,.08,.25);g.add(f);f.scale.x=.5;return g;};
  const S=[[F('sit',0x6e6650,8),-.27,-.38,-5.70,0,.9],              // Flugzeugführer (kiri, dalam hidung berkaca)
    CGEO.de_lie_l?[F('lie',0x635c48,5),.174,-.475,-7.50,0,.84]:[F('kneel',0x635c48),.12,-.70,-6.95,0,.84],                     // Beobachter di MG hidung
    [F("sit",0x6e6650,0),0,.04,-2.70,Math.PI,.88],                     // Bordfunker di B-Stand (hadap belakang)
    [CGEO.de_lie_l?F('lie',0x6e6650,1):lie(),0,CGEO.de_lie_l?-1.19:-1.12,-.55,Math.PI,.86]];                                // Bordmechaniker meniarap dalam gondola C-Stand
  return crewGeo(noPil?S.slice(1):S);}
const hePilGeo=()=>crewGeo([[(q=>{q.userData.fig.n=8;return q;})(mkFig('sit',0x6e6650,0,'de')),-.27,-.38,-5.70,0,.9]]);
/* ---- kokpit He 111H: hidung berkaca, panel instrumen tergantung dari bumbung, kolum kawalan berlengan ayun, dua tuil pendikit ---- */
const ckDE=new THREE.Group();ckDE.visible=false;
let deCkB=null;
function deCkBuild(){if(deCkB)return;deCkB={};const Z=z=>z/BZ;
  const L=c=>new THREE.MeshLambertMaterial({color:c}),bk=L(0x14150f),rl=L(0x4a4a44),gr=L(0x5b5e55),rd=L(0x9a2a1e);
  const add=(geo,m,x,y,z,rx,ry,rz,par)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,Z(z));q.rotation.set(rx||0,ry||0,rz||0);(par||ckDE).add(q);return q;};
  const cv=document.createElement('canvas');cv.width=640;cv.height=300;const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;deCkB.cv=cv;deCkB.tx=tx;
  const pan=add(new THREE.PlaneGeometry(.44,.21),new THREE.MeshBasicMaterial({map:tx}),-.3,.86,-6.3,1.05);deCkB.pan=pan;
  add(new THREE.BoxGeometry(.47,.23,.02),bk,-.3,.869,-6.31,1.05);add(new THREE.BoxGeometry(.02,.2,.02),rl,-.3,.98,-6.36);
  const cv2=document.createElement('canvas');cv2.width=320;cv2.height=200;const tx2=new THREE.CanvasTexture(cv2);deCkB.cv2=cv2;deCkB.tx2=tx2;
  add(new THREE.PlaneGeometry(.34,.21),new THREE.MeshBasicMaterial({map:tx2}),-.62,.2,-5.86,0,Math.PI/2);
  /* kolum kawalan: lengan ayun dari kanan ke pilot, roda separa */
  add(new THREE.BoxGeometry(.36,.04,.05),rl,-.1,-.12,-6.18,0,0,.35);
  const col=new THREE.Group();col.position.set(-.27,-.06,Z(-6.16));ckDE.add(col);deCkB.col=col;
  add(new THREE.CylinderGeometry(.018,.022,.26,8),rl,0,.13,0,0,0,0,col);
  const wh=new THREE.Group();wh.position.set(0,.27,0);wh.rotation.x=.35;col.add(wh);deCkB.wh=wh;
  add(new THREE.TorusGeometry(.12,.013,6,20,Math.PI*1.25),bk,0,0,0,0,0,-Math.PI*.125+Math.PI*.5,wh);add(new THREE.BoxGeometry(.22,.025,.02),bk,0,0,0,0,0,0,wh);
  /* dua tuil pendikit + campuran di konsol kiri */
  deCkB.thr=[0,1].map(i=>{const p=new THREE.Group();p.position.set(-.56+i*.05,.02,Z(-5.82));ckDE.add(p);add(new THREE.BoxGeometry(.018,.16,.018),gr,0,.08,0,0,0,0,p);add(new THREE.SphereGeometry(.022,8,6),rd,0,.17,0,0,0,0,p);return p;});
  add(new THREE.BoxGeometry(.14,.06,.22),bk,-.53,-.02,-5.82);
  /* barang peribadi: foto, tangkal tergantung, beg peta, termos */
  const pc=document.createElement('canvas');pc.width=128;pc.height=160;{const g=pc.getContext('2d');g.fillStyle='#e8e0c8';g.fillRect(0,0,128,160);g.fillStyle='#6c6252';g.fillRect(10,10,108,108);g.fillStyle='#3a3329';g.beginPath();g.arc(64,56,24,0,6.283);g.fill();g.fillRect(36,78,56,40);g.fillStyle='#2a2620';g.font='italic 15px serif';g.fillText('Deine Grete',14,142);}
  add(new THREE.PlaneGeometry(.06,.075),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(pc)}),-.48,.8,-6.22,1.05,.25);
  const ch=new THREE.Group();ch.position.set(-.12,.84,Z(-6.05));ckDE.add(ch);deCkB.ch=ch;add(new THREE.CylinderGeometry(.002,.002,.1,4),bk,0,-.05,0,0,0,0,ch);add(new THREE.SphereGeometry(.018,8,6),L(0xb08a3a),0,-.11,0,0,0,0,ch);add(new THREE.BoxGeometry(.03,.035,.015),L(0x6a2a1a),0,-.14,0,0,0,0,ch);
  add(new THREE.BoxGeometry(.24,.3,.04),L(0x4a3a26),.52,-.05,-5.55,0,-.3);add(new THREE.CylinderGeometry(.04,.04,.28,10),L(0x3d4a3a),.48,-.25,-5.3);
  /* Flugzeugführer bergerak: tangan kiri ke pendikit masa berlepas/mendarat, kanan di roda; kepala menoleh ke pejuang */
  {const g=mkFig('sit',0x6e6650,0,'de');const s=.9;g.scale.set(s,s,s/BZ);g.position.set(-.27,-.38,Z(-5.70));ckDE.add(g);
   g.children.slice().forEach(c=>{if(Math.abs(Math.abs(c.position.x)-.27)<.002)g.remove(c);});
   const hd=new THREE.Group();hd.position.set(0,1.12,0);g.children.slice().forEach(c=>{if(c.position.y>=1.1&&Math.abs(c.position.x)<=.2){g.remove(c);c.position.y-=1.12;hd.add(c);}});g.add(hd);
   const jk=L(0x6e6650),gv=L(0x17140f),U=new THREE.CylinderGeometry(.058,.05,.3,10),F=new THREE.CylinderGeometry(.05,.045,.3,10),Gl=new THREE.SphereGeometry(.055,10,8);
   const arms=[-1,1].map(s2=>{const u=new THREE.Mesh(U,jk),f=new THREE.Mesh(F,jk),h=new THREE.Mesh(Gl,gv);h.scale.set(1,.85,1.25);g.add(u,f,h);return{s:s2,u,f,h,S:new THREE.Vector3(s2*.232,.945,-.035),T:new THREE.Vector3(s2*.27,.7,-.4),C:new THREE.Vector3(s2*.27,.7,-.4)};});
   deCkB.pil={g,hd,arms,ly:0,lp:0,ty:0,tp:0,lt:1};cgPilot(deCkB.pil);}
  bomber.add(ckDE);deCkDraw(1);}
function deCkShow(on){if(on)deCkBuild();ckDE.visible=!!on;if(bomber.userData.heP)bomber.userData.heP.visible=!on;}
const DECK={t:0,pw:0,ph:0};
function deDial(g,x,y,r,frac,lbl,lo,hi){g.fillStyle='#050604';g.beginPath();g.arc(x,y,r+4,0,6.283);g.fill();g.fillStyle='#101210';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.strokeStyle='#777';g.lineWidth=2;g.stroke();
  g.strokeStyle='#e8e2c8';g.lineWidth=1.3;for(let k=0;k<=10;k++){const b=-Math.PI*1.25+k/10*Math.PI*1.5;g.beginPath();g.moveTo(x+Math.cos(b)*r*.78,y+Math.sin(b)*r*.78);g.lineTo(x+Math.cos(b)*r*.93,y+Math.sin(b)*r*.93);g.stroke();}
  const a=-Math.PI*1.25+clamp(frac,0,1)*Math.PI*1.5;g.strokeStyle='#fff5d0';g.lineWidth=2.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*.76,y+Math.sin(a)*r*.76);g.stroke();
  g.fillStyle='#cfc8a8';g.font=`${Math.round(r*.3)}px sans-serif`;g.textAlign='center';g.fillText(lbl,x,y+r*.55);if(lo!==undefined){g.font=`${Math.round(r*.22)}px sans-serif`;g.fillText(lo,x-r*.55,y+r*.85);g.fillText(hi,x+r*.55,y+r*.85);}}
function deCkDraw(force){if(!deCkB)return;const g=deCkB.cv.getContext('2d');g.fillStyle='#1b1c18';g.fillRect(0,0,640,300);
  const spd=state==='play'?300+(P.e.filter(v=>v>0).length<4?-60:0):clamp((state==='takeoff'?tkV:landV)*3.6,0,420),alt=Math.max(0,AL);
  const rpm=DECK.pw*2400,ata=.9+DECK.pw*.45;
  deDial(g,60,70,50,spd/750,'km/h','0','750');deDial(g,175,70,50,(alt%1000)/1000,'m ×1000',String((alt/1000)|0),'');
  /* horizon tiruan */
  g.save();g.beginPath();g.arc(290,70,50,0,6.283);g.clip();g.translate(290,70);g.rotate(-EV.b);g.fillStyle='#3d6fa0';g.fillRect(-80,-80,160,80+DECK.ph*120);g.fillStyle='#6b4a2a';g.fillRect(-80,DECK.ph*120,160,80);g.strokeStyle='#fff';g.beginPath();g.moveTo(-50,DECK.ph*120);g.lineTo(50,DECK.ph*120);g.stroke();g.restore();
  g.strokeStyle='#f0c040';g.lineWidth=3;g.beginPath();g.moveTo(262,70);g.lineTo(318,70);g.stroke();g.strokeStyle='#777';g.lineWidth=2;g.beginPath();g.arc(290,70,50,0,6.283);g.stroke();
  deDial(g,405,70,50,.5+(state==='takeoff'?.2:state==='landing'?-.15:0),'m/s','-15','+15');deDial(g,520,70,50,.5+EV.b*1.5,'Wende','L','R');
  deDial(g,60,205,46,rpm/3000,'U/min','','');deDial(g,170,205,46,P.e[0]>0?rpm/3000:0,'U/min L','','');deDial(g,280,205,46,P.e[2]>0?rpm/3000:0,'U/min R','','');
  deDial(g,395,205,46,(ata-.5)/1.3,'ata L','','');deDial(g,510,205,46,P.e[2]>0?(ata-.5)/1.3:.3,'ata R','','');
  g.fillStyle='#9a9480';g.font='11px sans-serif';g.textAlign='left';g.fillText('He 111 H',590,290);deCkB.tx.needsUpdate=true;
  const g2=deCkB.cv2.getContext('2d');g2.fillStyle='#1b1c18';g2.fillRect(0,0,320,200);deDial(g2,60,60,44,clamp(fuel,0,1),'Kraftstoff','0','1');deDial(g2,160,60,44,P.e[0]>0?.62:.1,'Öl °C','','');deDial(g2,260,60,44,P.e[2]>0?.64:.1,'Kühlst. °C','','');
  deDial(g2,110,150,40,.7,'Öldruck','','');deDial(g2,210,150,40,.55,'Ladedruck','','');deCkB.tx2.needsUpdate=true;}
function deCkAnim(dt,time){if(!deCkB)return;
  DECK.pw=state==='takeoff'?(tkPh==='park'?.2:tkPh==='taxi'?.35:tkPh==='runup'?.3:tkPh==='roll'?1:.95):state==='landing'?(landPh==='approach'?.55:landPh==='rollout'?.1:.35):.8;
  DECK.ph+=((state==='takeoff'&&tkPh==='climb'?-.12:state==='landing'&&landPh==='approach'?.05:0)-DECK.ph)*Math.min(1,dt*.8);
  deCkB.wh.rotation.z=EV.b*2.2+Math.sin(time*1.7)*.02;deCkB.col.rotation.x=-DECK.ph*1.2;
  deCkB.thr.forEach(p=>{p.rotation.x+=((.2-DECK.pw*.7)-p.rotation.x)*Math.min(1,dt*3);});
  deCkB.ch.rotation.z=Math.sin(time*2.3)*.15+EV.b*.8;deCkB.ch.rotation.x=Math.sin(time*1.9)*.08;
  {const Pp=deCkB.pil;if(Pp&&ckDE.visible){ckDE.updateMatrixWorld(true);const w=new THREE.Vector3(),[Lf,Rt]=Pp.arms;
    const onThr=(state==='takeoff')||(state==='landing'&&landPh!=='rollout'&&landPh!=='stop')||(state==='play'&&(DECK.tj||0)>0);
    if(onThr){deCkB.thr[0].localToWorld(w.set(.025,.17,0));Lf.T.copy(Pp.g.worldToLocal(w));}else{deCkB.wh.localToWorld(w.set(-.11,0,0));Lf.T.copy(Pp.g.worldToLocal(w));}
    deCkB.wh.localToWorld(w.set(.11,0,0));Rt.T.copy(Pp.g.worldToLocal(w));Pp.arms.forEach(A=>armIK(A,dt));
    DECK.tj=(DECK.tj||0)-dt;if(DECK.tj<-rnd(4,9))DECK.tj=rnd(1,2.5);
    Pp.lt-=dt;if(Pp.lt<=0){Pp.lt=rnd(1.5,4.5);const r=Math.random();if(r<.3){Pp.ty=rnd(-.7,-.3);Pp.tp=0;}else if(r<.45){Pp.ty=rnd(.3,.6);Pp.tp=.05;}else if(r<.65){Pp.ty=0;Pp.tp=-.3;}else{Pp.ty=rnd(-.1,.1);Pp.tp=rnd(-.05,.05);}}
    if(state==='play'){let bd=1600,tg=null;for(const f of fighters){if(f.state!=='fly')continue;const p=f.m.position;if(p.z<150){const d=p.length();if(d<bd){bd=d;tg=p;}}}
      if(tg){const yw=Math.atan2(-tg.x,-tg.z),pt=Math.atan2(tg.y,Math.hypot(tg.x,tg.z));if(Math.abs(yw)<1.9){Pp.ty=clamp(yw,-1.3,1.3);Pp.tp=clamp(pt,-.5,.6);}}}
    Pp.ly+=(Pp.ty-Pp.ly)*Math.min(1,dt*3);Pp.lp+=(Pp.tp-Pp.lp)*Math.min(1,dt*3);Pp.hd.rotation.set(Pp.lp,Pp.ly,0,'YXZ');sprHose(Pp,dt);}}
  DECK.t-=dt;if(DECK.t<=0){DECK.t=.125;deCkDraw();}}

/* ---------- Lapangan rumput KG 53, Lille-Vendeville 1940 ----------
   Tiada landasan konkrit: padang rumput dipotong dengan kesan roda, He 111 bertebaran di tepi padang bawah jaring
   penyamaran, khemah kru, hangar melengkung Perancis sebelum perang, rumah ladang dan château sebagai Gefechtsstand,
   tong minyak 200 L (pengisian dari tong), timbunan bom SC 250, kubu 2 cm Flak bersandbag, pokok poplar berbaris, timbunan jerami. */
function deAirfield(af,cv,pm,VC,mergeGeos){
  af.children.slice().forEach(c=>{if(c.userData.us)af.remove(c);});
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),V=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
  const inst=(geo,mat,list)=>{const m=new THREE.InstancedMesh(geo,mat,Math.max(1,list.length));list.forEach((t,i)=>{Q.setFromAxisAngle(UP,t[3]||0);S.set(t[4]||1,t[5]||t[4]||1,t[6]||t[4]||1);M4.compose(V.set(t[0],t[1]||0,t[2]),Q,S);m.setMatrixAt(i,M4);});m.count=list.length;m.frustumCulled=false;af.add(m);return m;};
  const L=c=>new THREE.MeshLambertMaterial({color:c});
  /* tempat sebaran rapat tepi padang + landasan haus (tanah kelihatan) + lopak berlumpur; gantikan gelung perimeter US 650 m */
  {const rs=(()=>{let s=77;return()=>(s=(s*9301+49297)%233280)/233280;})();
    AFX.slots.length=0;for(let k=0;k<15;k++)for(const sx of[-1,1]){const x=sx*(138+rs()*34),z=-190-k*105-(sx>0?0:52)+rs()*14;AFX.slots.push({x,z,ry:sx*Math.PI/2+(rs()-.5)*.5});}
    AFX.slots.sort((a,b)=>b.z-a.z);
    AFX.crv=new THREE.CatmullRomCurve3([[-96,60],[-96,-900],[-100,-1860],[100,-1860],[96,-900],[96,60]].map(p=>new THREE.Vector3(p[0],0,p[1])),true,'catmullrom',.3);
    const mkT=(lin)=>{const t=cv(64,64,(g,W,H)=>{g.fillStyle='rgba(112,95,62,.62)';g.fillRect(0,0,W,H);if(lin){g.fillStyle='rgba(78,64,42,.5)';g.fillRect(W*.3,0,W*.13,H);g.fillRect(W*.57,0,W*.13,H);}for(let i=0;i<340;i++){g.fillStyle=['rgba(88,72,46,.55)','rgba(120,102,66,.45)','rgba(70,84,44,.4)'][i%3];g.fillRect(Math.random()*W,Math.random()*H,2+Math.random()*5,2+Math.random()*4);}
        g.globalCompositeOperation='destination-in';let gr;if(lin){gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.3,'rgba(0,0,0,.8)');gr.addColorStop(.7,'rgba(0,0,0,.8)');gr.addColorStop(1,'rgba(0,0,0,0)');}
        else{gr=g.createRadialGradient(W/2,H/2,W*.1,W/2,H/2,W*.5);gr.addColorStop(0,'rgba(0,0,0,.85)');gr.addColorStop(.6,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');}
        g.fillStyle=gr;g.fillRect(0,0,W,H);});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;};
    const dm=new THREE.MeshBasicMaterial(pm({map:mkT(false),transparent:true,opacity:.7,depthWrite:false})),dmL=new THREE.MeshBasicMaterial(pm({side:THREE.DoubleSide,map:mkT(true),transparent:true,opacity:.55,depthWrite:false}));AFX.dirtMats=[dm,dmL];
    const dg=[];const add=(g,x,z,ry)=>{const m=new THREE.Mesh(g,dm);m.position.set(x,.115,z);m.rotation.y=ry||0;m.renderOrder=3;af.add(m);};
    {const N=260,w=11,pos=[],uv=[],idx=[];for(let i=0;i<=N;i++){const t=i/N,p=AFX.crv.getPointAt(t%1),q=AFX.crv.getTangentAt(t%1),nx=-q.z,nz=q.x;pos.push(p.x+nx*w/2,0,p.z+nz*w/2,p.x-nx*w/2,0,p.z-nz*w/2);uv.push(0,t*90,1,t*90);if(i<N){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);const m=new THREE.Mesh(g,dmL);m.position.y=.115;m.renderOrder=3;af.add(m);}
    const padG=new THREE.CircleGeometry(17,72).rotateX(-Math.PI/2);
    AFX.slots.forEach(s=>{add(padG,s.x,s.z);const sx=s.x<0?-1:1,len=Math.abs(s.x)-96;add(new THREE.PlaneGeometry(len,6).rotateX(-Math.PI/2),sx*(96+len/2),s.z);});
    AFX.xz=[-110,-230,-350,-470,-590,-710,-830,-950,-1070,-1190];AFX.xz.forEach(z=>[-1,1].forEach(sx=>add(new THREE.PlaneGeometry(74,9).rotateX(-Math.PI/2),sx*60,z)));
    if(AFX.puddles)AFX.puddles.forEach(p=>{p.material=p.material.clone();p.material.color.setHex(0x6a5a3e);p.material.opacity=.6;});
    for(let i=0;i<16;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(1,14).rotateX(-Math.PI/2),AFX.puddles.length?AFX.puddles[0].material:dm);p.scale.set(rnd(2,6),1,rnd(3,8));const sl=AFX.slots[i%AFX.slots.length];p.position.set(sl.x+rnd(-18,18),.16,sl.z+rnd(-18,18));p.visible=false;p.userData.keep=1;af.add(p);AFX.puddles.push(p);}}
  /* landasan rumput dipotong */
  if(AFX.rwMat){const t=cv(128,1024,(g,W,H)=>{g.fillStyle='#5f7a3c';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=16){g.fillStyle=(x/16)%2?'rgba(255,255,220,.06)':'rgba(0,0,0,.05)';g.fillRect(x,0,16,H);}
      for(let i=0;i<900;i++){const v=Math.random();g.fillStyle=v<.5?'rgba(40,60,20,.25)':'rgba(150,160,90,.18)';g.fillRect(Math.random()*W,Math.random()*H,2,3+Math.random()*5);}
      g.strokeStyle='rgba(70,58,38,.45)';g.lineWidth=4;[40,52,76,88].forEach(x=>{g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+6,H*.3,x-6,H*.6,x+3,H);g.stroke();});
      for(let i=0;i<25;i++){g.fillStyle='rgba(90,72,46,.35)';g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,4+Math.random()*8,8+Math.random()*16,0,0,6.283);g.fill();}});
    t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,14);AFX.rwMat.map=t;AFX.rwMat.color.setHex(0xffffff);grSeason(AFX.rwMat);AFX.rwMat.needsUpdate=true;}
  /* padang rumput luas di sekitar landasan (sedikit lebih gelap, tidak dipotong) */
  {const t=cv(256,256,(g,W,H)=>{g.fillStyle='#55703a';g.fillRect(0,0,W,H);for(let i=0;i<3000;i++){g.fillStyle=Math.random()<.5?'rgba(30,50,15,.22)':'rgba(140,150,80,.16)';g.fillRect(Math.random()*W,Math.random()*H,2,4);}});
    t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,18);const f=new THREE.Mesh(new THREE.PlaneGeometry(1500,2300).rotateX(-Math.PI/2),grSeason(new THREE.MeshBasicMaterial(pm({map:t}))));f.position.set(0,.07,-850);af.add(f);}
  /* hangar melengkung Perancis (Bessonneau/Hangar Caquot style), pintu kayu */
  {const roof=L(0x6a6c62),wall=L(0x7a7460),door=new THREE.MeshLambertMaterial({map:cv(128,64,(g,W,H)=>{g.fillStyle='#5a4a36';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=8){g.fillStyle='#4a3c2c';g.fillRect(x,0,1,H);}})});
    [[-300,-230],[-300,-400]].forEach(([x,z])=>{const g=new THREE.Group();const r=new THREE.Mesh(new THREE.CylinderGeometry(17,17,44,18,1,true,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),roof);r.material.side=THREE.DoubleSide;g.add(r);
      [-1,1].forEach(s=>{const e=new THREE.Mesh(new THREE.CircleGeometry(17,18,0,Math.PI),s<0?wall:door);e.position.z=s*22;if(s<0)e.rotation.y=Math.PI;g.add(e);});g.position.set(x,0,z);g.rotation.y=Math.PI/2;af.add(g);});}
  /* château (Gefechtsstand) + rumah ladang bercat putih, bumbung jubin merah */
  {const st=L(0xd8d0bc),tile=L(0x9a4a32),sl=L(0x4a4e56);
    const house=(x,z,w,d,h,ry,mansard)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),st);b.position.y=h/2;g.add(b);
      const sh=new THREE.Shape();sh.moveTo(-w/2-.4,0);sh.lineTo(mansard?-w/2+1.6:0,mansard?3:w*.32);if(mansard)sh.lineTo(w/2-1.6,3);sh.lineTo(w/2+.4,0);sh.lineTo(-w/2-.4,0);
      const r=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:d+.6,bevelEnabled:false}).translate(0,0,-(d+.6)/2),mansard?sl:tile);r.position.y=h;g.add(r);g.position.set(x,0,z);g.rotation.y=ry;af.add(g);};
    house(-470,-560,26,12,9,0,true);house(-450,-610,10,8,5,.1);house(-500,-600,12,7,5,1.5);house(-520,-140,14,9,5,.3);house(-545,-170,10,7,4.5,1.8);house(-505,-185,16,6,4,0);}
  /* khemah kru (Mannschaftszelt) */
  {const tg=new THREE.ConeGeometry(2.9,2.6,4).rotateY(Math.PI/4).translate(0,1.3,0),T=[];
    for(let k=0;k<30;k++){const a=k*.7,r=20+(k%6)*7;T.push([-400+Math.cos(a)*r,0,-60+Math.sin(a)*r*.6,a]);}
    AFX.slots.forEach((s,i)=>{if(i%3===0)T.push([s.x+16,0,s.z+14,i]);});AFX.obs=T.map(t=>[t[0],t[2]]);inst(tg,L(0x5c6248),T);}
  /* jaring penyamaran pada 10 tempat sebaran pertama: tiang + jaring berlubang */
  {const nt=cv(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);for(let i=0;i<900;i++){g.fillStyle=['#3c4a2a','#4e4a30','#2e3a24','#5a5236'][i%4];g.globalAlpha=.85;g.fillRect(Math.random()*W,Math.random()*H,3+Math.random()*7,3+Math.random()*7);}
      g.globalAlpha=1;for(let i=0;i<260;i++){g.fillStyle=['#33402a','#4a462c','#56503a'][i%3];g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,4+Math.random()*9,3+Math.random()*6,Math.random()*3,0,6.283);g.fill();}});
    const nm=new THREE.MeshLambertMaterial({map:nt,alphaTest:.35,side:THREE.DoubleSide});AFX.netSlots=[];const N=[],P=[];
    AFX.slots.forEach((s,i)=>{if(AFX.netSlots.length>=10||i%2)return;AFX.netSlots.push(i);N.push([s.x,8.2,s.z,s.ry]);[[-15,-13],[15,-13],[-15,13],[15,13]].forEach(([dx,dz])=>{const c=Math.cos(s.ry),sn=Math.sin(s.ry);P.push([s.x+dx*c+dz*sn,0,s.z-dx*sn+dz*c]);});});
    const ng=new THREE.PlaneGeometry(34,30,4,4).rotateX(-Math.PI/2);{const p=ng.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const r=Math.min(1,Math.hypot(x/17,z/15));p.setY(i,-1.6*r*r);}}
    inst(ng,nm,N);inst(new THREE.CylinderGeometry(.1,.13,6.7,5).translate(0,3.35,0),L(0x5a4a34),P);}
  /* tong minyak 200 L bertimbun (pengisian dari tong di lapangan hadapan) + timbunan bom SC 250 */
  {const D=[];[[-210,-120],[-215,-480],[380,-700],[-260,-900]].forEach(([x,z])=>{for(let k=0;k<30;k++)D.push([x+(k%6)*.7,.45+((k/18)|0)*.9,z+(((k/6)|0)%3)*.7,0]);});
    inst(new THREE.CylinderGeometry(.3,.3,.88,10),L(0x3e4636),D);
    const B=[];for(let k=0;k<36;k++)B.push([560+(k%6)*1.4,.2+((k/18)|0)*.42,-158-(((k/6)|0)%3)*3.2,Math.PI/2]);
    const bg=mergeGeos([{g:new THREE.CylinderGeometry(.19,.19,1.1,10).rotateX(Math.PI/2),c:[.33,.33,.3]},{g:new THREE.ConeGeometry(.19,.4,10).rotateX(Math.PI/2).translate(0,0,.75),c:[.33,.33,.3]},{g:new THREE.BoxGeometry(.5,.5,.05).translate(0,0,-.65),c:[.25,.25,.22]}]);
    inst(bg,VC,B);}
  /* kubu 2 cm Flak 30: gelang sandbag + laras */
  {const F=[[-160,40],[170,30],[-190,-1700],[200,-1650],[-420,-330]].map(([x,z])=>[x,0,z,Math.random()*6]);
    inst(new THREE.TorusGeometry(2.6,.55,6,14).rotateX(Math.PI/2).translate(0,.45,0),L(0x8a7a58),F);
    inst(mergeGeos([{g:new THREE.CylinderGeometry(.05,.06,2.3,6).rotateX(-1.1).translate(0,1.6,-.7),c:[.15,.15,.15]},{g:new THREE.BoxGeometry(.7,.6,.8).translate(0,.9,0),c:[.35,.37,.36]}]),VC,F);}
  /* poplar berbaris sepanjang jalan dan tepi lapangan + timbunan jerami di ladang */
  {const T=[];for(let z=-2300;z<400;z+=22){T.push([-760,0,z,0,1,1+Math.random()*.25]);T.push([780,0,z+11,0,1,1+Math.random()*.25]);}for(let x=-740;x<760;x+=24)T.push([x,0,420,0,1,1+Math.random()*.25]);
    inst(new THREE.CylinderGeometry(1.6,2.6,17,6).translate(0,10,0),L(0x3e5a2c),T);inst(new THREE.CylinderGeometry(.3,.4,3,5).translate(0,1.5,0),L(0x4a3a2a),T);
    const H=[];for(let i=0;i<40;i++){const x=(Math.random()<.5?-1:1)*rnd(900,2200),z=rnd(-2600,700);H.push([x,0,z,Math.random()*3,rnd(.8,1.3)]);}
    inst(new THREE.ConeGeometry(2.6,3.4,10).translate(0,1.7,0),L(0xb59a52),H);}
  /* Startposten: khemah jalur merah-putih, pegawai bendera di hujung landasan */
  {const g=new THREE.Group();const st=cv(64,32,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#e8e4dc':'#b02a22';c.fillRect(i*8,0,8,H);}});
    const t=new THREE.Mesh(new THREE.ConeGeometry(2,2.2,4).rotateY(Math.PI/4).translate(0,1.1,0),new THREE.MeshLambertMaterial({map:st}));g.add(t);
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.4,5).translate(1.6,1.2,0),L(0x333333));g.add(pole);
    const flag=new THREE.Mesh(new THREE.PlaneGeometry(.7,.5).translate(1.95,2.2,0),new THREE.MeshLambertMaterial({map:cv(16,16,(c)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?'#111':'#eee';c.fillRect(x*4,y*4,4,4);}}),side:THREE.DoubleSide}));g.add(flag);
    g.position.set(-34,0,-12);af.add(g);}
}
