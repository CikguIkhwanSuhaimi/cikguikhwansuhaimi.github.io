/* ---------- DALAMAN PESAWAT + KRU SEBENAR ----------
   Geometri dijana (repo dev/int): kru = crew{us,de}.json (figura SDF, warna-bucu + AO), dalaman = int{us,de}geo.json + int_{us,de}.png (cahaya dibakar: langit melalui tingkap + 3 pantulan).
   Kalau fail gagal dimuat, figura lama (mkFig) dan badan kosong kekal dipakai. */
const CGEO={};let CGL='l';
const dalDec=ldArr;
const DALF=DE?'de':'us';
const CREWP=fetch('crew'+DALF+'.json').then(r=>{if(!r.ok)throw new Error('crew '+r.status);return r.json();}).then(J=>{for(const k in J){const o=J[k];CGEO[k]={s:o.s&&dalDec(o.s,Uint8Array),p:dalDec(o.p,Int16Array),n:dalDec(o.n,Int8Array),c:dalDec(o.c,Uint8Array),i:dalDec(o.i,Uint16Array)};}}).catch(e=>console.warn('crew model',e));
/* mkFig('sit'..) -> kunci CGEO; pose yang tiada untuk pihak itu guna yang paling hampir */
const CGP={stand:'gun',sit:'sit',kneel:'kneel',desk:'desk',gun:'gun',lie:'lie',up:'stand'},CGY={sit:.10,kneel:.10};
function cgFind(f){if(!f)return null;const F=f.f==='de'?'de':'us',p=CGP[f.p]||f.p;return CGEO[F+'_'+p+'_'+CGL]||CGEO[F+'_'+p+'_l']||null;}
/* bina geometri satu bahagian (juruterbang kokpit) */
const _cgb={};function cgBuf(k){if(_cgb[k])return _cgb[k];const o=CGEO[DALF+'_p_'+k];if(!o)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(o.p,v=>v/8000),3));g.setAttribute('normal',new THREE.BufferAttribute(o.n,3,true));g.setAttribute('color',new THREE.BufferAttribute(o.c,3,true));g.setIndex(new THREE.BufferAttribute(o.i,1));return _cgb[k]=g;}
/* juruterbang kokpit: ganti badan, lengan, tangan, kepala; topi, goggle, topeng, patch dan flak vest kekal */
const CGPM=new THREE.MeshLambertMaterial({vertexColors:true});
function cgPilot(P){if(!P||P.cg||!cgBuf('body'))return;P.cg=true;const keep=new Set([P.hd,P.fv]);P.arms.forEach(A=>{keep.add(A.u);keep.add(A.f);keep.add(A.h);});
  P.g.children.slice().forEach(c=>{if(keep.has(c)||(c.material&&c.material.map))return;P.g.remove(c);});
  P.g.add(new THREE.Mesh(cgBuf('body'),CGPM));
  P.arms.forEach(A=>{A.u.geometry=cgBuf('up');A.f.geometry=cgBuf('lo');A.u.material=A.f.material=CGPM;A.f.children.slice().forEach(c=>A.f.remove(c));A.h.geometry=cgBuf('hand');A.h.material=CGPM;A.h.scale.set(A.s,1,1);if(A.s<0){A.h.material=CGPM2;}});
  const hd=P.hd,kp=new Set([P.cap,P.hs,P.fh,P.gg,P.hair]);(P.msk||[]).forEach(c=>kp.add(c));
  hd.children.slice().forEach(c=>{if(kp.has(c)||c.isGroup)return;hd.remove(c);});
  hd.add(new THREE.Mesh(cgBuf('head'),CGPM));const hm=new THREE.Mesh(cgBuf('helm'),CGPM);hm.scale.set(1.09,1.015,1.02);hd.add(hm);
  /* kepala sebenar lebih kecil daripada sfera lama: topi, rambut, fon telinga, goggle dan helmet dikecilkan supaya muat */
  if(P.cap){P.cap.scale.set(.80,.92,.86);P.cap.position.y=.022;}if(P.hair){P.hair.scale.set(.74,1.02,.90);P.hair.position.set(0,.160,.012);P.hair.rotation.x=.5;}hd.position.y=1.065;if(P.hs){P.hs.scale.set(.80,.86,.86);P.hs.position.y=.022;}
  if(P.fh){P.fh.scale.set(.86,.78,.94);P.fh.position.set(0,.185,.004);}if(P.gg){P.gg.scale.setScalar(.88);P.gg.position.set(0,.235,-.108);}if(P.msk&&P.msk.length){const m0=P.msk[0],rb=m0.material;m0.geometry=new THREE.CylinderGeometry(.043,.027,.075,14).rotateX(Math.PI);m0.scale.set(1,1,1.1);m0.position.set(0,.092,-.108);
    const pts=[[0,.075,-.140],[.012,.02,-.160],[.030,-.05,-.165],[.050,-.13,-.160],[.075,-.22,-.150]].map(a=>new THREE.Vector3(...a)),h=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),28,.0135,8),rb);{const q=h.geometry.attributes.position,n=h.geometry.attributes.normal;for(let i=0;i<q.count;i++){const k=((i/9|0)%2)*.0032;q.setXYZ(i,q.getX(i)+n.getX(i)*k,q.getY(i)+n.getY(i)*k,q.getZ(i)+n.getZ(i)*k);}}h.geometry.translate(0,-.075,.140);h.position.set(0,.075,-.140);h.userData.hz=1;hd.add(h);P.msk.push(h);}
  if(P.lth){P.lth.splice(0,P.lth.length,hm);if(P.gg)P.lth.push(P.gg);}}
const CGPM2=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.BackSide});
/* ---- dalaman ---- */
const INT={g:null,m:null,rem:null,cut:{}};
fetch('int'+(LB4?'lb':DALF)+'geo.json').then(r=>{if(!r.ok)throw new Error('int '+r.status);return r.json();}).then(d=>{
  const g=new THREE.BufferGeometry(),ix=dalDec(d.i,Uint32Array);g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(dalDec(d.p,Int16Array),v=>v/(d.ps||3000)),3));g.setAttribute('normal',new THREE.BufferAttribute(dalDec(d.n,Int8Array),3,true));g.setAttribute('uv',new THREE.BufferAttribute(dalDec(d.u,Uint16Array),2,true));g.setAttribute('color',new THREE.BufferAttribute(dalDec(d.c,Uint8Array),3,true));g.setIndex(new THREE.BufferAttribute(ix,1));
  g.addGroup(0,d.nb*3,0);g.addGroup(d.nb*3,ix.length-d.nb*3,1);g.computeBoundingSphere();
  return fetch('int_'+(LB4?'lb':DALF)+'.png').then(r=>r.blob()).then(b=>createImageBitmap(b,{imageOrientation:'flipY'})).then(im=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.needsUpdate=true;
    const mk=()=>{const m=new THREE.MeshBasicMaterial({map:t,vertexColors:true,side:THREE.DoubleSide,fog:false});m.onBeforeCompile=sh=>{sh.uniforms.uBay=BAYU;sunPatch(sh);lampPatch(sh);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');if(!DE)sh.fragmentShader=sh.fragmentShader.replace('void main() {','void main() {\nif(vOP.y>'+(LB4?'.95':'1.0')+'&&vOP.y<1.36&&length(vec2(vOP.x,(vOP.z+6.39)*.942))<.412)discard;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uBay;varying vec3 vOP;').replace('void main() {','void main() {\nif(uBay>.5&&'+bayGLSL(1)+')discard;');ripSh(sh);};m.customProgramCacheKey=()=>'intbay6';return m;};
    INT.m=[mk(),mk()];INT.rem=dalDec(d.rem,Uint32Array);INT.remi=dalDec(d.remi,Uint32Array);INT.g=g;});
}).catch(e=>console.warn('interior',e));
/* hatch radio B-17: separuh belakang dibuka (kaca dan palang tengahnya ditanggalkan) supaya senapang keluar melalui bukaan, bukan menembusi bingkai */
/* tingkap waist terbuka semasa terbang: panel kaca yang dilalui senapang dibuang (dulu .50 menembusi kaca) */
function waistOpen(g){const P=g.attributes.position,I=g.index.array;for(const q of g.groups){const m=GLB.hull.src&&GLB.hull.src[q.materialIndex];if(!m||!m.transparent)continue;for(let i=q.start;i<q.start+q.count;i+=3){let ok=true;for(let k=0;k<3;k++){const v=I[i+k],x=Math.abs(P.getX(v)),y=P.getY(v),z=P.getZ(v)*BZ;if(x<.5||x>1.2||y<-.12||y>.68||z<2.15||z>3.2){ok=false;break;}}if(ok)I[i+1]=I[i+2]=I[i];}}g.index.needsUpdate=true;}
function radHatch(g){const P=g.attributes.position,I=g.index.array;for(const q of g.groups){const m=GLB.hull.src&&GLB.hull.src[q.materialIndex],tr=!!(m&&m.transparent);for(let i=q.start;i<q.start+q.count;i+=3){let ok=true,mid=true;for(let k=0;k<3;k++){const v=I[i+k],x=Math.abs(P.getX(v)),y=P.getY(v),z=P.getZ(v)*BZ;if(x>.42||y<.86||z<(tr?-1.87:-1.446)||z>-1.095){ok=false;break;}if(x>.0115)mid=false;}if(ok&&(mid||tr))I[i+1]=I[i+2]=I[i];else if(!tr){let b=true,zn=9,zx=-9;for(let k=0;k<3;k++){const v=I[i+k],y=P.getY(v),z=P.getZ(v)*BZ;zn=Math.min(zn,z);zx=Math.max(zx,z);if(Math.abs(P.getX(v))>.0165||y<.93||y>1.2||z<-1.85||z>-1.09){b=false;break;}}if(b&&!(zn>-1.5&&zx<-1.43))I[i+1]=I[i+2]=I[i];}}}   /* palang tengah memanjang dibuang sepenuhnya (separuh lebar .013-.014) */g.index.needsUpdate=true;}
function intCut(m){const b=m.children[0],G=b.geometry;   /* ekor tercabut: dalaman dipotong di tempat yang sama */
  if(m.userData.split!=='tail')return INT.g;const c=(m.userData.cutZ||6).toFixed(1);return glbPieces(INT.g,'tail:'+c)[0];}
/* stesen gunner sendiri yang memaparkan dalaman baharu */
const INTFP=new Set(DE?[2,3,5]:[2,3,5,6,7]);
function intStep(dt){dt=dt||0;cwStep(dt);if(!(GLB.on||HE.on))return;if(!INT.g){lifStep(dt,false);return;}
  if(!INT.ok){INT.ok=true;if(!DE){const Q=INT.g.attributes.position;for(let i=0;i<Q.count;i++){const z=Q.getZ(i)*BZ,y=Q.getY(i);if(y>.415&&y<.535&&Math.abs(Q.getX(i))<.80&&z>-7.76&&z<-7.655)Q.setZ(i,(z-.135)/BZ);if(!LB4&&z>-1.40&&z<-.60&&y>.42&&y<1.0){const w=kjS(-1.40,-1.16,z)*(1-kjS(-.80,-.60,z))*kjS(.42,.56,y);Q.setY(i,y-.034*w);Q.setX(i,Q.getX(i)*(1-.034*w));}}   /* bumbung belakang bilik radio: bingkai hatch pada kulit luar dulu terjulur sebagai serpihan gelap */Q.needsUpdate=true;}   /* pelindung silau dipendekkan supaya juruterbang nampak panel instrumen */
    if(!DE)portals.forEach((g,k)=>{if(g){g.visible=false;rig.remove(g);portals[k]=null;}});   /* dinding buatan lama dibuang: bingkai model sebenar + dalaman dipakai */
   
    if(GLB.on&&INT.rem.length&&GLB.hull&&GLB.hull.g.index){const a=GLB.hull.g.index.array;INT.rem.forEach(k=>{a[k*3+1]=a[k*3+2]=a[k*3];});GLB.hull.g.index.needsUpdate=true;}
    if(GLB.on&&GLB.hull&&GLB.hull.g.index){if(!LB4)radHatch(GLB.hull.g);waistOpen(GLB.hull.g);const p=GLB.hull.g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)*BZ,y=p.getY(i);if(Math.abs(p.getX(i))<.0165&&y>1.13&&y<1.20&&z>-1.842&&z<-1.77)p.setZ(i,-1.842/BZ);}p.needsUpdate=true;}   /* hujung segi tiga bumbung terjulur ke dalam bukaan hatch */
    if(HE.on&&HE.int){const G=HE.int.g,n=G.clone(),ix=Array.from(G.index.array);INT.remi.forEach(k=>{ix[k*3+1]=ix[k*3+2]=ix[k*3];});n.setIndex(ix);const Q=n.attributes.position;for(let q=0;q<Q.count;q++){const z=Q.getZ(q)*BZ,y=Q.getY(q),x=Q.getX(q);if(z>-2.8&&z<-.4&&y>-.72&&y<-.45&&Math.abs(x)>.56)Q.setX(q,Math.sign(x)*.55);}   /* bibir gondola jangan menembusi kulit luar */
    INT.hm=HE.int.src.map(m=>new THREE.MeshLambertMaterial({map:m.map||null,color:m.map?0x9a9a9a:m.color.clone().multiplyScalar(.6),transparent:m.transparent,opacity:m.opacity,side:THREE.DoubleSide}));INT.hm.forEach(m=>{if(!m.map)return;m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{vec3 c=diffuseColor.rgb;float g=smoothstep(1.12,1.35,c.g/max(c.r,.004));float l=dot(c,vec3(.3,.5,.2));diffuseColor.rgb=mix(c,l*vec3(1.02,1.06,.86),g);}');sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;');ripSh(sh);};m.customProgramCacheKey=()=>'heint03';});INT.he=n;   /* hijau lama -> RLM 02 supaya sepadan */INT.he0=G;}}
  const k=(.2+.8*Math.min(1,hemi.intensity/.8)+.30*dkF())*(LIF.fl||1),h=hemi.color;for(const m of INT.m)m.color.setRGB(k*(.35+.65*h.r/.88),k*(.35+.65*h.g/.94),k*(.35+.65*h.b));bayBombs();baySync();if(!BAY.tot)INT.m[1].visible=!bombDropped;
  for(const m of B17S){const u=m.userData;let o=u.intM;const own=m===bomber,fp=own&&FPV&&!photo&&!ext,far=own?0:m.getWorldPosition(_inV).distanceToSquared(camera.position);
    const want=m.visible&&(fp?INTFP.has(cur)&&!ckOn&&!RUT.on:far<70*70)||own&&ckOn&&ckR();
    if(!o){if(!want)continue;o=u.intM=new THREE.Mesh(INT.g,INT.m);m.add(o);}
    if(o.visible!==want)o.visible=want;if(!want){if(u.heInt&&INT.he&&u.heInt.geometry!==INT.he0){u.heInt.geometry=INT.he0;u.heInt.material=u.heM;}if(u.radO)u.radO.visible=true;continue;}
    const g=intCut(m);if(o.geometry!==g)o.geometry=g;if(u.heInt&&u.heInt.geometry!==INT.he){u.heM=u.heInt.material;u.heInt.geometry=INT.he;u.heInt.material=INT.hm;}if(u.radO)u.radO.visible=false;}
  ykVis();topRim();lifStep(dt,!!(P.m.userData.intM&&P.m.userData.intM.visible));}
const _inV=new THREE.Vector3();
/* tempat berdiri untuk kamera foto di dalam pesawat sendiri: [nama, mata, pandang ke] */
const INSPOT=DE?[['Inside: cockpit',[.30,.56,-5.75],[-.05,.05,-8]],['Inside: aft cabin',[0,.22,1.9],[0,-.05,-3]],['Inside: gondola',[0,.30,.75],[0,-1.0,-1.8]],['Inside: bomb bay',[0,.2,-3.62],[0,-.1,-6]]]:[['Inside: cockpit',[0,.84,-7.03],[0,.30,-8.5]],['Inside: nose',[.12,.22,-9.05],[0,-.35,-10.8]],['Inside: tail',[0,.32,9.2],[0,.12,11.6]],['Inside: waist',[0,.30,5.1],[0,.0,0]],['Inside: radio room',[.45,.45,-.75],[-.4,-.15,-1.6]],['Inside: bomb bay',[0,.42,-2.15],[0,-.2,-5]]];

/* ---- kru hidup: kepala berasingan yang menoleh, warna pakaian berbeza sedikit, nama di belakang jaket ---- */
const CGH={usgun:[0,1.40,-.035],degun:[0,1.425,-.035],usstand:[0,1.565,-.04],ussit:[0,1.135,-.045],desit:[0,1.135,-.045],usdesk:[0,1.075,-.075],uskneel:[0,1.085,-.065],dekneel:[0,1.085,-.065],delie:[0,.36,-.21]};
const CGT=[[1,1,1],[.93,.95,.98],[1.07,1.02,.95],[.88,.90,.92],[1.0,.96,.88],[.96,1,.93],[1.05,1.05,1.05],[.9,.88,.84],[.97,.98,1],[1.04,.99,.92]];
const CGB={gun:[1.215,.150],stand:[1.365,.150],up:[1.365,.150],sit:[.935,.150],kneel:[.895,.148],desk:[.905,.150]};
const CGHD=[],KRX=[],KRON={v:false,t:0},KRI=new Set(DE?[0,1,5,2,3,8]:[0,5,7,2,3,8,9,6,4]);let cgAt=false,cgNm='';const CGN={cv:null,tx:null};
function cgName(n){if(n===8)return DE?'Pilot':'PILOT';if(n===9)return 'CO-PILOT';const c=CREW[n];return c?((c.full||c.name)+'').replace(/\b(Sgt|Cpl|Pvt|Lt|Uffz|Fw|Gefr|Ofw|Ogefr)\./,(a,b)=>b.toUpperCase()+'.'):'';}
function cgNames(){const k=[0,1,2,3,4,5,6,7,8,9].map(cgName),s=k.join('|');if(s===cgNm)return;cgNm=s;const c=CGN.cv,g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.textAlign='center';g.textBaseline='middle';
  k.forEach((t,i)=>{if(!t)return;const y=(i+.5)*c.height/10;g.font=(DE?'bold 30px ':'bold 32px ')+'"Courier New",monospace';g.fillStyle=DE?'rgba(28,28,24,.85)':'rgba(238,226,196,.88)';g.fillText(t.toUpperCase(),c.width/2,y);});CGN.tx.needsUpdate=true;}
function cgAttach(){if(cgAt||!P.m.userData.crew)return;const u=P.m.userData,L=[];const vis=o=>{o.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.userData.heads)L.push(m);});};
  [u.crew,u.crewT,u.crewB,u.navF].forEach(o=>o&&vis(o));if(!L.length)return;cgAt=true;
  CGN.cv=document.createElement('canvas');CGN.cv.width=256;CGN.cv.height=400;CGN.tx=new THREE.CanvasTexture(CGN.cv);CGN.tx.anisotropy=4;const nm=new THREE.MeshLambertMaterial({map:CGN.tx,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});
  for(const m of L){const hs=m.geometry.userData.heads;m.geometry.userData.heads=null;for(const h of hs){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(h.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(h.N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(h.C,3));
    const G=new THREE.Group();h.m.decompose(G.position,G.quaternion,G.scale);m.add(G);const B=new THREE.Group();G.add(B);if(h.B&&h.B.P.length){const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(h.B.P,3));bg.setAttribute('normal',new THREE.Float32BufferAttribute(h.B.N,3));bg.setAttribute('color',new THREE.Float32BufferAttribute(h.B.C,3));B.add(new THREE.Mesh(bg,CREWM));}const hm=new THREE.Mesh(g,CREWM);hm.position.set(0,h.hc[1]-.11+h.dy,h.hc[2]);hm.rotation.order='YXZ';B.add(hm);
    CGHD.push({m:hm,G,B,p:h.p,dk:0,dT:0,s:0,sv:0,sx:0,sxv:0,yw:0,pt:0,ty:0,tp:0,t:rnd(0,3),mx:h.p==='lie'?.45:h.p==='desk'?.7:1.05,n:h.n});
    const b=CGB[h.p==='stand'?'gun':h.p];if(b&&h.n!==undefined){const pg=new THREE.PlaneGeometry(.20,.032,6,1),q=pg.attributes.position,uv=pg.attributes.uv;for(let i=0;i<q.count;i++){const x=q.getX(i);q.setZ(i,-x*x*1.6);uv.setY(i,1-(h.n+.5)/10+(uv.getY(i)-.5)*.092);uv.setX(i,uv.getX(i));}
      const pl=new THREE.Mesh(pg,nm);pl.position.set(0,b[0]+h.dy-(DE?.02:0),b[1]+(DE?.012:.010));pl.rotation.x=-.12;B.add(pl);}}}
  cgNames();}
const _cgA=new THREE.Vector3(),_cgQ=new THREE.Quaternion();
function cgHeads(dt){if(!CGHD.length||!P.m.userData.crew.visible)return;
  let tg=null,bd=1500*1500;for(const f of fighters){if(f.state!=='fly')continue;const d=f.m.position.lengthSq();if(d<bd){bd=d;tg=f.m.position;}}
  for(const h of CGHD){h.t-=dt;if(h.t<=0){h.t=rnd(1.2,4.5);h.ty=rnd(-.7,.7)*h.mx*(Math.random()<.4?.2:1);h.tp=rnd(-.22,.14);
      if(tg&&h.n!==7){h.G.getWorldPosition(_cgA);h.G.getWorldQuaternion(_cgQ);const d=_cgA.sub(tg).negate().applyQuaternion(_cgQ.invert()),y=Math.atan2(-d.x,-d.z);if(Math.abs(y)<1.9){h.ty=clamp(y,-h.mx,h.mx);h.tp=clamp(Math.atan2(d.y,Math.hypot(d.x,d.z)),-.4,.5);h.t=.25;}}else if(h.see>0&&h.sp){h.G.getWorldPosition(_cgA);h.G.getWorldQuaternion(_cgQ);const d=_cgA.sub(h.sp).negate().applyQuaternion(_cgQ.invert());d.y-=1.35;h.ty=clamp(Math.atan2(-d.x,-d.z),-1.35,1.35);h.tp=clamp(Math.atan2(d.y,Math.hypot(d.x,d.z)),-.3,.4);h.t=.2;}}
    const k=Math.min(1,dt*4.5);h.yw+=(h.ty-h.yw)*k;h.pt+=(h.tp-h.pt)*k;cgReact(h,dt);h.m.rotation.set((h.pt-h.dk*.42)*(1-(h.out||0))-.72*(h.out||0),h.yw*(1-(h.out||0)),h.s*.25+.2*(h.out||0));}}
/* reaksi badan: tunduk bila flak meletup dekat, terhuyung bila pesawat dihentam, terhentak bila menembak */
function cgKick(d,hit){const p=clamp(1-d/300,0,1);for(const h of CGHD.concat(KRX)){if(!hit&&p>.3&&Math.random()<p*.8)h.dT=Math.max(h.dT,rnd(.35,1.1)+p*.5);const k=(hit?rnd(.7,1.3):rnd(.2,.5)*p);h.sv+=k*(Math.random()<.5?-1:1)*2.4;h.sxv+=k*rnd(-1.6,1.6);if(hit&&Math.random()<.5)h.dT=Math.max(h.dT,rnd(.3,.9));}}
function cgReact(h,dt){dt=Math.min(dt,.05);h.dT-=dt;const w=h.dT>0?1:0;h.dk+=(w-h.dk)*Math.min(1,dt*(w?11:3.2));h.sv+=(-h.s*70-h.sv*7.5)*dt;h.s+=h.sv*dt;h.sxv+=(-h.sx*70-h.sxv*7.5)*dt;h.sx+=h.sxv*dt;
  const c=CREW[h.n],jl=c&&c.jl>0?(c.jl-=dt,1):0,low=h.p==='lie'?.25:h.p==='sit'||h.p==='desk'||h.p==='kneel'?.75:1;
  h.B.rotation.set(-h.dk*.15*low+h.sx*.30*low,0,h.s*.42*low);h.B.position.set(h.s*.05,-h.dk*.045*low,(jl?rnd(.002,.014):0)-(h.gv||0)*.075);if(h.out>.001){h.B.rotation.x-=h.out*.34*low;h.B.rotation.z+=h.out*.13;h.B.position.y-=h.out*.05;}{const id=KRON.t*.55+h.n*1.9;h.B.rotation.z+=Math.sin(id)*.014*low;h.B.rotation.x+=Math.sin(id*.61+1)*.010*low;}{const z=cuShiver(h,dt);if(z>.01){const k=KRON.t;h.B.rotation.x+=(.03+Math.sin(k*53+h.n)*.007)*z;h.B.position.x+=Math.sin(k*61+h.n)*.0014*z;}}h.G.visible=!(KRON.v&&KRI.has(h.n))&&!(RUT.on&&RUT.k===h.n)&&!h.gone&&!(h.n===undefined&&KRON.v&&!DE);}
/* kepala kru kapal kawan: satu mesh, kepala dipusing di shader ikut id (leher berpintal halus) */
const cwBC=u=>sh=>{sh.uniforms.uYw=u;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aH;uniform vec2 uYw[12];\nmat3 hR(){int i=int(aH.w);vec2 a=vec2(0.0);if(i>0){for(int k=0;k<12;k++)if(k==i)a=uYw[k];a*=fract(aH.w);}float c=cos(a.x),s=sin(a.x),d=cos(a.y),e=sin(a.y);return mat3(c,0.0,-s,0.0,1.0,0.0,s,0.0,c)*mat3(1.0,0.0,0.0,0.0,d,e,0.0,-e,d);}').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nif(aH.w>0.5)objectNormal=hR()*objectNormal;').replace('#include <begin_vertex>','#include <begin_vertex>\nif(aH.w>0.5)transformed=aH.xyz+hR()*(transformed-aH.xyz);');};
function cwStep(dt){for(const m of B17S){if(m===bomber)continue;const u=m.userData,c=u.crew;if(!c||!c.visible||!m.visible)continue;
  if(u.cwC!==c){u.cwC=c;const U={value:[]};for(let k=0;k<12;k++)U.value.push(new THREE.Vector2());const mt=new THREE.MeshLambertMaterial({vertexColors:true});mt.onBeforeCompile=cwBC(U);mt.customProgramCacheKey=()=>'cwhead';
    [c,u.crewT,u.crewB,u.navF].forEach(o=>o&&o.traverse(q=>{if(q.isMesh&&q.material===CREWM&&q.geometry.attributes.aH)q.material=mt;}));u.cwU=U;u.cwH=U.value.map((v,k)=>({v,t:rnd(0,3),y:0,p:0,k}));}
  m.getWorldPosition(_cgA);const far=_cgA.distanceToSquared(camera.position);if(far>90*90)continue;let tg=null,bd=1400*1400;for(const f of fighters){if(f.state!=='fly')continue;const d=f.m.position.distanceToSquared(_cgA);if(d<bd){bd=d;tg=f.m.position;}}
  const L=u.cwH;for(const h of L){h.t-=dt;if(h.t<=0){const n=h.k-1;h.t=tg?rnd(.4,1.1):rnd(1.4,5);h.y=rnd(-.8,.8)*(Math.random()<.4?.15:1);h.p=rnd(-.2,.12);
      if(tg){const b=(n===2?1.571:n===3?-1.571:n===4?3.142:DE&&(n===0||n===1)?3.142:0),y=angD(Math.atan2(_cgA.x-tg.x,_cgA.z-tg.z),b);if(Math.abs(y)<1.9){h.y=clamp(y,-1,1);h.p=clamp((tg.y-_cgA.y)/Math.sqrt(bd),-.4,.45);}}
      else if(Math.random()<.22&&!FPV){}else if(Math.random()<.18){const b=n===2?1.571:n===3?-1.571:n===4?3.142:0,y=angD(Math.atan2(_cgA.x-camera.position.x,_cgA.z-camera.position.z),b);if(Math.abs(y)<1.3){h.y=clamp(y,-1,1);h.t=rnd(2,4);}}}   /* sekali-sekala pandang ke arah kita */
    const k=Math.min(1,dt*4);h.v.x+=(h.y-h.v.x)*k;h.v.y+=(h.p-h.v.y)*k;}}}
/* ---- dalaman hidup: cahaya melalui lubang peluru, asap bila terbakar, lampu berkelip bila elektrik rosak ---- */
const LIF={n:-1,m:null,sm:[],t:0,fl:1};
const lifM=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
function lifHoles(){const L=holeS.filter(o=>Math.abs(o.position.x)<1.25&&Math.abs(o.position.y)<1.45&&Math.abs(o.position.z*BZ)<10.8).slice(-60);LIF.n=holeS.length;const ps=[],cs=[],ix=[];
  const q=(a,b,c,d,ca,cb)=>{const i=ps.length/3;[a,b,c,d].forEach(p=>ps.push(p.x,p.y,p.z));cs.push(...ca,...ca,...cb,...cb);ix.push(i,i+1,i+2,i,i+2,i+3);},V=(x,y,z)=>new THREE.Vector3(x,y,z);
  for(const o of L){const p=o.position,r=Math.hypot(p.x,p.y)||1,n=V(-p.x/r,-p.y/r,0),a=p.clone().addScaledVector(n,.075),t=V(-n.y,n.x,0),z=V(0,0,1/BZ),R=.016+((p.x*37%1)+1)%1*.012;
    for(let k=0;k<6;k++){const u=k/6*6.283,w=(k+1)/6*6.283,A=a.clone().addScaledVector(t,Math.cos(u)*R).addScaledVector(z,Math.sin(u)*R),B=a.clone().addScaledVector(t,Math.cos(w)*R).addScaledVector(z,Math.sin(w)*R);q(a,A,B,a,[1,.97,.88],[1,.97,.88]);}
    const d=n.clone().multiplyScalar(.8).add(V(0,-.35,.12)).normalize(),E=a.clone().addScaledVector(d,.95);if(p.y<-.5)continue;
    for(const s of[t,z]){q(a.clone().addScaledVector(s,-R),a.clone().addScaledVector(s,R),E.clone().addScaledVector(s,R*2.6),E.clone().addScaledVector(s,-R*2.6),[.30,.28,.24],[0,0,0]);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.setIndex(ix);if(LIF.m){LIF.m.geometry.dispose();LIF.m.geometry=g;}else{LIF.m=new THREE.Mesh(g,lifM);LIF.m.frustumCulled=false;P.m.add(LIF.m);}}
function lifSmoke(on,dt){if(!LIF.sm.length){if(!on)return;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);
    for(let k=0;k<24;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,color:0x7d7970,transparent:true,opacity:0,depthWrite:false,fog:false}));s.userData={a:k/24*4,z:0};P.m.add(s);LIF.sm.push(s);}}
  const z0=DE?-4:-3,z1=DE?3.4:6.5;for(const s of LIF.sm){const u=s.userData;s.visible=on;if(!on)continue;u.a+=dt;if(u.a>4||!u.z){u.a=u.a>4?0:u.a;u.z=rnd(z0,z1);s.userData.x=rnd(-.4,.4);}const f=u.a/4;s.position.set(u.x,-.35+f*.95,(u.z+f*.8)/BZ);const w=.55+f*1.1;s.scale.set(w,w,1);s.material.opacity=.55*Math.sin(f*3.14);}}
function lifStep(dt,vis){cgAttach();if(cgAt){LIF.t-=dt;if(LIF.t<=0){LIF.t=1.5;cgNames();}cgHeads(dt);}
  if(!INT.ok)return;if(vis&&LIF.n!==holeS.length)lifHoles();if(LIF.m){LIF.m.visible=vis&&holeS.length>0;lifM.opacity=Math.min(1,hemi.intensity/.7)*.95;}
  const bad=(P.fire&&P.fire.some(v=>v))||P.hull<35;lifSmoke(vis&&(!FPV||photo||ext)&&!!bad,dt);
  const el=typeof NY!=='undefined'&&NY.el>0,rg=el||P.hull<40;LIF.fl+=((rg&&Math.random()<(el?.35:.10)?rnd(.45,.8):1)-LIF.fl)*Math.min(1,dt*18);}
