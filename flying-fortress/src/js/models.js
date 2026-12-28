const HE={on:false,hubs:[],props:[]};const GLB={on:false,mats:{},hull:null,lo:null,gear:null,wup:null,props:[],hubs:[]};const B17S=[];const P51={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3()},BF109={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3()},P47={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3()};   /* model GLB + semua kumpulan B-17 */
const P38={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3()},A6M={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3(),nopilot:1},KI43={on:false,hi:null,lo:null,prop:null,mats:null,pmats:null,hub:new THREE.Vector3()};
/* ---------- model: geometri digabung, warna kamuflaj ---------- */
const COL={gl2:[.17,.23,.26],olive:[.33,.36,.23],grey:[.68,.71,.72],dark:[.16,.18,.15],glass:[.15,.21,.24],metal:[.38,.4,.38],blue:[.1,.18,.48],white:[.95,.95,.95],yel:[.85,.7,.2],red:[.75,.12,.1],gtop:[.36,.42,.38],gbot:[.65,.72,.76],stop:[.72,.75,.77],sbot:[.82,.84,.86]};
function mergeGeos(items){
  const gs=items.map(it=>it.g.index?it.g.toNonIndexed():it.g);let n=0;gs.forEach(g=>n+=g.attributes.position.count);
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3);let o=0;
  items.forEach((it,k)=>{
    const g=gs[k],p=g.attributes.position.array,nr=g.attributes.normal.array,cnt=g.attributes.position.count;
    pos.set(p,o*3);nor.set(nr,o*3);
    for(let i=0;i<cnt;i++){
      let c=it.c;
      if(it.camo){const t=clamp(nr[i*3+1]*1.6+0.55,0,1);c=[it.top[0]*t+it.bot[0]*(1-t),it.top[1]*t+it.bot[1]*(1-t),it.top[2]*t+it.bot[2]*(1-t)];}
      col[(o+i)*3]=c[0];col[(o+i)*3+1]=c[1];col[(o+i)*3+2]=c[2];
    }
    o+=cnt;
  });
  const out=new THREE.BufferGeometry();
  out.setAttribute('position',new THREE.BufferAttribute(pos,3));out.setAttribute('normal',new THREE.BufferAttribute(nor,3));out.setAttribute('color',new THREE.BufferAttribute(col,3));
  return out;
}
function starShape(R,r){const s=new THREE.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,rad=i%2?r:R;const x=Math.cos(a)*rad,y=Math.sin(a)*rad;if(i)s.lineTo(x,y);else s.moveTo(x,y);}s.closePath();return s;}
const FOIL=s=>(0.2969*Math.sqrt(s)-0.1260*s-0.3516*s*s+0.2843*s*s*s-0.1015*s*s*s*s)/0.1781;
function loftRings(rings){
  const M=rings[0].length,pos=[],idx=[];
  rings.forEach(r=>r.forEach(p=>pos.push(p[0],p[1],p[2])));
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M,c=(i+1)*M+j,d=(i+1)*M+(j+1)%M;idx.push(a,b,c,b,d,c);}
  [0,rings.length-1].forEach((ri,k)=>{const cx=[0,0,0];rings[ri].forEach(p=>{cx[0]+=p[0]/M;cx[1]+=p[1]/M;cx[2]+=p[2]/M;});const ci=pos.length/3;pos.push(cx[0],cx[1],cx[2]);for(let j=0;j<M;j++){const a=ri*M+j,b=ri*M+(j+1)%M;if(k===0)idx.push(ci,a,b);else idx.push(ci,b,a);}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
const AFN=12,AFS_=Array.from({length:AFN+1},(_,i)=>(1-Math.cos(Math.PI*i/AFN))/2);
function wingRing(x,zl,zt,yc,th){const r=[];AFS_.forEach(s=>r.push([x,yc+.5*th*FOIL(s),zl+(zt-zl)*s]));for(let i=AFN-1;i>=1;i--){const s=AFS_[i];r.push([x,yc-.5*th*FOIL(s),zl+(zt-zl)*s]);}return zt<zl?r.reverse():r;}
function finRing(y,zl,zt,th){const r=[];AFS_.forEach(s=>r.push([.5*th*FOIL(s),y,zl+(zt-zl)*s]));for(let i=AFN-1;i>=1;i--){const s=AFS_[i];r.push([-.5*th*FOIL(s),y,zl+(zt-zl)*s]);}return zt<zl?r.reverse():r;}
function smoothProf(pts,n){return new THREE.SplineCurve(pts.map(a=>new THREE.Vector2(a[0],a[1]))).getPoints(n).map(v=>new THREE.Vector2(Math.max(.02,v.x),v.y));}
const FSX=.62,FSY=.68; // skala badan sebenar: ~2.1 m lebar x 2.5 m tinggi
const ENGX=[-7.7,-3.4,3.4,7.7],BZ=22.66/24.06;
function buildB17(){
  const it=[];const camo={camo:true,top:COL.olive,bot:COL.grey};let SQ=true;
  const add=(g,spec)=>{if(SQ)g.scale(FSX,FSY,1);it.push(Object.assign({g},spec));};
  const prof=[[0.06,-10.3],[0.7,-9.8],[1.25,-8.8],[1.62,-7.4],[1.76,-5.4],[1.8,-2],[1.8,3],[1.62,5.6],[1.25,8],[0.85,10.2],[0.5,11.8],[0.22,12.7]].map(a=>new THREE.Vector2(a[0],a[1]));
  {const lg=new THREE.LatheGeometry(smoothProf([[0.06,-10.3],[0.7,-9.8],[1.25,-8.8],[1.62,-7.4],[1.76,-5.4],[1.8,-2],[1.8,3],[1.62,5.6],[1.3,8],[.95,10.2],[.62,11.8],[.3,12.9]],70),28).rotateX(Math.PI/2).scale(.95,1,1);
  const pa=lg.attributes.position;for(let i=0;i<pa.count;i++){const z=pa.getZ(i);if(z>3){const t=Math.min(1,(z-3)/9.9);pa.setY(i,pa.getY(i)*(1+.28*t)+.5*t*t);}}
  lg.computeVertexNormals();add(lg,camo);}
  add(new THREE.SphereGeometry(1.58,14,10).scale(.95,.95,1.7).translate(0,0,-8.4),{c:COL.gl2});
  add(new THREE.SphereGeometry(1.0,12,8).scale(1,.75,1.6).translate(0,1.45,-5.4),{c:COL.gl2});
  add(new THREE.CylinderGeometry(.015,.015,1.1,5).rotateX(Math.PI/2).translate(.85,1.3,-9.6),{c:COL.dark});
  [-10.0,-9.2,-8.4,-7.6,-6.8].forEach(z=>{const r=1.58*Math.sqrt(Math.max(.05,1-Math.pow((z+8.4)/(1.58*1.7),2)));add(new THREE.TorusGeometry(r*.97,.05,5,18).scale(.95,.95,1).translate(0,0,z),{c:COL.olive});});
  [[0,1],[1.1,.7],[-1.1,.7],[1.3,-.2],[-1.3,-.2]].forEach(([x,y])=>add(new THREE.BoxGeometry(.06,.06,3.6).translate(x*.95,y*.95,-8.8),{c:COL.olive}));
  [-6.5,-5.6,-4.8].forEach(z=>add(new THREE.TorusGeometry(.78,.05,5,14).scale(1,.75,1).translate(0,1.45,z),{c:COL.olive}));
  [-.45,.45].forEach(x=>add(new THREE.BoxGeometry(.05,.62,.05).translate(x,1.85,-6.7),{c:COL.olive}));
  add(new THREE.BoxGeometry(.05,.05,2.3).translate(0,2.12,-5.8),{c:COL.olive});
  add(new THREE.CylinderGeometry(0.85,0.85,0.3,10).translate(0,1.75,-3.4),{c:COL.dark});
  add(new THREE.SphereGeometry(0.8,10,8).translate(0,1.95,-3.4),{c:COL.glass});
  [0,Math.PI/2].forEach(a=>add(new THREE.TorusGeometry(.8,.03,5,14).rotateY(a).translate(0,1.95,-3.4),{c:COL.olive}));
  add(new THREE.TorusGeometry(.8,.03,5,14).rotateX(Math.PI/2).translate(0,2.2,-3.4),{c:COL.olive});
  add(new THREE.SphereGeometry(0.85,10,8).translate(0,-1.7,0.2),{c:COL.metal});
  add(new THREE.SphereGeometry(0.72,12,9).scale(1,.85,1.3).translate(0,-1.5,-8.4),{c:COL.metal});add(new THREE.TorusGeometry(.7,.04,5,16).rotateX(Math.PI/2).translate(0,-1.2,-8.4),{c:COL.olive});
  add(new THREE.SphereGeometry(0.42,8,6).scale(.8,.8,1.3).translate(0,.7,12.5),{c:COL.glass});
  add(new THREE.TorusGeometry(.38,.03,5,12).translate(0,.7,12.3),{c:COL.olive});add(new THREE.BoxGeometry(.03,.8,.03).translate(0,.7,13.0),{c:COL.olive});
  [-1,1].forEach(s=>{
    /* pelat pinggang dibuang: kamera kini di dalam badan */
    add(new THREE.BoxGeometry(.05,.4,1.1).rotateZ(-s*.55).translate(s*1.36,.95,-5.6),{c:COL.dark});
    {const zz=s<0?3.0:4.4;
     add(new THREE.SphereGeometry(.42,12,8,0,6.283,0,1.5708).scale(1,1.45,1.15).rotateZ(-s*Math.PI/2).translate(s*1.64,.35,zz),{c:COL.glass});
     add(new THREE.TorusGeometry(.44,.012,5,16).scale(1,1.15,1).rotateY(Math.PI/2).translate(s*1.68,.35,zz),{c:COL.olive});
     add(new THREE.CylinderGeometry(.025,.025,.6,5).rotateX(Math.PI/2).translate(s*2.1,.3,zz-.5),{c:COL.dark});}
    add(new THREE.SphereGeometry(.32,10,7,0,6.283,0,1.5708).scale(1,1.4,1.2).rotateZ(-s*Math.PI/2).translate(s*1.38,.1,-7.4),{c:COL.glass});
    add(new THREE.TorusGeometry(.34,.012,5,14).rotateY(Math.PI/2).translate(s*1.42,.1,-7.4),{c:COL.olive});
    add(new THREE.CylinderGeometry(.022,.022,.7,5).rotateX(Math.PI/2).translate(s*1.9,.08,-7.75),{c:COL.dark});
    add(new THREE.CircleGeometry(.85,20).rotateY(s*Math.PI/2).scale(1,1,FSY).translate(s*1.52,.12,6.3),{c:COL.blue});
    add(new THREE.ShapeGeometry(starShape(.62,.25)).rotateY(s*Math.PI/2).scale(1,1,FSY).translate(s*1.54,.12,6.3),{c:COL.white});
  });
  SQ=false;
  const wst=a=>{const u=clamp((a-1.8)/13.7,0,1);return{zl:-2.3+1.1*u,zt:2.3-.9*u,th:.66-.38*u,yc:-.95+.034*Math.max(0,a-1.8)};};
  const xsW=[-15.5,-14.6,-13.2,-11.6,-10,-8.4,-6.8,-5.3,-3.8,-2.4,-1.2,0,1.2,2.4,3.8,5.3,6.8,8.4,10,11.6,13.2,14.6,15.5];
  add(loftRings(xsW.map(x=>{const q=wst(Math.abs(x));return wingRing(x,q.zl,q.zt,q.yc,q.th);})),camo);
  const xsT=[-6.25,-5.2,-4,-2.8,-1.6,-.6,0,.6,1.6,2.8,4,5.2,6.25];
  add(loftRings(xsT.map(x=>{const u=Math.abs(x)/6.25;return wingRing(x,8.6+1.5*u,12.5-.9*u,.62,.46-.3*u);})),camo);
  const ysF=[.5,1.2,2,3,4,4.8,5.4,5.85,6.1];
  add(loftRings(ysF.map(y=>{const v=(y-.5)/5.6;let zl=7.5+3.1*v,zt=12.6+.3*v;if(y>4.8){const q=Math.sqrt(Math.max(.04,1-Math.pow((y-4.8)/1.4,2))),c=(zl+zt)/2,h=(zt-zl)/2*q;zl=c-h;zt=c+h;}return finRing(.5+(y-.5)*.75,zl,zt,.52-.34*v);})),camo);
  ENGX.forEach(x=>{
    const z=Math.abs(x)>5.5?-2.2:-2.8,yn=-0.4;
    add(new THREE.LatheGeometry(smoothProf([[.4,-1.9],[.92,-1.85],[.95,-1.4],[.9,-.6],[.78,.4],[.62,1.4],[.46,2.5],[.22,3.6],[.04,4.1]],30),18).rotateX(Math.PI/2).scale(.8,.8,1).translate(x,yn,z),camo);
    add(new THREE.CylinderGeometry(0.78,0.77,0.45,18).rotateX(Math.PI/2).translate(x,yn,z-1.78),{c:COL.dark});
    add(new THREE.CylinderGeometry(0.8,0.8,0.2,18).rotateX(Math.PI/2).translate(x,yn,z-1.42),{c:[.52,.54,.5]});
    for(let k=0;k<8;k++){const a=k*Math.PI/4;add(new THREE.BoxGeometry(.03,.12,.5).translate(0,.71,0).rotateZ(a).translate(x,yn,z-.95),{c:COL.dark});}
    add(new THREE.BoxGeometry(.5,.32,1.5).translate(x,-1.04,z+0.9),{c:COL.dark});
    add(new THREE.BoxGeometry(.9,.05,.4).translate(x,-1.2,z+2.0),{c:COL.dark});
    for(let k=0;k<4;k++)add(new THREE.CylinderGeometry(.04,.03,.34,5).rotateZ(Math.PI/2).translate(x+(x<0?-.66:.66),yn-.15+k*.11,z-.6),{c:[.24,.2,.17]});
  });
  SQ=true;
  add(new THREE.BoxGeometry(1.0,.06,4.4).translate(0,-1.78,-0.6),{c:COL.dark});
  add(new THREE.CylinderGeometry(0.03,0.03,1.1,5).translate(0,2.2,0.6),{c:COL.dark});
  add(new THREE.CylinderGeometry(0.02,0.02,1.2,5).rotateZ(Math.PI/2).translate(0,2.7,0.6),{c:COL.dark});
  add(new THREE.SphereGeometry(0.5,12,8).scale(1,1.35,1.25).translate(0,1.65,1.6),{c:COL.glass});
  SQ=false;
  const ang=Math.atan(.034),wy=(a,z,top)=>{const q=wst(a),sx=clamp((z-q.zl)/(q.zt-q.zl),0,1);return q.yc+(top?1:-1)*.5*q.th*FOIL(sx);};
  [-1,1].forEach(sx=>{
    [[5.4,5.2,.38,1.3],[12.2,4.4,.3,1.05]].forEach(([a,w,d,z])=>add(new THREE.BoxGeometry(w,.02,d).rotateZ(sx*ang).translate(sx*a,wy(a,z,true)+.012,z),{c:COL.dark}));
    [[1,1],[-1,-1]].forEach(([nv])=>{
      const top=nv>0,y=wy(11.6,.1,top)+nv*.014;
      add(new THREE.CircleGeometry(1.0,22).rotateX(nv*-Math.PI/2).rotateZ(sx*ang).translate(sx*11.6,y,0.1),{c:COL.blue});
      add(new THREE.ShapeGeometry(starShape(.7,.28)).rotateX(nv*-Math.PI/2).rotateZ(sx*ang).translate(sx*11.6,y+nv*.004,0.1),{c:COL.white});
    });
    const tq=wst(15.5);add(new THREE.SphereGeometry(.13,6,5).translate(sx*15.55,tq.yc,0),{c:sx<0?[.9,.1,.08]:[.1,.8,.2]});
  });
  return mergeGeos(it);
}
const B17GEOS={od:buildB17(),nmf:(()=>{const o=COL.olive,g=COL.grey;COL.olive=[.66,.68,.71];COL.grey=[.6,.62,.65];const r=buildB17();COL.olive=o;COL.grey=g;return r;})()};
const B17GEO=B17GEOS.od;
const B17MAT=new THREE.MeshPhongMaterial({vertexColors:true,shininess:24,specular:0x2c2c2c});
const NEARU={value:0},NEARB={value:0};
const B17OWN=new THREE.MeshPhongMaterial({vertexColors:true,shininess:24,specular:0x2c2c2c,side:THREE.DoubleSide});
B17OWN.onBeforeCompile=sh=>{sh.uniforms.uNear=NEARU;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.0)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform float uNear;').replace('void main() {','void main() {\nif(uNear>0.0&&distance(vWP,cameraPosition)<uNear)discard;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=(gl_FrontFacing?1.0:-1.0);');};
/* cakera kipas berputar. yl = hujung kuning (USAAF/RAF; Luftwaffe tiada), n = bilangan bilah. Dua peta: 'live' = kabur sekata, 'photo' = bilah tersapu ~1/250 s macam gambar sebenar */
const DISCS=[];
function mkDisc(yl,n){const tex=ph=>{const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),I=x.createImageData(N,N),D=I.data,ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v);};
    for(let y=0;y<N;y++)for(let q=0;q<N;q++){const X=(q+.5)/N*2-1,Y=(y+.5)/N*2-1,r=Math.hypot(X,Y),k=(y*N+q)*4;let a=0;const tip=yl?ss(.925,.94,r):0;
      if(r<1){const ed=ss(.1,.2,r)*(1-ss(.975,.998,r));if(ph){const st=Math.PI*2/n;let t=((Math.atan2(Y,X)%st)+st)%st;t=Math.abs(t-st/2);const hw=.24+.05/Math.max(.2,r);a=(.05+.66*(1-ss(hw*.35,hw,t)))*ed;}else a=(.40-.20*r)*ed*(tip?.8:1);}
      D[k]=34+tip*170;D[k+1]=36+tip*134;D[k+2]=32+tip*14;D[k+3]=a*255;}
    x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;};
  const m=new THREE.MeshBasicMaterial({transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false});m.isDisc=true;m.userData.mk=tex;m.userData.live=m.map=tex(false);DISCS.push(m);return m;}
function discPhoto(on){DISCS.forEach(m=>{if(on&&!m.userData.ph)m.userData.ph=m.userData.mk(true);m.map=on?m.userData.ph:m.userData.live;});}
const propDisc=new THREE.CircleGeometry(1.77,40),propDiscMat=mkDisc(true,3),propDisc4=mkDisc(true,4),propDiscDE=mkDisc(false,3);
/* spinner/hab dipisah dari bilah supaya kekal nampak bila bilah kabur */
function hubSplit(geo,R){if(geo.userData.hub)return geo.userData.hub;const P=geo.attributes.position,I=geo.index,G=geo.groups.length?geo.groups:[{start:0,count:I.count,materialIndex:0}],mk=()=>{const g=new THREE.BufferGeometry();for(const a in geo.attributes)g.setAttribute(a,geo.attributes[a]);return g;},H=mk(),B=mk(),hi=[],bi=[];
  const rr=v=>P.getX(v)*P.getX(v)+P.getY(v)*P.getY(v);
  for(const g of G){const h0=hi.length,b0=bi.length;for(let i=g.start;i<g.start+g.count;i+=3){const a=I.getX(i),b=I.getX(i+1),c=I.getX(i+2);(Math.max(rr(a),rr(b),rr(c))<R*R?hi:bi).push(a,b,c);}
    H.addGroup(h0,hi.length-h0,g.materialIndex);B.addGroup(b0,bi.length-b0,g.materialIndex);}
  H.setIndex(hi);B.setIndex(bi);[H,B].forEach(g=>g.computeBoundingSphere());return geo.userData.hub={hub:H,blade:B};}
const bsh=new THREE.Shape();bsh.moveTo(-.12,.22);bsh.lineTo(.12,.22);bsh.quadraticCurveTo(.15,1.1,.065,1.76);bsh.lineTo(-.065,1.76);bsh.quadraticCurveTo(-.12,1.1,-.12,.22);
const propBlades=mergeGeos([0,1,2].map(k=>({g:new THREE.ExtrudeGeometry(bsh,{depth:.04,bevelEnabled:false}).rotateZ(k*Math.PI*2/3),c:COL.dark}))),propBladeMat=new THREE.MeshLambertMaterial({vertexColors:true});
const GUNM=new THREE.MeshLambertMaterial({color:0x1a1b17});
const GPIV=[[[0,1.33,-3.4],.13,1.6],[[0,-1.16,.2],.14,1.6],[[-1.3,.24,3.0],0,1.0],[[1.3,.24,4.4],0,1.0],[[0,.48,12.6],.1,1.4],[[0,-1.0,-8.4],.2,1.5],[[-.9,.1,-8.6],0,.9],[[0,1.45,1.9],0,1.0]];
const GGEO=GPIV.map(q=>({b:new THREE.CylinderGeometry(.028,.028,q[2],6).rotateX(Math.PI/2).translate(0,0,-q[2]/2),j:new THREE.CylinderGeometry(.05,.05,q[2]*.38,6).rotateX(Math.PI/2).translate(0,0,-q[2]*.19)}));
const bayDoorMat=new THREE.MeshLambertMaterial({color:0x7c8473});
function mergeByMat(grp){
  const ms=grp.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.children.length&&o.visible&&!o.userData.keep);if(ms.length<2)return;
  const key=m=>m.material.uuid,mk=m=>m.material,sameKey=m=>{const a=m.material;return a.type+'|'+(a.color?a.color.getHexString():'')+'|'+(a.shininess||0)+'|'+(a.map?a.map.uuid:'')+'|'+a.transparent+'|'+a.side;};
  const G={};ms.forEach(m=>{const k=sameKey(m);(G[k]=G[k]||[]).push(m);});
  for(const k in G){const L=G[k];if(L.length<2)continue;
    const geos=L.map(m=>{m.updateMatrix();let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);return g;});
    const atts=['position','normal','uv'].filter(a=>geos.every(g=>g.attributes[a]));let n=0;geos.forEach(g=>n+=g.attributes.position.count);
    const out=new THREE.BufferGeometry();atts.forEach(a=>{const sz=geos[0].attributes[a].itemSize,arr=new Float32Array(n*sz);let o=0;geos.forEach(g=>{arr.set(g.attributes[a].array,o);o+=g.attributes[a].array.length;});out.setAttribute(a,new THREE.BufferAttribute(arr,sz));});
    const mm=new THREE.Mesh(out,L[0].material);mm.renderOrder=L[0].renderOrder;L.forEach(m=>grp.remove(m));grp.add(mm);}
}
function makeB17(){
  const g=new THREE.Group();g.scale.z=BZ;g.add(new THREE.Mesh(B17GEO,B17MAT));
  const props=[],eng=[];
  ENGX.forEach(x=>{
    const z=Math.abs(x)>5.5?-2.2:-2.8;
    const pg=new THREE.Group();pg.position.set(x,-0.4,z-2.1);g.add(pg);
    pg.add(new THREE.Mesh(propDisc,propDiscMat));pg.add(new THREE.Mesh(propBlades,propBladeMat));
    props.push(pg);eng.push(new V3(x,-0.4,z+1.8));
  });
  const glows=[];
  ENGX.forEach(x=>{const z=Math.abs(x)>5.5?-2.2:-2.8;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:klCol(1180,new THREE.Color()),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:.8}));sp.scale.set(2.8,2.8,1);sp.position.set(x,-0.2,z+2.2);sp.visible=false;g.add(sp);glows.push(sp);});
  g.userData.glows=glows;
  g.userData.doors=[-1,1].map(sx=>{const d=new THREE.Mesh(new THREE.BoxGeometry(.5,.035,4.3),bayDoorMat);d.position.set(sx*.26,-1.25,.4);g.add(d);return d;});
  g.userData.props=props;g.userData.eng=eng;B17S.push(g);
  const gg=new THREE.Group();g.add(gg);g.userData.gunGrp=gg;g.userData.gunPiv=GPIV.map((q,k)=>{
    const pv=new THREE.Group();pv.position.set(q[0][0],q[0][1],q[0][2]);
    (q[1]?[-q[1],q[1]]:[0]).forEach(x=>{const bm=new THREE.Mesh(GGEO[k].b,GUNM),jm=new THREE.Mesh(GGEO[k].j,GUNM);bm.position.x=jm.position.x=x;pv.add(bm,jm);});mergeByMat(pv);
    gg.add(pv);return pv;});
  return g;
}
function buildFighter(style){
  const esc=style==='escort';const top=esc?COL.stop:COL.gtop,bot=esc?COL.sbot:COL.gbot;const camo={camo:true,top,bot};
  const it=[];const add=(g,spec)=>it.push(Object.assign({g},spec));
  const SP=esc?5.5:4.9,K=SP/4.9;
  const pts=[[0.12,-4.5],[0.28,-3.5],[0.5,-1.8],[0.62,-0.2],[0.62,1.5],[0.5,3.1],[0.35,3.9],[0.1,4.3]];
  const PF=smoothProf(pts,60);
  const radAt=z=>{for(let i=0;i<PF.length-1;i++){const a=PF[i],b=PF[i+1];if(z>=a.y&&z<=b.y){const t=(z-a.y)/(b.y-a.y||1);return a.x+(b.x-a.x)*t;}}return .1;};
  add(new THREE.LatheGeometry(smoothProf(pts,48),24).rotateX(Math.PI/2),camo);
  /* wing (span ikut jenis) */
  const wz=x=>{const u=Math.abs(x)/SP;return{zl:.2+.9*(1-u),zt:-.4-.4*(1-u),yc:.05+.05*(1-u),th:esc?(.2-.11*u):(.22-.13*u)};};
  const wRing=(x,k=1,o=0)=>{const q=wz(x);return wingRing(x,q.zl,q.zt,q.yc,q.th*k+o);};
  const fxs=[-1,-.86,-.65,-.45,-.25,-.1,0,.1,.25,.45,.65,.86,1].map(v=>v*SP);
  add(loftRings(fxs.map(x=>wRing(x))),camo);
  const wTop=(x,s,t)=>{const q=wz(x);return[q.zl+(q.zt-q.zl)*s,q.yc+(t?1:-1)*.5*q.th*FOIL(s)];};
  add(loftRings([.3,.7,1.1,1.5,1.8,1.95].map(y=>{const v=(y-.3)/1.65;return finRing(y,-3.2-.7*v,-4.5-.2*v,(.16-.09*v)*(y>1.9?.5:1));})),camo);
  add(loftRings([-1.8,-1.2,-.5,0,.5,1.2,1.8].map(x=>{const u=Math.abs(x)/1.8;return wingRing(x,-3.5-.25*u,-4.55+.05*u,.15,.13-.06*u);})),camo);
  /* kanopi */
  if(esc){add(new THREE.SphereGeometry(0.5,12,8).scale(.7,.62,1.9).translate(0,.62,.3),{c:COL.glass});add(new THREE.BoxGeometry(.04,.03,1.8).translate(0,.915,.3),{c:COL.dark});[-.3,.3,.9,1.2].forEach(z=>add(new THREE.TorusGeometry(.34,.012,4,12,Math.PI).scale(1,.9,1).rotateY(Math.PI/2).translate(0,.45,z),{c:COL.dark}));}
  else{add(new THREE.SphereGeometry(0.5,12,8).scale(.8,.7,1.5).translate(0,.55,.6),{c:COL.glass});[-.28,.28].forEach(x=>add(new THREE.BoxGeometry(.035,.4,.035).translate(x,.62,.25),{c:COL.dark}));add(new THREE.BoxGeometry(.04,.04,1.4).translate(0,.91,.6),{c:COL.dark});[.05,.6,1.1].forEach(z=>add(new THREE.BoxGeometry(.55,.035,.035).translate(0,.7,z),{c:COL.dark}));add(new THREE.BoxGeometry(.34,.3,.22).translate(0,.72,-.75),{c:COL.dark});}
  add(new THREE.CylinderGeometry(.34,.14,.8,14).rotateX(Math.PI/2).translate(0,0,4.45),{c:esc?COL.red:COL.yel});
  add(new THREE.SphereGeometry(.14,8,6).translate(0,0,4.88),{c:esc?COL.red:COL.yel});
  const stub=(x,y,z,r,l,c,ry=0)=>add(new THREE.CylinderGeometry(r,r*.8,l,6).rotateZ(Math.PI/2).rotateY(ry).translate(x,y,z),{c});
  /* tanda pada badan: potongan lathe melekat pada kulit */
  const patch=(za,zb,dphi,phic,off,c)=>{const n=3,pp=[];for(let i=0;i<=n;i++){const z=za+(zb-za)*i/n;pp.push(new THREE.Vector2(radAt(z)+off,z));}
    add(new THREE.LatheGeometry(pp,4,phic-dphi,dphi*2).rotateX(Math.PI/2),{c});};
  const disc=(z0,y0,R,sd,off,c)=>{const ph=sd*Math.PI/2;const n=9;for(let i=0;i<n;i++){const za=z0-R+2*R*i/n,zb=z0-R+2*R*(i+1)/n,zm=(za+zb)/2,h=Math.sqrt(Math.max(0,R*R-(zm-z0)*(zm-z0)));if(h<.01)continue;const r=radAt(zm);patch(za,zb,h/r,ph+(y0?(-y0/r)*sd:0),off,c);}};
  if(esc){
    /* P-51: bintang & palang, jalur serang, penyejuk perut */
    [-1,1].forEach(sd=>{disc(-1.0,0,.3,sd,.01,[.1,.17,.45]);const r=radAt(-1.0);
      add(new THREE.ShapeGeometry(starShape(.17,.07)).rotateY(sd*Math.PI/2).translate(sd*(r+.02),0,-1.0),{c:COL.white});
      [-1,1].forEach(b=>patch(-1.0+b*.3,-1.0+b*.58,.07/radAt(-1.0+b*.4),sd*Math.PI/2,.01,COL.white));});
    [[-2.1,-2.3,COL.white],[-2.3,-2.5,COL.dark],[-2.5,-2.7,COL.white],[-2.7,-2.9,COL.dark],[-2.9,-3.1,COL.white]].forEach(([a,b,c])=>{const pp=[];for(let i=0;i<=2;i++){const z=a+(b-a)*i/2;pp.push(new THREE.Vector2(radAt(z)+.012,z));}add(new THREE.LatheGeometry(pp,24).rotateX(Math.PI/2),{c});});
    [[.6,.85],[1.1,1.35]].forEach(([a,b],i)=>[-1,1].forEach(sd=>{const c=i?COL.white:COL.dark;
      const xa=sd*(2.2+i*.55),xb=sd*(2.2+i*.55+.28);add(loftRings([wRing(xa,1.035,.012),wRing(xb,1.035,.012)]),{c});}));
    [[3.0,3.3],[3.3,3.6]].forEach(([a,b],i)=>[-1,1].forEach(sd=>{add(loftRings([wRing(sd*a,1.035,.012),wRing(sd*b,1.035,.012)]),{c:i?COL.white:COL.dark});}));
    add(new THREE.BoxGeometry(.5,.45,1.5).translate(0,-.58,-.2),{c:COL.dark});add(new THREE.BoxGeometry(.42,.18,.5).translate(0,-.78,-1.1).rotateX(.0),{c:COL.metal});
    add(new THREE.BoxGeometry(.05,.34,2.2).rotateX(.19).translate(0,.62,-2.15),camo);
    /* bintang sayap */
    [[-1,true],[1,false]].forEach(([sd,tp])=>{const x=sd*3.6,[z,y]=wTop(x,.4,tp);add(new THREE.CircleGeometry(.36,16).rotateX(tp?-Math.PI/2:Math.PI/2).translate(x,y+(tp?.008:-.008),z),{c:[.1,.17,.45]});add(new THREE.ShapeGeometry(starShape(.22,.09)).rotateX(tp?-Math.PI/2:Math.PI/2).translate(x,y+(tp?.014:-.014),z),{c:COL.white});});
    /* senapang & ekzos */
    [-1,1].forEach(sd=>{[1.9,2.25,2.6].forEach(x=>{const q=wz(sd*x);add(new THREE.CylinderGeometry(.02,.02,.32,5).rotateX(Math.PI/2).translate(sd*x,q.yc,q.zl+.08),{c:COL.dark});});
      for(let k=0;k<6;k++)stub(sd*(radAt(2.6)+.02),.15+(k%2)*.05,2.5+k*.12,.035,.1,[.3,.2,.14]);});
    /* tangki buangan */
    [-1.7,1.7].forEach(x=>{add(new THREE.LatheGeometry(smoothProf([[0.02,-1.05],[0.14,-.85],[0.21,-.4],[0.21,.35],[0.14,.8],[0.02,1.0]],20),12).rotateX(Math.PI/2).translate(x,-.4,.5),{c:[.8,.82,.84]});add(new THREE.BoxGeometry(.05,.22,.7).translate(x,-.2,.5),{c:COL.dark});});
    add(new THREE.BoxGeometry(.09,.5,.8).translate(0,1.7,-4.22),{c:COL.red});
    add(new THREE.CylinderGeometry(.012,.012,.55,4).rotateX(-.35).translate(0,.84,-.95),{c:COL.dark});
  }else{
    /* Bf 109: palang, jalur kuning, penyejuk, meriam */
    [-1,1].forEach(sd=>{const z0=-1.9;
      [[.5,.14],[.14,.5]].forEach(([lz,ly])=>{const hz=lz/2,hy=ly/2;const rr=radAt(z0);patch(z0-hz,z0+hz,hy/rr,sd*Math.PI/2,.008,COL.dark);const r2=radAt(z0);patch(z0-hz*.88,z0+hz*.88,hy*.62/r2,sd*Math.PI/2,.014,COL.white);});});
    {const pp=[];for(let i=0;i<=2;i++){const z=-3.1+.55*i/2;pp.push(new THREE.Vector2(radAt(z)+.012,z));}add(new THREE.LatheGeometry(pp,24).rotateX(Math.PI/2),{c:COL.yel});}
    [-1,1].forEach(sd=>{const x=sd*3.3,[zt,yt]=wTop(x,.45,true),[zb,yb]=wTop(x,.45,false);
      [[.5,.12],[.12,.5]].forEach(([a,b])=>{add(new THREE.BoxGeometry(a,.008,b).translate(x,yt+.006,zt),{c:COL.dark});add(new THREE.BoxGeometry(a,.008,b).translate(x,yb-.006,zb),{c:COL.dark});});
      [[.42,.07],[.07,.42]].forEach(([a,b])=>{add(new THREE.BoxGeometry(a,.008,b).translate(x,yt+.012,zt),{c:COL.white});add(new THREE.BoxGeometry(a,.008,b).translate(x,yb-.012,zb),{c:COL.white});});
      add(new THREE.BoxGeometry(.5,.24,.95).translate(sd*1.9,-.42,-.15),{c:COL.dark});
      add(new THREE.CylinderGeometry(.065,.065,1.15,6).rotateX(Math.PI/2).translate(sd*2.75,-.28,.5),{c:COL.dark});add(new THREE.SphereGeometry(.12,6,5).scale(1,1,2.2).translate(sd*2.75,-.26,.2),{c:COL.dark});
      add(new THREE.SphereGeometry(.22,8,6).scale(1,.35,1.8).translate(sd*1.55,.18,-.1),camo);
            add(new THREE.CylinderGeometry(.015,.015,.8,4).rotateZ(sd*.5).translate(sd*.8,-.1,-3.9),{c:COL.dark});
      for(let k=0;k<6;k++)stub(sd*(radAt(2.9)+.03),.3-.0*k+(k%2)*.05,2.45+k*.12,.04,.12,[.34,.22,.14]);
      add(new THREE.CylinderGeometry(.03,.03,.6,5).rotateX(Math.PI/2).translate(sd*.15,.58,3.3),{c:COL.dark});});
    add(new THREE.BoxGeometry(.5,.2,.8).translate(0,-.48,2.2),{c:COL.dark});
    add(new THREE.CylinderGeometry(.03,.03,.4,5).translate(0,-.38,-4.1),{c:COL.dark});
    add(new THREE.CylinderGeometry(.012,.012,.55,4).rotateX(.3).translate(0,.84,-1.25),{c:COL.dark});
    add(new THREE.CylinderGeometry(.012,.012,.3,4).translate(4.6,.1,.15),{c:COL.dark});
  }
  const G=mergeGeos(it);if(!esc)G.scale(1,1,.92);return G;
}
const FGEO={enemy:buildFighter('enemy'),escort:buildFighter('escort')};
const FMAT=new THREE.MeshPhongMaterial({vertexColors:true,shininess:18,specular:0x222222});
const fPropDisc=new THREE.CircleGeometry(1.5,32),fPropBlade=new THREE.BoxGeometry(0.16,3,0.04),fBladeH=new THREE.BoxGeometry(.2,1.5,.04).translate(0,.75,0),fPropBladeMat=new THREE.MeshLambertMaterial({color:0x222222});
function makeFighter(style){
  const g=new THREE.Group();g.add(new THREE.Mesh(FGEO[style],FMAT));
  const pg=new THREE.Group();pg.position.z=style==='escort'?5.1:4.7;if(style==='escort')pg.scale.set(1.13,1.13,1);g.add(pg);pg.add(new THREE.Mesh(fPropDisc,propDiscMat));{const nb=style==='escort'?4:3;for(let k=0;k<nb;k++){const bl=new THREE.Mesh(fBladeH,fPropBladeMat);bl.rotation.z=k*2*Math.PI/nb;pg.add(bl);}}
  g.userData.glows=[-.5,.5].map(x=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:klCol(1260,new THREE.Color()),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:.85}));sp.scale.set(4.5,4.5,1);sp.position.set(x,.35,-3.6);sp.visible=nightGlow;g.add(sp);return sp;});
  g.userData.prop=pg;if(JV&&A6M.on||(DE&&(BF109.on||HE.on))||(style==='escort'&&(P51.on||P47.on))||(style==='enemy'&&BF109.on))fmApply(g,style);return g;
}

/* ---------- armada ---------- */
const LIVN=['FLYING FORTRESS','MIGHTY EAGLE','GOLDEN FALCON','MIDNIGHT SWALLOW','RED HAWK'];
const LIVC=['#c8362a','#e0b030','#3f7fc8','#7a4fa0','#d86a20'];
const LIVL=['A','H','E','L','R'];
const LIVD=LIVN.map((n,i)=>({name:n,emb:[0,1,2,3,1][i],col:LIVC[i],code:'WK',letter:LIVL[i],scheme:'od'}));
try{const t=JSON.parse(localStorage.getItem('kubuTerbangLiv1')||'null');if(t)t.forEach((d,i)=>{if(LIVD[i]){Object.assign(LIVD[i],d);const o={'KUBU TERBANG':'FLYING FORTRESS','HELANG PERKASA':'MIGHTY EAGLE','ENGGANG EMAS':'GOLDEN FALCON','LAYANG MALAM':'MIDNIGHT SWALLOW','RAJAWALI MERAH':'RED HAWK'};if(o[LIVD[i].name])LIVD[i].name=o[LIVD[i].name];}});}catch(e){}
/* nama kapal di badan, jaket dan kokpit; nama lalai ikut jenis kapal */
const lvN=i=>{const n=(LIVD[i]&&LIVD[i].name||'FLYING FORTRESS').toUpperCase();return n==='FLYING FORTRESS'&&LB4?'LIBERATOR':n;};
const saveLiv=()=>{try{localStorage.setItem('kubuTerbangLiv1',JSON.stringify(LIVD));}catch(e){}};
const rcL=new THREE.Raycaster();
function mkCv(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d');const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;return{cv,cx,tex,redraw:(a,b)=>{cx.clearRect(0,0,w,h);fn(cx,a,b);tex.needsUpdate=true;}};}
function artFn(i){return(g,tally,kills)=>{
  const D=LIVD[i],c=D.col,e=D.emb;g.save();g.translate(128,62);g.fillStyle=c;g.strokeStyle='#15130c';g.lineWidth=5;g.lineJoin='round';
  if(e===0){g.beginPath();g.rect(-38,-10,76,44);g.rect(-38,-30,16,20);g.rect(-8,-36,16,26);g.rect(22,-30,16,20);g.fill();g.stroke();}
  else if(e===1){g.beginPath();g.moveTo(0,-26);g.lineTo(14,-8);g.lineTo(62,-30);g.lineTo(40,6);g.lineTo(14,12);g.lineTo(10,34);g.lineTo(0,24);g.lineTo(-10,34);g.lineTo(-14,12);g.lineTo(-40,6);g.lineTo(-62,-30);g.lineTo(-14,-8);g.closePath();g.fill();g.stroke();}
  else if(e===2){g.beginPath();g.ellipse(-8,8,40,22,0,0,6.28);g.fill();g.stroke();g.beginPath();g.moveTo(24,0);g.quadraticCurveTo(70,-6,62,30);g.quadraticCurveTo(46,12,28,22);g.closePath();g.fill();g.stroke();}
  else if(e===3){g.beginPath();g.moveTo(0,-4);g.lineTo(60,-30);g.lineTo(26,6);g.lineTo(8,40);g.lineTo(0,10);g.lineTo(-8,40);g.lineTo(-26,6);g.lineTo(-60,-30);g.closePath();g.fill();g.stroke();}
  else if(e===4){g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?18:46;const x=Math.cos(a)*r,y=Math.sin(a)*r+4;k?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.fill();g.stroke();}
  else if(e===6){g.beginPath();g.arc(0,-30,8,0,6.283);g.fill();g.stroke();g.beginPath();g.moveTo(-8,-34);g.quadraticCurveTo(-22,-20,-14,-4);g.quadraticCurveTo(-8,-14,-6,-22);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-6,-22);g.lineTo(6,-22);g.lineTo(9,-4);g.lineTo(34,22);g.lineTo(-34,22);g.lineTo(-9,-4);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-10,22);g.lineTo(-18,50);g.moveTo(10,22);g.lineTo(18,50);g.lineWidth=4;g.stroke();g.beginPath();g.moveTo(-22,2);g.lineTo(-8,-12);g.moveTo(22,2);g.lineTo(8,-12);g.stroke();}
  else{g.beginPath();g.ellipse(0,6,16,34,0.5,0,6.28);g.fill();g.stroke();g.beginPath();g.moveTo(-14,-24);g.lineTo(-30,-34);g.lineTo(-20,-18);g.closePath();g.fill();g.stroke();}
  g.restore();
  g.font='italic bold 27px Georgia,serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#15130c';g.fillStyle='#f4ecd0';g.strokeText(D.name==='FLYING FORTRESS'&&LB4?'LIBERATOR':D.name,128,122);g.fillText(D.name==='FLYING FORTRESS'&&LB4?'LIBERATOR':D.name,128,122);
  const n=Math.min(26,tally||0);g.fillStyle='#f4ecd0';g.strokeStyle='#15130c';g.lineWidth=2;
  for(let k=0;k<n;k++){const x=12+k*9;g.fillRect(x,134,7,7);g.strokeRect(x,134,7,7);}
  {const nk=Math.min(13,kills||0);g.strokeStyle='#15130c';g.lineWidth=3;for(let k=0;k<nk;k++){const x=16+k*18,y=151;g.beginPath();g.moveTo(x-5,y-5);g.lineTo(x+5,y+5);g.moveTo(x+5,y-5);g.lineTo(x-5,y+5);g.stroke();}}
};}
function livery(g,i){
  g.userData.livI=i;if(HE.on){heApplyTo(g);return;}if(GLB.on){glbApplyTo(g,i,g===bomber);return;}
  g.updateMatrixWorld(true);const body=g.children[0],V=THREE.Vector3;
  const place=(m,o,d,off)=>{rcL.set(o,d);rcL.far=40;const h=rcL.intersectObject(body,false)[0];if(!h)return false;const n=h.face.normal.clone();m.position.copy(h.point).addScaledVector(n,off||.03);m.lookAt(m.position.clone().add(n));g.add(m);return true;};
  const mat=t=>new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const art=mkCv(256,160,artFn(i)),code=mkCv(256,96,(c)=>{c.font='bold 74px Arial Narrow,Arial,sans-serif';c.textAlign='center';c.fillStyle='#e8e6da';c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;const cd=LIVD[i].code+'-'+LIVD[i].letter;c.strokeText(cd,128,72);c.fillText(cd,128,72);});
  const tail=mkCv(128,128,(c,t,gen)=>{c.fillStyle=LIVD[i].col;c.fillRect(0,0,128,26);c.strokeStyle='#f0eee2';c.lineWidth=9;c.strokeRect(14,34,100,70);c.font='bold 62px Arial,sans-serif';c.textAlign='center';c.fillStyle='#f0eee2';c.fillText(LIVD[i].letter,64,92);c.font='bold 15px Arial,sans-serif';c.fillText('42-31'+(100+i*7+(gen||1)),64,122);});
  art.redraw(0);code.redraw();tail.redraw(0,1);
  [-1,1].forEach(sd=>{
    place(new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.25),mat(art.tex)),new V(sd*8,.05,-6.9),new V(-sd,0,0));
    place(new THREE.Mesh(new THREE.PlaneGeometry(2.3,.86),mat(code.tex)),new V(sd*8,.35,7.6),new V(-sd,0,0));
    for(const y of [3.2,2.6,3.8,2.2]){if(place(new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),mat(tail.tex)),new V(sd*8,y,11.6),new V(-sd,0,0),.035))break;}
  });
  const st=new THREE.MeshLambertMaterial({color:0x14120e,transparent:true,opacity:.38,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  ENGX.forEach(x=>{rcL.set(new V(x,4,-.2),new V(0,-1,0));rcL.far=10;const h=rcL.intersectObject(body,false)[0];if(h&&h.face.normal.y>.5){const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,3.0),st);m.rotation.x=-Math.PI/2;m.position.copy(h.point);m.position.y+=.025;m.position.z+=1.2;g.add(m);}});
  g.userData.liv={redraw:(t,gen,kl)=>{art.redraw(t,kl);tail.redraw(t,gen);code.redraw();}};
}
function refreshLivery(){
  const t=[camp.m,...camp.fort.map(f=>f.msn||0)],gn=[1,...camp.fort.map(f=>f.gen)];
  [bomber,...wingmen.map(w=>w.m)].forEach((m,i)=>{if(m.userData.liv)m.userData.liv.redraw(t[i]||0,gn[i]||1,i===0?(camp.kills||0):0);if(GLB.on){m.children[0].material=glbMats(GLB.hull.src,JV?'od':LIVD[i].gp||'orig',m===bomber);if(m.userData.wup)m.userData.wup.material=glbMats(GLB.wup.src,LIVD[i].gp||'orig',m===bomber);}else if(!HE.on)m.children[0].geometry=B17GEOS[LIVD[i].scheme]||B17GEOS.od;});
}
const GUNPOS=[[0,1.8,-3.4],[0,-1.5,.4],[-.6,.24,3.0],[.6,.24,4.4],[0,.48,12.7],[0,-.75,-9.0],[-.45,.07,-7.4],[0,1.0,1.6]].map(g=>[g[0],g[1],g[2]*BZ]);
const bomber=makeB17();bomber.children[0].material=B17OWN;livery(bomber,0);scene.add(bomber);
const P={m:bomber,isPlayer:true,hp:100,ok:true,name:LB4?'Liberator 1':'Fortress 1',st:[0,0,0,0],state:'form'};
initComp(P);
const WNAMES=DE?['Berta','Caesar','Dora','Emil']:['Eagle','Falcon','Swallow','Hawk'];
const WBASE=[[-62,-8,26],[66,6,50],[-124,12,88],[126,-14,6]];
const mkG=(name,sk,kind,full)=>({name,full:full||name,sk,kind,kills:0,wait:rnd(.5,2),burst:0,t:0,gugup:0});
const fleet=[P];
WBASE.forEach((o,i)=>{
  const m=makeB17();livery(m,i+1);m.position.set(o[0],o[1],o[2]);scene.add(m);
  const ord=[0,1,2,3].sort(()=>Math.random()-.5);
  const w={m,isPlayer:false,hp:100,ok:true,name:WNAMES[i],base:new V3(o[0],o[1],o[2]),ph:i*1.7,ord,st:[0,0,0,0],state:'form',vel:new V3(),t:0,spin:0,warn:0,gunners:[]};
  for(let k=0;k<8;k++)w.gunners.push(mkG(WNAMES[i],{scatter:rnd(.045,.11),react:[rnd(1.6,2.6),rnd(3,4.8)],burst:[3,rnd(5,8)|0],range:rnd(300,420),nerve:rnd(0,1),lead:rnd(.3,.95)},'wing'));
  initComp(w);fleet.push(w);
});
const CREW=[
  mkG('Hank',{scatter:.028,react:[1,2],burst:[6,10],range:480,nerve:.1,lead:1},'crew','Sgt. Hank'),
  mkG('Jack',{scatter:.045,react:[1.4,2.8],burst:[5,8],range:420,nerve:.5,lead:.8},'crew','Cpl. Jack'),
  mkG('Zeke',{scatter:.04,react:[1.2,2.6],burst:[5,8],range:420,nerve:.3,lead:.85},'crew','Cpl. Zeke'),
  mkG('Eddie',{scatter:.085,react:[1.8,3.8],burst:[3,6],range:320,nerve:.9,lead:.3},'crew','Pvt. Eddie'),
  mkG('Walt',{scatter:.035,react:[1.4,2.8],burst:[6,9],range:400,nerve:1,lead:.9},'crew','Sgt. Walt'),
  mkG('Frank',{scatter:.07,react:[2,4],burst:[4,7],range:380,nerve:.6,lead:.5},'crew','Lt. Frank'),
  mkG('Ray',{scatter:.06,react:[1.6,3.2],burst:[4,7],range:360,nerve:.5,lead:.6},'crew','Lt. Ray'),
  mkG('Dan',{scatter:.05,react:[1.5,3],burst:[4,7],range:380,nerve:.4,lead:.7},'crew','Sgt. Dan')
];
if(DE)[['Uffz. Willi','Willi'],['Fw. Otto','Otto'],['Gefr. Hans','Hans'],['Gefr. Heinz','Heinz'],['Uffz. Ernst','Ernst'],['Lt. Karl','Karl'],['Gefr. Fritz','Fritz'],['Uffz. Paul','Paul']].forEach((v,i)=>{CREW[i].full=v[0];CREW[i].name=v[1];CREW[i].off=GOFF.has(i);});
const YOU={name:'You',kind:'you',kills:0};
const fars=[];
const SQSLOT=[[0,0,0],[-48,-8,30],[48,6,30],[-24,-30,88],[-72,-38,118],[24,-24,118]];
const SQOFF={lead:[0,0,0],high:[175,48,115],low:[-175,-50,115]};
function formSlots(){const pi={lead:0,second:3,tail:4}[mis&&mis.pos]??0,me=SQSLOT[pi];
  const rest=SQSLOT.map((s,i)=>i).filter(i=>i!==pi&&i!==5).concat(pi===5?[]:[5]).filter(i=>i!==pi).slice(0,4);
  return rest.map(i=>[SQSLOT[i][0]-me[0],SQSLOT[i][1]-me[1],SQSLOT[i][2]-me[2]]);}
const sqShips=[];
for(let k=0;k<18;k++){const m=new THREE.Mesh(B17GEO,B17MAT);m.scale.z=BZ;scene.add(m);const f={m,vz:0,oy:0,sq:1,ph:Math.random()*6,bx:0,bz:0};fars.push(f);sqShips.push(f);}
/* skuadron lain dalam kumpulan ikut slot kita (lead/high/low) dan kedudukan kita dalam skuadron */
function placeSquadrons(){const sl=(mis&&mis.slot)||'lead',pi={lead:0,second:3,tail:4}[mis&&mis.pos]??0,me=SQSLOT[pi],my=SQOFF[sl];
  const others=['lead','high','low'].filter(x=>x!==sl);let k=0;
  others.forEach(o=>{const so=SQOFF[o];SQSLOT.forEach(s=>{const f=sqShips[k++];const x=so[0]-my[0]+s[0]-me[0],y=so[1]-my[1]+s[1]-me[1],z=so[2]-my[2]+s[2]-me[2];
    f.m.position.set(x,y,z);f.oy=y;f.bx=x;f.bz=z;f.m.rotation.set(0,0,0);f.placed=1;});});sqInit();}
/* aliran pengebom jauh (hiasan sahaja, satu mesh): kotak tempur berbaris di kiri dan kanan. FARP = kedudukan setiap kapal, dipakai jejak.js */
const FARP=[];
{
  const pos=[],nor=[],idx=[];
  const addBox=(w,h,d,x,y,z,ox,oy,oz)=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(x+ox,y+oy,z+oz);const b=pos.length/3;const pa=g.attributes.position.array,na=g.attributes.normal.array;for(let i=0;i<pa.length;i++){pos.push(pa[i]);nor.push(na[i]);}for(const j of g.index.array)idx.push(b+j);};
  const bomber1=(ox,oy,oz)=>{FARP.push([ox,oy,oz]);addBox(2.6,2.8,22,0,0,0,ox,oy,oz);addBox(31.6,.7,4.6,0,.2,-1,ox,oy,oz);addBox(9,.5,3,0,.6,10,ox,oy,oz);addBox(.6,5.5,4,0,3,10.4,ox,oy,oz);
    ENGX.forEach(x=>addBox(1.7,1.7,4.6,x,-.2,-3.3,ox,oy,oz));};
  const boxes=[[-1500,60,500,18],[1250,-20,-250,18],[-2300,130,-600,12],[2100,90,700,12],[-780,-40,-900,6]];
  boxes.forEach(([cx,cy,cz,n])=>{
    for(let k=0;k<n;k++){const r=k%3,row=(k/3)|0;
      bomber1(cx+(r-1)*95+row*18+rnd(-12,12),cy+(r===1?-25:0)+row*-12+rnd(-8,8),cz+row*85+(r===1?-30:0)+rnd(-10,10));}
  });
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));geo.setIndex(idx);
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:0x6a7058}));m.frustumCulled=false;scene.add(m);fars.push({m,vz:rnd(-1.5,1.5),oy:0,far:1});
}
const fighters=[],escorts=[];
const wingmen=fleet.slice(1);


/* pokok prosedural: silara beberapa gumpalan berhingar, gelap di bawah, bergoyang ikut angin */
function treeGeo(){const R=srand(515),P=[],C=[],L=[[0,8.2,0,4.3],[2.6,6.6,1.0,3.0],[-2.4,6.9,1.4,3.1],[.4,6.2,-2.7,3.0],[-.6,10.6,.3,2.8]];for(const[x,y,z,r]of L){let g=new THREE.IcosahedronGeometry(r,r>4?1:0);if(g.index)g=g.toNonIndexed();const p=g.attributes.position,H={};for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();if(H[k]===undefined)H[k]=.80+R()*.42;const s=H[k],X=x+p.getX(i)*s,Y=y+p.getY(i)*s*.92,Z=z+p.getZ(i)*s,l=clamp(.50+(Y-3.5)/9*.62,.42,1.1)*(.92+R()*.12);P.push(X,Y,Z);C.push(.215*l,.335*l,.145*l);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g;}
const TREET={value:0};
function treeMat(){const m=new THREE.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.tt=TREET;s.uniforms.gTint=GSN.t;s.uniforms.gSnow=GSN.s;s.vertexShader='uniform float tt,gSnow;uniform vec3 gTint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float hs=0.0;\n#ifdef USE_INSTANCING\n hs=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17;\n#endif\n float kk=max(0.0,position.y-2.0)*.018;transformed.x+=sin(tt*1.3+hs)*kk+sin(tt*3.7+hs*2.0+position.y)*kk*.35;transformed.z+=cos(tt*1.1+hs*1.3)*kk*.7;').replace('#include <color_vertex>','#include <color_vertex>\n vColor.rgb*=(.82+.36*fract(sin(position.y*.0+hsV)*43758.5))*gTint;vColor.rgb=mix(vColor.rgb,vec3(.86,.90,.95),gSnow*.75*smoothstep(-.2,.7,normal.y));').replace('void main() {','void main() {\n float hsV=0.0;\n#ifdef USE_INSTANCING\n hsV=floor(instanceMatrix[3].x);\n#endif\n');};return m;}
