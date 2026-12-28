/* ---------- Model pejuang sebenar: P-51D ("P-51D Mustang — North American" oleh mgg8, CC0) untuk escort,
   Bf 109G ("Croatian BF-109G" oleh 42manako, CC BY 4.0; tanda ditukar ke Balkenkreuz) untuk musuh ---------- */
const FMOD={escort:P51,enemy:BF109,p47:P47,p38:P38};
function fmLoad(M,file){
  const dec=ldArr;
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap(b));
  return fetch(file).then(r=>{if(!r.ok)throw new Error(file+' '+r.status);return r.json();}).then(J=>CREWP.then(()=>J)).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))];
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;if(M===KI43)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=renderer.outputEncoding;t.needsUpdate=true;T[f]=t;});
      const Mt={};for(const k in J.mats){const d=J.mats[k],gl=!!d.blend;const pb=!gl&&renderer.capabilities.isWebGL2,kd=M===FMOD.escort?'metal':'paint',cl=gl?0x7f9498:d.tex?0xffffff:(d.col?new THREE.Color(d.col).getHex():0x8fa2a8);Mt[k]=pb?gxStd({map:d.tex?T[d.tex]:null,color:cl,side:THREE.DoubleSide},kd):new THREE.MeshPhongMaterial({map:d.tex?T[d.tex]:null,color:cl,shininess:gl?140:k==='pal'?30:40,specular:gl?0xe0e6ea:0x555550,transparent:gl,opacity:gl?.5:1,depthWrite:!gl,side:THREE.DoubleSide});if(pb){Mt[k].onBeforeCompile=s=>{s.fragmentShader=gxPbr(s.fragmentShader,kd,false);};Mt[k].customProgramCacheKey=()=>'gxf'+kd;}}
      if(M.nopilot)for(const k in Mt)if(J.mats[k].tex&&!J.mats[k].blend)Mt[k].alphaTest=.45;
      /* kamuflaj 1940 untuk tekstur kelabu FG: atas RLM 71 hijau gelap berbintik 02, bawah RLM 65 biru muda; tanda hitam/putih kekal */
      if(M.camo)for(const k in Mt)if(J.mats[k].tex&&!J.mats[k].blend)Mt[k].onBeforeCompile=sh=>{
        sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vON;varying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvON=normal;vOP=position;');
        sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vON;varying vec3 vOP;').replace('#include <map_fragment>',`#include <map_fragment>
          {float l=dot(diffuseColor.rgb,vec3(.333));float s=max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)-min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b);
           if(s<.08&&l>.28&&l<.9){float m=sin(vOP.x*2.1+vOP.z*1.3)*sin(vOP.z*1.7-vOP.y*2.3);vec3 up=mix(vec3(.17,.21,.15),vec3(.3,.31,.25),step(.25,m));vec3 lo=vec3(.55,.63,.68);
             float k=smoothstep(-.25,.35,vON.y);diffuseColor.rgb=mix(lo,up,k)*(.75+.5*l);}}`);};   /* decal FG (kotoran, kesan minyak) beralpha */
      const geo=o=>{const G=new THREE.BufferGeometry(),A=[],I=[],U=[],N=[];let ov=0,oi=0;const mats=[];
        o.prims.forEach(p=>{const P=dec(p.pos,Float32Array),Nn=dec(p.nrm,Float32Array),Uv=dec(p.uv,Float32Array),Ix=dec(p.idx,Uint32Array);
          A.push(...P);N.push(...Nn);U.push(...Uv);for(let i=0;i<Ix.length;i++)I.push(Ix[i]+ov);G.addGroup(oi,Ix.length,mats.length);mats.push(Mt[p.mat]);ov+=P.length/3;oi+=Ix.length;});
        G.setAttribute('position',new THREE.Float32BufferAttribute(A,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeBoundingSphere();return{g:G,m:mats};};
      const b=geo(J.meshes.body),l=geo(J.meshes.body_lo),pr=geo(J.meshes.prop);
      if(M===P47)[b,l].forEach(o=>o.g.rotateZ(.2372));   /* model asal condong 13.6 darjah pada paksi badan (sayap kiri tinggi): diluruskan */
      M.hi=b.g;M.mats=b.m;M.lo=l.g;M.lmats=l.m;M.prop=pr.g;M.pmats=pr.m;M.hub.fromArray(J.meshes.prop.t);if(J.hub2)M.hub2=new THREE.Vector3().fromArray(J.hub2);M.on=true;
      fmAll();});
  }).catch(e=>console.warn('fighter model',file,e));
}
/* kipas kedua (pejuang enjin berkembar): ikut putaran dan keadaan kipas pertama */
function fmP2(m){const p2=m.userData.prop2;if(!p2)return;const p=m.userData.prop;p2.rotation.z=-p.rotation.z*1.03;p2.children.forEach((c,i)=>{const s=p.children[i];if(s)c.visible=s.visible;});}
function p51Load(){if(JV){fmLoad(A6M,'zerogeo.json');fmLoad(KI43,'ki43geo.json');if(LBR)fmLoad(P38,'p38geo.json');jvxLoad();return;}fmLoad(P51,'p51geo.json');fmLoad(BF109,'bfgeo.json');fmLoad(P47,'p47geo.json');}
/* escort sebelum 1 Dis 1943 (kempen Eropah) ialah P-47 */
const escP47=()=>P47.on&&typeof escName==='function'&&escName().indexOf('P-47')===0;
function fmApply(g,style){
  if(DE)style=g.userData.rk||(style==='escort'?(g.userData.rk=Math.random()<.3?'zE':'bfE'):(g.userData.rk=Math.random()<.58?'hurri':'spit'));
  else if(JV)style=g.userData.rk||(style==='escort'&&LBR?(g.userData.rk='p38'):jvArmy()?'ki43':'a6m');
  else if(style==='escort'&&(g.userData.forceP47||(escP47()&&!g.userData.noP47)))style='p47';
  const M=FMOD[style];if(!M||!M.on||g.userData.fm)return;g.userData.fm=style;
  const body=g.children[0];body.geometry=M.hi;body.material=M.mats;
  const pg=g.userData.prop;pg.children.slice().forEach(c=>{if(!c.material.isDisc)pg.remove(c);else c.material=style==='escort'||style==='p47'||style==='p38'?propDisc4:style==='spit'||style==='hurri'||JV?propDiscMat:propDiscDE;});
  pg.position.copy(M.hub);const hs=hubSplit(M.prop,.46),pm=new THREE.Mesh(hs.blade,M.pmats),hm=new THREE.Mesh(hs.hub,M.pmats);[pm,hm].forEach(o=>o.scale.set(1/pg.scale.x,1/pg.scale.y,1));hm.userData.hub=true;pg.add(pm,hm);pm.visible=false;g.userData.pblade=pm;
  if(M.hub2){const p2=new THREE.Group();p2.position.copy(M.hub2);p2.scale.copy(pg.scale);pg.children.forEach(c=>{const q=c.clone();p2.add(q);});g.add(p2);g.userData.prop2=p2;}
  if(g.userData.glows)g.userData.glows.forEach(s=>{s.position.y=M.hub.y;});
  if(M.nopilot)return;
  if(!M.pilot&&style==='zE'){M.pilot=crewGeo([[mkFig('sit',0x6e6650,0,'de'),0,-.22,3.25,Math.PI,.8],[mkFig('sit',0x635c48,0,'de'),0,-.22,1.75,0,.8]],1);}
  if(!M.pilot){const P=style==='bfE'?[0,-.72,.47,.8]:style==='escort'?[0,-.4,.05,.8]:style==='p47'?[0,-.15,.5,.8]:style==='ki43'?[0,-.08,1.36,.70]:style==='p38'?[0,-.17,2.02,.70]:[0,-.72,.47,.8];M.pilot=crewGeo([[mkFig('sit',style==='enemy'||style==='bfE'?0x3a3630:0x5b4a32,0),P[0],P[1],P[2],Math.PI,P[3]]],1);}
  const pl=new THREE.Mesh(M.pilot,CREWM);g.add(pl);g.userData.pilotM=pl;
}
const p51Apply=g=>fmApply(g,'escort');
function fmAll(){
  if(typeof escorts!=='undefined')escorts.forEach(e=>e.m&&fmApply(e.m,'escort'));
  if(typeof fighters!=='undefined')fighters.forEach(f=>f.m&&fmApply(f.m,'enemy'));
  if(typeof dispM!=='undefined')fmApply(dispM,'escort');
  if(typeof dispE!=='undefined')fmApply(dispE,'enemy');
  if(typeof dispT!=='undefined'&&(P47.on||DE||JV))fmApply(dispT,'escort');
  if(typeof dispZ!=='undefined'&&DE)fmApply(dispZ,'escort');
}
/* pejuang patah: sayap / ekor tercabut ikut komponen yang musnah (hidung +z, ekor -z) */
const FPRED=(kind,c,x,y,z)=>kind==='wl'?(x<-c&&z>-2.4):kind==='wr'?(x>c&&z>-2.4):(z<-c);
function fmSplit(f,kind){
  const m=f.m;if(!m||!m.userData.fm||m.userData.split)return;const M=FMOD[m.userData.fm],body=m.children[0];
  body.geometry=M.hi;body.material=M.mats;   // pecah dari geometri penuh
  const cut=m.userData.fm==='p38'?(kind==='tail'?2.2+Math.random()*1.2:3.5+Math.round(Math.random()*3)*.5):kind==='tail'?(2.4+Math.round(Math.random()*2)*.4):(1.2+Math.round(Math.random()*4)*.55);
  const [rest,piece]=glbPieces(M.hi,kind+':'+cut.toFixed(2),FPRED);m.userData.split=kind;body.geometry=rest;
  m.updateMatrixWorld(true);const d=new THREE.Mesh(piece,M.mats);m.matrixWorld.decompose(d.position,d.quaternion,d.scale);scene.add(d);
  const sd=kind==='wl'?-1:kind==='wr'?1:0,side=new THREE.Vector3(sd,0,0).applyQuaternion(d.quaternion);
  d.userData.v=f.vel.clone().multiplyScalar(.85).addScaledVector(side,rnd(3,7)).add(new THREE.Vector3(0,rnd(-2,3),0));
  d.userData.w=new THREE.Vector3(rnd(-4,4),rnd(-3,3),rnd(-6,6));d.userData.t=0;DEBR.push(d);
}
/* LOD: badan ringan bila jauh */
function p51Lod(){
  const L=(list)=>list.forEach(e=>{const m=e.m;if(!m||!m.userData.fm||m.userData.split)return;const M=FMOD[m.userData.fm],b=m.children[0],far=m.position.distanceToSquared(camera.position)>200*200;
    const G=far?M.lo:M.hi;if(b.geometry!==G){b.geometry=G;b.material=far?M.lmats:M.mats;}});
  if(typeof escorts!=='undefined')L(escorts);if(typeof fighters!=='undefined')L(fighters);
}
