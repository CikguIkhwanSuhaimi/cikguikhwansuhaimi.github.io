import {NodeIO} from '@gltf-transform/core';
const doc=await new NodeIO().read('/home/claude/b17src/b17.glb');
const n=doc.getRoot().listNodes().find(n=>n.getName()==='gear');let pts=[];for(const p of n.getMesh().listPrimitives()){const A=p.getAttribute('POSITION').getArray();for(let i=0;i<A.length;i+=3)pts.push([A[i],A[i+1],A[i+2]]);}
const main=pts.filter(p=>p[2]<-3),tail=pts.filter(p=>p[2]>5);
const mn=(L,k)=>Math.min(...L.map(p=>p[k])),mx=(L,k)=>Math.max(...L.map(p=>p[k]));
const BZ=22.66/24.06;
console.log('main y',mn(main,1),'z',mn(main,2)*BZ,mx(main,2)*BZ,'tail y',mn(tail,1),'z',mn(tail,2)*BZ,mx(tail,2)*BZ, 'n',main.length,tail.length);
