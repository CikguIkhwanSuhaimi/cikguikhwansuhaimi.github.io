// Bina P-47D-22 Razorback (vachtar, CC BY 4.0) untuk escort era P-47: skala 1:15.9 -> meter, hidung +z, gear dibuang
import {NodeIO,Document} from '@gltf-transform/core';import {KHRONOS_EXTENSIONS} from '@gltf-transform/extensions';
import {weld,simplify,dedup} from '@gltf-transform/functions';import {MeshoptSimplifier} from 'meshoptimizer';import fs from 'fs';
const io=new NodeIO().registerExtensions(KHRONOS_EXTENSIONS);const src=await io.read('/home/claude/p47src/raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const DROP=new Set(['LPodvozek','LPodvozek.001','Circle.014','Plane.002','Plane.003']);
const raw=[];const MAT={};
const matKey=mt=>{const nm=mt.getName();if(MAT[nm])return nm;const sg=mt.getExtension('KHR_materials_pbrSpecularGlossiness');let tex=null,col=[1,1,1,1];
  const bt=mt.getBaseColorTexture();if(bt)tex=bt.getURI();else if(sg&&sg.getDiffuseTexture())tex=sg.getDiffuseTexture().getURI();
  col=sg?sg.getDiffuseFactor():mt.getBaseColorFactor();MAT[nm]={tex,col,blend:mt.getAlphaMode()==='BLEND'};return nm;};
const walk=(n,M,drop)=>{const W=mul(M,n.getMatrix());const nm=n.getName();const D=drop||DROP.has(nm);const m=n.getMesh();
  if(m&&!D)for(const p of m.listPrimitives()){const mk=matKey(p.getMaterial());const prop=nm==='Circle_2'||nm==='Circle_0'||nm==='Circle_1'||n.getParentNode&&0;
    const A=p.getAttribute('POSITION').getArray(),N=p.getAttribute('NORMAL').getArray(),U=p.getAttribute('TEXCOORD_0')?.getArray(),I=p.getIndices().getArray();
    for(let t=0;t<I.length;t++){const v=I[t],x=A[v*3],y=A[v*3+1],z=A[v*3+2];const P=[W[0]*x+W[4]*y+W[8]*z+W[12],W[1]*x+W[5]*y+W[9]*z+W[13],W[2]*x+W[6]*y+W[10]*z+W[14]];
      const a=N[v*3],b=N[v*3+1],c=N[v*3+2];let X=W[0]*a+W[4]*b+W[8]*c,Y=W[1]*a+W[5]*b+W[9]*c,Z=W[2]*a+W[6]*b+W[10]*c;const l=Math.hypot(X,Y,Z)||1;
      raw.push({node:nm,mk,P,N:[X/l,Y/l,Z/l],U:U?[U[v*2],U[v*2+1]]:[0,0]});}}
  n.listChildren().forEach(c=>walk(c,W,D));};
src.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
// bahagian kipas: nod 'Circle' (anak Circle_0/1/2)
let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9],pm=[1e9,1e9,1e9],px=[-1e9,-1e9,-1e9];
raw.forEach(r=>{const isP=/^Circle_\d$/.test(r.node);r.cat=isP?'prop':'body';for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],r.P[k]);mx[k]=Math.max(mx[k],r.P[k]);if(isP){pm[k]=Math.min(pm[k],r.P[k]);px[k]=Math.max(px[k],r.P[k]);}}});
const S=12.42/(mx[2]-mn[2]);const zc=(mn[2]+mx[2])/2,xc=(mn[0]+mx[0])/2;const hub=[(pm[0]+px[0])/2,(pm[1]+px[1])/2,(pm[2]+px[2])/2];
const T=p=>[-(p[2]-zc)*S,(p[1]-hub[1])*S,(p[0]-xc)*S];   // x_g=-z, y, z_g=x
const TN=n=>[-n[2],n[1],n[0]];
const HUB=T([hub[0],hub[1],hub[2]]);HUB[0]=0;
console.log('scale',S.toFixed(2),'len',((mx[0]-mn[0])*S).toFixed(2),'hub',HUB.map(v=>v.toFixed(2)));
const bins={body:{},prop:{}};
raw.forEach(r=>{let p=T(r.P);if(r.cat==='prop')p=[p[0]-HUB[0],p[1]-HUB[1],p[2]-HUB[2]];(bins[r.cat][r.mk]=bins[r.cat][r.mk]||[]).push(p,TN(r.N),r.U);});
const doc=new Document();const buf=doc.createBuffer();const sc=doc.createScene();const MM={};
const getMat=k=>MM[k]||(MM[k]=doc.createMaterial(k));
const mkm=(name,B,t)=>{const me=doc.createMesh(name);for(const [k,L] of Object.entries(B)){const n=L.length/3,P=new Float32Array(n*3),Nn=new Float32Array(n*3),UV=new Float32Array(n*2);
  for(let i=0;i<n;i++){P.set(L[i*3],i*3);Nn.set(L[i*3+1],i*3);UV.set(L[i*3+2],i*2);}
  me.addPrimitive(doc.createPrimitive().setAttribute('POSITION',doc.createAccessor().setType('VEC3').setArray(P).setBuffer(buf)).setAttribute('NORMAL',doc.createAccessor().setType('VEC3').setArray(Nn).setBuffer(buf)).setAttribute('TEXCOORD_0',doc.createAccessor().setType('VEC2').setArray(UV).setBuffer(buf)).setMaterial(getMat(k)));}
  const nd=doc.createNode(name).setMesh(me);if(t)nd.setTranslation(t);sc.addChild(nd);};
mkm('body',bins.body);mkm('prop',bins.prop,HUB);
await doc.transform(weld({tolerance:0.0001}));await MeshoptSimplifier.ready;const lo=doc.clone();
await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:.4,error:.001}));
await lo.transform(simplify({simplifier:MeshoptSimplifier,ratio:.1,error:.006}));
const cnt=d=>d.getRoot().listMeshes().map(m=>m.getName()+':'+m.listPrimitives().reduce((a,p)=>a+p.getIndices().getCount()/3,0)).join(' ');console.log('hi',cnt(doc),'lo',cnt(lo));
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const pr=p=>({mat:p.getMaterial().getName(),pos:b64(p.getAttribute('POSITION').getArray()),nrm:b64(p.getAttribute('NORMAL').getArray()),uv:b64(p.getAttribute('TEXCOORD_0').getArray()),idx:b64(Uint32Array.from(p.getIndices().getArray()))});
const REN={'textures/Trup_diffuse.png':'p47_fus.png','textures/Kridla_diffuse.png':'p47_wing.png'};
const out={meshes:{},mats:{}};
for(const [k,m] of Object.entries(MAT)){let tex=m.tex?(REN[m.tex]||'p47_'+m.tex.replace('textures/','').replace('_diffuse','')):null;
  const glass=m.blend||/^Material\.004$|^Material\.016$/.test(k);out.mats[k]={tex,col:'#'+m.col.slice(0,3).map(v=>Math.round(Math.pow(v,1/2.2)*255).toString(16).padStart(2,'0')).join(''),blend:glass};
  if(m.tex&&!REN[m.tex])fs.copyFileSync('/home/claude/p47src/raw/'+m.tex,'/home/claude/kubu/'+tex);}
for(const n of doc.getRoot().listNodes())out.meshes[n.getName()]={t:n.getTranslation(),prims:n.getMesh().listPrimitives().map(pr)};
{const n=lo.getRoot().listNodes().find(n=>n.getName()==='body');out.meshes.body_lo={t:[0,0,0],prims:n.getMesh().listPrimitives().map(pr)};}
fs.copyFileSync('/tmp/p47_fus.png','/home/claude/kubu/p47_fus.png');fs.copyFileSync('/tmp/p47_wing.png','/home/claude/kubu/p47_wing.png');
fs.writeFileSync('/home/claude/kubu/p47geo.json',JSON.stringify(out));console.log('size',fs.statSync('/home/claude/kubu/p47geo.json').size,JSON.stringify(out.mats));
