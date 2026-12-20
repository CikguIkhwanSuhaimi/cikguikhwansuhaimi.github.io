import {NodeIO} from '@gltf-transform/core';
import {getBounds} from '@gltf-transform/core';
const io=new NodeIO();const doc=await io.read('../raw/scene.gltf');
const root=doc.getRoot();const sc=root.listScenes()[0];
console.log('scene bounds',JSON.stringify(getBounds(sc)));
const walk=(n,d)=>{const m=n.getMesh();let s='';if(m){const b=getBounds(n);const t=m.listPrimitives().reduce((a,p)=>a+(p.getIndices()?p.getIndices().getCount():p.getAttribute('POSITION').getCount())/3,0);
  const mat=m.listPrimitives().map(p=>p.getMaterial()?.getName()).join(',');s=` tris=${t} mat=${mat} min=${b.min.map(v=>v.toFixed(1))} max=${b.max.map(v=>v.toFixed(1))}`;}
  console.log(' '.repeat(d)+n.getName()+' t='+n.getTranslation().map(v=>v.toFixed(2))+' r='+n.getRotation().map(v=>v.toFixed(2))+' s='+n.getScale().map(v=>v.toFixed(2))+s);n.listChildren().forEach(c=>walk(c,d+1));};
sc.listChildren().forEach(n=>walk(n,0));
