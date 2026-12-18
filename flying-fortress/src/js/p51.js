/* ---------- Model pejuang sebenar: P-51D ("P-51D Mustang — North American" oleh mgg8, CC0) untuk escort,
   Bf 109G ("Croatian BF-109G" oleh 42manako, CC BY 4.0; tanda ditukar ke Balkenkreuz) untuk musuh ---------- */
const FMOD={escort:P51,enemy:BF109,p47:P47};
function fmLoad(M,file){
  const dec=(b,T)=>{const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new T(u.buffer);};
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap(b));
  return fetch(file).then(r=>{if(!r.ok)throw new Error(file+' '+r.status);return r.json();}).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))];
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.encoding=renderer.outputEncoding;t.needsUpdate=true;T[f]=t;});
      const Mt={};for(const k in J.mats){const d=J.mats[k],gl=!!d.blend;Mt[k]=new THREE.MeshPhongMaterial({map:d.tex?T[d.tex]:null,color:gl?0x7f9498:d.tex?0xffffff:(d.col?new THREE.Color(d.col).getHex():0x8fa2a8),shininess:gl?140:k==='pal'?30:40,specular:gl?0xe0e6ea:0x555550,transparent:gl,opacity:gl?.5:1,depthWrite:!gl,side:THREE.DoubleSide});}
      if(M.nopilot)for(const k in Mt)if(J.mats[k].tex&&!J.mats[k].blend)Mt[k].alphaTest=.45;   /* decal FG (kotoran, kesan minyak) beralpha */
      const geo=o=>{const G=new THREE.BufferGeometry(),A=[],I=[],U=[],N=[];let ov=0,oi=0;const mats=[];
        o.prims.forEach(p=>{const P=dec(p.pos,Float32Array),Nn=dec(p.nrm,Float32Array),Uv=dec(p.uv,Float32Array),Ix=dec(p.idx,Uint32Array);
          A.push(...P);N.push(...Nn);U.push(...Uv);for(let i=0;i<Ix.length;i++)I.push(Ix[i]+ov);G.addGroup(oi,Ix.length,mats.length);mats.push(Mt[p.mat]);ov+=P.length/3;oi+=Ix.length;});
        G.setAttribute('position',new THREE.Float32BufferAttribute(A,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeBoundingSphere();return{g:G,m:mats};};
      const b=geo(J.meshes.body),l=geo(J.meshes.body_lo),pr=geo(J.meshes.prop);
      M.hi=b.g;M.mats=b.m;M.lo=l.g;M.lmats=l.m;M.prop=pr.g;M.pmats=pr.m;M.hub.fromArray(J.meshes.prop.t);M.on=true;
      fmAll();});
  }).catch(e=>console.warn('fighter model',file,e));
}
function p51Load(){fmLoad(P51,'p51geo.json');fmLoad(BF109,'bfgeo.json');fmLoad(P47,'p47geo.json');}
/* escort sebelum 1 Dis 1943 (kempen Eropah) ialah P-47 */
const escP47=()=>P47.on&&typeof escName==='function'&&escName().indexOf('P-47')===0;
function fmApply(g,style){
  if(DE)style=g.userData.rk||(style==='escort'?'bfE':(g.userData.rk=Math.random()<.58?'hurri':'spit'));
  else if(style==='escort'&&(g.userData.forceP47||(escP47()&&!g.userData.noP47)))style='p47';
  const M=FMOD[style];if(!M||!M.on||g.userData.fm)return;g.userData.fm=style;
  const body=g.children[0];body.geometry=M.hi;body.material=M.mats;
  const pg=g.userData.prop;pg.children.slice().forEach(c=>{if(c.material!==propDiscMat)pg.remove(c);});
  pg.position.copy(M.hub);const pm=new THREE.Mesh(M.prop,M.pmats);pm.scale.set(1/pg.scale.x,1/pg.scale.y,1);pg.add(pm);pm.visible=false;g.userData.pblade=pm;
  if(g.userData.glows)g.userData.glows.forEach(s=>{s.position.y=M.hub.y;});
  if(M.nopilot)return;
  if(!M.pilot){const P=style==='bfE'?[0,-.72,.47,.8]:style==='escort'?[0,-.4,.05,.8]:style==='p47'?[0,-.15,.5,.8]:[0,-.72,.47,.8];M.pilot=crewGeo([[mkFig('sit',style==='enemy'||style==='bfE'?0x3a3630:0x5b4a32,0),P[0],P[1],P[2],Math.PI,P[3]]],1);}
  const pl=new THREE.Mesh(M.pilot,CREWM);g.add(pl);g.userData.pilotM=pl;
}
const p51Apply=g=>fmApply(g,'escort');
function fmAll(){
  if(typeof escorts!=='undefined')escorts.forEach(e=>e.m&&fmApply(e.m,'escort'));
  if(typeof fighters!=='undefined')fighters.forEach(f=>f.m&&fmApply(f.m,'enemy'));
  if(typeof dispM!=='undefined')fmApply(dispM,'escort');
  if(typeof dispE!=='undefined')fmApply(dispE,'enemy');
  if(typeof dispT!=='undefined'&&(P47.on||DE))fmApply(dispT,'escort');
}
/* pejuang patah: sayap / ekor tercabut ikut komponen yang musnah (hidung +z, ekor -z) */
const FPRED=(kind,c,x,y,z)=>kind==='wl'?(x<-c&&z>-2.4):kind==='wr'?(x>c&&z>-2.4):(z<-c);
function fmSplit(f,kind){
  const m=f.m;if(!m||!m.userData.fm||m.userData.split)return;const M=FMOD[m.userData.fm],body=m.children[0];
  body.geometry=M.hi;body.material=M.mats;   // pecah dari geometri penuh
  const cut=kind==='tail'?(2.4+Math.round(Math.random()*2)*.4):(1.2+Math.round(Math.random()*4)*.55);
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
