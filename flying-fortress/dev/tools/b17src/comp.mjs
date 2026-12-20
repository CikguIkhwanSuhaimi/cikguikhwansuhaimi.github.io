import {NodeIO} from '@gltf-transform/core';
import fs from 'fs';
const io=new NodeIO();const doc=await io.read('../raw/scene.gltf');
const sc=doc.getRoot().listScenes()[0];
// world matrix helper
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const out=[];
const walk=(n,M)=>{const W=mul(M,n.getMatrix());const m=n.getMesh();
  if(m)for(const p of m.listPrimitives()){const pos=p.getAttribute('POSITION').getArray(),idx=p.getIndices()?p.getIndices().getArray():null;const nv=pos.length/3;
    const P=new Float32Array(nv*3);for(let i=0;i<nv;i++){const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2];P[i*3]=W[0]*x+W[4]*y+W[8]*z+W[12];P[i*3+1]=W[1]*x+W[5]*y+W[9]*z+W[13];P[i*3+2]=W[2]*x+W[6]*y+W[10]*z+W[14];}
    // union-find, gabung vertex sama kedudukan
    const par=new Int32Array(nv).map((_,i)=>i);const f=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};const u=(a,b)=>{a=f(a);b=f(b);if(a!==b)par[a]=b;};
    const H=new Map();for(let i=0;i<nv;i++){const k=Math.round(P[i*3]*500)+','+Math.round(P[i*3+1]*500)+','+Math.round(P[i*3+2]*500);if(H.has(k))u(i,H.get(k));else H.set(k,i);}
    const nt=idx?idx.length/3:nv/3;for(let t=0;t<nt;t++){const a=idx?idx[t*3]:t*3,b=idx?idx[t*3+1]:t*3+1,c=idx?idx[t*3+2]:t*3+2;u(a,b);u(b,c);}
    const C=new Map();for(let t=0;t<nt;t++){const a=idx?idx[t*3]:t*3;const r=f(a);let c=C.get(r);if(!c){c={n:0,mn:[1e9,1e9,1e9],mx:[-1e9,-1e9,-1e9]};C.set(r,c);}c.n++;for(const v of [a,idx?idx[t*3+1]:t*3+1,idx?idx[t*3+2]:t*3+2])for(let k=0;k<3;k++){c.mn[k]=Math.min(c.mn[k],P[v*3+k]);c.mx[k]=Math.max(c.mx[k],P[v*3+k]);}}
    out.push({mesh:n.getName(),mat:p.getMaterial()?.getName(),comps:[...C.values()].sort((a,b)=>b.n-a.n)});}
  n.listChildren().forEach(c=>walk(c,W));};
sc.listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
for(const o of out){if(!/texture|engine|guns|transparent|interior|DefaultWhite$/.test(o.mat))continue;console.log(o.mesh,o.mat,'comps',o.comps.length);
  o.comps.slice(0,14).forEach(c=>console.log('   n',c.n,'min',c.mn.map(v=>v.toFixed(2)).join(','),'max',c.mx.map(v=>v.toFixed(2)).join(',')));}
