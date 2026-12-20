// Bina Bf 109G (42manako, CC BY 4.0) untuk musuh: badan hi/lo + kipas; buang gear, tangki, tupang
import {NodeIO,Document} from '@gltf-transform/core';
import {KHRONOS_EXTENSIONS} from '@gltf-transform/extensions';
import {weld,simplify,dedup} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';import fs from 'fs';
const io=new NodeIO().registerExtensions(KHRONOS_EXTENSIONS);const src=await io.read('/home/claude/bf109src/raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const DROP=new Set(['RWheel','LWheel','TailWheel','TStrut','RStrut','LStrut','RGearDoors','LGearDoors','Tank','TankBase','TankCarrier','Cockpit']);
const bins={body:{},prop:{}};let pmn=[1e9,1e9,1e9],pmx=[-1e9,-1e9,-1e9];const raw=[];
const walk=(n,M,top)=>{const W=mul(M,n.getMatrix());const nm=n.getName();const T=top||(DROP.has(nm)?'drop':nm==='Propeller'?'prop':null);const m=n.getMesh();
  if(m&&T!=='drop')for(const p of m.listPrimitives()){const mk=p.getMaterial().getName()==='Glass'?'glass':'paint';
    const A=p.getAttribute('POSITION').getArray(),N=p.getAttribute('NORMAL').getArray(),U=p.getAttribute('TEXCOORD_0')?.getArray(),I=p.getIndices().getArray();
    for(let t=0;t<I.length;t++){const v=I[t],x=A[v*3],y=A[v*3+1],z=A[v*3+2];const P=[W[0]*x+W[4]*y+W[8]*z+W[12],W[1]*x+W[5]*y+W[9]*z+W[13],W[2]*x+W[6]*y+W[10]*z+W[14]];
      const a=N[v*3],b=N[v*3+1],c=N[v*3+2];let X=W[0]*a+W[4]*b+W[8]*c,Y=W[1]*a+W[5]*b+W[9]*c,Z=W[2]*a+W[6]*b+W[10]*c;const l=Math.hypot(X,Y,Z)||1;
      raw.push({cat:T==='prop'?'prop':'body',mk,P,N:[X/l,Y/l,Z/l],U:U?[U[v*2],U[v*2+1]]:[0,0]});if(T==='prop')for(let k=0;k<3;k++){pmn[k]=Math.min(pmn[k],P[k]);pmx[k]=Math.max(pmx[k],P[k]);}}}
  n.listChildren().forEach(c=>walk(c,W,T==='drop'||T==='prop'?T:null));};
src.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];raw.forEach(r=>{for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],r.P[k]);mx[k]=Math.max(mx[k],r.P[k]);}});
console.log('bbox',mn.map(v=>v.toFixed(2)),mx.map(v=>v.toFixed(2)),'prop',pmn.map(v=>v.toFixed(2)),pmx.map(v=>v.toFixed(2)));
const hub=[(pmn[0]+pmx[0])/2,(pmn[1]+pmx[1])/2,pmx[2]-.25];const DY=-hub[1],CZ=-(mn[2]+mx[2])/2;   // paksi tujahan di y 0, pusat panjang z 0
const HUB=[hub[0],0,hub[2]+CZ];
raw.forEach(r=>{let p=[r.P[0],r.P[1]+DY,r.P[2]+CZ];if(r.cat==='prop')p=[p[0]-HUB[0],p[1]-HUB[1],p[2]-HUB[2]];const B=bins[r.cat];(B[r.mk]=B[r.mk]||[]).push(p,r.N,r.U);});
const doc=new Document();const buf=doc.createBuffer();const sc=doc.createScene();const MATS={};
const getMat=k=>MATS[k]||(MATS[k]=doc.createMaterial(k));
const mkm=(name,B,t)=>{const me=doc.createMesh(name);for(const [k,L] of Object.entries(B)){const n=L.length/3,P=new Float32Array(n*3),Nn=new Float32Array(n*3),UV=new Float32Array(n*2);
  for(let i=0;i<n;i++){P.set(L[i*3],i*3);Nn.set(L[i*3+1],i*3);UV.set(L[i*3+2],i*2);}
  me.addPrimitive(doc.createPrimitive().setAttribute('POSITION',doc.createAccessor().setType('VEC3').setArray(P).setBuffer(buf)).setAttribute('NORMAL',doc.createAccessor().setType('VEC3').setArray(Nn).setBuffer(buf)).setAttribute('TEXCOORD_0',doc.createAccessor().setType('VEC2').setArray(UV).setBuffer(buf)).setMaterial(getMat(k)));}
  const nd=doc.createNode(name).setMesh(me);if(t)nd.setTranslation(t);sc.addChild(nd);};
mkm('body',bins.body);mkm('prop',bins.prop,HUB);
await doc.transform(weld({tolerance:0.0001}),dedup());
await MeshoptSimplifier.ready;const lo=doc.clone();
await doc.transform(simplify({simplifier:MeshoptSimplifier,ratio:.55,error:.0008}));
await lo.transform(simplify({simplifier:MeshoptSimplifier,ratio:.15,error:.005}));
const cnt=d=>d.getRoot().listMeshes().map(m=>m.getName()+':'+m.listPrimitives().reduce((a,p)=>a+p.getIndices().getCount()/3,0)).join(' ');
console.log('hi',cnt(doc),'lo',cnt(lo),'hub',HUB.map(v=>v.toFixed(2)));
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const pr=p=>({mat:p.getMaterial().getName(),pos:b64(p.getAttribute('POSITION').getArray()),nrm:b64(p.getAttribute('NORMAL').getArray()),uv:b64(p.getAttribute('TEXCOORD_0').getArray()),idx:b64(Uint32Array.from(p.getIndices().getArray()))});
const out={meshes:{},mats:{paint:{tex:'bf_tex.jpg'},glass:{blend:true}}};
for(const n of doc.getRoot().listNodes())out.meshes[n.getName()]={t:n.getTranslation(),prims:n.getMesh().listPrimitives().map(pr)};
{const n=lo.getRoot().listNodes().find(n=>n.getName()==='body');out.meshes.body_lo={t:[0,0,0],prims:n.getMesh().listPrimitives().map(pr)};}
fs.writeFileSync('/home/claude/kubu/bfgeo.json',JSON.stringify(out));console.log('size',fs.statSync('/home/claude/kubu/bfgeo.json').size);
