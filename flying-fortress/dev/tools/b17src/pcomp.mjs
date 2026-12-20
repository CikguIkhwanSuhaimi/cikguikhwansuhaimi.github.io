import {NodeIO} from '@gltf-transform/core';
const io=new NodeIO();const doc=await io.read('/home/claude/p51src/raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const out=[];
const walk=(n,M)=>{const W=mul(M,n.getMatrix());const m=n.getMesh();if(m)for(const p of m.listPrimitives()){const A=p.getAttribute('POSITION').getArray(),I=p.getIndices().getArray();const nv=A.length/3;
  const P=new Float32Array(nv*3);for(let i=0;i<nv;i++){const x=A[i*3],y=A[i*3+1],z=A[i*3+2];P[i*3]=W[0]*x+W[4]*y+W[8]*z+W[12];P[i*3+1]=W[1]*x+W[5]*y+W[9]*z+W[13];P[i*3+2]=W[2]*x+W[6]*y+W[10]*z+W[14];}
  const par=new Int32Array(nv).map((_,i)=>i);const f=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};const u=(a,b)=>{a=f(a);b=f(b);if(a!==b)par[a]=b;};
  const H=new Map();for(let i=0;i<nv;i++){const k=Math.round(P[i*3]*500)+','+Math.round(P[i*3+1]*500)+','+Math.round(P[i*3+2]*500);if(H.has(k))u(i,H.get(k));else H.set(k,i);}
  for(let t=0;t<I.length/3;t++){u(I[t*3],I[t*3+1]);u(I[t*3+1],I[t*3+2]);}
  const C=new Map();for(let t=0;t<I.length/3;t++){const r=f(I[t*3]);let c=C.get(r);if(!c){c={n:0,mn:[1e9,1e9,1e9],mx:[-1e9,-1e9,-1e9]};C.set(r,c);}c.n++;for(const v of [I[t*3],I[t*3+1],I[t*3+2]])for(let k=0;k<3;k++){c.mn[k]=Math.min(c.mn[k],P[v*3+k]);c.mx[k]=Math.max(c.mx[k],P[v*3+k]);}}
  for(const c of C.values())out.push([n.getName(),p.getMaterial().getName(),c.n,c.mn.map(v=>+v.toFixed(2)),c.mx.map(v=>+v.toFixed(2))]);}
  n.listChildren().forEach(c=>walk(c,W));};
doc.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
out.sort((a,b)=>b[2]-a[2]);console.log('comps',out.length);out.filter(o=>/Palette/.test(o[1])&&o[3][1]<1.0).forEach(o=>console.log(o.join(' ')));
