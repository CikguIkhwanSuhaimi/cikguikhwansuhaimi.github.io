// Bina P-51D untuk game: badan (hi/lo) + kipas (pusat hab); frame model sudah: hidung +z, y atas. Gear dibuang (terbang).
import {NodeIO,Document} from '@gltf-transform/core';
import {weld,simplify,dedup,prune} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';import fs from 'fs';
const io=new NodeIO();const src=await io.read('/home/claude/p51src/raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const DY=-1.55,HUB=[0,2.34+DY,4.4];
const MK={p51_paint_top:'top',p51_paint_side:'side',p51_paint_bottom:'bot',PaletteMaterial001:'pal',PaletteMaterial002:'pal',PaletteMaterial003:'glass'};
const bins={body:{},prop:{}};
const walk=(n,M)=>{const W=mul(M,n.getMatrix());const m=n.getMesh();
  if(m)for(const p of m.listPrimitives()){const mk=MK[p.getMaterial().getName()];if(!mk)continue;
    const A=p.getAttribute('POSITION').getArray(),N=p.getAttribute('NORMAL').getArray(),U=p.getAttribute('TEXCOORD_0')?.getArray(),I=p.getIndices().getArray();const nv=A.length/3;
    const P=new Float32Array(nv*3),NN=new Float32Array(nv*3);for(let i=0;i<nv;i++){const x=A[i*3],y=A[i*3+1],z=A[i*3+2];P[i*3]=W[0]*x+W[4]*y+W[8]*z+W[12];P[i*3+1]=W[1]*x+W[5]*y+W[9]*z+W[13]+DY;P[i*3+2]=W[2]*x+W[6]*y+W[10]*z+W[14];
      const a=N[i*3],b=N[i*3+1],c=N[i*3+2];let X=W[0]*a+W[4]*b+W[8]*c,Y=W[1]*a+W[5]*b+W[9]*c,Z=W[2]*a+W[6]*b+W[10]*c;const l=Math.hypot(X,Y,Z)||1;NN[i*3]=X/l;NN[i*3+1]=Y/l;NN[i*3+2]=Z/l;}
    const par=new Int32Array(nv).map((_,i)=>i);const f=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};const u=(a,b)=>{a=f(a);b=f(b);if(a!==b)par[a]=b;};
    const H=new Map();for(let i=0;i<nv;i++){const k=Math.round(P[i*3]*500)+','+Math.round(P[i*3+1]*500)+','+Math.round(P[i*3+2]*500);if(H.has(k))u(i,H.get(k));else H.set(k,i);}
    for(let t=0;t<I.length/3;t++){u(I[t*3],I[t*3+1]);u(I[t*3+1],I[t*3+2]);}
    const C=new Map();for(let t=0;t<I.length/3;t++){const r=f(I[t*3]);let c=C.get(r);if(!c){c={t:[],mn:[1e9,1e9,1e9],mx:[-1e9,-1e9,-1e9]};C.set(r,c);}c.t.push(t);for(const v of [I[t*3],I[t*3+1],I[t*3+2]])for(let k=0;k<3;k++){c.mn[k]=Math.min(c.mn[k],P[v*3+k]);c.mx[k]=Math.max(c.mx[k],P[v*3+k]);}}
    for(const c of C.values()){const ct=[0,1,2].map(k=>(c.mn[k]+c.mx[k])/2),y0=c.mn[1]-DY,ax=Math.abs(ct[0]);
      let cat='body';
      if(mk==='pal'){
        if(ax>1.6&&ax<2.1&&ct[2]>1.7&&ct[2]<2.9&&y0<.8)cat=null;           // gear utama, pintu, tupang
        else if(ax<.12&&ct[2]<-2.2&&ct[2]>-2.9&&y0<.65)cat=null;            // roda ekor
        else if(ax<.3&&ct[2]>1.4&&ct[2]<2.4&&y0<.45)cat=null;               // pintu gear dalam
        else if(c.mn[2]>4.0)cat='prop';                                     // bilah + spinner
      }
      if(cat==='body'&&y0<.95&&ax>1.3&&ax<2.4)console.log('LOW',n.getName(),mk,c.t.length,c.mn.map(v=>v.toFixed(2)).join(','),c.mx.map(v=>v.toFixed(2)).join(','));
      if(!cat)continue;const B=bins[cat];(B[mk]=B[mk]||[]);
      for(const t of c.t)for(const v of [I[t*3],I[t*3+1],I[t*3+2]]){const q=cat==='prop'?[P[v*3]-HUB[0],P[v*3+1]-HUB[1],P[v*3+2]-HUB[2]]:[P[v*3],P[v*3+1],P[v*3+2]];B[mk].push(q,[NN[v*3],NN[v*3+1],NN[v*3+2]],U?[U[v*2],U[v*2+1]]:[0,0]);}
    }}
  n.listChildren().forEach(c=>walk(c,W));};
src.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
const doc=new Document();const buf=doc.createBuffer();const sc=doc.createScene();const MATS={};
const getMat=k=>MATS[k]||(MATS[k]=doc.createMaterial(k).setAlphaMode(k==='glass'?'BLEND':'OPAQUE'));
const mk=(name,B,t)=>{const me=doc.createMesh(name);for(const [k,L] of Object.entries(B)){const n=L.length/3,P=new Float32Array(n*3),Nn=new Float32Array(n*3),UV=new Float32Array(n*2);
  for(let i=0;i<n;i++){P.set(L[i*3],i*3);Nn.set(L[i*3+1],i*3);UV.set(L[i*3+2],i*2);}
  me.addPrimitive(doc.createPrimitive().setAttribute('POSITION',doc.createAccessor().setType('VEC3').setArray(P).setBuffer(buf)).setAttribute('NORMAL',doc.createAccessor().setType('VEC3').setArray(Nn).setBuffer(buf)).setAttribute('TEXCOORD_0',doc.createAccessor().setType('VEC2').setArray(UV).setBuffer(buf)).setMaterial(getMat(k)));}
  const nd=doc.createNode(name).setMesh(me);if(t)nd.setTranslation(t);sc.addChild(nd);};
mk('body',bins.body);mk('prop',bins.prop,HUB);
await doc.transform(weld({tolerance:0.0001}),dedup());
await MeshoptSimplifier.ready;
const lo=doc.clone();
await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:.1,error:.001}));
await lo.transform(simplify({simplifier:MeshoptSimplifier,ratio:.015,error:.006}));
const cnt=d=>d.getRoot().listMeshes().map(m=>m.getName()+':'+m.listPrimitives().reduce((a,p)=>a+p.getIndices().getCount()/3,0)).join(' ');
console.log('hi',cnt(doc),'lo',cnt(lo));
// tulis json
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const pr=p=>({mat:p.getMaterial().getName(),pos:b64(p.getAttribute('POSITION').getArray()),nrm:b64(p.getAttribute('NORMAL').getArray()),uv:b64(p.getAttribute('TEXCOORD_0').getArray()),idx:b64(Uint32Array.from(p.getIndices().getArray()))});
const out={meshes:{},mats:{top:{tex:'p51_top.png'},side:{tex:'p51_side.png'},bot:{tex:'p51_bot.png'},pal:{tex:'p51_pal.png'},glass:{tex:'p51_glass.png',blend:true}}};
for(const n of doc.getRoot().listNodes())out.meshes[n.getName()]={t:n.getTranslation(),prims:n.getMesh().listPrimitives().map(pr)};
{const n=lo.getRoot().listNodes().find(n=>n.getName()==='body');out.meshes.body_lo={t:[0,0,0],prims:n.getMesh().listPrimitives().map(pr)};}
if(0)fs.writeFileSync('/home/claude/kubu/p51geo.json',JSON.stringify(out));
const T='/home/claude/p51src/raw/textures/';[['p51_paint_top_baseColor','top'],['p51_paint_side_baseColor','side'],['p51_paint_bottom_baseColor','bot'],['PaletteMaterial001_baseColor','pal'],['PaletteMaterial003_baseColor','glass']].forEach(([a,b])=>0&&fs.copyFileSync(T+a+'.png','/home/claude/kubu/p51_'+b+'.png'));

