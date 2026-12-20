// eksport b17.glb -> b17geo.json (geometri base64) + PNG tekstur berasingan (tanpa data:/blob: URL)
import {NodeIO} from '@gltf-transform/core';import fs from 'fs';
const io=new NodeIO();const doc=await io.read('/home/claude/kubu/b17.glb');
const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const out={meshes:{},mats:{}};
for(const m of doc.getRoot().listMaterials()){const t=m.getBaseColorTexture();const o={c:m.getBaseColorFactor(),blend:m.getAlphaMode()==='BLEND'};
  if(t){const f='b17_'+m.getName()+'.png';fs.writeFileSync('/home/claude/kubu/'+f,Buffer.from(t.getImage()));o.tex=f;}out.mats[m.getName()]=o;}
for(const n of doc.getRoot().listNodes()){const me=n.getMesh();if(!me)continue;
  out.meshes[n.getName()]={t:n.getTranslation(),prims:me.listPrimitives().map(p=>({mat:p.getMaterial().getName(),pos:b64(p.getAttribute('POSITION').getArray()),nrm:b64(p.getAttribute('NORMAL').getArray()),uv:p.getAttribute('TEXCOORD_0')?b64(p.getAttribute('TEXCOORD_0').getArray()):null,idx:b64(Uint32Array.from(p.getIndices().getArray()))}))};}
fs.writeFileSync('/home/claude/kubu/b17geo.json',JSON.stringify(out));
console.log(fs.statSync('/home/claude/kubu/b17geo.json').size,Object.keys(out.mats).map(k=>k+':'+(out.mats[k].tex||'-')).join(' '));
