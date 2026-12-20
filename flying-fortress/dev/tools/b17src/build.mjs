// Bina b17.glb untuk game: hull (hi/lo), kipas (4, pusat hab), gear (turun), roda naik; frame game: x=-Zm, y=Ym, z=Xm/BZ
import {NodeIO,Document} from '@gltf-transform/core';
import {weld,simplify,dedup,prune} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import fs from 'fs';
const BZ=22.66/24.06;
const io=new NodeIO();const src=await io.read('../raw/scene.gltf');
const mul=(a,b)=>{const r=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[j*4+i]+=a[k*4+i]*b[j*4+k];return r;};
const DROP=new Set([3,4,5,6,7,8,9,10,11,12,13,17,18,19,20,21,22,23,24,25,26,27,28,29,30,34,35,36,37,38,39,40,48,49,50].map(n=>'Object_'+n));
const bins={};const add=(k,mat,tri)=>{(bins[k]=bins[k]||{});(bins[k][mat]=bins[k][mat]||[]).push(tri);};
const tr=(W,x,y,z)=>{const X=W[0]*x+W[4]*y+W[8]*z+W[12],Y=W[1]*x+W[5]*y+W[9]*z+W[13],Z=W[2]*x+W[6]*y+W[10]*z+W[14];return[-Z,Y,X/BZ];};
const trn=(W,x,y,z)=>{const X=W[0]*x+W[4]*y+W[8]*z,Y=W[1]*x+W[5]*y+W[9]*z,Z=W[2]*x+W[6]*y+W[10]*z;let a=-Z,b=Y,c=X*BZ;const l=Math.hypot(a,b,c)||1;return[a/l,b/l,c/l];}; // normal: skala z songsang
const matName=m=>{const n=m?.getName()||'';if(/texture/.test(n))return'tex';if(/engine/.test(n))return'eng';if(/interior/.test(n))return'int';if(/transparent/.test(n))return'glass';if(/guns/.test(n))return'gun';return'white';};
const GUN={},GPV={},HS={},GUNR=[];
// pivot senapang (koordinat mentah m): top, ball, waist L/R, tail, chin, cheek L
const GPR=[[0,1.42,-6.02],[0,-1.58,-.16],[-.80,.08,2.36],[.80,.08,2.36],[0,-.08,10.82],[0,-1.40,-10.08],[-.86,-.25,-9.18]];const HSC=[[0,1.45,-6.0],[0,-1.6,-.16]];
const props=[[],[],[],[]],propC=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
const walk=(n,M)=>{const W=mul(M,n.getMatrix());const m=n.getMesh();const name=n.getName();
  if(m&&!DROP.has(name))for(const p of m.listPrimitives()){const A=p.getAttribute('POSITION').getArray(),N=p.getAttribute('NORMAL')?.getArray(),U=p.getAttribute('TEXCOORD_0')?.getArray(),I=p.getIndices()?p.getIndices().getArray():null;const nv=A.length/3;
    const mk=matName(p.getMaterial());
    // komponen bersambung (untuk asingkan kipas & gear)
    const par=new Int32Array(nv).map((_,i)=>i);const f=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i];}return i;};const u=(a,b)=>{a=f(a);b=f(b);if(a!==b)par[a]=b;};
    const H=new Map();for(let i=0;i<nv;i++){const k=Math.round(A[i*3]*500)+','+Math.round(A[i*3+1]*500)+','+Math.round(A[i*3+2]*500);if(H.has(k))u(i,H.get(k));else H.set(k,i);}
    const nt=I?I.length/3:nv/3,vi=t=>I?[I[t*3],I[t*3+1],I[t*3+2]]:[t*3,t*3+1,t*3+2];
    for(let t=0;t<nt;t++){const [a,b,c]=vi(t);u(a,b);u(b,c);}
    const C=new Map();for(let t=0;t<nt;t++){const r=f(vi(t)[0]);let c=C.get(r);if(!c){c={tris:[],mn:[1e9,1e9,1e9],mx:[-1e9,-1e9,-1e9]};C.set(r,c);}c.tris.push(t);for(const v of vi(t))for(let k=0;k<3;k++){const w=tr(W,A[v*3],A[v*3+1],A[v*3+2])[k];c.mn[k]=Math.min(c.mn[k],w);c.mx[k]=Math.max(c.mx[k],w);}}
    for(const c of C.values()){
      const sz=[0,1,2].map(k=>c.mx[k]-c.mn[k]),ctr=[0,1,2].map(k=>(c.mx[k]+c.mn[k])/2);
      let cat='hull';
      // bilah kipas: Object_44, ~153 tri, di depan enjin
      if(name==='Object_44'&&c.tris.length===153)cat='prop';
      // roda utama & roda ekor; tupang gear
      else if((name==='Object_44'||name==='Object_45')&&c.tris.length===1600&&ctr[1]<-1.5)cat='wheel';
      else if(name==='Object_45'&&c.tris.length===1600)cat='twheel';
      else if(name==='Object_41'&&(c.tris.length===128||c.tris.length===96)&&ctr[1]<-.9)cat='strut';
      else if((name==='Object_43'||name==='Object_44')&&c.tris.length===96&&ctr[1]<-1.5)cat='strut';
      const cr=[ctr[0],ctr[1],ctr[2]*BZ],dd=(q)=>Math.hypot(cr[0]-q[0],cr[1]-q[1],cr[2]-q[2]);
      if(mk!=='gun'&&Math.max(...sz.slice(0,2),sz[2]*BZ)<1.25){
        let hk=-1;
        if(name==='Object_41'&&c.tris.length===972)hk=0;else if(name==='Object_51'&&dd(HSC[0])<.62&&cr[1]>1.2)hk=0;
        else if(name==='Object_42'&&c.tris.length===1192)hk=1;else if(name==='Object_51'&&dd(HSC[1])<.8)hk=1;
        else if(name==='Object_41'&&c.tris.length===370&&cr[2]<-9.5)hk=5;
        if(hk>=0){c.tris.forEach(t=>{(HS[hk]=HS[hk]||{});(HS[hk][mk]=HS[hk][mk]||[]).push(vi(t).map(v=>({p:tr(W,A[v*3],A[v*3+1],A[v*3+2]),n:N?trn(W,N[v*3],N[v*3+1],N[v*3+2]):[0,1,0],u:U?[U[v*2],U[v*2+1]]:[0,0]})));});continue;}
      }
      if(mk==='gun'){const NP=GPR.concat([[.86,-.25,-9.18]]).map(q=>[q[0],q[1],q[2]/BZ]);
        let bi=0,bd=1e9;NP.forEach((p,i)=>{const d=Math.hypot(ctr[0]-p[0],ctr[1]-p[1],(ctr[2]-p[2])*BZ);if(d<bd){bd=d;bi=i;}});
        if(bi===7||(bi===6&&ctr[0]>0)){c.tris.forEach(t=>GUNR.push(vi(t).map(v=>({p:tr(W,A[v*3],A[v*3+1],A[v*3+2]),n:N?trn(W,N[v*3],N[v*3+1],N[v*3+2]):[0,1,0],u:U?[U[v*2],U[v*2+1]]:[0,0]}))));continue;}  /* pipi kanan: statik, dipusing ke arah rehat simetri */
        c.tris.forEach(t=>{(GUN[bi]=GUN[bi]||[]).push(vi(t).map(v=>({p:tr(W,A[v*3],A[v*3+1],A[v*3+2]),n:N?trn(W,N[v*3],N[v*3+1],N[v*3+2]):[0,1,0],u:U?[U[v*2],U[v*2+1]]:[0,0]})));});GPV[bi]=NP[bi];continue;}
      const tri=t=>vi(t).map(v=>({p:tr(W,A[v*3],A[v*3+1],A[v*3+2]),n:N?trn(W,N[v*3],N[v*3+1],N[v*3+2]):[0,1,0],u:U?[U[v*2],U[v*2+1]]:[0,0]}));
      if(cat==='prop'){const e=[-6.5,-3.02,3.02,6.5].reduce((b,x,i)=>Math.abs(ctr[0]-x)<Math.abs(ctr[0]-[-6.5,-3.02,3.02,6.5][b])?i:b,0);c.tris.forEach(t=>props[e].push({mat:mk,t:tri(t)}));propC[e]=propC[e].map((v,k)=>k<3?v+ctr[k]:v+1);continue;}
      c.tris.forEach(t=>{const T=tri(t);add(cat,mk,T);if(cat==='wheel')add('wheelup',mk,T.map(v=>({p:[v.p[0],v.p[1]+1.34,v.p[2]],n:v.n,u:v.u})));});
    }}
  n.listChildren().forEach(c=>walk(c,W));};
src.getRoot().listScenes()[0].listChildren().forEach(n=>walk(n,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
const hubs=propC.map(c=>[c[0]/c[3],c[1]/c[3],c[2]/c[3]]);
console.log('hubs',JSON.stringify(hubs.map(h=>h.map(v=>+v.toFixed(3)))));
// ---- tulis dokumen baru
const doc=new Document();const buf=doc.createBuffer();const sc=doc.createScene();
const texOf={};const srcTex={tex:'DefaultWhite_texture.png_baseColor.png',eng:'DefaultWhite_engine.png_baseColor.png',int:'DefaultWhite_interior.png_baseColor.png',gun:'DefaultWhite_guns.png_baseColor.png'};
const MATS={};const getMat=k=>{if(MATS[k])return MATS[k];const m=doc.createMaterial(k).setRoughnessFactor(.6).setMetallicFactor(0);
  if(srcTex[k]){const t=doc.createTexture(k).setImage(fs.readFileSync('../raw/textures/'+srcTex[k])).setMimeType('image/png');m.setBaseColorTexture(t);}
  if(k==='glass'){m.setBaseColorFactor([.12,.16,.18,.35]).setAlphaMode('BLEND');}
  if(k==='white')m.setBaseColorFactor([.75,.75,.73,1]);
  return MATS[k]=m;};
const mkMesh=(name,byMat,pos)=>{const mesh=doc.createMesh(name);
  for(const [mk,tris] of Object.entries(byMat)){const n=tris.length*3;const P=new Float32Array(n*3),Nn=new Float32Array(n*3),UV=new Float32Array(n*2);let o=0;
    for(const T of tris)for(const v of T){P.set(v.p,o*3);Nn.set(v.n,o*3);UV.set(v.u,o*2);o++;}
    const prim=doc.createPrimitive().setAttribute('POSITION',doc.createAccessor().setType('VEC3').setArray(P).setBuffer(buf)).setAttribute('NORMAL',doc.createAccessor().setType('VEC3').setArray(Nn).setBuffer(buf)).setAttribute('TEXCOORD_0',doc.createAccessor().setType('VEC2').setArray(UV).setBuffer(buf)).setMaterial(getMat(mk));
    mesh.addPrimitive(prim);}
  const node=doc.createNode(name).setMesh(mesh);if(pos)node.setTranslation(pos);sc.addChild(node);return node;};
mkMesh('gear',Object.assign({},...['wheel','twheel','strut'].map(k=>bins[k]||{}).map(o=>o),{}));
// gabung bins gear dengan betul
{const g={};for(const k of ['wheel','twheel','strut'])for(const [m,t] of Object.entries(bins[k]||{}))(g[m]=g[m]||[]).push(...t);doc.getRoot().listNodes().find(n=>n.getName()==='gear').dispose();mkMesh('gear',g);}
mkMesh('wheelup',bins.wheelup);
const _hullLater=1;
const mkXf=(T,pv)=>{let m=[0,0,0],n=0;T.forEach(tr=>tr.forEach(v=>{m[0]+=v.p[0]-pv[0];m[1]+=v.p[1]-pv[1];m[2]+=(v.p[2]-pv[2])*BZ;n++;}));
  let d=m.map(x=>x/n);const l=Math.hypot(...d);d=d.map(x=>x/l);
  const fl=d[2]>0;if(fl)d=[-d[0],d[1],-d[2]];   // senapang menghala ke belakang: pusing 180° pada y dahulu
  const t=[0,0,-1],ax=[d[1]*t[2]-d[2]*t[1],d[2]*t[0]-d[0]*t[2],d[0]*t[1]-d[1]*t[0]],s=Math.hypot(...ax),c=d[0]*t[0]+d[1]*t[1]+d[2]*t[2];
  const rot=v=>{if(s<1e-6)return c>0?v:[-v[0],v[1],-v[2]];const k2=ax.map(x=>x/s),an=Math.atan2(s,c),cs=Math.cos(an),sn=Math.sin(an),dt=k2[0]*v[0]+k2[1]*v[1]+k2[2]*v[2];
    const cr=[k2[1]*v[2]-k2[2]*v[1],k2[2]*v[0]-k2[0]*v[2],k2[0]*v[1]-k2[1]*v[0]];return [0,1,2].map(i=>v[i]*cs+cr[i]*sn+k2[i]*dt*(1-cs));};
  const R2=v=>rot(fl?[-v[0],v[1],-v[2]]:v);
  const xf=tri=>tri.map(v=>{const r=R2([v.p[0]-pv[0],v.p[1]-pv[1],(v.p[2]-pv[2])*BZ]);return{p:[r[0],r[1],r[2]/BZ],n:R2(v.n),u:v.u};});
  return xf;};
for(const k in GUN){const pv=GPV[k],T=GUN[k],xf=mkXf(T,pv);
  mkMesh('gun'+k,{gun:T.map(xf)},pv);
  if(HS[k]){const h={};for(const mt in HS[k])h[mt]=HS[k][mt].map(xf);mkMesh('hs'+k,h,pv);}}
if(GUNR.length){const pv=[.86,-.25,-9.18/BZ],xf=mkXf(GUNR,pv);let d=[1,-.1,-1];const l=Math.hypot(...d);d=d.map(x=>x/l);
  // putar (0,0,-1) ke d: yaw + pitch
  const yaw=Math.atan2(-d[0],-d[2]),pit=Math.asin(d[1]);const rt=v=>{let [x,y,z]=v;const y2=y*Math.cos(pit)-z*Math.sin(pit),z2=y*Math.sin(pit)+z*Math.cos(pit);y=y2;z=z2;const x3=x*Math.cos(yaw)+z*Math.sin(yaw),z3=-x*Math.sin(yaw)+z*Math.cos(yaw);return[x3,y,z3];};
  GUNR.map(xf).forEach(tri=>add('hull','gun',tri.map(v=>{const r=rt([v.p[0],v.p[1],v.p[2]*BZ]);return{p:[r[0]+pv[0],r[1]+pv[1],r[2]/BZ+pv[2]],n:rt(v.n),u:v.u};})));}
mkMesh('hull',bins.hull);
props.forEach((L,i)=>{const h=hubs[i],g={};L.forEach(x=>{(g[x.mat]=g[x.mat]||[]).push(x.t.map(v=>({p:[v.p[0]-h[0],v.p[1]-h[1],v.p[2]-h[2]],n:v.n,u:v.u})));});mkMesh('prop'+i,g,h);});
await doc.transform(weld({tolerance:0.0001}),dedup(),prune());
// LOD rendah untuk kapal jauh
await MeshoptSimplifier.ready;
const lo=doc.clone();
await lo.transform(simplify({simplifier:MeshoptSimplifier,ratio:.12,error:.004,lockBorder:false}));
const count=d=>d.getRoot().listMeshes().map(m=>m.getName()+':'+m.listPrimitives().reduce((a,p)=>a+(p.getIndices()?p.getIndices().getCount():p.getAttribute('POSITION').getCount())/3,0)).join(' ');
console.log('hi',count(doc));console.log('lo',count(lo));
// letak hull_lo ke dalam doc utama
{const lh=lo.getRoot().listMeshes().find(m=>m.getName()==='hull');const mesh=doc.createMesh('hull_lo');
 for(const p of lh.listPrimitives()){const np=doc.createPrimitive();for(const s of p.listSemantics()){const a=p.getAttribute(s);np.setAttribute(s,doc.createAccessor().setType(a.getType()).setArray(a.getArray().slice()).setBuffer(buf));}
   np.setIndices(doc.createAccessor().setType('SCALAR').setArray(p.getIndices().getArray().slice()).setBuffer(buf));const mn=p.getMaterial().getName();np.setMaterial(doc.getRoot().listMaterials().find(m=>m.getName()===mn));mesh.addPrimitive(np);}
 sc.addChild(doc.createNode('hull_lo').setMesh(mesh));}
await doc.transform(prune());
await io.write('/home/claude/b17src/b17.glb',doc);
console.log('size',fs.statSync('/home/claude/b17src/b17.glb').size);
