import {NodeIO} from '@gltf-transform/core';
const doc=await new NodeIO().read('/home/claude/b17src/b17.glb');
for(const n of doc.getRoot().listNodes()){if(!/^gun|^hs/.test(n.getName()))continue;const A=n.getMesh().listPrimitives()[0].getAttribute('POSITION').getArray();let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
for(let i=0;i<A.length;i+=3)for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],A[i+k]);mx[k]=Math.max(mx[k],A[i+k]);}
console.log(n.getName(),n.getTranslation().map(v=>v.toFixed(2)).join(','),'min',mn.map(v=>v.toFixed(2)).join(','),'max',mx.map(v=>v.toFixed(2)).join(','));}
