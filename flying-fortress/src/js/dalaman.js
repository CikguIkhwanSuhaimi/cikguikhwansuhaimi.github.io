/* ---------- DALAMAN PESAWAT + KRU SEBENAR ----------
   Geometri dijana (repo dev/int): kru = crew{us,de}.json (figura SDF, warna-bucu + AO), dalaman = int{us,de}geo.json + int_{us,de}.png (cahaya dibakar: langit melalui tingkap + 3 pantulan).
   Kalau fail gagal dimuat, figura lama (mkFig) dan badan kosong kekal dipakai. */
const CGEO={};let CGL='l';
const dalDec=(b,T)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new T(u.buffer);};
const DALF=DE?'de':'us';
const CREWP=fetch('crew'+DALF+'.json').then(r=>{if(!r.ok)throw new Error('crew '+r.status);return r.json();}).then(J=>{for(const k in J){const o=J[k];CGEO[k]={p:dalDec(o.p,Int16Array),n:dalDec(o.n,Int8Array),c:dalDec(o.c,Uint8Array),i:dalDec(o.i,Uint16Array)};}}).catch(e=>console.warn('crew model',e));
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
  hd.add(new THREE.Mesh(cgBuf('head'),CGPM));const hm=new THREE.Mesh(cgBuf('helm'),CGPM);hd.add(hm);
  /* kepala sebenar lebih kecil daripada sfera lama: topi, rambut, fon telinga, goggle dan helmet dikecilkan supaya muat */
  if(P.cap){P.cap.scale.set(.80,.92,.86);P.cap.position.y=.022;}if(P.hair){P.hair.scale.set(.74,1.02,.90);P.hair.position.set(0,.160,.012);P.hair.rotation.x=.5;}hd.position.y=1.065;if(P.hs){P.hs.scale.set(.80,.86,.86);P.hs.position.y=.022;}
  if(P.fh){P.fh.scale.set(.86,.78,.94);P.fh.position.set(0,.185,.004);}if(P.gg){P.gg.scale.setScalar(.88);P.gg.position.set(0,.235,-.108);}if(P.msk&&P.msk.length){const m0=P.msk[0],rb=m0.material;m0.geometry=new THREE.CylinderGeometry(.043,.027,.075,14).rotateX(Math.PI);m0.scale.set(1,1,1.1);m0.position.set(0,.092,-.108);
    const pts=[[0,.075,-.140],[.012,.02,-.160],[.030,-.05,-.165],[.050,-.13,-.160],[.075,-.22,-.150]].map(a=>new THREE.Vector3(...a)),h=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),28,.0135,8),rb);{const q=h.geometry.attributes.position,n=h.geometry.attributes.normal;for(let i=0;i<q.count;i++){const k=((i/9|0)%2)*.0032;q.setXYZ(i,q.getX(i)+n.getX(i)*k,q.getY(i)+n.getY(i)*k,q.getZ(i)+n.getZ(i)*k);}}hd.add(h);P.msk.push(h);}
  if(P.lth){P.lth.splice(0,P.lth.length,hm);if(P.gg)P.lth.push(P.gg);}}
const CGPM2=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.BackSide});
/* ---- dalaman ---- */
const INT={g:null,m:null,rem:null,cut:{}};
fetch('int'+DALF+'geo.json').then(r=>{if(!r.ok)throw new Error('int '+r.status);return r.json();}).then(d=>{
  const g=new THREE.BufferGeometry(),ix=dalDec(d.i,Uint32Array);g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(dalDec(d.p,Int16Array),v=>v/3000),3));g.setAttribute('normal',new THREE.BufferAttribute(dalDec(d.n,Int8Array),3,true));g.setAttribute('uv',new THREE.BufferAttribute(dalDec(d.u,Uint16Array),2,true));g.setAttribute('color',new THREE.BufferAttribute(dalDec(d.c,Uint8Array),3,true));g.setIndex(new THREE.BufferAttribute(ix,1));
  g.addGroup(0,d.nb*3,0);g.addGroup(d.nb*3,ix.length-d.nb*3,1);g.computeBoundingSphere();
  return fetch('int_'+DALF+'.png').then(r=>r.blob()).then(b=>createImageBitmap(b,{imageOrientation:'flipY'})).then(im=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.needsUpdate=true;
    const mk=()=>{const m=new THREE.MeshBasicMaterial({map:t,vertexColors:true,side:THREE.DoubleSide,fog:false});return m;};
    INT.m=[mk(),mk()];INT.rem=dalDec(d.rem,Uint32Array);INT.remi=dalDec(d.remi,Uint32Array);INT.g=g;});
}).catch(e=>console.warn('interior',e));
function intCut(m){const b=m.children[0],G=b.geometry;   /* ekor tercabut: dalaman dipotong di tempat yang sama */
  if(m.userData.split!=='tail')return INT.g;const c=(m.userData.cutZ||6).toFixed(1);return glbPieces(INT.g,'tail:'+c)[0];}
/* stesen gunner sendiri yang memaparkan dalaman baharu */
const INTFP=new Set(DE?[1,2,3]:[]);
function intStep(){if(!INT.g||!(GLB.on||HE.on))return;
  if(!INT.ok){INT.ok=true;
    if(GLB.on&&INT.rem.length&&GLB.hull&&GLB.hull.g.index){const a=GLB.hull.g.index.array;INT.rem.forEach(k=>{a[k*3+1]=a[k*3+2]=a[k*3];});GLB.hull.g.index.needsUpdate=true;}
    if(HE.on&&HE.int){const G=HE.int.g,n=G.clone(),ix=Array.from(G.index.array);INT.remi.forEach(k=>{ix[k*3+1]=ix[k*3+2]=ix[k*3];});n.setIndex(ix);const Q=n.attributes.position;for(let q=0;q<Q.count;q++){const z=Q.getZ(q)*BZ,y=Q.getY(q),x=Q.getX(q);if(z>-2.8&&z<-.4&&y>-.72&&y<-.45&&Math.abs(x)>.56)Q.setX(q,Math.sign(x)*.55);}   /* bibir gondola jangan menembusi kulit luar */
    INT.hm=HE.int.src.map(m=>new THREE.MeshLambertMaterial({map:m.map||null,color:m.map?0x9a9a9a:m.color.clone().multiplyScalar(.6),transparent:m.transparent,opacity:m.opacity,side:THREE.DoubleSide}));INT.hm.forEach(m=>{if(!m.map)return;m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{vec3 c=diffuseColor.rgb;float g=smoothstep(1.12,1.35,c.g/max(c.r,.004));float l=dot(c,vec3(.3,.5,.2));diffuseColor.rgb=mix(c,l*vec3(1.02,1.06,.86),g);}');};m.customProgramCacheKey=()=>'heint02';});INT.he=n;   /* hijau lama -> RLM 02 supaya sepadan */INT.he0=G;}}
  const k=.2+.8*Math.min(1,hemi.intensity/.8),h=hemi.color;for(const m of INT.m)m.color.setRGB(k*(.35+.65*h.r/.88),k*(.35+.65*h.g/.94),k*(.35+.65*h.b));INT.m[1].visible=!bombDropped;
  for(const m of B17S){const u=m.userData;let o=u.intM;const own=m===bomber,fp=own&&FPV&&!photo&&!ext,far=own?0:m.getWorldPosition(_inV).distanceToSquared(camera.position);
    const want=m.visible&&(fp?INTFP.has(cur)&&!ckOn:far<70*70);
    if(!o){if(!want)continue;o=u.intM=new THREE.Mesh(INT.g,INT.m);m.add(o);}
    if(o.visible!==want)o.visible=want;if(!want){if(u.heInt&&INT.he&&u.heInt.geometry!==INT.he0){u.heInt.geometry=INT.he0;u.heInt.material=u.heM;}if(u.radO)u.radO.visible=true;continue;}
    const g=intCut(m);if(o.geometry!==g)o.geometry=g;if(u.heInt&&u.heInt.geometry!==INT.he){u.heM=u.heInt.material;u.heInt.geometry=INT.he;u.heInt.material=INT.hm;}if(u.radO)u.radO.visible=false;}}
const _inV=new THREE.Vector3();
/* tempat berdiri untuk kamera foto di dalam pesawat sendiri: [nama, mata, pandang ke] */
const INSPOT=DE?[['Inside: aft cabin',[0,.22,1.9],[0,-.05,-3]],['Inside: gondola',[0,.30,.75],[0,-1.0,-1.8]],['Inside: bomb bay',[0,.2,-3.62],[0,-.1,-6]]]:[['Inside: waist',[0,.30,5.1],[0,.0,0]],['Inside: radio room',[.45,.45,-.75],[-.4,-.15,-1.6]],['Inside: bomb bay',[0,.42,-2.15],[0,-.2,-5]]];
