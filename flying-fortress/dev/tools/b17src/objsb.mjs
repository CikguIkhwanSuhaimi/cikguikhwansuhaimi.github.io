import {NodeIO} from '@gltf-transform/core';
const io=new NodeIO();const doc=await io.read('/home/claude/bf109src/raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const walk=(n,M)=>{const W=mul(M,n.getMatrix());const m=n.getMesh();if(m){for(const p of m.listPrimitives()){const A=p.getAttribute('POSITION').getArray();let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
 for(let i=0;i<A.length;i+=3){const x=A[i],y=A[i+1],z=A[i+2];const P=[-(W[2]*x+W[6]*y+W[10]*z+W[14]),W[1]*x+W[5]*y+W[9]*z+W[13],W[0]*x+W[4]*y+W[8]*z+W[12]];for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],P[k]);mx[k]=Math.max(mx[k],P[k]);}}
 const nt=(p.getIndices()?p.getIndices().getCount():A.length/3)/3;console.log(n.getParentNode?'':'',n.getName(),(p.getMaterial()?.getName()||'').replace('DefaultWhite_','').slice(0,22),'tri',nt,'min',mn.map(v=>v.toFixed(1)).join(','),'max',mx.map(v=>v.toFixed(1)).join(','));}}
 n.listChildren().forEach(c=>walk(c,W));};
doc.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
