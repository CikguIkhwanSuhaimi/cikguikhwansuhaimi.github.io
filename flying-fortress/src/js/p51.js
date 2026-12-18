/* ---------- Model P-51D sebenar ("P-51D Mustang — North American" oleh mgg8, CC0) untuk escort ---------- */
function p51Load(){
  const dec=(b,T)=>{const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new T(u.buffer);};
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap(b));
  fetch('p51geo.json').then(r=>{if(!r.ok)throw new Error('p51geo '+r.status);return r.json();}).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex))];
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.encoding=renderer.outputEncoding;t.needsUpdate=true;T[f]=t;});
      const M={};for(const k in J.mats){const d=J.mats[k],gl=!!d.blend;M[k]=new THREE.MeshPhongMaterial({map:T[d.tex],shininess:gl?140:k==='pal'?30:40,specular:gl?0xe0e6ea:0x555550,transparent:gl,opacity:gl?.35:1,depthWrite:!gl,side:THREE.DoubleSide});}
      const geo=o=>{const G=new THREE.BufferGeometry(),A=[],I=[],U=[],N=[];let ov=0,oi=0;const mats=[];
        o.prims.forEach(p=>{const P=dec(p.pos,Float32Array),Nn=dec(p.nrm,Float32Array),Uv=dec(p.uv,Float32Array),Ix=dec(p.idx,Uint32Array);
          A.push(...P);N.push(...Nn);U.push(...Uv);for(let i=0;i<Ix.length;i++)I.push(Ix[i]+ov);G.addGroup(oi,Ix.length,mats.length);mats.push(M[p.mat]);ov+=P.length/3;oi+=Ix.length;});
        G.setAttribute('position',new THREE.Float32BufferAttribute(A,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeBoundingSphere();return{g:G,m:mats};};
      const b=geo(J.meshes.body),l=geo(J.meshes.body_lo),pr=geo(J.meshes.prop);
      P51.hi=b.g;P51.mats=b.m;P51.lo=l.g;P51.lmats=l.m;P51.prop=pr.g;P51.pmats=pr.m;P51.hub.fromArray(J.meshes.prop.t);P51.on=true;
      p51All();});
  }).catch(e=>console.warn('P51 model',e));
}
function p51Apply(g){
  if(!P51.on||g.userData.p51)return;g.userData.p51=true;
  const body=g.children[0];body.geometry=P51.hi;body.material=P51.mats;
  const pg=g.userData.prop;pg.children.slice().forEach(c=>{if(c.material!==propDiscMat)pg.remove(c);});
  pg.position.copy(P51.hub);const pm=new THREE.Mesh(P51.prop,P51.pmats);pm.scale.set(1/pg.scale.x,1/pg.scale.y,1);pg.add(pm);pm.visible=false;g.userData.pblade=pm;
  if(g.userData.glows)g.userData.glows.forEach(s=>{s.position.y=P51.hub.y;});
}
function p51All(){
  if(typeof escorts!=='undefined')escorts.forEach(e=>e.m&&p51Apply(e.m));
  if(typeof dispM!=='undefined')p51Apply(dispM);
}
/* LOD: badan ringan bila jauh */
function p51Lod(){
  if(!P51.on||typeof escorts==='undefined')return;
  escorts.forEach(e=>{const m=e.m;if(!m||!m.userData.p51)return;const b=m.children[0],far=m.position.distanceToSquared(camera.position)>200*200;
    const G=far?P51.lo:P51.hi;if(b.geometry!==G){b.geometry=G;b.material=far?P51.lmats:P51.mats;}});
}
