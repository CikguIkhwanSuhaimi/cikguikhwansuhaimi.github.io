/* ---------- BAYANG SEBENAR: satu peta bayang matahari di sekitar kapal (menu, takeoff, landing, pandangan luar). HIGH = tepi lembut ikut jarak (PCSS), MEDIUM = tepi biasa (PCF), LOW = bulatan lembut lama ----------
   Lampu sentiasa dikira "berbayang" supaya bahan tidak dikompil semula bila bertukar fasa; objek yang tidak menerima bayang langkau pengiraan (receiveShadow=false). */
const BY={ok:false,on:0,S:30,D:700,N:0,t:9,f:0,sg:[],bl:[],tr:new Set(),g:null,L:null,k:0};
function byInit(){if(!GX.ok)return;try{const C=THREE.ShaderChunk,a='float getShadow( sampler2D shadowMap',s=C.shadowmap_pars_fragment;if(s.indexOf(a)<0)return;
  /* shadowRadius < 0: PCF 3x3; >= 0: lebar penumbra (uv) bagi setiap unit kedalaman */
  C.shadowmap_pars_fragment=s.replace(a,`vec2 byV(int i,float n,float a){float r=sqrt((float(i)+.5)/n),t=float(i)*2.39996+a;return vec2(cos(t),sin(t))*r;}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		vec3 c=shadowCoord.xyz/shadowCoord.w;c.z+=shadowBias;
		if(c.x<.004||c.x>.996||c.y<.004||c.y>.996||c.z>=1.0||c.z<=0.0)return 1.0;
		vec2 px=1.0/shadowMapSize,e=min(c.xy,1.0-c.xy);float fd=smoothstep(.004,.05,min(e.x,e.y)),s=0.0;
		if(shadowRadius<0.0){for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){vec2 u=c.xy/px+vec2(float(x),float(y))-.5,f=fract(u),b=(floor(u)+.5)*px;
				s+=mix(mix(texture2DCompare(shadowMap,b,c.z),texture2DCompare(shadowMap,b+vec2(px.x,0.0),c.z),f.x),mix(texture2DCompare(shadowMap,b+vec2(0.0,px.y),c.z),texture2DCompare(shadowMap,b+px,c.z),f.x),f.y);}
			return mix(1.0,s/9.0,fd);}
		float a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),B=0.0,n=0.0,W=clamp(shadowRadius*.012,px.x*3.0,.020);
		for(int i=0;i<12;i++){float d=unpackRGBAToDepth(texture2D(shadowMap,c.xy+byV(i,12.0,a)*W));if(d<c.z){B+=d;n+=1.0;}}
		if(n<.5)return 1.0;
		float R=clamp((c.z-B/n)*shadowRadius,px.x*1.6,.030);
		for(int i=0;i<20;i++)s+=texture2DCompare(shadowMap,c.xy+byV(i,20.0,a)*R,c.z);
		return mix(1.0,s/20.0,fd);
	}
	float getShadowOld( sampler2D shadowMap`);
  renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;sunL.castShadow=true;const h=sunL.shadow,c=h.camera;h.normalBias=.028;h.bias=-.00003;c.left=c.bottom=-BY.S;c.right=c.top=BY.S;c.near=1;c.far=BY.D;c.updateProjectionMatrix();
  /* lampu bayangan: kedudukan sebenar di dunia, berkongsi `shadow` dengan matahari */
  const L=BY.L=new THREE.DirectionalLight();L.shadow=h;
  /* three.js memanggil ini di dalam render(): guna lampu bayangan kita, kaca disorok semasa laluan bayang sahaja */
  const sm=renderer.shadowMap,r0=sm.render;sm.render=function(l,s,c){if(RMK.on){r0.call(sm,l,s,c);return;}if(!sm.needsUpdate||s!==scene||!(c.layers.mask&1))return;for(const m of BY.tr)m.visible=false;try{r0.call(sm,[L],s,c);}finally{for(const m of BY.tr)m.visible=true;}};
  BY.g=new THREE.Mesh(new THREE.CircleGeometry(1,40).rotateX(-Math.PI/2),new THREE.ShadowMaterial({color:0x0a0f1a,transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-48}));
  {const n=BY.g.geometry.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,-1,0);}   /* normalBias menolak satah ini ke BAWAH: bayang bermula tepat di tapak kaki, bukan 15 cm di sebelah */
  BY.g.receiveShadow=true;BY.g.renderOrder=10;BY.g.visible=false;BY.g.userData.byX=1;airfield.add(BY.g);BY.ok=true;}catch(e){console.warn('bayang',e);}}
/* tanda siapa berbayang dan siapa menerima bayang */
const byMt=m=>Array.isArray(m)?m:[m];
function byTag(){const own=P.m,u=own.userData,skip=new Set([u.crew,u.crewT,u.crewB,u.intM,typeof interior!=='undefined'?interior:0,ckpt,barrels]),rc=byRc();BY.tr.clear();
  const T=(o,cs,r)=>{if(skip.has(o)||o.userData.byX)return;if(o.isMesh&&o.material){const L=byMt(o.material),op=L.some(m=>m&&!m.transparent&&m.depthWrite!==false&&!m.polygonOffset);
        const g=o.geometry,n=(g.index?g.index.count:g.attributes.position?g.attributes.position.count:0)/3*(o.isInstancedMesh?o.count:1);
        if(op&&g.boundingSphere===null)g.computeBoundingSphere();const sm=op&&!o.isInstancedMesh&&!o.isSkinnedMesh&&g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()<.13;   /* benda kecil: bayangnya lebih halus daripada satu petak peta */
        o.castShadow=cs&&op&&!sm&&!(o.isInstancedMesh&&(n>9e4||o.count>64));o.receiveShadow=r&&(op||L.some(m=>m.polygonOffset&&m.map&&m.isMeshLambertMaterial));if(o.castShadow)for(const m of L)if(m.transparent)BY.tr.add(m);}
    for(const c of o.children)T(c,cs,r);};
  T(own,true,rc);if(airfield.visible)T(airfield,true,true);for(const w of fleet)if(w.m&&w.m!==own&&w.m.visible)T(w.m.children[0]||w.m,true,true);}
const byRc=()=>(ext||PB.on||!!photo||state==='menu')&&!RUT.on&&!ckOn;
function byQ(){const q=BY.ok?gxQ():0,gr=airfield.visible&&!cruiseGround,ex=ext&&state==='play'||!!photo;return q<1||!(gr||ex)?0:q;}
const _byD=new THREE.Vector3(),_byP=new THREE.Vector3(),_byQ=new THREE.Quaternion();
/* dipanggil sekali setiap bingkai lukisan */
function byStep(){if(!BY.ok)return;const q=byQ(),h=sunL.shadow;WORLD.updateWorldMatrix(true,false);_byD.copy(sunL.position).transformDirection(WORLD.matrixWorld);const lit=sunL.position.y>.02*sunL.position.length()?sunL.intensity:0,on=lit>.02?q:0;
  if(on!==BY.on){BY.on=on;BY.t=9;for(const b of BY.bl)if(b.parent&&b.material.userData.o0!==undefined)b.material.opacity=b.material.userData.o0*(on?.65:1);if(!on){BY.g.visible=false;bypStep(false);const Z=o=>{o.receiveShadow=false;};P.m.traverse(Z);airfield.traverse(Z);for(const w of fleet)w.m&&w.m.traverse(Z);BY.g.receiveShadow=true;}}
  if(!on)return;const N=q>1?2048:1024;if(N!==BY.N){BY.N=N;h.mapSize.set(N,N);if(h.map){h.map.dispose();h.map=null;}}
  const ck=(byRc()?1:0)+(airfield.visible?2:0)+(PB.on?4:0);if((BY.t+=1)>40||ck!==BY.ck){BY.ck=ck;BY.t=0;byTag();}
  const soft=weather==='over'||weather==='fog'?.16:weather==='haze'?.045:weather==='dawn'?.030:.018;h.radius=q>1?soft*BY.D/(2*BY.S):-1;
  /* tanah: satah nipis yang hanya memaparkan bayang, di tempat bayang kapal jatuh */
  const gr=airfield.visible&&!cruiseGround;BY.g.visible=gr;if(gr){airfield.updateWorldMatrix(true,false);_byP.set(0,0,-2);airfield.worldToLocal(_byP);const y=Math.max(0,_byP.y);airfield.getWorldQuaternion(_byQ).invert();const d=_byD.clone().applyQuaternion(_byQ),b=Math.min(y/Math.max(.02,d.y),500);BY.g.position.set(_byP.x-d.x*b*.6,PB.on?.106:.126,_byP.z-d.z*b*.6);BY.g.scale.setScalar(clamp(46+b*.7,60,260));
    const hi=hemi.intensity,k=lit/(lit+hi*.85+.02);BY.g.material.opacity=clamp(k*.95,0,.72)*(weather==='over'?.55:weather==='fog'?.4:1)*(SX.night?.6:1);bypStep(true,BY.g.material.opacity*.9,d);}else bypStep(false);
  /* peta dilukis semula setiap 2 bingkai di darat, setiap 4 di udara (kapal diam dalam bingkainya sendiri) */BY.f=(BY.f+1)%4;if(h.map&&BY.t&&BY.f%(gr?2:4))return;
  const L=BY.L;L.position.set(0,-.5,-2).addScaledVector(_byD,170);L.updateMatrixWorld();L.target.position.set(0,-.5,-2);L.target.updateMatrixWorld();
  renderer.shadowMap.needsUpdate=true;}

/* ---------- BAYANG SENTUHAN DIBAKAR SEMASA MUAT: setiap bucu menembak 16 sinar pendek dalam grid voxel; celah, bawah dan pertemuan dua permukaan jadi gelap. Sifar kos semasa main ----------
   gnd: tanah di y = 0 turut menghalang. Pulangan: 0 (terbuka) hingga 1 (tertutup) bagi setiap bucu */
const BYD=(()=>{const L=[];for(let i=0;i<32;i++){const y=1-2*(i+.5)/32,r=Math.sqrt(1-y*y),a=i*2.39996;L.push([Math.cos(a)*r,y,Math.sin(a)*r]);}return L;})();
function byAO(g,o){const p=g.attributes.position,n=g.attributes.normal,I=g.index&&g.index.array;g.computeBoundingBox();const b=g.boundingBox,sx=b.max.x-b.min.x,sy=b.max.y-b.min.y,sz=b.max.z-b.min.z,h=o.h||Math.max(sx,sy,sz)/64,X=Math.ceil(sx/h)+4,Y=Math.ceil(sy/h)+4,Z=Math.ceil(sz/h)+4,V=new Uint8Array(X*Y*Z),ox=b.min.x-2*h,oy=b.min.y-2*h,oz=b.min.z-2*h,nt=(I?I.length:p.count)/3;
  const id=k=>I?I[k]:k,A=p.array;for(let t=0;t<nt;t++){const a=id(t*3)*3,c=id(t*3+1)*3,d=id(t*3+2)*3;if(o.sk&&o.sk(t*3))continue;const l=Math.max(Math.hypot(A[a]-A[c],A[a+1]-A[c+1],A[a+2]-A[c+2]),Math.hypot(A[a]-A[d],A[a+1]-A[d+1],A[a+2]-A[d+2]),Math.hypot(A[d]-A[c],A[d+1]-A[c+1],A[d+2]-A[c+2])),m=Math.min(160,Math.ceil(l/h*1.3)||1);
    for(let i=0;i<=m;i++)for(let j=0;j<=m-i;j++){const u=i/m,v=j/m,w=1-u-v,x=(A[a]*w+A[c]*u+A[d]*v-ox)/h|0,y=(A[a+1]*w+A[c+1]*u+A[d+1]*v-oy)/h|0,z=(A[a+2]*w+A[c+2]*u+A[d+2]*v-oz)/h|0;V[(z*Y+y)*X+x]=1;}}
  const R=new Float32Array(p.count),S=o.n||9,M=new Map();for(let i=0;i<p.count;i++){const px=p.getX(i),py=p.getY(i),pz=p.getZ(i);let nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const key=(px/h*4|0)+','+(py/h*4|0)+','+(pz/h*4|0)+','+(nx*4|0)+','+(ny*4|0)+','+(nz*4|0);if(M.has(key)){R[i]=M.get(key);continue;}
    let s=0,w=0;for(const d of BYD){const c=d[0]*nx+d[1]*ny+d[2]*nz;if(c<.12)continue;w+=c;for(let q=0;q<S;q++){const r=h*(1.9+q*1.15),x=px+nx*h*.6+d[0]*r,y=py+ny*h*.6+d[1]*r,z=pz+nz*h*.6+d[2]*r;if(o.gnd&&y<0){s+=c*(1-q/S);break;}const i0=(x-ox)/h|0,j0=(y-oy)/h|0,k0=(z-oz)/h|0;if(i0<0||j0<0||k0<0||i0>=X||j0>=Y||k0>=Z)continue;if(V[(k0*Y+j0)*X+i0]){s+=c*(1-q/S*.8);break;}}}
    const v=w?Math.min(1,s/w):0;M.set(key,v);R[i]=v;}return R;}
/* barang berwarna-bucu: gelapkan warnanya terus */
function byCol(g,k,o){const c=g.attributes.color;if(!c||g.userData.ao)return g;g.userData.ao=1;const R=byAO(g,o||{gnd:1});for(let i=0;i<c.count;i++){const f=1-R[i]*k;c.setXYZ(i,c.getX(i)*f,c.getY(i)*f,c.getZ(i)*f);}c.needsUpdate=true;return g;}
/* badan kapal: atribut gxo, didarab pada cahaya langit sahaja */
function byHull(o){if(!o||!o.g||o.g.attributes.gxo)return;const g=o.g,gl=new Set();o.src.forEach((m,i)=>{if(m.transparent||m.opacity<1)gl.add(i);});const sk=t=>g.groups.some(q=>gl.has(q.materialIndex)&&t>=q.start&&t<q.start+q.count);g.setAttribute('gxo',new THREE.BufferAttribute(byAO(g,{h:.16,n:8,sk}),1));}
/* ---------- KAPAL LAIN DI PANGKALAN (parkir, taxi, dalam barisan): bentuk LOD rendah diratakan ke tanah ikut arah matahari. Satu draw call, stensil supaya tidak bertindih gelap ---------- */
const BYP={m:null,n:28,d:{value:new THREE.Vector3(0,1,0)}},_bpA=new THREE.Matrix4(),_bpB=new THREE.Matrix4(),_bpV=new THREE.Vector3();
function bypStep(on,op,d){if(!on||op<.03||!(GLB.on||HE.on)){if(BYP.m)BYP.m.visible=false;return;}
  if(!BYP.m){const g=(DE?HE:GLB).lo.g,G=new THREE.BufferGeometry();G.setAttribute('position',g.attributes.position);G.setIndex(g.index);const m=new THREE.MeshBasicMaterial({color:0x0a0f1a,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-46,stencilWrite:true,stencilRef:7,stencilFunc:THREE.NotEqualStencilFunc,stencilZPass:THREE.ReplaceStencilOp});
    m.onBeforeCompile=s=>{s.uniforms.uBD=BYP.d;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec3 uBD;').replace('#include <project_vertex>','vec4 bp=instanceMatrix*vec4(transformed,1.0);bp.xyz-=uBD*((bp.y-.12)/uBD.y);bp.y=.13;vec4 mvPosition=modelViewMatrix*bp;gl_Position=projectionMatrix*mvPosition;');};
    BYP.m=new THREE.InstancedMesh(G,m,BYP.n);BYP.m.frustumCulled=false;BYP.m.renderOrder=11;BYP.m.userData.byX=1;airfield.add(BYP.m);}
  const M=BYP.m;BYP.d.value.copy(d);M.material.opacity=op;let n=0;airfield.updateWorldMatrix(true,false);_bpA.copy(airfield.matrixWorld).invert();_byP.set(0,0,-2).applyMatrix4(_bpA);
  const add=(A,near)=>{if(n>=BYP.n)return;_bpV.setFromMatrixPosition(A);const r=Math.hypot(_bpV.x-_byP.x,_bpV.z-_byP.z);if(_bpV.y>45||_bpV.y<-2||r>900||r<near)return;M.setMatrixAt(n++,A);};
  for(const w of fleet)if(w.m&&w.m!==P.m&&w.m.visible)add(_bpB.multiplyMatrices(_bpA,(w.m.children[0]||w.m).matrixWorld),24);
  if(AFX.park&&AFX.park.visible)for(let i=0;i<AFX.park.count;i++){AFX.park.getMatrixAt(i,_bpB);add(_bpB,24);}
  M.count=n;M.visible=n>0;M.instanceMatrix.needsUpdate=true;}
