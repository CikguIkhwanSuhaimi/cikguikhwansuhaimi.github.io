/* ---------- Model B-17G sebenar (GLB, "Boeing B-17 Flying Fortress" oleh helijah, CC-BY-4.0) ---------- */
/* Dimuat selepas permainan bermula; bila siap, badan semua B-17 ditukar, kipas/gear/turret/kokpit diselaraskan. */
const GLB_CREDIT='B-17 model: "Boeing B-17 Flying Fortress" by helijah (sketchfab.com/helijah), CC BY 4.0 · P-51D model by mgg8 (sketchfab.com/mgg8), CC0 · Bf 109G model: "Croatian BF-109G" by 42manako (sketchfab.com/42manako), CC BY 4.0, markings changed · P-47D model: "P-47D22 Razorback Thunderbolt" by vachtar (sketchfab.com/vachtar), CC BY 4.0, invasion stripes removed · Title font: Black Ops One by James Grieshaber, SIL OFL 1.1 · Text font: Courier Prime by Alan Dague-Greene, SIL OFL 1.1';
function glbMerge(obj){ // gabung mesh anak jadi satu geometri berkumpulan + senarai bahan
  const ms=[];obj.updateMatrixWorld(true);obj.traverse(o=>{if(o.isMesh)ms.push(o);});
  let nv=0,ni=0;ms.forEach(m=>{nv+=m.geometry.attributes.position.count;ni+=m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count;});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=new Uint32Array(ni);const g=new THREE.BufferGeometry(),mats=[];let ov=0,oi=0;
  const inv=new THREE.Matrix4().copy(obj.matrixWorld).invert(),M=new THREE.Matrix4(),NM=new THREE.Matrix3(),v=new THREE.Vector3();
  ms.forEach((m,k)=>{const G=m.geometry,c=G.attributes.position.count;M.multiplyMatrices(inv,m.matrixWorld);NM.getNormalMatrix(M);
    for(let i=0;i<c;i++){v.fromBufferAttribute(G.attributes.position,i).applyMatrix4(M);P.set([v.x,v.y,v.z],(ov+i)*3);
      if(G.attributes.normal){v.fromBufferAttribute(G.attributes.normal,i).applyMatrix3(NM).normalize();N.set([v.x,v.y,v.z],(ov+i)*3);}
      if(G.attributes.uv){U[(ov+i)*2]=G.attributes.uv.getX(i);U[(ov+i)*2+1]=G.attributes.uv.getY(i);}}
    const st=oi;if(G.index){for(let i=0;i<G.index.count;i++)I[oi++]=G.index.getX(i)+ov;}else{for(let i=0;i<c;i++)I[oi++]=ov+i;}
    let mi=mats.indexOf(m.material);if(mi<0){mi=mats.length;mats.push(m.material);}g.addGroup(st,oi-st,mi);ov+=c;});
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(new THREE.BufferAttribute(I,1));
  g.computeBoundingSphere();g.computeBoundingBox();return{g,src:mats};}
const GLDK={value:DE?1:0};
/* bahan: cat olive (OD) diwarna semula dari logam kosong, ikut arah permukaan; versi kapal sendiri ada potongan NEARU */
const GLFP={value:0};   /* 1 = pandangan gunner sendiri: kaca kapal sendiri hampir jernih (tak kabur) */
function glbMat(srcM,scheme,own){const key=srcM.uuid+'|'+scheme+'|'+own;if(GLB.mats[key])return GLB.mats[key];
  const glass=srcM.transparent||srcM.opacity<1;
  const m=new THREE.MeshPhongMaterial({map:srcM.map||null,color:srcM.map?0xffffff:glass?0x7f9498:srcM.color.getHex(),shininess:glass?140:scheme==='od'?14:46,specular:glass?0xe8eef2:scheme==='od'?0x222222:0x666660,transparent:glass,opacity:glass?.3:1,depthWrite:!glass,side:own?THREE.DoubleSide:THREE.FrontSide});
  if(m.map)m.map.encoding=renderer.outputEncoding;
  const od=scheme==='od'&&!glass&&srcM.name==='tex';
  m.onBeforeCompile=sh=>{
    sh.uniforms.uFP=own?GLFP:{value:0};if(own){sh.uniforms.uNear=NEARU;sh.uniforms.uDk=GLDK;sh.uniforms.uKB=NEARB;}
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.0)).xyz;vON=normal;');
    let f=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vON;'+(own?'uniform float uNear;uniform float uFP;uniform float uDk;uniform float uKB;':'uniform float uFP;'));
    /* pandangan gunner He 111: struktur dekat (rangka kaca, dinding) dalam bayang kabin, bukan disinari matahari dari luar */
    if(own&&!glass)f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','if(uFP>0.5&&uDk<0.5){float lm=dot(outgoingLight,vec3(.33));outgoingLight*=lm>.42?(.42+(lm-.42)*.32)/lm:1.0;}if(uFP>0.5&&uDk>0.5)outgoingLight*=mix(.62,1.0,smoothstep(1.4,7.0,distance(vWP,cameraPosition)));if(uFP>0.5&&uDk>0.5&&!gl_FrontFacing)outgoingLight*=.7;\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );');
    if(own)f=f.replace('void main() {','void main() {\nif(uNear>0.0&&distance(vWP,cameraPosition)<uNear&&!(uKB>0.5&&vWP.y<cameraPosition.y-.3))discard;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=(gl_FrontFacing?1.0:-1.0);');
    if(od)f=f.replace('#include <map_fragment>',`#include <map_fragment>
      {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float sat=(mx-mn)/max(mx,.001);
       float metal=(1.0-smoothstep(.2,.28,sat))*smoothstep(.25,.4,mx)*(1.0-smoothstep(.9,.95,mx));float up=smoothstep(-.25,.25,normalize(vON).y);
       vec3 od=mix(vec3(.47,.49,.46),vec3(.29,.30,.19),up)*(.78+.3*mx);diffuseColor.rgb=mix(c,od,metal);}`);
    if(glass)f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`{float fr=pow(1.0-clamp(abs(dot(normalize(-vViewPosition),normal)),0.0,1.0),2.2);
      vec3 rv=reflect(normalize(vViewPosition),normal);float sk=smoothstep(-.25,.55,rv.y);vec3 env=mix(vec3(.36,.38,.33),vec3(.80,.87,.93),sk)+vec3(.25)*smoothstep(.55,.7,rv.y)*(1.0-smoothstep(.7,.85,rv.y));
      float kf=1.0-uFP*.85;outgoingLight=mix(outgoingLight,env,(.22+fr*.55)*kf);diffuseColor.a=clamp((diffuseColor.a+.1+fr*.62)*kf,0.0,.88)*mix(1.0,smoothstep(1.8,3.2,distance(vWP,cameraPosition)),uFP);}
      gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);   /* kaca: pantulan langit Fresnel, jernih bila dilihat terus */
    sh.fragmentShader=f;};
  m.customProgramCacheKey=()=>key.split('|').slice(1).join('|')+(od?'od':'')+(glass?'gl':'');
  return GLB.mats[key]=m;}
const glbMats=(src,scheme,own)=>src.map(s=>glbMat(s,scheme||'od',own));
function glbApplyTo(g,i,own){
  if(i===undefined)i=g.userData.livI||0;if(own===undefined)own=g===bomber;
  const body=g.children[0],scheme=(LIVD[i]&&LIVD[i].gp)||'orig';
  body.geometry=GLB.hull.g;body.material=glbMats(GLB.hull.src,scheme,own);
  // buang decal lama (nombor kod, ekor, kesan ekzos) — model ada tanda sendiri; nose art diletak semula
  g.children.slice().forEach(c=>{if(c!==body&&c.isMesh&&c.material&&c.material.polygonOffset)g.remove(c);});
  if(g.userData.doors)g.userData.doors.forEach(d=>d.visible=false);
  g.userData.props.forEach((pg,k)=>{pg.children.slice().forEach(c=>{if(!c.material.isDisc)pg.remove(c);});
    const hs=hubSplit(GLB.props[k].g,.42),pm=glbMats(GLB.props[k].src,'metal',false),hm=new THREE.Mesh(hs.hub,pm);hm.userData.hub=true;pg.add(new THREE.Mesh(hs.blade,pm),hm);const h=GLB.hubs[k];pg.position.set(h.x,h.y,h.z);});
  g.userData.eng.forEach((e,k)=>{const h=GLB.hubs[k];e.set(h.x,h.y+.1,h.z+2.4);});
  if(g.userData.glows)g.userData.glows.forEach((s,k)=>{const h=GLB.hubs[k];s.position.set(h.x,h.y,h.z+2.6);});
  if(g.userData.gunPiv)g.userData.gunPiv.forEach((pv,k)=>{pv.position.set(GPIV[k][0][0],GPIV[k][0][1],GPIV[k][0][2]);const G=GLB.guns&&GLB.guns[k];if(G){pv.children.slice().forEach(c=>pv.remove(c));pv.add(new THREE.Mesh(G.g,glbMats(G.src,'orig',false)));}
    if(k===7){pv.userData.off=true;pv.visible=false;}   /* model ini tiada senapang radio */
    const H=GLB.hs&&GLB.hs[k];if(H&&!pv.userData.hs){const hm=new THREE.Mesh(H.g,glbMats(H.src,scheme,own));hm.position.copy(pv.position);g.userData.gunGrp.add(hm);pv.userData.hs=hm;pv.userData.hsY=k!==1;}});
  if(!g.userData.wup){const w=new THREE.Mesh(GLB.wup.g,glbMats(GLB.wup.src,scheme,own));g.add(w);g.userData.wup=w;}
  glbCrew(g);
  g.userData.liv=null;   /* tanda asal model dipakai; tiada decal kita */
}
/* kru dan peralatan dalam (model asal tiada): satu mesh warna-bucu setiap kapal, kru turret atas ikut kubah */
const CREWM=new THREE.MeshLambertMaterial({vertexColors:true});
/* gunner yang berdiri memegang senapang tangan: mesh sendiri, badan berpusing ikut arah senapang (had ±55° dari arah tingkap) */
function crewFollow(g,parent,items,bz){bz=bz||BZ;const L=g.userData.fol||(g.userData.fol=[]);
  items.forEach(([o,x,y,z,ry,s,k])=>{const me=new THREE.Mesh(crewGeo([[o,0,0,0,0,s]],1),CREWM);me.position.set(x,y,z/bz);me.rotation.y=ry;me.scale.z=1/bz;parent.add(me);L.push({me,k,ry0:ry});});}
const _fd2=new THREE.Vector3();
function crewFollowStep(m,dt){const L=m.userData.fol;if(!L)return;const pv=m.userData.gunPiv;if(!pv)return;
  for(const f of L){const p=pv[f.k];if(!p)continue;_fd2.set(0,0,-1).applyQuaternion(p.quaternion);const yw=Math.atan2(-_fd2.x,-_fd2.z);let d=yw-f.ry0;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;
    const want=f.ry0+Math.max(-.95,Math.min(.95,d))*.85;f.me.rotation.y+=(want-f.me.rotation.y)*Math.min(1,dt*6);}}
function crewGeo(items,bz){bz=bz||BZ; // items: [Object3D, x,y,z(m mentah), rotY, skala]
  const P=[],N=[],C=[],M=new THREE.Matrix4(),NM=new THREE.Matrix3(),v=new THREE.Vector3(),root=new THREE.Group();
  items.forEach(([o,x,y,z,ry,s])=>{o.position.set(x,y,z/bz);o.rotation.y=ry||0;o.scale.set(s||1,s||1,(s||1)/bz);root.add(o);});
  root.updateMatrixWorld(true);
  root.traverse(m=>{if(!m.isMesh)return;let G=m.geometry.index?m.geometry.toNonIndexed():m.geometry;M.copy(m.matrixWorld);NM.getNormalMatrix(M);const col=m.material.color||new THREE.Color(0x333333);
    const pa=G.attributes.position,na=G.attributes.normal;for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(na,i).applyMatrix3(NM).normalize();N.push(v.x,v.y,v.z);C.push(col.r,col.g,col.b);}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeBoundingSphere();return g;}
function crewProps(){const L=c=>new THREE.MeshLambertMaterial({color:c}),grp=new THREE.Group(),bx=(w,h,d,x,y,z,c)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),L(c));q.position.set(x,y,z);grp.add(q);},
  cy=(r,h,x,y,z,c,rx)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10),L(c));q.position.set(x,y,z);q.rotation.x=rx||0;grp.add(q);};
  // Norden bombsight di hidung
  bx(.2,.18,.28,0,-.2,-10.3,0x2a2c26);cy(.05,.12,0,-.06,-10.34,0x1a1b18);bx(.28,.05,.32,0,-.32,-10.3,0x55584c);cy(.04,.24,0,-.46,-10.3,0x3a3c34);
  // lantai hidung, kerusi pengebom
  bx(1.25,.04,2.1,0,-.82,-9.6,0x3a3d30);bx(.36,.06,.34,0,-.46,-9.5,0x4a4636);cy(.035,.34,0,-.64,-9.5,0x2a2c26);
  // meja dan set radio (bilik radio)
  bx(.45,.05,.7,-.1,.22,-1.5,0x5a4b34);bx(.3,.35,.5,-.25,.45,-1.5,0x3d4232);
  // meja navigator + kotak radio kecil
  bx(.5,.04,.6,-.72,-.05,-8.9,0x6b5a3c);bx(.25,.3,.2,-.8,.15,-8.55,0x3d4232);
  // pelindung kanvas senapang ekor & perisai
  bx(.62,.5,.04,0,.28,10.55,0x34362e);
  grp.children.forEach(q=>q.position.z=q.position.z);return grp;}
function glbCrew(g){
  if(g.userData.crew)return;const fig=(p,c,gn)=>mkFig(p,c,gn||0);
  const S=[[fig('sit',0x5b4a32),0,-.78,-9.55,0,.82],          // pengebom
    [fig('sit',0x5b4a32),-.4,-.3,-7.05,0,.92],[fig('sit',0x6a5a40),.4,-.3,-7.05,0,.92],   // juruterbang
    [fig('kneel',0x5b4a32),0,-.4,10.2,Math.PI,.85],               // ekor
    [fig('sit',0x6a5a40),.32,-.32,-1.55,Math.PI/2,.85],            // operator radio di meja (nampak melalui tingkap bumbung)
    [crewProps(),0,0,0,0,1]];
  S[S.length-1][0].children.forEach(q=>{q.position.z/=1;});
  const m=new THREE.Mesh(crewGeo(S),CREWM);m.userData.lod=1;g.userData.gunGrp.add(m);
  const pv=g.userData.gunPiv&&g.userData.gunPiv[0];
  if(pv&&pv.userData.hs){const tg=new THREE.Mesh(crewGeo([[fig('stand',0x5b4a32),0,-1.62,0,0,.95]]),CREWM);tg.position.set(0,0,0);pv.userData.hs.add(tg);tg.userData.lod=1;g.userData.crewT=tg;}
  const bp=g.userData.gunPiv&&g.userData.gunPiv[1];
  if(bp&&bp.userData.hs){const f=fig('sit',0x5b4a32);f.rotation.x=1.05;const gb=new THREE.Group();gb.add(f);const tb=new THREE.Mesh(crewGeo([[gb,0,-.3,-.2,0,.5]]),CREWM);tb.userData.lod=1;bp.userData.hs.add(tb);g.userData.crewB=tb;}
  g.userData.crew=m;
  crewFollow(g,m,[[fig('stand',0x5b4a32),-.45,-.98,2.5,Math.PI/2,.88,2],[fig('stand',0x6a5a40),.45,-.98,2.5,-Math.PI/2,.88,3]]);   // waist: badan ikut pusing senapang
  const nv=new THREE.Mesh(crewGeo([[fig('kneel',0x6a5a40),0,0,0,0,.84]]),CREWM);nv.userData.lod=1;g.userData.gunGrp.add(nv);g.userData.navF=nv;navSide(g,-1);}
function navSide(g,sd){const nv=g.userData.navF;if(!nv||nv.userData.sd===sd)return;nv.userData.sd=sd;   /* navigator melutut di senapang cheek yang sedang diguna */
  nv.position.set(sd*.42,-.8,-9.2/BZ);nv.rotation.y=sd<0?Math.PI*.3:-Math.PI*.3;}
function glbNoseArt(g,i){ // nose art kau di kiri/kanan hidung (raycast ke badan baharu)
  g.updateMatrixWorld(true);const body=g.children[0];const D=LIVD[i];if(!D)return;
  const cv=mkCv(256,160,artFn(i));cv.redraw(0);const mt=new THREE.MeshLambertMaterial({map:cv.tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  [-1,1].forEach(sd=>{const o=g.localToWorld(new THREE.Vector3(sd*6,.2,-9.15)),d=new THREE.Vector3(-sd,0,0).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));rcL.set(o,d);rcL.far=12;const h=rcL.intersectObject(body,false)[0];if(!h)return;
    const n=h.face.normal.clone().transformDirection(body.matrixWorld);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.0),mt);m.position.copy(h.point).addScaledVector(n,.025);m.lookAt(m.position.clone().add(n));scene.add(m);g.attach(m);});
  g.userData.liv={redraw:(t,gen,kl)=>cv.redraw(t,kl)};
}
/* muat geometri (base64 dalam JSON) + tekstur PNG melalui fetch: tiada data:/blob: URL, selamat dalam app Claude */
function glbLoad(){
  const dec=(b,T)=>{const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new T(u.buffer);};
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap?createImageBitmap(b):new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=URL.createObjectURL(b);}));
  fetch('b17geo.json').then(r=>{if(!r.ok)throw new Error('b17geo '+r.status);return r.json();}).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))];
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;T[f]=t;});
      const M={};for(const k in J.mats){const d=J.mats[k];const m=new THREE.MeshBasicMaterial({map:d.tex?T[d.tex]:null,color:new THREE.Color(d.c[0],d.c[1],d.c[2]),transparent:!!d.blend,opacity:d.c[3]});m.name=k;M[k]=m;}
      const S=new THREE.Group();for(const n in J.meshes){const o=J.meshes[n],g=new THREE.Group();g.name=n;g.position.fromArray(o.t);
        o.prims.forEach(p=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(dec(p.pos,Float32Array),3));G.setAttribute('normal',new THREE.BufferAttribute(dec(p.nrm,Float32Array),3));if(p.uv)G.setAttribute('uv',new THREE.BufferAttribute(dec(p.uv,Float32Array),2));G.setIndex(new THREE.BufferAttribute(dec(p.idx,Uint32Array),1));g.add(new THREE.Mesh(G,M[p.mat]));});
        S.add(g);}
      glbBuild({scene:S});});
  }).catch(e=>console.warn('B17 model',e));
}
function glbBuild(gl){{try{
    const S=gl.scene,get=n=>S.getObjectByName(n);
    GLB.hull=glbMerge(get('hull'));GLB.lo=glbMerge(get('hull_lo'));GLB.gear=glbMerge(get('gear'));GLB.wup=glbMerge(get('wheelup'));
    GLB.guns=[];for(let k=0;k<8;k++){const o=get('gun'+k);if(o){const p=o.clone();p.position.set(0,0,0);GLB.guns[k]=glbMerge(p);}const h=get('hs'+k);if(h){const q=h.clone();q.position.set(0,0,0);(GLB.hs=GLB.hs||[])[k]=glbMerge(q);}}
    for(let k=0;k<4;k++){const o=get('prop'+k);GLB.hubs.push(o.position.clone());const p=o.clone();p.position.set(0,0,0);GLB.props.push(glbMerge(p));}
    // kedudukan turret/senapang, enjin dan kokpit ikut model sebenar (z praskala BZ)
    const Z=x=>x/BZ;
    const NT=[[0,1.62,Z(-6.0)],[0,-1.6,Z(-.17)],[-.6,.28,Z(2.62)],[.6,.28,Z(2.62)],[0,.06,Z(10.55)],[0,-.55,Z(-9.95)],[-.7,-.1,Z(-9.45)],[0,1.0,Z(-1.0)]];
    TURRETS.forEach((T,k)=>{T.p[0]=NT[k][0];T.p[1]=NT[k][1];T.p[2]=NT[k][2]*BZ;TV[k].set(T.p[0],T.p[1],T.p[2]);});
    const NP=[[[0,1.42,Z(-6.02)],.13,1.6],[[0,-1.58,Z(-.16)],.14,1.6],[[-.80,.08,Z(2.36)],0,1.0],[[.80,.08,Z(2.36)],0,1.0],[[0,-.08,Z(10.82)],.1,1.4],[[0,-1.40,Z(-10.08)],.2,1.5],[[-.86,-.25,Z(-9.18)],0,.9],[[0,1.25,Z(-1.0)],0,1.0]];
    NP.forEach((q,k)=>{GPIV[k][0]=q[0];});
    NT.forEach((t,k)=>{GUNPOS[k][0]=NP[k][0][0]*.6;GUNPOS[k][1]=NP[k][0][1];GUNPOS[k][2]=NP[k][0][2]*BZ;});
    GLB.hubs.forEach((h,k)=>{ENGX[k]=h.x;});
    CKZ=-3.39;CKY=-.34;ckpt.position.z=CKZ;ckpt.position.y=.85+CKY;
    GLB.on=true;B17S.forEach(g=>glbApplyTo(g));
    // gear kapal sendiri (takeoff/landing)
    gearGroup.children.slice().forEach(c=>gearGroup.remove(c));gearGroup.add(new THREE.Mesh(GLB.gear.g,glbMats(GLB.gear.src,'metal',true)));
    // skuadron lain (LOD rendah) dan kapal parkir
    const loM=glbMats(GLB.lo.src,'od',false);sqShips.forEach(f=>{f.m.geometry=GLB.lo.g;f.m.material=loM;});
    if(typeof AFX!=='undefined'&&AFX.park){AFX.park.geometry=GLB.lo.g;AFX.park.material=glbMats(GLB.lo.src,'metal',false);AFX.gear.geometry=GLB.gear.g;AFX.gear.material=glbMats(GLB.gear.src,'metal',false);GLB.parkY=3.13;}
    if(typeof tkLead!=='undefined'&&tkLead&&tkLead.children&&tkLead.children[0]){}
    GLB.on=true;setTurret(cur,false);
  }catch(e){console.warn('GLB',e);}}
}
/* ---------- Patah struktur (model GLB satu badan): sayap / ekor tercabut ikut kerosakan sebenar ---------- */
const GLB_SPL={},DEBR=[];
function glbPieces(geo,key,pred){ // pecah index ikut pusat segi tiga: [badan tanpa bahagian, bahagian]
  const ck=geo.uuid+key;if(GLB_SPL[ck])return GLB_SPL[ck];
  const P=geo.attributes.position,I=geo.index.array,[kind,cut]=key.split(':'),cx=+cut;
  const inPiece=pred?((x,y,z)=>pred(kind,cx,x,y,z)):((x,y,z)=>kind==='wl'?(x<-cx&&z<5.6):kind==='wr'?(x>cx&&z<5.6):(z>cx));
  const mk=()=>({g:new THREE.BufferGeometry(),idx:[],groups:[]});const A=mk(),B=mk();
  for(const gr of geo.groups){const a0=A.idx.length,b0=B.idx.length;
    for(let t=gr.start;t<gr.start+gr.count;t+=3){const i0=I[t],i1=I[t+1],i2=I[t+2];
      const x=(P.getX(i0)+P.getX(i1)+P.getX(i2))/3,y=(P.getY(i0)+P.getY(i1)+P.getY(i2))/3,z=(P.getZ(i0)+P.getZ(i1)+P.getZ(i2))/3;
      (inPiece(x,y,z)?B:A).idx.push(i0,i1,i2);}
    A.groups.push([a0,A.idx.length-a0,gr.materialIndex]);B.groups.push([b0,B.idx.length-b0,gr.materialIndex]);}
  const fin=o=>{for(const k in geo.attributes)o.g.setAttribute(k,geo.attributes[k]);o.g.setIndex(o.idx);o.groups.forEach(([s,c,m])=>{if(c)o.g.addGroup(s,c,m);});o.g.computeBoundingSphere();return o.g;};
  return GLB_SPL[ck]=[fin(A),fin(B)];
}
function glbSplit(m,kind,vel){
  if(!(GLB.on||HE.on)||m.userData.split)return;const body=m.children[0];if(!body||!body.geometry.index)return;
  const cut=DE?(kind==='tail'?(5.0+Math.random()*1.3)/BZ:(Math.random()<.6?3.6+Math.random()*3:1.1)):kind==='tail'?(5.4+Math.random()*1.6):(Math.random()<.6?4.6+Math.random()*1.4:2.3);   // patah di pangkal atau di luar enjin dalam
  const [rest,piece]=glbPieces(body.geometry,kind+':'+cut.toFixed(1));m.userData.split=kind;m.userData.geo0=body.geometry;
  body.geometry=rest;
  // kipas & lampu pada bahagian yang patah ikut jatuh (disorok pada badan)
  if(kind!=='tail')(m.userData.props||[]).forEach((pg,i)=>{const x=pg.position.x;if((kind==='wl'&&x<-cut)||(kind==='wr'&&x>cut)){pg.visible=false;pg.userData.gone=true;}});
  m.updateMatrixWorld(true);const d=new THREE.Mesh(piece,body.material);m.matrixWorld.decompose(d.position,d.quaternion,d.scale);scene.add(d);
  const sd=kind==='wl'?-1:kind==='wr'?1:0;
  d.userData.v=new THREE.Vector3(sd*rnd(2,5),rnd(-1,2),rnd(4,10)).add(vel||new THREE.Vector3());d.userData.w=new THREE.Vector3(rnd(-1.5,1.5),rnd(-1,1),sd?sd*rnd(1.5,3):rnd(-1,1));d.userData.t=0;
  DEBR.push(d);
  const p=d.position.clone();if(typeof spawnDebris==='function')spawnDebris(p,new THREE.Vector3(0,0,8),rnd(1.5,3),.4,rnd(1,2),5);
}
function debrStep(dt){
  for(let i=DEBR.length-1;i>=0;i--){const d=DEBR[i],u=d.userData;u.t+=dt;u.v.y-=9.8*dt;u.v.z+=5*dt;u.v.multiplyScalar(1-.08*dt);
    d.position.addScaledVector(u.v,dt);d.rotation.x+=u.w.x*dt;d.rotation.y+=u.w.y*dt;d.rotation.z+=u.w.z*dt;
    if(u.t<6&&Math.random()<dt*20&&typeof spawnPart==='function')spawnPart('smoke',d.position.x,d.position.y,d.position.z,0,rnd(0,2),0,2.6,7,1.8,SPEED);
    if(u.t>45||d.position.y<-4200){scene.remove(d);DEBR.splice(i,1);}}
}
function glbUnsplit(m){if(!m.userData.split)return;m.children[0].geometry=m.userData.geo0;m.userData.split=null;(m.userData.props||[]).forEach(pg=>{pg.visible=!pg.userData.heOff;pg.userData.gone=false;});}
function debrClear(){DEBR.splice(0).forEach(d=>scene.remove(d));}
