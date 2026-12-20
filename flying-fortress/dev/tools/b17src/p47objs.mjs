import {NodeIO} from '@gltf-transform/core';import {KHRONOS_EXTENSIONS} from '@gltf-transform/extensions';
const io=new NodeIO().registerExtensions(KHRONOS_EXTENSIONS);const doc=await io.read('/home/claude/p47src/raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const walk=(n,M,path)=>{const W=mul(M,n.getMatrix());const m=n.getMesh();const pth=path+'/'+n.getName();
 if(m)for(const p of m.listPrimitives()){const A=p.getAttribute('POSITION').getArray();let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  for(let i=0;i<A.length;i+=3){const x=A[i],y=A[i+1],z=A[i+2];const P=[W[0]*x+W[4]*y+W[8]*z+W[12],W[1]*x+W[5]*y+W[9]*z+W[13],W[2]*x+W[6]*y+W[10]*z+W[14]];for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],P[k]);mx[k]=Math.max(mx[k],P[k]);}}
  const mt=p.getMaterial();const tx=mt.getBaseColorTexture();const sg=mt.getExtension('KHR_materials_pbrSpecularGlossiness');
  console.log(pth.split('/').slice(-3).join('/'),mt.getName(),'tex',tx?tx.getURI():(sg&&sg.getDiffuseTexture()?'SG:'+sg.getDiffuseTexture().getURI():'-'),'col',mt.getBaseColorFactor().map(v=>v.toFixed(2)).join(','),'a',mt.getAlphaMode(),'tri',(p.getIndices()?p.getIndices().getCount():A.length/3)/3|0,'min',mn.map(v=>v.toFixed(2)).join(','),'max',mx.map(v=>v.toFixed(2)).join(','));}
 n.listChildren().forEach(c=>walk(c,W,pth));};
doc.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],''));
