/* ---------- MUKA, SENAPANG HIDUP, DAN KRU CEDERA ----------
   Muka: face{us,de}.json (penjana dev/int/gen_face.py), setiap kru satu kepala; topeng oksigen mesh sendiri, tergantung di bawah dagu bila rendah. */
const FC={ok:false,g:{},b:null,ix:null};
fetch('face'+DALF+'.json').then(r=>{if(!r.ok)throw new Error('face '+r.status);return r.json();}).then(J=>{for(const n in J){const o=J[n],A=(b,T,k)=>new THREE.BufferAttribute(k?Float32Array.from(dalDec(b,T),v=>v/k):dalDec(b,T),3,!k),P=A(o.p,Int16Array,20000),N=A(o.n,Int8Array),C=A(o.c,Uint8Array),I=dalDec(o.i,Uint16Array),
    mk=(a,b)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',P);g.setAttribute('normal',N);g.setAttribute('color',C);g.setIndex(new THREE.BufferAttribute(I.slice(a,b),1));g.computeBoundingSphere();return g;};
    if(n==='b')FC.b=mk(0,I.length);else FC.g[n]={h:fcRigGeo(+n,P,N,C,I.slice(0,o.k)),m:mk(o.k,I.length)};}FC.ok=true;}).catch(e=>console.warn('face',e));
/* ---- wajah hidup: bola mata, kelopak dan rahang digerakkan dalam shader (aF: 1/2 mata kiri/kanan, 3 kelopak; y = berat rahang) ---- */
const FCW=DE?{0:[1,1.04],1:[1.07,.99],2:[.97,1],3:[.95,.96],5:[.96,1.06],8:[1,1.02]}:{0:[1.05,1],1:[.95,.95],2:[1,1.03],3:[.96,.96],4:[.99,1.06],5:[.98,1.02],6:[.95,1.04],7:[1.06,.97],8:[.99,1.02],9:[1,.98]};
function fcRigGeo(n,P,N,C,I){const q=FCW[n]||[1,1],ex=.0305*q[0],ey=.124,ez=-.0775,cnt=P.count,p=Array.from(P.array),nn=[],c=[],aF=new Array(cnt*2).fill(0),ix=Array.from(I);for(let i=0;i<cnt*3;i++){nn.push(N.array[i]/127);c.push(C.array[i]/255);}
  const on=(i,s)=>Math.abs(Math.hypot(p[i*3]-s*ex,p[i*3+1]-ey,p[i*3+2]-ez)-.0118)<.00022;let first=cnt;
  for(const s of[-1,1])for(let i=0,r=0;i<cnt;i++){r=on(i,s)?r+1:0;if(r===99){const a=i-98;first=Math.min(first,a);for(let j=a;j<a+103;j++)aF[j*2]=j>=a+99?(s<0?5:6):s<0?1:2;break;}}
  /* hidung: ditekan ke dalam topeng oksigen bila dipakai (dulu tembus keluar topeng) */
  for(let i=0;i<first;i++){const x=Math.abs(p[i*3]),y=p[i*3+1]-.11,z=p[i*3+2];if(z<-.088&&x<.026&&y>-.034&&y<.018)aF[i*2+1]=-(1-clamp((y+.001)/.017,0,1));}
  /* rahang: hanya kulit muka (sebelum blok mata), di bawah garis mulut */
  const my=.11-.0516*q[1],ss=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  for(let i=0;i<first;i++){const x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2];if(z>-.02||y>my+.002)continue;aF[i*2+1]=ss(my-y,-.0008,.0030)*(1-ss(x,.018,.058))*(1-ss(my-y,.040,.075))*(1-ss(z,-.060,-.025));if(z<-.07&&x<.021&&Math.abs(y-my)<.0021)for(let k=0;k<3;k++)c[i*3+k]*=.45;}
  /* kelopak: tempurung nipis antara bola mata dan kulit, disimpan dalam keadaan tertutup */
  const sk=[0,0,0];let m=0;for(let i=0;i<first;i++)if(Math.hypot(Math.abs(p[i*3])-ex,p[i*3+1]-ey-.011,p[i*3+2]-ez+.012)<.009){for(let k=0;k<3;k++)sk[k]+=c[i*3+k];m++;}for(let k=0;k<3;k++)sk[k]=m?Math.min(1,sk[k]/m*1.28):.4;
  for(const s of[-1,1]){const b=p.length/3,U=14,V=9;for(let v=0;v<=V;v++)for(let u=0;u<=U;u++){const az=(u/U*2-1)*1.18,el=-.46+v/V*1.30,d=[Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)],e=v===0?.55:v===1?.82:1;p.push(s*ex+d[0]*.01245,ey+d[1]*.01245,ez+d[2]*.01245);nn.push(...d);c.push(sk[0]*e,sk[1]*e,sk[2]*e);aF.push(s<0?3:4,0);}
    for(let v=0;v<V;v++)for(let u=0;u<U;u++){const a=b+v*(U+1)+u;ix.push(a,a+U+1,a+1,a+1,a+U+1,a+U+2);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setAttribute('aF',new THREE.Float32BufferAttribute(aF,2));g.setIndex(ix);g.computeBoundingSphere();g.userData={ec:new THREE.Vector3(ex,ey,ez),eyes:first<cnt};return g;}
function fcMat(o){if(o.fmt)return o.fmt;const U=o.fU={uE:{value:new THREE.Vector4(0,0,0,0)},uEC:{value:new THREE.Vector3(.0305,.124,-.0775)},uMk:{value:0}},m=o.fmt=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aF;uniform vec4 uE;uniform vec3 uEC;uniform float uMk;\nmat3 fcR(float y,float x){float c=cos(y),s=sin(y),d=cos(x),e=sin(x);return mat3(c,0.0,-s,0.0,1.0,0.0,s,0.0,c)*mat3(1.0,0.0,0.0,0.0,d,e,0.0,-e,d);}').replace('#include <begin_vertex>','#include <begin_vertex>\nif(aF.x>.5){vec3 c=vec3(aF.x==1.0||aF.x==3.0||aF.x==5.0?-uEC.x:uEC.x,uEC.yz);if(aF.x<2.5)transformed=c+fcR(uE.x,uE.y)*(transformed-c);else if(aF.x>4.5)transformed=mix(transformed,c,smoothstep(.45,.7,uE.z));else transformed=c+fcR(0.0,(1.0-uE.z)*1.12+uE.y*.35*(1.0-uE.z))*(transformed-c);}\nif(aF.y<0.0)transformed.z=mix(transformed.z,max(transformed.z,-.0925),min(1.0,-aF.y*uMk*1.6));else{transformed.y-=aF.y*uE.w*.0105;transformed.z+=aF.y*uE.w*.0030;}');};
  m.customProgramCacheKey=()=>'muka2';return m;}
/* siapa bercakap: rahang ikut kelantangan sebenar klip suara */
const FCT=[];const fcWho=sp=>{if(sp==='Pilot')return 8;const i=CREW.findIndex(c=>c&&c.name===sp);return i>=0?i:(DE?['Willi','Otto','Hans','Heinz',,'Karl']:['Hank','Jack','Zeke','Eddie','Walt','Frank','Ray','Dan']).indexOf(sp);};
function fcTalk(sp,t0,t1,buf,seg,rate){const k=fcWho(sp);if(k<0)return;while(FCT.length>6)FCT.shift();FCT.push({k,t0,t1,buf,seg,rate});}
function fcJaw(k){if(!AC||paused)return 0;const t=AC.currentTime;for(const q of FCT){if(q.k!==k||t<q.t0||t>q.t1)continue;let a=q.t0;for(const [o,d] of q.seg){const l=d/q.rate;if(t<a+l){const sr=q.buf.sampleRate,D=q.buf.getChannelData(0),i=Math.floor((o+(t-a)*q.rate)*sr);let s=0,n=0;for(let j=Math.max(0,i-300);j<Math.min(D.length,i+300);j+=5){s+=D[j]*D[j];n++;}return clamp(Math.sqrt(s/(n||1))*7.5,0,1);}a+=l+.02;}return 0;}return 0;}
const _fcV=new THREE.Vector3(),_fcQ=new THREE.Quaternion();
/* o: tuan muka, m: mesh muka, k: kru, ld: arah kepala sedang menuju (mata sampai dahulu), out: pengsan */
function fcLive(o,m,k,dt,ldy,ldp,out){const g=FC.g[k];if(!o.fU||!g)return;const E=o.fE||(o.fE={y:0,p:0,ty:0,tp:0,t:rnd(0,1),b:rnd(.5,4),bv:0,bt:-1,j:0,see:0,jw:0}),u=o.fU;u.uEC.value.copy(g.h.userData.ec);
  m.getWorldPosition(_fcV);const far=_fcV.distanceToSquared(camera.position);if(far>64){return;}
  E.t-=dt;if(E.t<=0){E.t=rnd(.35,1.9);const near=far<6.5&&!ext;E.see=near&&Math.random()<.45?1:0;E.ty=rnd(-.30,.30);E.tp=rnd(-.13,.10);}
  let ty=clamp(E.ty+ldy*.85,-.55,.55),tp=clamp(E.tp+ldp*.8,-.32,.26);
  if(E.see){_fcV.copy(camera.position).applyMatrix4(_fcM.copy(m.matrixWorld).invert());_fcV.sub(u.uEC.value.clone().setX(0));const y=Math.atan2(-_fcV.x,-_fcV.z),p=Math.atan2(_fcV.y,Math.hypot(_fcV.x,_fcV.z));if(Math.abs(y)<.75&&Math.abs(p)<.5){ty=clamp(y,-.58,.58);tp=clamp(p,-.34,.28);}else E.see=0;}
  const e=Math.min(1,dt*22);E.y+=(ty-E.y)*e;E.p+=(tp-E.p)*e;
  /* kelip: tutup .06 s, buka .11 s; lebih kerap bila sejuk atau berangin */
  const c0=E.see?.27:0;E.b-=dt;if(E.b<=0){E.b=Math.random()<.16?.26:rnd(1.8,5.2)*(1-.35*CU.cold);E.bt=0;}const rl=c0?c0:.33;let bl=rl;if(E.bt>=0){E.bt+=dt;const q=E.bt;bl=q<.06?q/.06:q<.09?1:q<.20?1-(q-.09)/.11:rl;bl=Math.max(rl,bl);if(q>.20)E.bt=-1;}
  const c=crw(k);if(c&&c.dead||out>.5)bl=1;else if(out>.1||c&&c.hurt)bl=Math.max(bl,.42);
  const j=out>.5?.12:fcJaw(k);E.j+=(j-E.j)*Math.min(1,dt*(j>E.j?26:15));
  {const v=o.mv!==undefined&&o.p!==undefined&&typeof o.mv==='number'?o.mv:o.mkv||0;u.uMk.value=v;}u.uE.value.set(E.y,E.p,clamp(bl,0,1),E.j);if(o.fm){o.fm.rotation.x+=E.j*.035;o.fm.position.y-=E.j*.0022;}}
const _fcM=new THREE.Matrix4();
function fcMask(h,k){const m=new THREE.Mesh(FC.g[k].m,CREWM);h.add(m);return m;}
/* badan bertulang tanpa kepala lama (segi tiga yang melekat penuh pada tulang kepala) */
function fcBody(){if(FC.ix)return;const g=krG,I=g.index.array,S=g.attributes.skinIndex.array,W=g.attributes.skinWeight.array,P=g.attributes.position.array,o=[];const hd=v=>S[v*4]===2&&W[v*4]>.97&&P[v*3+1]>1.36;for(let q=0;q<I.length;q+=3)if(!(hd(I[q])&&hd(I[q+1])&&hd(I[q+2])))o.push(I[q],I[q+1],I[q+2]);FC.ix=o;g.setIndex(o);}
function fcRig(A,k){if(!FC.g[k])return;fcBody();const m=new THREE.Mesh(FC.g[k].h,fcMat(A));m.position.set(0,.005,-.035);A.B[2].add(m);A.fh=m;A.fm=fcMask(m,k);A.fk=k;}
const fcOn=k=>state==='play'&&AL>2960+(k*37%5)*55;
function fcSet(m,v){m.position.set(0,-.112*(1-v),.004*(1-v));m.rotation.x=.42*(1-v);}
function fcStep(dt){if(!FC.ok||!KRON.v)return;
  for(const h of CGHD){const k=h.n;if(k===undefined||!FC.g[k])continue;if(!h.fm){h.m.geometry=FC.g[k].h;h.m.material=fcMat(h);h.fm=fcMask(h.m,k);h.mv=fcOn(k)?1:0;}h.mv+=clamp((fcOn(k)?1:0)-h.mv,-dt*1.3,dt*1.3);fcSet(h.fm,h.mv*h.mv*(3-2*h.mv));fcBand(h,h.m,k);if(h.G.visible)fcLive(h,h.m,k,dt,(h.ty||0)-(h.yw||0),(h.tp||0)-(h.pt||0),h.out||0);}
  for(const A of ACT){if(!A.fh){fcRig(A,A.k);A.mkv=fcOn(A.k)?1:0;}if(!A.fh)continue;A.fh.visible=!A.m2.visible;A.mkv+=clamp((fcOn(A.k)&&!(SH&&SH.sip===A.k)&&!dkSip(A.k)?1:0)-A.mkv,-dt*1.3,dt*1.3);fcSet(A.fm,A.mkv*A.mkv*(3-2*A.mkv));fcBand(A,A.fh,A.k);if(A.fh.visible&&A.G.visible){const y=A.yaw||0,d=A.py0===undefined?0:clamp(angD(y,A.py0)/Math.max(dt,.004)*.18,-.6,.6),pd=A.pp0===undefined?0:clamp(((A.pit||0)-A.pp0)/Math.max(dt,.004)*.15,-.3,.3);A.fv=(A.fv||0)+(d-(A.fv||0))*Math.min(1,dt*9);A.fw=(A.fw||0)+(pd-(A.fw||0))*Math.min(1,dt*9);A.py0=y;A.pp0=A.pit||0;fcLive(A,A.fh,A.k,dt,A.fv,A.fw,(A.dz||0)>.45?.6:A.out||0);}}}
function fcBand(o,m,k){const c=CREW[k],w=!!(c&&c.hurt&&c.bd);if(w&&!o.bn&&FC.b){o.bn=new THREE.Mesh(FC.b,CREWM);m.add(o.bn);}if(o.bn)o.bn.visible=w;}

/* ---- senapang hidup: hentakan, kelongsong, kilat muncung dan asap di senapang sebenar ---- */
const GNN=220,GN={s:[],c:null,n:0,p:[],m4:null,dr:null,bt:null};
const gnS=k=>GN.s[k]||(GN.s[k]={r:0,h:0,t:0,cy:0});
const gnIn=k=>REAL.on&&k===cur||RUT.on&&(RUT.k===k||(SUB&&SUB.k===RUT.k&&SUB.v===k));
function gnFire(k){if(!DE)tlShot(k);const s=gnS(k);rcFire(k);s.h=Math.min(1,s.h+(DE?.010:.018));if(!KRON.v||!(RUT.on||photo||REAL.on&&k===cur))return;const pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[k];if(!pv||pv.userData.off)return;
  if(pv.userData.mz===undefined){const b=new THREE.Box3();pv.traverse(o=>{if(o.geometry&&!o.userData.dr){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox);}});pv.userData.mz=b.min.z;pv.userData.mx=b.max.x>.12?b.max.x-.03:0;}
  const tw=pv.userData.mx,x=tw?(GN.n%2?tw:-tw):0;pv.updateWorldMatrix(true,false);_gnA.set(x,0,pv.userData.mz-.10);pv.localToWorld(_gnA);if(gnIn(k)||photo){gnFlash(pv,x);dlMz(_gnA);if(gnIn(k)){RUT.kk=Math.min(1.4,(RUT.kk||0)+.75);if(!RUT.tk&&!REAL.on)gnSnd();}}
  /* kelongsong */
  if(!GN.c){const g=new THREE.CylinderGeometry(DE?.0052:.0085,DE?.0060:.0100,DE?.056:.098,7);GN.c=new THREE.InstancedMesh(g,new THREE.MeshPhongMaterial({color:0xc08a34,specular:0xffe0a0,shininess:60}),GNN);GN.c.frustumCulled=false;GN.m4=new THREE.Matrix4();GN.m4.makeScale(0,0,0);for(let i=0;i<GNN;i++){GN.c.setMatrixAt(i,GN.m4);GN.p.push({on:false,p:new THREE.Vector3(),v:new THREE.Vector3(),r:new THREE.Euler(),w:new THREE.Vector3(),f:0,b:0});}ACT[0].W.add(GN.c);}
  const q=GN.p[GN.n++%GNN],A=krAct(k);const bo=!DE&&(k===1||k===4||k===5&&!NCH);if(bo)k===4?_gnA.set(x,-.32,-.25):k===5?_gnA.set(x,-.30,-.10):_gnA.set(x*1.02,-.16,-.60);else _gnA.set(x+.03,-.05,.0);pv.localToWorld(_gnA);ACT[0].W.worldToLocal(_gnA);q.p.copy(_gnA);_gnB.set(rnd(.15,.6),rnd(-.9,-.3),k===2||k===3?rnd(.3,1.7):rnd(.1,.5)).applyQuaternion(pv.quaternion);q.k=k;if(bo){_gnB.set(rnd(-.8,.8),-4,rnd(26,34));}q.v.copy(_gnB);q.w.set(rnd(-14,14),rnd(-14,14),rnd(-14,14));q.on=true;q.b=0;q.r.set(rnd(0,6),rnd(0,6),rnd(0,6));q.f=(DE&&k===1?-1.29:A&&A.f!==undefined&&!(A.st&&A.st.po[0]==='l')?A.f:A&&A.st?A.st.p[1]:DE?-.72:-.78)+rnd(.008,.03+Math.min(.035,GN.n*.0002));if(q.p.y<q.f+.1)q.f=q.p.y-.25;if(bo){q.f=-99;q.o=1;}else q.o=0;}
/* kilat muncung: bintang api tekstur, satu bingkai sahaja, saiz dan putaran berubah setiap butir */
let gnFl=null;function gnFlash(pv,x){if(!gnFl){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.translate(64,64);g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){g.save();g.rotate(i*.898+(i%2)*.2);const L=34+((i*37)%27),q=g.createLinearGradient(0,0,L,0);q.addColorStop(0,'rgba(255,214,140,.85)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,-7);g.lineTo(L,0);g.lineTo(0,7);g.fill();g.restore();}const r=g.createRadialGradient(0,0,0,0,0,46);r.addColorStop(0,'rgba(255,248,225,.95)');r.addColorStop(.25,'rgba(255,205,120,.55)');r.addColorStop(1,'rgba(255,130,40,0)');g.fillStyle=r;g.fillRect(-64,-64,128,128);
    gnFl=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));gnFl.userData.dr=1;gnFl.t=0;}
  if(gnFl.parent!==pv)pv.add(gnFl);gnFl.position.set(x,0,pv.userData.mz-.07);gnFl.userData.z0=gnFl.position.z;const w=rnd(.20,.34);gnFl.scale.set(w,w,1);gnFl.material.rotation=rnd(0,6.28);gnFl.material.opacity=rnd(.75,1);gnFl.visible=true;gnFl.t=.042;}
const _gnA=new THREE.Vector3(),_gnB=new THREE.Vector3(),_gnQ=new THREE.Quaternion(),_gnS=new THREE.Vector3(1,1,1);
function gnSnd(){if(!AC||muted)return;if(bkPlay('dalam',AC.currentTime,1,master))return;noiseBurst(.07,'lowpass',DE?2600:1700,DE?500:260,DE?.16:.24);noiseBurst(.12,'lowpass',DE?300:190,60,DE?.16:.30);}
function gnTing(v){if(!AC||muted)return;noiseBurst(.05,'bandpass',rnd(3800,5600),3000,.035*v);}
/* apa yang sedang dibuat di senapang: jam / dram / tali peluru */
function gnAct(k){const S=STN[k];if(!S||state!=='play')return null;return S.jam>0?'jam':S.rl>0?(DE?'drum':'belt'):null;}
const GNL={jam:'Clearing a jam',drum:'Changing the drum',belt:'Loading a fresh belt'};
function gnDrum(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x1d1f1e});for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.042,.042,.085,16).rotateX(Math.PI/2),m);c.position.x=s*.054;g.add(c);const e=new THREE.Mesh(new THREE.CylinderGeometry(.030,.030,.092,12).rotateX(Math.PI/2),m);e.position.x=s*.054;g.add(e);}const b=new THREE.Mesh(new THREE.BoxGeometry(.075,.018,.070),m);b.position.y=.036;g.add(b);g.traverse(o=>{o.userData.dr=1;});return g;}
function gnBelt(){const g=new THREE.Group(),b=new THREE.MeshPhongMaterial({color:0xb8822e,specular:0xffe0a0,shininess:50}),t=new THREE.MeshLambertMaterial({color:0x6a3a22});for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0095,.095,7).rotateX(Math.PI/2),b),p=new THREE.Mesh(new THREE.CylinderGeometry(.002,.0062,.030,7).rotateX(-Math.PI/2),t);const y=-.021*i,z=.010*Math.sin(i*.5);c.position.set(0,y,z);p.position.set(0,y,z-.062);g.add(c,p);}return g;}
/* beg dram MG 15 di pinggang kiri gunner: dram kosong masuk, dram penuh keluar dari sini */
function gnPouch(){const g=new THREE.Group(),l=new THREE.MeshLambertMaterial({color:0x4a3020}),d=new THREE.MeshLambertMaterial({color:0x33200f}),M=(G,m,x,y,z)=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,z);g.add(q);};
  M(new THREE.BoxGeometry(.105,.012,.215),l,0,-.075,0);for(const s of[-1,1]){M(new THREE.BoxGeometry(.010,.130,.215),l,s*.050,-.015,0);M(new THREE.BoxGeometry(.105,.130,.010),l,0,-.015,s*.104);}M(new THREE.BoxGeometry(.112,.014,.222),d,0,.044,0);M(new THREE.BoxGeometry(.085,.004,.195),new THREE.MeshLambertMaterial({color:0x0c0a08}),0,.050,0);
  for(const z of[-.055,.055])M(new THREE.BoxGeometry(.118,.022,.018),d,0,.012,z);g.traverse(o=>{o.userData.dr=1;});return g;}
/* pemegang sebenar yang tiada pada model: .50 = dua pemegang sekop di plat belakang, MG 15 = pemegang pistol + pelindung picu */
function gnGrip(){const g=new THREE.Group(),k=new THREE.MeshLambertMaterial({color:0x232524}),w=new THREE.MeshLambertMaterial({color:DE?0x17140f:0x3a2416}),M=(G,m,x,y,z,rx)=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;q.userData.dr=1;g.add(q);};
  if(DE){M(new THREE.BoxGeometry(.026,.105,.040),w,0,-.082,.348,-.28);M(new THREE.BoxGeometry(.016,.006,.075),k,0,-.066,.292);M(new THREE.BoxGeometry(.014,.036,.006),k,0,-.049,.256);M(new THREE.BoxGeometry(.007,.028,.007),k,0,-.047,.300,.3);}
  else{M(new THREE.BoxGeometry(.074,.078,.014),k,0,-.004,.074);M(new THREE.BoxGeometry(.060,.070,.070),k,0,-.004,.036);for(const s of[-1,1]){for(const y of[-.050,.044])M(new THREE.BoxGeometry(.012,.012,.062),k,s*.046,y,.100);M(new THREE.CylinderGeometry(.0145,.0145,.090,12),w,s*.052,-.003,.126);}for(const y of[-.050,.044])M(new THREE.BoxGeometry(.112,.012,.012),k,0,y,.072);M(new THREE.BoxGeometry(.030,.022,.010),k,0,.012,.086);}
  g.traverse(o=>{o.userData.dr=1;});return g;}
const gnU=S=>{if(S.r0===undefined||S.r0<S.rl)S.r0=S.rl;return clamp(1-S.rl/S.r0,0,1);};
/* sasaran tangan semasa kerja senapang; pv = senapang, R = kru. Pulangkan true bila tangan sedang bekerja */
function gnHands(R,pv,k,gR,gL){const S=STN[k],a=gnAct(k),s=gnS(k);R.ga=a;if(!a){S.r0=undefined;R.gc=0;if(R.hd2)R.hd2.visible=false;return;}
  const W=R.W,t=KRON.t,set=(o,x,y,z)=>{o.set(x,y,z);pv.localToWorld(o);W.worldToLocal(o);};
  if(a==='jam'){const c=(t*.95)%1,p=c<.35?c/.35:c<.5?1:c<.58?1-(c-.5)/.08:0,ly=R.st&&R.st.po[0]==='l',z0=DE?(ly?.25:.15):-.07,z1=DE?(ly?.37:.27):.07,tw=pv.userData.mx||0;if(!pv.userData.gn5)set(gR,(tw||.0)+(DE?.045:tw?-.05:.060),.005,z0+(z1-z0)*p);else gR.z+=.10*p;
    if(c>.5&&s.jc!==1){s.jc=1;s.r=Math.max(s.r,.7);if(gnIn(k))sfxClunk(.5);}else if(c<.4)s.jc=0;return;}
  const u=gnU(S),L=(a0,b0)=>clamp((u-a0)/(b0-a0),0,1),e=x=>x*x*(3-2*x);
  if(!DE&&tlLoad(R,k,u,k===6&&RY.sd<0?gL:gR)){if(k!==6&&R.eyeOk&&Math.abs(R.rls||0)>.10){const y=R.by,q=e(clamp((Math.abs(R.rls)-.10)/.10,0,1));_gnA.set(R.eye.x-Math.sin(y)*.26-Math.cos(y)*.10,R.eye.y-.40,R.eye.z-Math.cos(y)*.26+Math.sin(y)*.10);gL.lerp(_gnA,q);}   /* tangan kiri lepas pemegang: rapat di dada */if(R.hd2)R.hd2.visible=false;const pl=tlPull(u),ck=u<.08?0:u<.34?1:u<.82?2:u<.915?3:u<.978?4:5;if(s.dc!==ck&&ck!==0&&gnIn(k)){sfxClunk(ck===1?.25:ck===2?.2:ck===3?.7:.55);if(ck===2)kjRat(9);if(ck>3){s.r=Math.max(s.r,.6);vib(18);}}s.dc=ck;
    if(u>.84){const lf=k===6&&RY.sd<0,g=lf?gL:gR,w=e(L(.84,.866))*(1-e(L(.985,1)));_gnB.set((lf?-1:1)*.072,.004,-.075+.135*pl);pv.localToWorld(_gnB);W.worldToLocal(_gnB);if(u<.90){_gnA.set(0,.062,.030);pv.localToWorld(_gnA);W.worldToLocal(_gnA);g.copy(_gnA);}const v=w*(1-w)*4;g.lerp(_gnB,w);g.addScaledVector(_gnA.set((lf?-1:1)*.045,.02,0).applyQuaternion(pv.quaternion),v);}return;}
  const top=DE?[0,.075,.02]:[-.065,.0,-.14];set(gL,...top);_gnB.copy(gL);if(DE&&!R.pch){R.pch=gnPouch();R.pch.position.set(-.200,-.015,-.045);R.B[0].add(R.pch);}
  const lap=_gnA.set(R.p.x-Math.cos(R.by)*.20,R.p.y-(R.st&&R.st.po[0]==='l'?.16:.50),R.p.z+Math.sin(R.by)*.20);lap.x-=Math.sin(R.by)*.16;lap.z-=Math.cos(R.by)*.16;if(DE&&R.pch){R.pch.updateWorldMatrix(true,false);W.worldToLocal(R.pch.localToWorld(lap.set(0,.085,0)));}
  const m=u<.15?0:u<.35?e(L(.15,.35)):u<.58?1:u<.80?1-e(L(.58,.80)):0;gL.copy(_gnB).lerp(lap,m);if(m>0&&m<1)gL.y+=Math.sin(m*Math.PI)*.05;
  if(!R.hd2){R.hd2=DE?gnDrum():gnBelt();R.hd2.position.set(-.075,-.315,-.075);R.B[4].add(R.hd2);}
  R.hd2.visible=DE?(u>.13&&u<.44)||(u>.48&&u<.84):u>.48&&u<.86;
  const ck=u<.14?0:u<.45?1:u<.83?2:3;if(s.dc!==ck&&ck!==0){if(gnIn(k))sfxClunk(ck===3?.55:.3);}s.dc=ck;if(u>.9){const c=e(L(.90,.96))-e(L(.96,1));set(gR,DE?.045:.060,.005,(DE?.15:-.07)+(DE?.12:.14)*c);}}
function gnStep(dt){if(!KRON.v)return;const G=P.m.userData.gunPiv;if(!G)return;
  if(gnFl&&gnFl.visible&&(gnFl.t-=dt)<0)gnFl.visible=false;
  for(let k=0;k<G.length;k++){const pv=G[k];if(!pv||pv.userData.off)continue;if(pv.userData.mt){const[S,Y]=pv.userData.mt;S.visible=pv.visible;S.position.x=pv.position.x;Y.rotation.y=pv.userData.yw||0;}const s=gnS(k);s.h=Math.max(0,s.h-dt*.10);rcStep(s,k,dt);const z=s.r*(DE?.012:.020);if(z!==s.z){s.z=z;for(const c of pv.children)c.position.z=(c.userData.z0||0)+z;}
    if(!pv.userData.gp){const g=pv.userData.gp=gnGrip();if(HH(k))pv.add(g);gnSight(pv,k);gnMount(pv,k);}
    if(DE&&!pv.userData.dr){const d=gnDrum();d.position.set(0,.028,.02);d.userData.z0=.02;pv.add(d);pv.userData.dr=d;}
    gnCovStep(pv,k);
    if(pv.userData.dr){const S=STN[k],u=S.rl>0?gnU(S):0;pv.userData.dr.visible=!(S.rl>0&&u>.13&&u<.84);}
    /* asap halus dari penerima bila panas */
    if(s.h>.35&&(RUT.on||photo||REAL.on&&k===cur)&&(s.t-=dt)<0){s.t=rnd(.10,.28)/s.h;_gnA.set(rnd(-.02,.02),.05,rnd(-.25,-.02));pv.localToWorld(_gnA);if(_gnA.distanceToSquared(camera.position)<9){P.m.worldToLocal(_gnA);_gnB.set(rnd(-.12,.12),rnd(.35,.7),rnd(-.05,.25));hdPuff(_gnA,_gnB,.10+.16*s.h);}}}
  if(GN.c){let mv=false;for(let i=0;i<GNN;i++){const q=GN.p[i];if(!q.on)continue;mv=true;if(q.o){q.v.z+=60*dt;if(q.p.y<-40){q.on=false;GN.m4.makeScale(0,0,0);GN.c.setMatrixAt(i,GN.m4);continue;}}q.v.y-=9.8*dt;q.p.addScaledVector(q.v,dt);if((q.k===2||q.k===3)&&!q.o)q.f=btFl(q.k,q.p.x)+(q.h||(q.h=rnd(.008,.03)));q.r.x+=q.w.x*dt;q.r.y+=q.w.y*dt;q.r.z+=q.w.z*dt;if(q.p.y<q.f&&q.v.y<0){q.p.y=q.f;if(q.b++<3&&q.v.y<-.5){q.v.y*=-rnd(.22,.40);q.v.x*=.55;q.v.z*=.55;q.w.multiplyScalar(.6);if(RUT.on&&Math.random()<.5)gnTing(1-q.b*.25);}else{q.on=false;q.r.x=Math.PI/2;q.r.z=rnd(0,6.28);q.x0=undefined;}}
      GN.m4.compose(q.p,_gnQ.setFromEuler(q.r),_gnS);GN.c.setMatrixAt(i,GN.m4);}if(mv)GN.c.instanceMatrix.needsUpdate=true;}
  if(RUT.on){RUT.kk=(RUT.kk||0)*Math.exp(-dt*17);const a=RUT.gun&&gnAct(SUB&&SUB.k===RUT.k?SUB.v:RUT.k),t=a?GNL[a]:null;const x=t||(RUT.cur?RUT.cur[1]:''),el=$('ruttask');if(el.textContent!==x)el.textContent=x;}}
/* hentakan dirasai di kepala */
function gnKick(){if(!(RUT.on&&RUT.gun))return;const k=!RUT.tk&&SUB&&SUB.k===RUT.k?SUB.v:RUT.k,s=gnS(k);if(!s.sr||!s.r&&!s.p&&!s.q)return;camera.position.addScaledVector(_gnB.set(0,0,1).applyQuaternion(camera.quaternion),s.r*.007);camera.rotateX((s.p||0)*.55+s.r*.0032);camera.rotateY((s.q||0)*.55);}

/* ---- kru cedera: kawan pergi membalut; penembak sisi yang parah dialih ke dinding dan kawan ambil senapangnya ---- */
let SUB=null;   /* {v mangsa, k pengganti, T tugas} */
const LK={R:null,t:0,v:-1};
const LKS=DE?{2:[-.44,-.74,.62],3:[.44,-.74,.62]}:{2:[-.57,-.79,3.55],3:[.57,-.79,3.55]};
const krGt=k=>SUB&&SUB.k===k?SUB.T:KRG[k];
function lkCan(v){const w=HDW[v];return !!w&&KRON.v&&NET.role!=='client'&&!HELP&&state==='play'&&!CREW[w[0]].ox&&!CREW[w[0]].hurt&&!(cur===w[0]&&!RUT.on)&&!(RUT.on&&RUT.k===v)&&!rutBomb();}
function lkDone(H){const c=CREW[H.v];c.bd=1;if(c.bq===undefined)c.bq=Math.min(1,rnd(.45,.85)*(CREW[H.k].hurt?.8:1)+trS('med'));const s=HDSP[H.k];if(state!=='play')return;
  if(c.hurt===2){radio(s+': He is in bad shape. I bandaged him. Let us get him home.');if(LKS[H.v]&&!SUB){const k=H.k,sd=H.v===2?-1:1,h=CGHD.find(q=>q.n===H.v);SUB={v:H.v,k,T:['sub','At '+c.name+"'s gun",[[[sd*6,.3,DE?-.9:2.3],4],[[sd*6,.5,DE?-3:0],3],[[sd*6,.5,DE?2:5],3]]]};const gp=P.m.userData.gunPiv[H.v].position,y=DE?-.73:-.79;KRST[k].sub={p:[gp.x-sd*WGR,y,gp.z*BZ],ry:-sd*Math.PI/2,po:'gun',s:.83,gk:H.v,mx:.9};
      setTimeout(()=>{if(state==='play'&&SUB)radio(s+': I have his gun now. Covering his side.');},4200);const R=hdBrain(k);if(R)rutNext(R);}}
  else{radio(s+': Bleeding has stopped. He is going to be all right.');const n=c.name;setTimeout(()=>{if(state==='play'&&!c.dead)radio(n+': Thanks. I am patched up. Still in the fight.');},3600);}}
function lkRig(v){if(!LK.R){const g=krMk({k:v,s:{},p:[[0,0,0]],f:[0]});LK.R=g;}const A=LK.R;A.k=v;if(FC.ok&&FC.g[v]){if(!A.fh)fcRig(A,v);else if(A.fk!==v){A.fh.geometry=FC.g[v].h;A.fm.geometry=FC.g[v].m;A.fk=v;}}return A;}
const _lk={};
function lukaStep(dt){if(!KRON.v)return;
  for(let k=0;k<CREW.length;k++){const c=CREW[k];if(!c.hurt){c.bd=0;c.wt=0;continue;}if(c.bd||GOFF.has(k))continue;c.wt=(c.wt||0)+dt;
    if(c.wt>2.2&&lkCan(k)){const w=HDW[k],L=[0,0,0],H=[0,0,0];HELP={v:k,k:w[0],w:1,t:0,age:0,L,H,T:[w[1],'Patching up '+c.name,[[L,99,'help',H]],'']};}
    else if(c.wt>(c.hurt===2?45:26)&&!(HELP&&HELP.v===k))c.bd=1;}
  if(SUB&&(!CREW[SUB.v].dead||CREW[SUB.k].dead||!P.ok&&P.ok!==undefined)){const k=SUB.k;SUB=null;const R=hdBrain(k);if(R)rutNext(R);}
  if(RUT.on&&crw(RUT.k).dead)rutEnd();
  /* mangsa sisi: rebah lalu bersandar di dinding */
  let v=-1;for(const q of[2,3])if(LKS[q]&&CREW[q].dead&&CREW[q].hurt===2&&(LK.v===q||v<0))v=q;
  for(const h of CGHD)if(h.n===2||h.n===3)h.gone=h.n===v;
  if(v<0){if(LK.R)LK.R.G.visible=false;LK.v=-1;return;}
  if(LK.v!==v){LK.v=v;LK.t=0;LK.d=0;const h=CGHD.find(q=>q.n===v);LK.p0=new THREE.Vector3();if(h){h.G.getWorldPosition(LK.p0);P.m.worldToLocal(LK.p0);LK.p0.z*=BZ;}}
  const A=lkRig(v),S=.83,to=LKS[v],sd=v===2?-1:1;LK.t+=dt;const dn=clamp(LK.t/1.5,0,1),e=dn*dn*(3-2*dn);if(CREW[v].bd)LK.d=Math.min(1,LK.d+dt/2.6);const m=LK.d*LK.d*(3-2*LK.d);
  A.G.visible=!(RUT.on&&hdBrain(RUT.k).p.distanceToSquared(_gnA.set(to[0],hdBrain(RUT.k).p.y,to[2]))<.04);A.G.scale.setScalar(S);const ry0=-sd*Math.PI/2,ry1=sd*Math.PI/2;
  A.G.position.set(LK.p0.x+(to[0]-LK.p0.x)*m,LK.p0.y-(.80*S)*e,LK.p0.z+(to[2]-LK.p0.z)*m);A.G.rotation.set(0,ry0+(ry1-ry0)*m,0);
  const B=A.B,l=(a,b)=>a+(b-a)*e,br=Math.sin(KRON.t*1.1)*.02;B[0].rotation.set(l(0,.10),0,l(0,.05));B[1].rotation.set(l(-.05,.16*m-.12*(1-m))+br,0,l(0,.10));B[2].rotation.set(l(0,-.52+.12*Math.sin(KRON.t*.3)),l(0,.22),0);
  B[7].rotation.set(l(.1,2.22),0,l(0,-.10));B[9].rotation.set(l(-.1,1.60),0,l(0,.14));B[8].rotation.set(l(-.1,-1.52),0,0);B[10].rotation.set(l(0,-.12),0,0);B[11].rotation.x=l(0,-.55);B[12].rotation.x=l(0,-.35);
  B[3].rotation.set(l(1.05,.30),0,l(.2,.10));B[4].rotation.set(l(.72,1.25),0,0);B[5].rotation.set(l(1.05,.10),0,l(-.2,-.08));B[6].rotation.set(l(.72,.55),0,0);
  if(A.fh)fcBand(A,A.fh,v);if(A.fm){A.mkv=fcOn(v)?1:0;fcSet(A.fm,A.mkv);}}

/* ---- menulis dalam buku log: mata pensel di atas kertas, tulisan muncul baris demi baris ---- */
const PEN={g:null,pl:null,cv:null,tx:null,row:0,u:0,tip:new THREE.Vector3(),key:'',ct:0};
const PENP=DE?{c:[-.62,-.2795,-3.18*BZ],w:.186,h:.139,s:-1}:{c:[-.50,-.1948,-1.62*BZ],w:.196,h:.250,s:-1};   /* muka kertas (m); penulis menghadap -x */
function penInit(){const c=PEN.cv=document.createElement('canvas');c.width=384;c.height=Math.round(384*PENP.w/PENP.h);const g=c.getContext('2d');g.fillStyle='#d9d2ba';g.fillRect(0,0,c.width,c.height);g.strokeStyle='rgba(70,90,120,.35)';g.lineWidth=1;PEN.lh=c.height/11;for(let i=2;i<11;i++){g.beginPath();g.moveTo(14,i*PEN.lh);g.lineTo(c.width-14,i*PEN.lh);g.stroke();}
  g.strokeStyle='rgba(150,50,40,.4)';g.beginPath();g.moveTo(74,PEN.lh*1.2);g.lineTo(74,c.height-8);g.stroke();g.fillStyle='#2b2a26';g.font='bold 22px "Courier New",monospace';g.textAlign='center';g.fillText(DE?'FUNKKLADDE':'RADIO LOG',c.width/2,PEN.lh*.95);PEN.tx=new THREE.CanvasTexture(c);PEN.tx.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(PENP.h,PENP.w).rotateX(-Math.PI/2).rotateY(Math.PI/2),new THREE.MeshLambertMaterial({map:PEN.tx}));m.position.set(...d7(PENP.c));if(LB4)m.rotation.y=Math.PI;ACT[0].W.add(m);PEN.pl=m;
  const p=PEN.g=new THREE.Group(),y=new THREE.MeshLambertMaterial({color:DE?0x274a34:0xc8982a}),w=new THREE.MeshLambertMaterial({color:0xd8b88a}),k=new THREE.MeshLambertMaterial({color:0x222222});const b=new THREE.Mesh(new THREE.CylinderGeometry(.0040,.0040,.135,6),y);b.position.y=.0865;const cn=new THREE.Mesh(new THREE.CylinderGeometry(.0040,.0012,.015,6),w);cn.position.y=.0115;const tp=new THREE.Mesh(new THREE.CylinderGeometry(.0012,.0002,.004,5),k);tp.position.y=.002;p.add(b,cn,tp);p.visible=false;ACT[0].W.add(p);PEN.row=2;PEN.u=0;PEN.tm=1;}
/* baris bergerak dari kiri ke kanan penulis: -z ialah kanan bila menghadap -x... kertas dibaca dari sebelah +x */
function krPen(R,H,g,t,L_){if(!PEN.g)penInit();const x0=PENP.c[0]-PENP.w/2,LH=PENP.w/11,u=PEN.u,zz=PENP.c[2]+PENP.h/2-PENP.h*(.05+.88*u);PEN.on=R.iR>.85||R.iL>.85;
  const wig=PEN.on?1:0;PEN.tip.set(x0+LH*PEN.row-LH*.28+Math.sin(t*23)*.0016*wig,PENP.c[1]+.001+(PEN.lift>0?.012:0),zz+Math.sin(t*17)*.0010*wig);if(LB4)PEN.tip.set(.22-PEN.tip.x,PEN.tip.y+.68,-6.02-PEN.tip.z);
  /* jari memegang pensel 3.5 cm di atas mata pensel, di sebelah penulis */
  penHold(R,L_,_hP.copy(PEN.tip));}
/* cara orang menulis: tiga jari (ibu jari, telunjuk, tengah) mencengkam pensel 3 cm di atas mata, batangnya rebah ke belakang di atas celah ibu jari */
const WH={h:{},bk:.040,rt:.030,uy:.026},_whA=new THREE.Vector3(),_whB=new THREE.Vector3(),_whC=new THREE.Vector3(),_whD=new THREE.Vector3(),_whG=new THREE.Vector3(),_whW=new THREE.Vector3(),_whR=new THREE.Vector3(),_whU=new THREE.Vector3(),_whY=new THREE.Vector3(0,1,0);
function penAx(R,sd){const a=R.pa||(R.pa=new THREE.Vector3(.5,.8,0).normalize());R.pb=R.pb||new THREE.Vector3(1,0,0);R.ps=R.ps||new THREE.Vector3(0,0,-1);
  if(R.hb){_gnA.copy(R.hb);_gnA.y=0;R.pb.lerp(_gnA.normalize(),.15).normalize();R.ps.set(R.pb.z,0,-R.pb.x).multiplyScalar(sd?1:-1);}a.copy(R.pb).multiplyScalar(.58).addScaledVector(R.ps,.10);a.y=.80;return a.normalize();}
function penHold(R,L,o){const a=penAx(R,!L);o.addScaledVector(a,.030).addScaledVector(R.pb,WH.bk).addScaledVector(R.ps,WH.rt);o.y+=WH.uy;}
function whInit(R){const H=WH.h[R.k]={},g=H.g=new THREE.Group(),P=krG.attributes.position,C=krG.attributes.color,S=krG.attributes.skinIndex,c=[0,0,0];let n=0;for(let i=0;i<P.count;i++){if(S.getX(i)!==6)continue;const x=P.getX(i)-.305,y=P.getY(i)-1.09,z=P.getZ(i);if((x*.07-y*.25-z*.05)/.0699<1.12)continue;c[0]+=C.getX(i);c[1]+=C.getY(i);c[2]+=C.getZ(i);n++;}
  const m=new THREE.MeshLambertMaterial({color:n?new THREE.Color(c[0]/n,c[1]/n,c[2]/n).multiply(R.m.material.color):0x2a211c}),cy=new THREE.CylinderGeometry(1,1,1,16,1,true),sp=new THREE.SphereGeometry(1,16,12);H.p=[0,1,2].map(()=>{const q=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),m);g.add(q);return q;});H.f=[0,1,2,3,4].map(()=>{const q={c:[0,1].map(()=>new THREE.Mesh(cy,m)),s:[0,1,2].map(()=>new THREE.Mesh(sp,m))};g.add(...q.c,...q.s);return q;});}
function whFing(f,a,b,c,r){[[a,b],[b,c]].forEach(([p,q],i)=>{const m=f.c[i];m.position.copy(p).add(q).multiplyScalar(.5);_whY.set(0,1,0);_whD.subVectors(q,p);const l=_whD.length();m.quaternion.setFromUnitVectors(_whY,_whD.normalize());const w=r*(i?.93:1);m.scale.set(w,l,w);});[a,b,c].forEach((p,i)=>{f.s[i].position.copy(p);f.s[i].scale.setScalar(r*(i===2?.95:1));});}
/* tangan penuh ketika menulis: sarung tangan mesh (mitten) dilipat ke pergelangan, diganti tapak tangan + lima jari yang betul-betul mencengkam */
function whGeo(g,sd){const q=g.clone(),P=q.attributes.position,S=g.attributes.skinIndex,bn=sd?6:4,s=sd?1:-1;for(let i=0;i<P.count;i++){if(S.getX(i)!==bn)continue;const x=P.getX(i)-s*.305,y=P.getY(i)-1.09,z=P.getZ(i),t=(x*s*.07-y*.25-z*.05)/.0699;if(t<.62)continue;if(t<1.02){const u=(t-.62)/.40,f=1-.42*u*u*(3-2*u),cx=s*.07*t,cy=-.25*t,cz=-.05*t;P.setXYZ(i,s*.305+cx+(x-cx)*f,1.09+cy+(y-cy)*f,cz+(z-cz)*f);continue;}const k=1.02;P.setXYZ(i,s*(.305+.07*k),1.09-.25*k,-.05*k);}return q;}
function whSwap(R,on,sd){const k=on?1:0;if((R.whs||0)===k)return;R.whs=k;for(const m of[R.m,R.m2]){if(on){m.userData.g0=m.geometry;m.geometry=m.userData.gw||(m.userData.gw=whGeo(m.geometry,sd));}else m.geometry=m.userData.g0;}}
function whShow(R,on,tip,sd){on=on&&(RUT.on||!!walk||photo);whSwap(R,on,sd);let H=WH.h[R.k];if(!on){if(H)H.g.visible=false;return;}if(!H){whInit(R);H=WH.h[R.k];R.W.add(H.g);}const b=sd?6:4;H.g.visible=R.G.visible;
  R.G.updateMatrixWorld(true);_whW.copy(HF[sd]).multiplyScalar(.2646).applyMatrix4(R.B[b].matrixWorld);R.W.worldToLocal(_whW);_whA.setFromMatrixPosition(R.B[b].matrixWorld);R.W.worldToLocal(_whA);
  /* paksi tangan: dari pergelangan ke arah pensel, bukan lurus dengan lengan */
  _whG.copy(tip).addScaledVector(R.pa,.032);const d=_whB.copy(_whG).addScaledVector(R.ps,.022).sub(_whW).normalize().clone();_whR.crossVectors(d,_whY.set(0,1,0)).normalize();if(!sd)_whR.negate();_whU.crossVectors(_whR,d);if(!sd)_whU.negate();
  const at=(o,fw,rt,up)=>o.copy(_whW).addScaledVector(d,fw).addScaledVector(_whR,rt).addScaledVector(_whU,up);
  const M=H.p;at(M[0].position,.040,.002,0);M[0].scale.set(.036,.019,.044);const X=new THREE.Matrix4().makeBasis(_whR,_whU,_whC.copy(d).negate());M[0].quaternion.setFromRotationMatrix(X);at(M[1].position,.004,0,-.001);M[1].scale.set(.029,.024,.030);M[1].quaternion.copy(M[0].quaternion);at(M[2].position,.026,-.022,-.003);M[2].scale.set(.017,.016,.028);M[2].quaternion.copy(M[0].quaternion);
  const L_=_whG.distanceTo(_whW),F=(k,fw,rt,up,mx,mu,ex,eu,al,r)=>{at(_whA,fw,rt,up);_whC.copy(_whG).addScaledVector(R.pa,al).addScaledVector(_whR,ex).addScaledVector(_whU,eu);_whB.lerpVectors(_whA,_whC,.52).addScaledVector(_whR,mx).addScaledVector(_whU,mu);whFing(H.f[k],_whA,_whB,_whC,r);};
  F(0,.034,-.028,-.004,-.012,.004,-.0115,-.004,.004,.0105);F(1,.074,-.020,.006,.002,.016,.001,.0115,0,.0098);F(2,.078,.000,.003,.008,.010,.0115,-.003,-.009,.0098);
  const Q=(k,rt,r)=>{at(_whA,.074,rt,.000);at(_whB,.098,rt-.001,-.004);at(_whC,.090,rt-.004,-.024);whFing(H.f[k],_whA,_whB,_whC,r);};Q(3,.017,.0095);Q(4,.031,.0085);}
const PENW=DE?['QSO Kp','Peilung 3','QTH ok','Wetter','EKI an','QRX 10','Funkst.']:['QSO base','brg 084','WX rpt','all OK','IFF on','QRX 10','msg rcvd'];
function krPenShow(R,on,w,sd){if(R.k!==(DE?0:7)||!PEN.g)return;const v=on&&w>.4;PEN.g.visible=v&&R.G.visible;whShow(R,v,PEN.tip,sd);if(!v)return;const dt=1/60;
  if(w>.85){if(PEN.lift>0){PEN.lift-=dt;}else{const u0=PEN.u;PEN.u+=dt*.16;const c=PEN.cv,g=c.getContext('2d'),X=14+(c.width-28)*(PEN.u),Y=PEN.row*PEN.lh-6;
      if(!PEN.txt){PEN.txt=(String(Math.floor(9+mt/3600)).padStart(2,'0')+String(Math.floor(mt/60)%60).padStart(2,'0'))+' '+PENW[Math.random()*PENW.length|0]+' '+PENW[Math.random()*PENW.length|0];}
      g.save();g.beginPath();g.rect(14+(c.width-28)*u0-1,Y-PEN.lh,(c.width-28)*(PEN.u-u0)+2,PEN.lh*1.4);g.clip();g.fillStyle='#26262c';g.font='italic 25px "Segoe Script","Bradley Hand","Comic Sans MS",cursive';g.textAlign='left';g.fillText(PEN.txt,18,Y,c.width-34);g.restore();
      if((PEN.ct-=dt)<0){PEN.ct=.12;PEN.tx.needsUpdate=true;}
      if(PEN.u>=.95){PEN.u=0;PEN.txt='';PEN.lift=.45;if(++PEN.row>10){PEN.row=2;const k=PEN.cv.getContext('2d');k.fillStyle='#d9d2ba';k.fillRect(0,PEN.lh*1.15,PEN.cv.width,PEN.cv.height);k.strokeStyle='rgba(70,90,120,.35)';for(let i=2;i<11;i++){k.beginPath();k.moveTo(14,i*PEN.lh);k.lineTo(PEN.cv.width-14,i*PEN.lh);k.stroke();}}PEN.tx.needsUpdate=true;}}}
  PEN.g.position.copy(PEN.tip);_gnA.copy(R.pa||_gnB.set(.3,.9,0));PEN.g.quaternion.setFromUnitVectors(_gnB.set(0,1,0),_gnA);}

/* sight pada senapang sebenar, sama seperti yang dilihat bila AIM: gelang + manik (senapang tangan), sight pantulan (turret atas) */
/* pelekap: garpu berpusing bersama senapang (yaw) di atas tiang yang berpijak pada struktur sebenar; senapang tidak lagi terapung */
function gnMount(pv,k){if(!(DE?[0,1,2,3,5]:NCH?[2,3,5,6,7]:[2,3,6,7]).includes(k))return;const m=new THREE.MeshLambertMaterial({color:0x2a2c29}),S=new THREE.Group(),Y=new THREE.Group(),A=(p,G,x,y,z)=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,z);p.add(q);return q;};S.scale.z=1/BZ;S.position.copy(pv.position);S.add(Y);pv.parent.add(S);
  const w=DE?.040:.044,yb=DE?-.050:-.070;for(const s of[-1,1])A(Y,new THREE.BoxGeometry(.007,-yb+.012,.030),s*w,yb/2,0);A(Y,new THREE.BoxGeometry(w*2+.007,.009,.034),0,yb,0);A(Y,new THREE.CylinderGeometry(.0065,.0065,w*2+.022,10).rotateZ(Math.PI/2),0,0,0);
  const D={2:.09,3:.09,6:.17},E={0:.135,2:.085,3:.085,5:.10},d=(DE?E:D)[k];if(d){const h=d+yb;if(h>.004)A(S,new THREE.CylinderGeometry(.013,.017,h,10),0,yb-h/2,0);A(S,new THREE.CylinderGeometry(.030,.034,.010,14),0,-d+.004,0);}
  else{P.m.updateWorldMatrix(true,true);const Q=P.m.getWorldQuaternion(new THREE.Quaternion()),rc=new THREE.Raycaster();for(const s of[-1,1]){const e1=new THREE.Vector3(s*.305,.055,-.155),v=(k===7?new THREE.Vector3(s,.55,0):e1.clone()).normalize(),o=new THREE.Vector3(0,yb,0);rc.set(P.m.localToWorld(o.clone().add(pv.position)),v.clone().applyQuaternion(Q));rc.far=1.1;const L=[P.m.children[0]];if(P.m.userData.intM)L.push(P.m.userData.intM);const H=rc.intersectObjects(L,true).find(q=>{const M=Array.isArray(q.object.material)?q.object.material[q.face.materialIndex]:q.object.material;return M&&!M.transparent;}),l=k===1?e1.length():H?H.distance:.40,b=A(S,new THREE.CylinderGeometry(.010,.012,l,8),o.x+v.x*l/2,o.y+v.y*l/2,v.z*l/2);b.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);}}
  S.traverse(o=>{o.userData.dr=1;});pv.userData.mt=[S,Y];}
/* .50 M2: penutup suapan berengsel di depan (sight gelang dipasang di atasnya), dulang suapan, tiga peluru pertama, dan pemegang kokang yang benar-benar bergerak */
function gnCover(pv,g){const C=new THREE.Group(),m=new THREE.MeshPhongMaterial({color:0x24262b,specular:0x33363c,shininess:24}),d=new THREE.MeshLambertMaterial({color:0x0b0c0d}),br=new THREE.MeshPhongMaterial({color:0xb8822e,specular:0xffe0a0,shininess:50}),cu=new THREE.MeshLambertMaterial({color:0x6a3a22}),A=(p,G,mt,x,y,z)=>{const q=new THREE.Mesh(G,mt);q.position.set(x,y,z);p.add(q);return q;};
  C.position.set(0,.040,-.265);for(const q of[...g.children]){q.position.sub(C.position);C.add(q);}
  A(C,new THREE.BoxGeometry(.064,.012,.225),m,0,.007,.114);for(const s of[-1,1])A(C,new THREE.BoxGeometry(.004,.014,.215),m,s*.030,-.002,.114);A(C,new THREE.BoxGeometry(.020,.008,.030),m,0,.015,.205);A(C,new THREE.CylinderGeometry(.007,.007,.070,10).rotateZ(Math.PI/2),m,0,.003,0);A(C,new THREE.BoxGeometry(.040,.004,.150),d,0,-.001,.110);g.add(C);
  const T=new THREE.Group();A(T,new THREE.BoxGeometry(.052,.003,.190),d,0,.0405,-.150);const R=new THREE.Group();for(let i=0;i<3;i++){A(R,new THREE.CylinderGeometry(.0085,.0095,.095,8).rotateX(Math.PI/2),br,-.020+i*.020,.050,-.135);A(R,new THREE.CylinderGeometry(.002,.0062,.030,8).rotateX(-Math.PI/2),cu,-.020+i*.020,.050,-.197);}T.add(R);T.visible=false;g.add(T);
  const H=new THREE.Group();A(H,new THREE.BoxGeometry(.010,.012,.022),m,.044,.004,0);A(H,new THREE.CylinderGeometry(.0065,.0065,.046,10).rotateZ(Math.PI/2),m,.068,.004,0);H.position.z=-.075;pv.add(H);H.traverse(o=>{o.userData.dr=1;o.userData.z0=o===H?-.075:0;});pv.userData.cv={C,T,R,H};}
function gnCovStep(pv,k){const c=pv.userData.cv;if(!c)return;const S=STN[k],on=S.rl>0,u=on?gnU(S):0,o=on?tlCov(u):0;c.C.rotation.x=o*1.62;c.T.visible=o>.05;c.R.visible=u>.66;const jm=S.jam>0?(t=>{const q=(t*.95)%1;return q<.35?q/.35:q<.5?1:q<.58?1-(q-.5)/.08:0;})(KRON.t):0,p=on?tlPull(u):jm;c.H.position.z=-.075+.135*p+(gnS(k).z||0);c.H.scale.x=k===6&&RY.sd<0?-1:1;}
function gnSight(pv,k){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x17181a});const M=(G,x,y,z,rx,mt)=>{const q=new THREE.Mesh(G,mt||m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q);return q;};
  if(HH(k)){const y=DE?(k===0?.105:.150):.125,z=DE?-.10:-.10,h=DE?(k===0?.053:.098):.070;M(new THREE.TorusGeometry(.040,.0032,6,28),0,y,z);M(new THREE.TorusGeometry(.015,.0022,6,18),0,y,z);for(const r of[0,1.5708]){const q=M(new THREE.CylinderGeometry(.0013,.0013,.080,5),0,y,z);q.rotation.z=r;}M(new THREE.CylinderGeometry(.0045,.0060,h,8),0,y-.040-h/2,z);
    if(!DE)gnCover(pv,g);
    const b=new THREE.Box3();pv.traverse(o=>{if(o.geometry&&!o.userData.dr){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox);}});const bz=b.min.z+.05;M(new THREE.CylinderGeometry(.0030,.0045,y-.018,6),0,(y+.018)/2,bz);M(new THREE.SphereGeometry(.0058,8,6),0,y,bz);}
  else if(k===0&&!DE){M(new THREE.BoxGeometry(.050,.042,.085),0,-.098,-.385);M(new THREE.CylinderGeometry(.018,.021,.04,14),0,-.058,-.37);M(new THREE.BoxGeometry(.60,.016,.022),0,-.122,-.385);for(const s of[-1,1])M(new THREE.BoxGeometry(.005,.10,.016),s*.044,0,-.365,-.62);mkRefl(M);}
  else return;
  g.traverse(o=>{o.userData.dr=1;});pv.add(g);pv.userData.sg=g;}
