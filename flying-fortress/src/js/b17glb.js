/* ---------- Model B-17G sebenar (GLB, "Boeing B-17 Flying Fortress" oleh helijah, CC-BY-4.0) ---------- */
/* Dimuat selepas permainan bermula; bila siap, badan semua B-17 ditukar, kipas/gear/turret/kokpit diselaraskan. */
const GLB_CREDIT='B-17 model: "Boeing B-17 Flying Fortress" by helijah (sketchfab.com/helijah), CC BY 4.0 · P-51D model by mgg8 (sketchfab.com/mgg8), CC0 · Bf 109G model: "Croatian BF-109G" by 42manako (sketchfab.com/42manako), CC BY 4.0, markings changed · P-47D model: "P-47D22 Razorback Thunderbolt" by vachtar (sketchfab.com/vachtar), CC BY 4.0, invasion stripes removed · Title font: Black Ops One by James Grieshaber, SIL OFL 1.1 · Text fonts: Courier Prime by Alan Dague-Greene and Barlow Condensed by Jeremy Tribby, SIL OFL 1.1';
function glbMerge(obj){ // gabung mesh anak jadi satu geometri berkumpulan + senarai bahan
  const ms=[];obj.updateMatrixWorld(true);obj.traverse(o=>{if(o.isMesh)ms.push(o);});
  let nv=0,ni=0;ms.forEach(m=>{nv+=m.geometry.attributes.position.count;ni+=m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count;});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=new Uint32Array(ni);const g=new THREE.BufferGeometry(),mats=[];let ov=0,oi=0;
  const inv=new THREE.Matrix4().copy(obj.matrixWorld).invert(),M=new THREE.Matrix4(),NM=new THREE.Matrix3(),v=new THREE.Vector3();
  ms.forEach((m,k)=>{const G=m.geometry,c=G.attributes.position.count;M.multiplyMatrices(inv,m.matrixWorld);NM.getNormalMatrix(M);
    for(let i=0;i<c;i++){v.fromBufferAttribute(G.attributes.position,i).applyMatrix4(M);P.set([v.x,v.y,v.z],(ov+i)*3);
      if(G.attributes.normal){v.fromBufferAttribute(G.attributes.normal,i).applyMatrix3(NM).normalize();N.set([v.x,v.y,v.z],(ov+i)*3);}
      if(G.attributes.uv){U[(ov+i)*2]=G.attributes.uv.getX(i);U[(ov+i)*2+1]=G.attributes.uv.getY(i);}}
    const st=oi;if(G.index){for(let i=0;i<G.index.count;i++)I[oi++]=G.index.getX(i)+ov;}else{for(let i=0;i<c;i++)I[oi++]=ov+i;}
    let mi=mats.indexOf(m.material);if(mi<0){mi=mats.length;mats.push(m.material);}g.addGroup(st,oi-st,mi);ov+=c;});
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(new THREE.BufferAttribute(I,1));
  g.computeBoundingSphere();g.computeBoundingBox();return{g,src:mats};}
const GLIN={value:0};
/* cuaca pada kaca sebenar kapal sendiri: uFr ais, uRn air, uCT masa, uWk ais yang dilap dekat mata, uCL cahaya */
const CUU={uCr:{value:0},uFr:{value:0},uRn:{value:0},uCT:{value:0},uWk:{value:1},uCL:{value:new THREE.Color(1,1,1)}};
const CUG=`uniform float uFr,uRn,uCT,uWk,uCr;uniform vec3 uCL;
float cuH(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float cuN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(cuH(i),cuH(i+vec2(1,0)),f.x),mix(cuH(i+vec2(0,1)),cuH(i+1.0),f.x),f.y);}
float cuF(vec2 p){return cuN(p)*.55+cuN(p*2.13+7.1)*.28+cuN(p*4.41+3.7)*.17;}
/* hablur ais: tompok yang membesar, urat bulu halus di dalamnya */
float cuIce(vec2 u,float k){float b=cuF(u*3.1),w=cuF(u*9.0+b*3.0);float e=smoothstep(1.02-k*.98,1.22-k*.80,b+.22*w);float a=cuN(u*2.6+1.7)*7.0,v=0.0;for(int i=0;i<3;i++){float c=cos(a),s=sin(a);vec2 q=mat2(c,-s,s,c)*u;float n=cuN(q*vec2(11.0,84.0)+float(i)*9.1);v=max(v,smoothstep(.56,.92,n)*(.55+.45*cuN(q*vec2(30.0,8.0))));a+=1.05;}   /* jarum hablur bersilang 60 darjah */
 float r=cuN(u*150.0);return max(e*(.34+.50*v+.20*r)*mix(.8,1.12,e),k*k*(.20+.10*r));}
/* titisan: kepala bulat dan ekor basah ke belakang (+x = arah aliran udara) */
vec2 cuDrop(vec2 u,float k,float t){vec2 r=vec2(0.0);for(int L=0;L<2;L++){float s=L==0?17.0:31.0;vec2 g=u*vec2(s*.42,s);float row=floor(g.y),h=cuH(vec2(row,float(L)*7.0));g.x-=t*(.25+h*1.3)*(L==0?1.0:.55)+h*9.0;vec2 i=floor(g),f=fract(g);float h2=cuH(i+float(L)*3.1);if(h2<k*.85){vec2 c=vec2(.70,.5+(h2*7.3-floor(h2*7.3)-.5)*.35);float R=.16+.14*cuH(i+2.0);vec2 d=(f-c)*vec2(2.38,1.0);float m=1.0-smoothstep(R*.72,R,length(d));float tl=(1.0-smoothstep(R*.25,R*.6,abs(f.y-c.y)))*smoothstep(.02,.6,f.x)*step(f.x,c.x);r.x=max(r.x,max(m,tl*.38));r.y=max(r.y,m*smoothstep(R*.55,R*.1,length(d-vec2(-R*.3,R*.3))));}}return r;}
`;
const GLDK={value:DE?1:0};
/* bahan: cat olive (OD) diwarna semula dari logam kosong, ikut arah permukaan; versi kapal sendiri ada potongan NEARU */
const GLFP={value:0},BAYU={value:0};   /* 1 = pandangan gunner sendiri: kaca kapal sendiri hampir jernih (tak kabur) */
/* lubang koyak pada kapal sendiri: 6 paling banyak; garis koyak sama untuk kulit luar, dinding dalam dan bibir logam (lubang.js) */
const RIPU={uRp:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector4())},uRn:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector4(0,1,0,0))},uRc:{value:0}};
const ripGLSL=()=>`uniform vec4 uRp[6];uniform vec4 uRn[6];uniform float uRc;
bool ripCut(vec3 p){p.z*=${BZ.toFixed(6)};for(int i=0;i<6;i++){if(float(i)>=uRc)break;vec3 d=p-uRp[i].xyz;float r=uRp[i].w;if(dot(d,d)>r*r*2.0+.06)continue;vec3 n=uRn[i].xyz;float h=dot(d,n);if(h>.10||h<-.24)continue;vec3 a=normalize(vec3(n.y,-n.x,0.0)),b=cross(n,a);vec2 q=vec2(dot(d,a),dot(d,b));float s=uRn[i].w,t=atan(q.y,q.x);if(length(q)<r*(.80+.14*sin(t*2.0+s)+.09*sin(t*5.0+s*1.3)+.055*sin(t*8.0+s*2.1)+.05*sin(t*13.0+s*3.7)))return true;}return false;}
`;
function ripSh(sh){Object.assign(sh.uniforms,RIPU);sh.fragmentShader=sh.fragmentShader.replace('void main() {',ripGLSL()+'void main() {\nif(uRc>.5&&ripCut(vOP))discard;');}
/* sempadan lubang pintu bom (bingkai badan) */
function bayGLSL(inn){return DE?`vOP.z>-5.14&&vOP.z<-3.80&&abs(vOP.x)>.385&&abs(vOP.x)<.74&&vOP.y<${inn?'(abs(vOP.x)>.70?-.79:-.875)':'-.62'}`:`vOP.z>-4.34&&vOP.z<${LB4?"-.72":"-2.12"}&&abs(vOP.x)<.64&&vOP.y<${inn?'-1.085':'-.95'}`;}
function glbMat(srcM,scheme,own){const key=srcM.uuid+'|'+scheme+'|'+own;if(GLB.mats[key])return GLB.mats[key];
  const glass=srcM.transparent||srcM.opacity<1;
  const pbr=!glass&&renderer.capabilities.isWebGL2,kd=DE||LB4||scheme==='od'?'paint':'metal',m=pbr?gxStd({map:srcM.map||null,color:srcM.map?0xffffff:srcM.color.getHex(),side:own?THREE.DoubleSide:THREE.FrontSide},kd):new THREE.MeshPhongMaterial({map:srcM.map||null,color:srcM.map?0xffffff:glass?0x7f9498:srcM.color.getHex(),shininess:glass?140:scheme==='od'?14:46,specular:glass?0xe8eef2:scheme==='od'?0x222222:0x666660,transparent:glass,opacity:glass?.3:1,depthWrite:!glass,side:own?THREE.DoubleSide:THREE.FrontSide});
  if(m.map)m.map.encoding=renderer.outputEncoding;
  const od=scheme==='od'&&!glass&&srcM.name==='tex';
  m.onBeforeCompile=sh=>{
    sh.uniforms.uBay=BAYU;sh.uniforms.uFP=own?GLFP:{value:0};if(own){sh.uniforms.uNear=NEARU;sh.uniforms.uDk=GLDK;sh.uniforms.uIN=GLIN;sh.uniforms.uKB=NEARB;if(glass)Object.assign(sh.uniforms,CUU);}
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vON;varying vec3 vOP;attribute float gxo;varying float vGO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGO=gxo;vOP=position;vWP=(modelMatrix*vec4(position,1.0)).xyz;vON=normal;');
    let f=sh.fragmentShader.replace('void main() {','void main() {\nif(uBay>.5&&distance(vWP,cameraPosition)<330.0&&'+bayGLSL(0)+')discard;').replace('#include <common>','#include <common>\nuniform float uBay;varying float vGO;varying vec3 vOP;varying vec3 vWP;varying vec3 vON;'+(own?'uniform float uNear;uniform float uFP;uniform float uDk;uniform float uIN;uniform float uKB;':'uniform float uFP;'));
    /* pandangan gunner He 111: struktur dekat (rangka kaca, dinding) dalam bayang kabin, bukan disinari matahari dari luar */
    if(own&&!glass)f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','if(uIN>.5){float lm=dot(outgoingLight,vec3(.33));outgoingLight=mix(outgoingLight,vec3(lm)*vec3(1.0,1.0,.97),.65);outgoingLight*=lm>.34?(.34+(lm-.34)*.35)/lm:1.0;}if(uFP>0.5&&uDk<0.5){float lm=dot(outgoingLight,vec3(.33));outgoingLight*=lm>.42?(.42+(lm-.42)*.32)/lm:1.0;}if(uFP>0.5&&uDk>0.5)outgoingLight*=mix(.62,1.0,smoothstep(1.4,7.0,distance(vWP,cameraPosition)));if(uFP>0.5&&uDk>0.5&&!gl_FrontFacing)outgoingLight*=.7;\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );');
    if(own&&!DE)f=f.replace('void main() {','void main() {\nif(vOP.y>'+(LB4?'.9':'1.0')+'&&vOP.y<1.36&&length(vec2(vOP.x,(vOP.z+6.39)*.942))<.412||length(vec3(vOP.x,vOP.y+1.58,(vOP.z+.1699)*.942))<.575)discard;');   /* lubang bumbung di bawah kubah atas: dulu kulit bumbung menembusi kepala Hank */
    if(own)f=f.replace('void main() {','void main() {\nif(uNear>0.0&&distance(vWP,cameraPosition)<uNear&&!(uKB>0.5&&vWP.y<cameraPosition.y-.3))discard;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=(gl_FrontFacing?1.0:-1.0);');
    if(od)f=f.replace('#include <map_fragment>',`#include <map_fragment>
      {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float sat=(mx-mn)/max(mx,.001);
       float metal=(1.0-smoothstep(.2,.28,sat))*smoothstep(.25,.4,mx)*(1.0-smoothstep(.9,.95,mx));float up=smoothstep(-.25,.25,normalize(vON).y);
       vec3 od=mix(vec3(.47,.49,.46),vec3(.29,.30,.19),up)*(.78+.3*mx);diffuseColor.rgb=mix(c,od,metal);}`);
    if(glass)f=f.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`{float fr=pow(1.0-clamp(abs(dot(normalize(-vViewPosition),normal)),0.0,1.0),2.2);
      vec3 rv=reflect(normalize(vViewPosition),normal);float sk=smoothstep(-.25,.55,rv.y);vec3 env=mix(vec3(.36,.38,.33),vec3(.80,.87,.93),sk)+vec3(.25)*smoothstep(.55,.7,rv.y)*(1.0-smoothstep(.7,.85,rv.y));
      float kf=1.0-max(uFP,${own?'max(uIN,uCr)':'0.0'})*.92;outgoingLight=mix(outgoingLight,env,(.22+fr*.55)*kf);diffuseColor.a=clamp((diffuseColor.a+.1+fr*.62)*kf,0.0,.88)*mix(1.0,smoothstep(1.8,3.2,distance(vWP,cameraPosition)),max(uFP,${own?'max(uIN,uCr)':'0.0'}));}
      ${own?CUA:''}
      gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);   /* kaca: pantulan langit Fresnel, jernih bila dilihat terus */
    if(own&&glass)f=f.replace('void main() {',CUG+'void main() {');
    if(pbr)f=gxPbr(f,kd,own).replace('#include <aomap_fragment>','{float ao=1.0-clamp(vGO,0.0,1.0)*.85;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;}');sh.fragmentShader=f;if(own&&!glass)ripSh(sh);};
  m.customProgramCacheKey=()=>key.split('|').slice(1).join('|')+(od?'od':'')+(glass?'gl':'')+(pbr?'pbr'+kd:'');
  return GLB.mats[key]=m;}
const CUA=`{vec3 q=vOP;q.z*=.942;vec3 an=abs(vON);vec2 u=an.x>max(an.y,an.z)?q.zy:an.y>an.z?q.zx:vec2(q.x*sign(q.x+.0001),q.y);
      if(uFr>.01){float nr=1.0-smoothstep(.55,1.15,distance(vWP,cameraPosition));float k=uFr*mix(1.0,uWk,nr);float c=k>.01?cuIce(u,k):0.0;c=clamp(c,0.0,.93);outgoingLight=mix(outgoingLight,uCL*vec3(.90,.95,1.0)*(.72+.36*c),c/max(c+diffuseColor.a*(1.0-c),.001));diffuseColor.a=c+diffuseColor.a*(1.0-c);}
      if(uRn>.01){vec2 d=cuDrop(u,uRn,uCT);float a=(d.x*.34+d.y*.55)*mix(.45,1.0,smoothstep(.15,.7,distance(vWP,cameraPosition)));outgoingLight=mix(outgoingLight,uCL*(.62+.55*d.y),a/max(a+diffuseColor.a*(1.0-a),.001));diffuseColor.a=a+diffuseColor.a*(1.0-a);}}`;
/* ---- bola B-17: separuh belakang ialah plat logam (pintu dan perisai), hanya bahagian depan berkaca; dalamnya bertutup penuh ---- */
let blIn=null;
function ballShell(H){const g=H.g,p=g.attributes.position,uv=g.attributes.uv,I=g.index.array,gl=[],mt=[],qi=H.src.findIndex(m=>m.transparent||m.opacity<1),q0=H.src.findIndex(m=>!(m.transparent||m.opacity<1));if(qi<0||q0<0)return;
  const gl0=[];let bu=null,bs=9;const PZ=-.055/BZ,nX=[],nN=[],nU=[],n=p.count,nor=g.attributes.normal,add=(a,b,f)=>{const o=n+nX.length/3,L=(A,k)=>{const x=A.array,z=A.itemSize;for(let c=0;c<z;c++)k.push(x[a*z+c]+(x[b*z+c]-x[a*z+c])*f);};L(p,nX);L(nor,nN);if(bu)nU.push(bu[0],bu[1]);else nU.push(0,0);return o;};
  for(const q of g.groups)if(q.materialIndex===q0)for(let i=q.start;i<q.start+q.count;i+=3){let x=0,y=0,z=0;for(let k=0;k<3;k++){x+=p.getX(I[i+k])/3;y+=p.getY(I[i+k])/3;z+=p.getZ(I[i+k])*BZ/3;}const l=Math.hypot(x,y,z),s=Math.abs(x/l+.92)+Math.abs(y/l-.25);if(s<bs){bs=s;bu=[uv.getX(I[i]),uv.getY(I[i])];}(-z/l>.60&&y/l>-.20&&y/l<.10&&Math.abs(x/l)<.52?gl0:mt).push([I[i],I[i+1],I[i+2]]);}
  /* kaca dibelah tepat pada satu satah: depan kekal kaca, belakang jadi plat (tepi lurus, bukan bergerigi) */
  for(const q of g.groups)if(q.materialIndex===qi)for(let i=q.start;i<q.start+q.count;i+=3){const t=[I[i],I[i+1],I[i+2]],fr=[],bk=[];for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],da=p.getZ(a)-PZ,db=p.getZ(b)-PZ;(da<=0?fr:bk).push(da<=0?a:add(a,a,0));if((da<=0)!==(db<=0)){const f=da/(da-db);fr.push(add(a,b,f));bk.push(add(a,b,f));}}
    for(let k=2;k<fr.length;k++)gl.push(fr[0],fr[k-1],fr[k]);for(let k=2;k<bk.length;k++)mt.push([bk[0],bk[k-1],bk[k]]);}
  /* kubah penutup atas (licin) + rim di sempadan kaca */
  const vt=(x,y,z,nx,ny,nz)=>{nX.push(x,y,z/BZ);nN.push(nx,ny,nz);nU.push(bu[0],bu[1]);return n+nX.length/3-1;},R=.592,cp=(e,a,r)=>[r*Math.cos(e)*Math.sin(a),r*Math.sin(e),-r*Math.cos(e)*Math.cos(a)],cap=[];
  for(let i=0;i<8;i++)for(let j=0;j<36;j++){const e0=.52+i*.1311,e1=e0+.1311,a0=j*.17453,a1=a0+.17453;for(const T of [[cp(e0,a0,R),cp(e1,a1,R),cp(e1,a0,R)],[cp(e0,a0,R),cp(e0,a1,R),cp(e1,a1,R)]]){const [A,B,C]=T,ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],wx=C[0]-A[0],wy=C[1]-A[1],wz=C[2]-A[2],dt=(uy*wz-uz*wy)*A[0]+(uz*wx-ux*wz)*A[1]+(ux*wy-uy*wx)*A[2];if(dt<0)T.reverse();cap.push(T.map(v=>vt(v[0],v[1],v[2],v[0]/R,v[1]/R,v[2]/R)));}}
  for(const t of cap)mt.push(t);
  const P=new Float32Array(p.array.length+nX.length),N=new Float32Array(P.length),U=new Float32Array(uv.array.length+nU.length);P.set(p.array);P.set(nX,p.array.length);N.set(nor.array);N.set(nN,nor.array.length);U.set(uv.array);U.set(nU,uv.array.length);for(let i=0;i<P.length;i+=3){const r=Math.hypot(P[i],P[i+1],P[i+2]*BZ);if(r>.600){const k=.600/r;P[i]*=k;P[i+1]*=k;P[i+2]*=k;}}   /* telinga di sisi diratakan ke sfera: dulu menembusi badan kapal bila bola berpusing */
  const mi=mt.flat(),bc=bolCut(P,N,U,mi);
  /* lapisan dalam: plat yang sama ditarik 2% ke dalam + kubah penutup atas, tekstur panel dan rivet ikut sudut */
  const V=[],T=[],put=a=>{const az=v=>Math.atan2(v[0],-v[2]*BZ),b=az([a[0][0]+a[1][0]+a[2][0],0,a[0][2]+a[1][2]+a[2][2]]);for(const v of a){let w=az(v);while(w-b>3.1416)w-=6.2832;while(w-b<-3.1416)w+=6.2832;V.push(v[0],v[1],v[2]);T.push(w/6.2832+.5,Math.atan2(v[1],Math.hypot(v[0],v[2]*BZ))/3.1416+.5);}};
  for(let i=0;i<bc.I.length;i+=3)put([0,1,2].map(j=>{const v=bc.I[i+j];return[bc.P[v*3]*.975,bc.P[v*3+1]*.975,bc.P[v*3+2]*.975];}));
  blIn=new THREE.BufferGeometry();blIn.setAttribute('position',new THREE.Float32BufferAttribute(V,3));blIn.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));{const nn=[];for(let i=0;i<V.length;i+=3){const l=Math.hypot(V[i],V[i+1],V[i+2])||1;nn.push(-V[i]/l,-V[i+1]/l,-V[i+2]/l);}blIn.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));}
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(new THREE.BufferAttribute(new Uint32Array([...mi,...gl]),1));g.clearGroups();g.addGroup(0,mi.length,q0);g.addGroup(mi.length,gl.length,qi);
  {const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(bc.P,3));G.setAttribute('normal',new THREE.BufferAttribute(bc.N,3));G.setAttribute('uv',new THREE.BufferAttribute(bc.U,2));G.setIndex(new THREE.BufferAttribute(new Uint32Array([...bc.I,...gl]),1));G.addGroup(0,bc.I.length,q0);G.addGroup(bc.I.length,gl.length,qi);GLB.hsOwn=G;}}
function ballIn(hs){if(!blIn||hs.userData.bi)return;const W=1024,Hh=512,c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d');x.fillStyle='#5b6150';x.fillRect(0,0,W,Hh);
  let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rn()<.5?'20,22,16':'150,155,135'},${(rn()*.07).toFixed(3)})`;x.fillRect(rn()*W,rn()*Hh,4+rn()*50,2+rn()*8);}
  const Ls=[],vl=u=>Ls.push([u*W,0,u*W,Hh]),hl=v=>Ls.push([0,v*Hh,W,v*Hh]);for(let i=0;i<12;i++)vl(i/12);[.16,.33,.5,.68,.82].forEach(v=>hl(1-v));
  for(const l of Ls){const h=l[1]===l[3];x.fillStyle='rgba(120,126,108,.55)';h?x.fillRect(0,l[1]-9,W,18):x.fillRect(l[0]-8,0,16,Hh);x.strokeStyle='rgba(12,14,10,.75)';x.lineWidth=1.6;x.beginPath();if(h){x.moveTo(0,l[1]+9);x.lineTo(W,l[1]+9);}else{x.moveTo(l[0]+8,0);x.lineTo(l[0]+8,Hh);}x.stroke();for(let t=6;t<(h?W:Hh);t+=13){const X=h?t:l[0],Y=h?l[1]:t;x.fillStyle='rgba(18,20,14,.7)';x.beginPath();x.arc(X+.7,Y+.9,2.5,0,6.3);x.fill();x.fillStyle='rgba(176,182,160,.8)';x.beginPath();x.arc(X,Y,1.8,0,6.3);x.fill();}}
  const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(.5,'rgba(0,0,0,.08)');g.addColorStop(1,'rgba(0,0,0,.30)');x.fillStyle=g;x.fillRect(0,0,W,Hh);
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;t.encoding=renderer.outputEncoding;const m=new THREE.Mesh(blIn,new THREE.MeshLambertMaterial({map:t,side:THREE.BackSide}));m.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directDiffuse*=.45;');};hs.add(m);hs.userData.bi=m;}
const glbMats=(src,scheme,own)=>src.map(s=>glbMat(s,scheme||'od',own));
function glbApplyTo(g,i,own){
  if(i===undefined)i=g.userData.livI||0;if(own===undefined)own=g===bomber;
  const body=g.children[0],scheme=LB4?'orig':JV?'od':(LIVD[i]&&LIVD[i].gp)||'orig';
  if(!DE&&!LB4&&!GLB.chkC){GLB.chkC=1;chkCut(GLB.hull.g);}
  body.geometry=GLB.hull.g;body.material=glbMats(GLB.hull.src,scheme,own);
  // buang decal lama (nombor kod, ekor, kesan ekzos) — model ada tanda sendiri; nose art diletak semula
  g.children.slice().forEach(c=>{if(c!==body&&c.isMesh&&c.material&&c.material.polygonOffset)g.remove(c);});
  if(g.userData.doors)g.userData.doors.forEach(d=>d.visible=false);
  g.userData.props.forEach((pg,k)=>{pg.children.slice().forEach(c=>{if(!c.material.isDisc)pg.remove(c);});
    const hs=hubSplit(GLB.props[k].g,.42),pm=glbMats(GLB.props[k].src,'metal',false),hm=new THREE.Mesh(hs.hub,pm);hm.userData.hub=true;pg.add(new THREE.Mesh(hs.blade,pm),hm);const h=GLB.hubs[k];pg.position.set(h.x,h.y,h.z);});
  g.userData.eng.forEach((e,k)=>{const h=GLB.hubs[k];e.set(h.x,h.y+.1,h.z+2.4);});
  if(g.userData.glows)g.userData.glows.forEach((s,k)=>{const h=GLB.hubs[k];s.position.set(h.x,h.y,h.z+2.6);});
  if(g.userData.gunPiv)g.userData.gunPiv.forEach((pv,k)=>{pv.position.set(GPIV[k][0][0],GPIV[k][0][1],GPIV[k][0][2]);const G=GLB.guns&&GLB.guns[k];if(G){pv.children.slice().forEach(c=>pv.remove(c));pv.add(new THREE.Mesh(G.g,glbMats(G.src,'orig',false)));}
    if(k===7&&!LB4&&GLB.guns&&GLB.guns[2]){pv.children.slice().forEach(c=>pv.remove(c));let gm=GLB.g7m;if(!gm){gm=glbMats(GLB.guns[2].src,'orig',false);const c=x=>{x=x.clone();if(x.roughness!==undefined)x.roughness=Math.max(.8,x.roughness);if(x.metalness!==undefined)x.metalness*=.25;if(x.specular)x.specular.multiplyScalar(.2);return x;};gm=GLB.g7m=Array.isArray(gm)?gm.map(c):c(gm);}
      const q=new THREE.Mesh(GLB.guns[2].g,gm);pv.add(q);pv.position.set(0,.77,-1.55);}else if(k===7){pv.userData.off=true;pv.visible=false;}   /* model asal tiada senapang radio: guna .50 tunggal yang sama dengan waist */
    const H=NCH&&k===5?null:GLB.hs&&GLB.hs[k];if(NCH&&k===5&&G){pv.children.slice().forEach(c=>pv.remove(c));pv.add(new THREE.Mesh(GLB.guns[2].g,glbMats(GLB.guns[2].src,'orig',false)));}if(H&&!pv.userData.hs){const hm=new THREE.Mesh(own&&k===1&&GLB.hsOwn?GLB.hsOwn:H.g,glbMats(H.src,scheme,own));hm.position.copy(pv.position);g.userData.gunGrp.add(hm);pv.userData.hs=hm;pv.userData.hsY=k!==1;}if(k===1&&own&&pv.userData.hs)ballIn(pv.userData.hs);if(k===1&&own&&pv.children[0]&&!pv.userData.ds){pv.userData.ds=1;const e=pv.children[0],f=x=>{const y=x.clone();y.onBeforeCompile=x.onBeforeCompile;y.customProgramCacheKey=x.customProgramCacheKey;if(y.specular)y.specular.multiplyScalar(.12);if(y.shininess)y.shininess=12;return y;};e.material=Array.isArray(e.material)?e.material.map(f):f(e.material);}});
  if(NCH&&GLB.rib&&!g.userData.rib){const q=g.userData.rib=new THREE.Mesh(GLB.rib,jvRibM());g.add(q);}
  if(!g.userData.wup){const w=new THREE.Mesh(GLB.wup.g,glbMats(GLB.wup.src,scheme,own));g.add(w);g.userData.wup=w;}
  glbCrew(g);
  if(!DE&&GLB.guns&&GLB.guns[6]&&!g.userData.chk0){const p=GPIV[6][0],m=g.userData.chk0=new THREE.Mesh(GLB.guns[6].g,glbMats(GLB.guns[6].src,'orig',false));m.position.set(-p[0],p[1],p[2]);m.rotation.set(-.10,-.80,0,'YXZ');m.scale.copy(g.userData.gunPiv[6].scale);g.userData.gunPiv[6].parent.add(m);}
  g.userData.liv=null;   /* tanda asal model dipakai; tiada decal kita */
}
/* model asal ada satu senapang pipi kanan yang bersatu dengan badan: buang bahagian yang bersambung itu, jadi tiada senapang berganda */
function chkCut(g){const p=g.attributes.position,I=g.index,n=p.count,U=new Int32Array(n),M=new Map(),v=new THREE.Vector3();for(let i=0;i<n;i++)U[i]=i;const f=x=>{while(U[x]!==x)x=U[x]=U[U[x]];return x;};
  for(let i=0;i<n;i++){v.fromBufferAttribute(p,i);const k=Math.round(v.x*2000)+'_'+Math.round(v.y*2000)+'_'+Math.round(v.z*2000),q=M.get(k);if(q===undefined)M.set(k,i);else U[f(i)]=f(q);}
  const A=I.array;for(let i=0;i<A.length;i+=3){U[f(A[i])]=f(A[i+1]);U[f(A[i+1])]=f(A[i+2]);}
  const B=new Map();for(let i=0;i<n;i++){v.fromBufferAttribute(p,i);const r=f(i);let b=B.get(r);if(!b)B.set(r,b=new THREE.Box3());b.expandByPoint(v);}
  const X=new Set();B.forEach((b,r)=>{if(b.min.x>.80&&b.max.x<2.6&&b.min.y>-.34&&b.max.y<-.18&&b.min.z>-11.6&&b.max.z<-9.4)X.add(r);});
  let c=0;for(let i=0;i<A.length;i+=3)if(X.has(f(A[i]))){A[i+1]=A[i+2]=A[i];c++;}I.needsUpdate=true;GLB.chkN=[X.size,c,[...X].map(r=>{const b=B.get(r);return [b.min,b.max].map(q=>q.toArray().map(e=>+e.toFixed(2)));})];}
/* kru dan peralatan dalam (model asal tiada): satu mesh warna-bucu setiap kapal, kru turret atas ikut kubah */
const CREWM=new THREE.MeshLambertMaterial({vertexColors:true});
/* gunner yang berdiri memegang senapang tangan: mesh sendiri, badan berpusing ikut arah senapang (had ±55° dari arah tingkap) */
function crewFollow(g,parent,items,bz){bz=bz||BZ;const L=g.userData.fol||(g.userData.fol=[]);
  items.forEach(([o,x,y,z,ry,s,k])=>{const me=new THREE.Mesh(crewGeo([[o,0,0,0,0,s]],1),CREWM);me.position.set(x,y,z/bz);me.rotation.y=ry;me.scale.z=1/bz;parent.add(me);L.push({me,k,ry0:ry,r:CGEO[DALF+'_gun_l']?WGR:0});});}
const _fd2=new THREE.Vector3(),WGR=DE?.52:.50;   /* jarak badan dari paksi senapang */
function crewFollowStep(m,dt){const L=m.userData.fol;if(!L)return;const pv=m.userData.gunPiv;if(!pv)return;
  for(const f of L){const p=pv[f.k];if(!p)continue;_fd2.set(0,0,-1).applyQuaternion(p.quaternion);const yw=Math.atan2(-_fd2.x,-_fd2.z);let d=yw-f.ry0;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;
    const want=f.ry0+Math.max(-.95,Math.min(.95,d))*.85;f.me.rotation.y+=(want-f.me.rotation.y)*Math.min(1,dt*6);
    if(f.r){const a=f.me.rotation.y;f.me.position.x=p.position.x+Math.sin(a)*f.r;f.me.position.z=p.position.z+Math.cos(a)*f.r/BZ;}}}   /* tangan kekal di pemegang: badan mengelilingi paksi senapang */
function crewGeo(items,bz){bz=bz||BZ; // items: [Object3D, x,y,z(m mentah), rotY, skala]
  const P=[],N=[],C=[],H=[],M=new THREE.Matrix4(),NM=new THREE.Matrix3(),v=new THREE.Vector3(),root=new THREE.Group();
  items.forEach(([o,x,y,z,ry,s])=>{o.position.set(x,y,z/bz);o.rotation.y=ry||0;o.scale.set(s||1,s||1,(s||1)/bz);root.add(o);});
  root.updateMatrixWorld(true);
  /* figura mkFig diganti dengan model kru sebenar bila sudah dimuat */
  const FG=[];root.traverse(m=>{if(m.userData.fig){const o=cgFind(m.userData.fig);if(o)FG.push([m,o]);}});
  const HDS=[];FG.forEach(([m,o],fi)=>{M.copy(m.matrixWorld);NM.getNormalMatrix(M);const F=m.userData.fig,dy=CGY[F.p]||0,hc=CGL==='h'&&CGH[(F.f==='de'?'de':'us')+(CGP[F.p]||F.p)],tn=CGT[(F.n||0)%CGT.length],wh=CGL!=='h'&&CGH[(F.f==='de'?'de':'us')+(CGP[F.p]||F.p)],wp=wh?new THREE.Vector3(wh[0],wh[1]-.11+dy,wh[2]).applyMatrix4(M):null,wid=(F.n===undefined?10:F.n)+1;
    let hd=null;if(hc){hd={P:[],N:[],C:[],B:{P:[],N:[],C:[]},m:M.clone(),n:F.n,p:F.p,dy,hc};HDS.push(hd);}
    for(let q=0;q<o.i.length;q++){const k=o.i[q]*3;
      if(hc&&q%3===0){let a=0,b=0,c=0;for(let w=0;w<3;w++){const r=o.i[q+w]*3;a+=o.p[r]/24000;b+=o.p[r+1]/24000;c+=o.p[r+2]/24000;}hd.on=Math.hypot(a,b-hc[1],c-hc[2])<.175&&b>hc[1]-.125+Math.max(0,c-hc[2])*.5;{const w=o.i[q]*3,cr=o.c[w],cb=o.c[w+2],lt=cr>76&&cr<cb*1.62;if(lt&&b<hc[1]-.06&&Math.hypot(a,c-hc[2]-.02)>.072&&c>hc[2]-.07)hd.on=false;}if(F.f==='de'&&c>hc[2]+.07&&b<hc[1]-.015)hd.on=false;hd.bt=hd.on&&b<hc[1]-.075&&c>hc[2]-.05;if(hd.bt){let dk=0;for(let w=0;w<3;w++){const r=o.i[q+w]*3;if(o.c[r]<66&&o.c[r+1]<66&&o.c[r+2]<66)dk++;}if(dk===3)hd.bt=false;}}
      if(hc&&hd.on){v.set(o.p[k]/8000,o.p[k+1]/8000-hc[1]+.11,o.p[k+2]/8000-hc[2]);hd.P.push(v.x,v.y,v.z);hd.N.push(o.n[k]/127,o.n[k+1]/127,o.n[k+2]/127);hd.C.push(o.c[k]/255,o.c[k+1]/255,o.c[k+2]/255);if(!hd.bt)continue;}   /* badan figura kapal sendiri: mesh sendiri, boleh tunduk/terhuyung */
      if(hd&&hd.B){hd.B.P.push(o.p[k]/8000,o.p[k+1]/8000+dy,o.p[k+2]/8000);hd.B.N.push(o.n[k]/127,o.n[k+1]/127,o.n[k+2]/127);hd.B.C.push(Math.min(1,o.c[k]/255*tn[0]),Math.min(1,o.c[k+1]/255*tn[1]),Math.min(1,o.c[k+2]/255*tn[2]));continue;}   /* jalur leher disimpan pada badan juga supaya tiada celah bila menoleh */
      v.set(o.p[k]/8000,o.p[k+1]/8000+dy,o.p[k+2]/8000).applyMatrix4(M);P.push(v.x,v.y,v.z);if(wh){const hy=o.p[k+1]/8000-wh[1],hr=Math.hypot(o.p[k]/8000,o.p[k+2]/8000-wh[2]);while(H.length<P.length/3*4-4)H.push(0);H.push(wp.x,wp.y,wp.z,hr<.19&&hy>-.12?wid+clamp((hy+.12)/.07,0,1)*.98:0);}v.set(o.n[k],o.n[k+1],o.n[k+2]).applyMatrix3(NM).normalize();N.push(v.x,v.y,v.z);C.push(Math.min(1,o.c[k]/255*tn[0]),Math.min(1,o.c[k+1]/255*tn[1]),Math.min(1,o.c[k+2]/255*tn[2]));}m.parent.remove(m);});
  root.traverse(m=>{if(!m.isMesh)return;let G=m.geometry.index?m.geometry.toNonIndexed():m.geometry;M.copy(m.matrixWorld);NM.getNormalMatrix(M);const col=m.material.color||new THREE.Color(0x333333);
    const pa=G.attributes.position,na=G.attributes.normal;for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(na,i).applyMatrix3(NM).normalize();N.push(v.x,v.y,v.z);C.push(col.r,col.g,col.b);}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));if(H.length){while(H.length<P.length/3*4)H.push(0);g.setAttribute('aH',new THREE.Float32BufferAttribute(H,4));}g.computeBoundingSphere();if(HDS.length)g.userData.heads=HDS;return g;}
function crewProps(){const L=c=>new THREE.MeshLambertMaterial({color:c}),grp=new THREE.Group(),bx=(w,h,d,x,y,z,c)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),L(c));q.position.set(x,y,z);grp.add(q);},
  cy=(r,h,x,y,z,c,rx)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10),L(c));q.position.set(x,y,z);q.rotation.x=rx||0;grp.add(q);};
  // Norden bombsight di hidung
  bx(.2,.18,.28,0,-.2,-10.3,0x2a2c26);cy(.05,.12,0,-.06,-10.34,0x1a1b18);bx(.28,.05,.32,0,-.32,-10.3,0x55584c);cy(.04,.24,0,-.46,-10.3,0x3a3c34);
  // lantai hidung, kerusi pengebom
  bx(1.25,.04,2.1,0,-.82,-9.6,0x3a3d30);bx(.36,.06,.34,0,-.46,-9.5,0x4a4636);cy(.035,.34,0,-.64,-9.5,0x2a2c26);
  // meja navigator + kotak radio kecil
  bx(.5,.04,.6,-.72,-.05,-8.9,0x6b5a3c);bx(.25,.3,.2,-.8,.15,-8.55,0x3d4232);
  grp.children.forEach(q=>q.position.z=q.position.z);return grp;}
function glbCrew(g){
  if(g.userData.crew)return;CGL=g===bomber?'h':'l';const fig=(p,c,n)=>{const q=mkFig(p,c,0);q.userData.fig.n=n;return q;};
  const S=[[fig('sit',0x5b4a32,5),0,-.78,-9.55,0,.82],          // pengebom
    [fig('sit',0x5b4a32,8),-.4,-.3,-7.05,0,.92],[fig('sit',0x6a5a40,9),.4,-.3,-7.05,0,.92],   // juruterbang
    CGEO.us_desk_l?[fig('desk',0x6a5a40,7),...d7v(-.14,-.88,-1.3),D7Y*Math.PI/2,.9]:[fig('sit',0x6a5a40),.32,-.32,-1.55,Math.PI/2,.85]];            // operator radio di meja (nampak melalui tingkap bumbung)
  const m=new THREE.Mesh(crewGeo(S),CREWM);m.userData.lod=1;g.userData.gunGrp.add(m);
  {const pr=new THREE.Mesh(crewGeo([[crewProps(),0,0,0,0,1]]),CREWM);m.add(pr);g.userData.radO=pr;}   /* perabot hidung ringkas: diganti dalaman penuh bila dekat */
  {const sh=new THREE.Group(),q=new THREE.Mesh(new THREE.BoxGeometry(.62,.5,.04),new THREE.MeshLambertMaterial({color:0x34362e}));q.position.set(0,.28,10.55);sh.add(q);   /* penembak ekor + perisai: mesh sendiri supaya hilang bersama ekor yang patah */
   const tz=new THREE.Mesh(crewGeo([[fig('kneel',0x5b4a32,4),0,-.4,10.2,Math.PI,.85],...(g===bomber?[]:[[sh,0,0,0,0,1]])]),CREWM);m.add(tz);g.userData.crewZ=tz;}
  const pv=g.userData.gunPiv&&g.userData.gunPiv[0];
  if(pv&&pv.userData.hs){const tg=new THREE.Mesh(crewGeo([[fig('up',0x5b4a32,0),0,-1.62,0,0,.95]]),CREWM);tg.position.set(0,0,0);pv.userData.hs.add(tg);tg.userData.lod=1;g.userData.crewT=tg;}
  const bp=g.userData.gunPiv&&g.userData.gunPiv[1];
  if(bp&&bp.userData.hs){const f=fig('sit',0x5b4a32);f.rotation.x=1.05;const gb=new THREE.Group();gb.add(f);const tb=new THREE.Mesh(crewGeo([[gb,0,-.3,-.2,0,.5]]),CREWM);tb.userData.lod=1;bp.userData.hs.add(tb);g.userData.crewB=tb;}
  g.userData.crew=m;
  crewFollow(g,m,[[fig('stand',0x5b4a32,2),-.45,CGEO.us_gun_l?-.785:-.98,2.5,Math.PI/2,.88,2],[fig('stand',0x6a5a40,3),.45,CGEO.us_gun_l?-.785:-.98,2.5,-Math.PI/2,.88,3]]);   // waist: badan ikut pusing senapang
  const nv=new THREE.Mesh(crewGeo([[fig('kneel',0x6a5a40,6),0,0,0,0,.84]]),CREWM);nv.userData.lod=1;g.userData.gunGrp.add(nv);g.userData.navF=nv;navSide(g,-1);}
function navSide(g,sd){const nv=g.userData.navF;if(!nv||nv.userData.sd===sd)return;nv.userData.sd=sd;   /* navigator melutut di senapang cheek yang sedang diguna */
  nv.position.set(sd*.42,-.8,-9.2/BZ);nv.rotation.y=sd<0?Math.PI*.3:-Math.PI*.3;}
function glbNoseArt(g,i){ // nose art kau di kiri/kanan hidung (raycast ke badan baharu)
  g.updateMatrixWorld(true);const body=g.children[0];const D=LIVD[i];if(!D)return;
  const cv=mkCv(256,160,artFn(i));cv.redraw(0);const mt=new THREE.MeshLambertMaterial({map:cv.tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  [-1,1].forEach(sd=>{const o=g.localToWorld(new THREE.Vector3(sd*6,.2,-9.15)),d=new THREE.Vector3(-sd,0,0).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));rcL.set(o,d);rcL.far=12;const h=rcL.intersectObject(body,false)[0];if(!h)return;
    const n=h.face.normal.clone().transformDirection(body.matrixWorld);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.0),mt);m.position.copy(h.point).addScaledVector(n,.025);m.lookAt(m.position.clone().add(n));scene.add(m);g.attach(m);});
  g.userData.liv={redraw:(t,gen,kl)=>cv.redraw(t,kl)};
}
/* muat geometri (base64 dalam JSON) + tekstur PNG melalui fetch: tiada data:/blob: URL, selamat dalam app Claude */
function glbLoad(){
  const dec=ldArr;
  const img=f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap?createImageBitmap(b):new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=URL.createObjectURL(b);}));
  fetch(LB4?'lbgeo.json':'b17geo.json').then(r=>{if(!r.ok)throw new Error('b17geo '+r.status);return r.json();}).then(J=>{
    const texF=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))].map(f=>JV&&!LBR&&f==='b17_tex.png'?'b17e_tex.png':f);
    return Promise.all(texF.map(f=>img(f).then(im=>[f,im]))).then(L=>{const T={};L.forEach(([f,im])=>{const t=new THREE.Texture(im);t.flipY=false;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;T[f]=t;});if(JV&&!LB4)T['b17_tex.png']=T['b17e_tex.png'];
      const M={};for(const k in J.mats){const d=J.mats[k];const m=new THREE.MeshBasicMaterial({map:d.tex?T[d.tex]:null,color:new THREE.Color(d.c[0],d.c[1],d.c[2]),transparent:!!d.blend,opacity:d.c[3]});m.name=k;M[k]=m;}
      const S=new THREE.Group();for(const n in J.meshes){const o=J.meshes[n],g=new THREE.Group();g.name=n;g.position.fromArray(o.t);
        o.prims.forEach(p=>{const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(dec(p.pos,Float32Array),3));G.setAttribute('normal',new THREE.BufferAttribute(dec(p.nrm,Float32Array),3));if(p.uv)G.setAttribute('uv',new THREE.BufferAttribute(dec(p.uv,Float32Array),2));G.setIndex(new THREE.BufferAttribute(dec(p.idx,Uint32Array),1));g.add(new THREE.Mesh(G,M[p.mat]));});
        S.add(g);}
      CREWP.then(()=>glbBuild({scene:S}));});
  }).catch(e=>console.warn('B17 model',e));
}
function glbBuild(gl){{try{
    const S=gl.scene,get=n=>S.getObjectByName(n);
    GLB.hull=glbMerge(get('hull'));if(JV&&!LB4)jvBelly(GLB.hull);GLB.lo=glbMerge(get('hull_lo'));if(JV&&!LB4)jvLo(GLB.lo.g);GLB.gear=glbMerge(get('gear'));GLB.wup=glbMerge(get('wheelup'));byHull(GLB.hull);if(NCH){const p=GLB.hull.g.attributes.position,o=GLB.hull.g.attributes.gxo;if(o)for(let i=0;i<p.count;i++)if(p.getY(i)<-.8&&p.getZ(i)*BZ<-7.5)o.setX(i,0);}
    GLB.guns=[];for(let k=0;k<8;k++){const o=get('gun'+k);if(o){const p=o.clone();p.position.set(0,0,0);GLB.guns[k]=glbMerge(p);}const h=get('hs'+k);if(h){const q=h.clone();q.position.set(0,0,0);(GLB.hs=GLB.hs||[])[k]=glbMerge(q);if(k===1)ballShell(GLB.hs[1]);}}
    for(let k=0;k<4;k++){const o=get('prop'+k);GLB.hubs.push(o.position.clone());const p=o.clone();p.position.set(0,0,0);GLB.props.push(glbMerge(p));}
    // kedudukan turret/senapang, enjin dan kokpit ikut model sebenar (z praskala BZ)
    const Z=x=>x/BZ;
    const NT=[[0,1.62,Z(-6.0)],[0,-1.6,Z(-.17)],[-.6,.28,Z(2.62)],[.6,.28,Z(2.62)],[0,LB4?.86:.17,Z(LB4?11.02:12.02)],NCH?[0,.17,Z(LB4?-9.98:-10.10)]:[0,-.50,Z(-10.62)],[LB4?-.70:-.86,-.1,Z(-9.42)],[0,1.0,Z(-1.0)]];
    TURRETS.forEach((T,k)=>{T.p[0]=NT[k][0];T.p[1]=NT[k][1];T.p[2]=NT[k][2]*BZ;TV[k].set(T.p[0],T.p[1],T.p[2]);});
    const NP=[[[0,1.42,Z(-6.02)],.13,1.6],[[0,-1.58,Z(-.16)],.14,1.6],[[-.92,.20,Z(2.41)],0,1.0],[[.92,.20,Z(2.41)],0,1.0],[[0,LB4?.67:-.08,Z(10.82)],.1,1.4],NCH?[[0,.05,Z(LB4?-10.50:-10.62)],0,1.0]:[[0,-1.40,Z(-10.08)],.2,1.5],[[LB4?-.84:-.98,-.16,Z(-9.33)],0,.9],[[0,1.25,Z(-1.0)],0,1.0]];
    NP.forEach((q,k)=>{GPIV[k][0]=q[0];});
    NT.forEach((t,k)=>{GUNPOS[k][0]=NP[k][0][0]*.6;GUNPOS[k][1]=NP[k][0][1];GUNPOS[k][2]=NP[k][0][2]*BZ;});
    GLB.hubs.forEach((h,k)=>{ENGX[k]=h.x;});
    CKZ=-3.39;CKY=-.34;ckpt.position.z=CKZ;ckpt.position.y=.85+CKY;
    GLB.on=true;B17S.forEach(g=>glbApplyTo(g));
    // gear kapal sendiri (takeoff/landing)
    gearGroup.children.slice().forEach(c=>gearGroup.remove(c));gearGroup.add(new THREE.Mesh(GLB.gear.g,glbMats(GLB.gear.src,'metal',true)));
    // skuadron lain (LOD rendah) dan kapal parkir
    const loM=glbMats(GLB.lo.src,LB4?'orig':'od',false);sqShips.forEach(f=>{f.m.geometry=GLB.lo.g;f.m.material=loM;});
    if(typeof AFX!=='undefined'&&AFX.park){AFX.park.geometry=GLB.lo.g;AFX.park.material=glbMats(GLB.lo.src,LB4?'orig':JV?'od':'metal',false);AFX.gear.geometry=GLB.gear.g;AFX.gear.material=glbMats(GLB.gear.src,'metal',false);GLB.parkY=LB4?2.55:3.13;}
    if(typeof tkLead!=='undefined'&&tkLead&&tkLead.children&&tkLead.children[0]){}
    GLB.on=true;setTurret(cur,false);
  }catch(e){LD.err='build '+e.message;console.warn('GLB',e);}}
}
/* ---------- Patah struktur (model GLB satu badan): sayap / ekor tercabut ikut kerosakan sebenar ---------- */
const GLB_SPL={},DEBR=[];
function glbPieces(geo,key,pred){ // potong ikut satah (ekor: z=cut, sayap: x=+-cut): segi tiga yang merentas satah dibelah, jadi tepi bersih; hasil [badan, bahagian]
  const ck=geo.uuid+key;if(GLB_SPL[ck])return GLB_SPL[ck];
  const P=geo.attributes.position,I=geo.index.array,[kind,cut]=key.split(':'),cx=+cut,ks=Object.keys(geo.attributes),A0={},EX={};let nv=P.count;
  ks.forEach(k=>{A0[k]=geo.attributes[k];EX[k]=[];});const mid={};
  const sd=kind==='tail'?q=>P.getZ(q)-cx:kind==='wl'?q=>-P.getX(q)-cx:q=>P.getX(q)-cx;   /* >0 = bahagian yang tercabut */
  const cutV=(a,b,da,db)=>{const h=a<b?a+'_'+b:b+'_'+a;if(mid[h]!==undefined)return mid[h];const t=da/(da-db);for(const k of ks){const T=A0[k],n=T.itemSize,r=T.array;for(let c=0;c<n;c++)EX[k].push(r[a*n+c]+(r[b*n+c]-r[a*n+c])*t);}return mid[h]=nv++;};
  const mk=()=>({idx:[],groups:[]}),A=mk(),B=mk();
  for(const gr of geo.groups){const a0=A.idx.length,b0=B.idx.length;
    for(let t=gr.start;t<gr.start+gr.count;t+=3){const v=[I[t],I[t+1],I[t+2]];if(v[0]===v[1]&&v[1]===v[2])continue;
      if(pred){const g=q=>[P.getX(q),P.getY(q),P.getZ(q)],a=g(v[0]),b=g(v[1]),c=g(v[2]);(pred(kind,cx,(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3,(a[2]+b[2]+c[2])/3)?B:A).idx.push(...v);continue;}   /* pejuang: ikut pusat segi tiga */
      if(kind!=='tail'&&(P.getZ(v[0])+P.getZ(v[1])+P.getZ(v[2]))/3>=5.6){A.idx.push(...v);continue;}
      const D=v.map(sd),up=D.filter(x=>x>0).length;if(!up){A.idx.push(...v);continue;}if(up===3){B.idx.push(...v);continue;}
      const Z=v.map(q=>P.getZ(q)),X=v.map(q=>P.getX(q)),Y=v.map(q=>P.getY(q));
      if(kind==='tail'){const e=[[0,1],[1,2],[2,0]].map(([m,n])=>Math.hypot(X[m]-X[n],Y[m]-Y[n],Z[m]-Z[n])),L=Math.max(...e),sp=(e[0]+e[1]+e[2])/2,ar=Math.sqrt(Math.max(0,sp*(sp-e[0])*(sp-e[1])*(sp-e[2])));if(L>2.5&&ar/L<.012){B.idx.push(...v);continue;}}   /* wayar antena yang terikat pada ekor ikut ekor */
      const k=up===1?D.findIndex(x=>x>0):D.findIndex(x=>x<=0),a=v[k],b=v[(k+1)%3],c=v[(k+2)%3],da=D[k],p1=cutV(a,b,da,D[(k+1)%3]),p2=cutV(a,c,da,D[(k+2)%3]);
      (up===1?B:A).idx.push(a,p1,p2);(up===1?A:B).idx.push(p1,b,c,p1,c,p2);}
    A.groups.push([a0,A.idx.length-a0,gr.materialIndex]);B.groups.push([b0,B.idx.length-b0,gr.materialIndex]);}
  const at={};for(const k of ks){const T=A0[k],r=new T.array.constructor(T.array.length+EX[k].length);r.set(T.array);r.set(EX[k],T.array.length);at[k]=new THREE.BufferAttribute(r,T.itemSize,T.normalized);}
  const fin=o=>{const g=new THREE.BufferGeometry();for(const k in at)g.setAttribute(k,at[k]);g.setIndex(new THREE.BufferAttribute(new Uint32Array(o.idx),1));o.groups.forEach(([s,c,m])=>{if(c)g.addGroup(s,c,m);});g.computeBoundingSphere();return g;};
  return GLB_SPL[ck]=[fin(A),fin(B)];
}
function glbSplit(m,kind,vel){
  if(!(GLB.on||HE.on)||m.userData.split)return;const body=m.children[0];if(!body||!body.geometry.index)return;
  const cut=DE?(kind==='tail'?(4.1+Math.random()*.6)/BZ:(Math.random()<.6?3.6+Math.random()*3:1.1)):kind==='tail'?(5.0+Math.random()*.9):(Math.random()<.6?4.6+Math.random()*1.4:2.3);   // patah di pangkal atau di luar enjin dalam
  const [rest,piece]=glbPieces(body.geometry,kind+':'+cut.toFixed(1));m.userData.split=kind;m.userData.cutZ=cut;m.userData.geo0=body.geometry;
  body.geometry=rest;
  if(kind==='tail'){const u=m.userData;if(u.crewZ)u.crewZ.visible=false;const pv=u.gunPiv&&u.gunPiv[4];if(pv&&!pv.userData.off){pv.userData.off=pv.userData.offS=true;pv.visible=false;if(pv.userData.hs)pv.userData.hs.visible=false;}}
  // kipas & lampu pada bahagian yang patah ikut jatuh (disorok pada badan)
  if(kind!=='tail')(m.userData.props||[]).forEach((pg,i)=>{const x=pg.position.x;if((kind==='wl'&&x<-cut)||(kind==='wr'&&x>cut)){pg.visible=false;pg.userData.gone=true;}});
  m.updateMatrixWorld(true);const d=new THREE.Mesh(piece,body.material);m.matrixWorld.decompose(d.position,d.quaternion,d.scale);scene.add(d);
  const sd=kind==='wl'?-1:kind==='wr'?1:0;
  d.userData.v=new THREE.Vector3(sd*rnd(2,5),rnd(-1,2),rnd(4,10)).add(vel||new THREE.Vector3());d.userData.w=new THREE.Vector3(rnd(-1.5,1.5),rnd(-1,1),sd?sd*rnd(1.5,3):rnd(-1,1));d.userData.t=0;
  DEBR.push(d);
  const p=d.position.clone();if(typeof spawnDebris==='function')spawnDebris(p,new THREE.Vector3(0,0,8),rnd(1.5,3),.4,rnd(1,2),5);
}
function debrStep(dt){
  for(let i=DEBR.length-1;i>=0;i--){const d=DEBR[i],u=d.userData;u.t+=dt;u.v.y-=9.8*dt;u.v.z+=5*dt;u.v.multiplyScalar(1-.08*dt);
    d.position.addScaledVector(u.v,dt);d.rotation.x+=u.w.x*dt;d.rotation.y+=u.w.y*dt;d.rotation.z+=u.w.z*dt;
    if(u.t<6&&Math.random()<dt*20&&typeof spawnPart==='function')spawnPart('smoke',d.position.x,d.position.y,d.position.z,0,rnd(0,2),0,2.6,7,1.8,SPEED);
    if(u.t>45||d.position.y<-4200){scene.remove(d);DEBR.splice(i,1);}}
}
function glbUnsplit(m){if(!m.userData.split)return;{const u=m.userData;if(u.crewZ)u.crewZ.visible=true;const pv=u.gunPiv&&u.gunPiv[4];if(pv&&pv.userData.offS){pv.userData.off=pv.userData.offS=false;pv.visible=true;if(pv.userData.hs)pv.userData.hs.visible=true;}}m.children[0].geometry=m.userData.geo0;m.userData.split=null;(m.userData.props||[]).forEach(pg=>{pg.visible=!pg.userData.heOff;pg.userData.gone=false;});}
function debrClear(){DEBR.splice(0).forEach(d=>scene.remove(d));}
