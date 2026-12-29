/* ---------- KILAT MUNCUNG ----------
   Kilat melekat pada hujung laras dan ikut kapal sehingga padam (~.05 s). Dulu ia zarah biasa: lahir di pelekap senapang lalu dihanyut angin beberapa meter ke belakang.
   mzGun(kapal, k, arah, titik pelekap): gunner AI semua kapal. mzFtr(pejuang): laras sebenar mengikut jenis pejuang. */
const MZK={L:[],m:null,n:96};
const _mzA=new THREE.Vector3(),_mzB=new THREE.Vector3(),_mzC=new THREE.Vector3(),_mzD=new THREE.Vector3(),_mzM=new THREE.Matrix4(),_mzQ=new THREE.Quaternion(),_mzK=new THREE.Color();
function mzInit(){
  /* kiri: bintang api dilihat dari depan. kanan: lidah api dilihat dari sisi, pangkal di kiri */
  const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.globalCompositeOperation='lighter';
  g.save();g.translate(64,64);for(let i=0;i<6;i++){g.save();g.rotate(i*1.047+(i%2)*.16);const L=36+((i*41)%23),q=g.createLinearGradient(0,0,L,0);q.addColorStop(0,'rgba(255,220,150,.8)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,-6);g.lineTo(L,0);g.lineTo(0,6);g.fill();g.restore();}
  const r=g.createRadialGradient(0,0,0,0,0,40);r.addColorStop(0,'rgba(255,250,230,1)');r.addColorStop(.28,'rgba(255,205,120,.5)');r.addColorStop(1,'rgba(255,130,40,0)');g.fillStyle=r;g.fillRect(-60,-60,120,120);g.restore();
  g.save();g.beginPath();g.rect(130,0,126,128);g.clip();for(const[w,L,a]of[[25,112,.30],[16,88,.45],[8,60,.8]]){const q=g.createLinearGradient(134,0,134+L,0);q.addColorStop(0,`rgba(255,235,190,${a})`);q.addColorStop(.35,`rgba(255,180,90,${a*.8})`);q.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=q;g.beginPath();g.moveTo(134,64);g.bezierCurveTo(134+L*.2,64-w*1.25,134+L*.55,64-w*.8,134+L,64);g.bezierCurveTo(134+L*.55,64+w*.8,134+L*.2,64+w*1.25,134,64);g.fill();}g.restore();
  const geo=new THREE.PlaneGeometry(1,1),a=new THREE.InstancedBufferAttribute(new Float32Array(MZK.n),1);geo.setAttribute('mzU',a);
  const mat=new THREE.MeshBasicMaterial({map:Object.assign(new THREE.CanvasTexture(c),{premultiplyAlpha:true}),transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,depthWrite:false,fog:false,side:THREE.DoubleSide});
  mat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float mzU;').replace('#include <uv_vertex>','vUv=vec2(uv.x*.5+mzU*.5,uv.y);');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=vColor.r*.8;');};
  mat.customProgramCacheKey=()=>'mz1';
  const m=MZK.m=new THREE.InstancedMesh(geo,mat,MZK.n);m.frustumCulled=false;m.renderOrder=6;m.setColorAt(0,_mzK.setRGB(1,1,1));m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);}
/* hujung laras model: [z hujung, x laras berkembar] */
function mzTip(pv){const u=pv.userData;if(u.mz===undefined){const L=[],v=new THREE.Vector3();let z=9;pv.traverse(o=>{if(!o.geometry||o.userData.dr||!o.geometry.attributes.position)return;const M=new THREE.Matrix4();for(let q=o;q&&q!==pv;q=q.parent){q.updateMatrix();M.premultiply(q.matrix);}const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);if(v.z<z)z=v.z;L.push(v.x,v.y,v.z);}});if(!L.length)return false;
  /* pusat lubang laras: tengah gelang bucu paling hadapan (sebelah kanan jika berkembar) */
  let x0=9,x1=-9,y0=9,y1=-9,tw=false;for(let i=0;i<L.length;i+=3)if(L[i+2]<z+.02&&Math.abs(L[i])>.07)tw=true;for(let i=0;i<L.length;i+=3)if(L[i+2]<z+.02){const x=tw?Math.abs(L[i]):L[i];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,L[i+1]);y1=Math.max(y1,L[i+1]);}u.mz=z;u.mx=tw?(x0+x1)/2:0;u.my=(y0+y1)/2;}return true;}
function mzPut(key,o,p,d,s){let e=MZK.L.find(q=>q.key===key&&q.o===o);if(!e){if(MZK.L.length>=MZK.n/2)MZK.L.shift();e={key,o,p:new THREE.Vector3(),d:new THREE.Vector3()};MZK.L.push(e);}e.p.copy(p);e.d.copy(d);e.s=s*rnd(.8,1.2);e.r=rnd(0,6.283);e.t=0;e.n=0;}
function mzGun(m,k,dir,o){if(!m)return;const pv=m.userData.gunPiv&&m.userData.gunPiv[k];
  if(pv&&!pv.userData.off&&mzTip(pv)){const u=pv.userData;u.mf=!u.mf;_mzA.set(u.mx?(u.mf?u.mx:-u.mx):0,u.my||0,u.mz-.02);mzPut(k*2+(u.mf?1:0),pv,_mzA,_mzB.set(0,0,-1),DE?.62:1);return;}
  /* kapal jauh tanpa senapang bergerak: sepanjang arah tembakan, melekat pada kapal */
  m.updateMatrixWorld();_mzQ.copy(m.getWorldQuaternion(_mzQ)).invert();_mzB.copy(dir).applyQuaternion(_mzQ);m.worldToLocal(_mzA.copy(o));_mzA.addScaledVector(_mzB,1.25);mzPut(k*2,m,_mzA,_mzB,DE?.62:1);}
/* laras pejuang [x, y, z] kiri dan kanan; diukur dengan sinar pada model setiap jenis (dev/tests mzg_*.json) */
const MZKF={p38:[[.09,.19,5.62],[.24,.08,5.36],[0,.03,5.52]],spit:[[2.05,-.99,2.85],[3.05,-.87,2.80],[3.40,-.84,2.77],[3.75,-.81,2.72]],hurri:[[2.0,-.12,2.67],[2.2,-.12,2.65],[2.4,-.09,2.62],[2.6,-.09,2.61]],bfE:[[.16,.53,2.80],[2.15,-.24,2.35]],enemy:[[.16,.53,2.80],[0,.38,4.52]],zE:[[.13,.16,6.03],[.27,.02,5.69]],
  escort:[[2.05,-.12,2.14],[2.35,-.09,2.11],[2.65,-.09,2.09]],p47:[[2.6,-.24,2.46],[2.85,-.24,2.86],[3.1,-.21,2.44],[3.35,-.18,2.45]],a6m:[[.17,.33,2.65],[2.10,-.48,2.78]],ki43:[[.17,.66,2.75]]},MZKL={};
function mzList(f){const st=f.m.userData.fm;if(!st||!MZKF[st])return null;if(!MZKL[st]){MZKL[st]=[];for(const g of MZKF[st])for(const s of g[0]?[1,-1]:[1])MZKL[st].push(new THREE.Vector3(g[0]*s,g[1],g[2]));}return MZKL[st];}
function mzFtr(f){const L=mzList(f);_mzB.set(0,0,1);if(!L){mzPut(0,f.m,_mzA.set(0,0,4.6),_mzB,.9);return;}
  /* semua laras menembak serentak tetapi tidak pada saat yang sama: separuh setiap kali */
  f.mzk=(f.mzk||0)+1;for(let i=0;i<L.length;i++)if(((i>>1)+i+f.mzk)%2===0||L.length<3)mzPut(i,f.m,L[i],_mzB,.95);}
function mzDraw(){if(!MZK.L.length){if(MZK.m)MZK.m.count=0;return;}if(!MZK.m)mzInit();const n=performance.now(),dt=Math.min(.05,(n-(MZK.lp||n))/1000);let c=0;const m=MZK.m,U=m.geometry.attributes.mzU,day=.62+.38*dkF();camera.updateMatrixWorld();camera.getWorldPosition(_mzC);
  for(let i=MZK.L.length-1;i>=0;i--){const e=MZK.L[i];if(e.n++&&(e.t+=dt)>.05||!e.o.parent){MZK.L.splice(i,1);continue;}   /* sentiasa kelihatan sekurang-kurangnya satu bingkai */
    let vis=true;for(let q=e.o;q;q=q.parent)if(!q.visible){vis=false;break;}if(!vis&&e.o.userData.mz===undefined)continue;
    e.o.updateWorldMatrix(true,false);e.o.localToWorld(_mzA.copy(e.p));_mzB.copy(e.d).transformDirection(e.o.matrixWorld);const D=_mzA.distanceTo(_mzC),f=1-e.t/.05,z=Math.max(e.s,D*.0050),w=.34*z*(.6+.4*f),L=.85*z*(.5+.5*f),b=day*f*(D>900?Math.max(.35,1-(D-900)/2600):1);
    _mzD.copy(_mzC).sub(_mzA).normalize();const al=Math.abs(_mzD.dot(_mzB));
    /* bintang menghadap kamera */
    _mzQ.setFromAxisAngle(_mzE.set(0,0,1),e.r);_mzQ.premultiply(camera.getWorldQuaternion(_mzQ2));_mzM.compose(_mzA,_mzQ,_mzE.set(w,w,w));m.setMatrixAt(c,_mzM);m.setColorAt(c,_mzK.setRGB(b,b,b));U.setX(c,0);c++;
    /* lidah api sepanjang laras */
    if(al<.97&&c<MZK.n){const Y=_mzE.crossVectors(_mzD,_mzB).normalize(),Z=_mzF.crossVectors(_mzB,Y);_mzM.makeBasis(_mzB,Y,Z);_mzM.scale(_mzG.set(L,w*1.15,1));_mzA.addScaledVector(_mzB,L*.47);_mzM.setPosition(_mzA);m.setMatrixAt(c,_mzM);const q=b*Math.min(1,(1-al)*4);m.setColorAt(c,_mzK.setRGB(q,q,q));U.setX(c,1);c++;}
    if(c>=MZK.n)break;}
  MZK.lp=n;m.count=c;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;U.needsUpdate=true;}
const _mzE=new THREE.Vector3(),_mzF=new THREE.Vector3(),_mzG=new THREE.Vector3(),_mzQ2=new THREE.Quaternion();
