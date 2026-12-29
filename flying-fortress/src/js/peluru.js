/* ================= RUPA PELURU =================
   Satu panggilan lukisan untuk semua tracer: reben menghadap kamera, kepala putih panas, ekor pudar, panjang ikut laju sebenar relatif kepada mata (seperti ditangkap mata atau kamera).
   Jejak asap: bahan pembakar tracer meninggalkan garis asap nipis yang tinggal di udara, melebar, berpintal sedikit dan hanyut ke belakang bersama angin.
   Tiada fizik di sini: kedudukan datang daripada bullets[] (fx.js). */
const PLR={m:null,s:null,n:0,t:0,cap:260,sc:420};
/* warna sebenar yang munasabah: .50 M1/M20 merah jingga; MG Jerman kuning pucat; Ho-103/Type 97 Jepun putih kehijauan; meriam 20 mm lebih besar */
const PLC=DE?{p:[1.0,.90,.42],a:[1.0,.90,.42],e:[1.0,.34,.10],c:[1.0,.34,.10]}:{p:[1.0,.42,.12],a:[1.0,.46,.16],e:JV?[.80,1.0,.62]:[1.0,.86,.34],c:JV?[.80,1.0,.62]:[1.0,.86,.34],x:[1.0,.46,.16]};
PLC.cp=PLC.p;PLC.ca=PLC.a;PLC.x=PLC.x||PLC.p;PLC.t=PLC.p;
function plRib(n,vs,fs,uni,blend,at){const g=new THREE.InstancedBufferGeometry(),b=new THREE.PlaneGeometry(1,1,1,at.seg||1).translate(0,.5,0);g.index=b.index;g.setAttribute('position',b.attributes.position);for(const k of at.k){const a=new THREE.InstancedBufferAttribute(new Float32Array(n*4),4);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a);}
  g.instanceCount=0;const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:uni,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,blending:blend,side:THREE.DoubleSide}));m.frustumCulled=false;scene.add(m);return m;}
function plMk(){const P1='uniform float uPx;',rib=`vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);if(A.z>-.05)A=mix(A,B,clamp((A.z+.05)/(A.z-B.z),0.,1.));if(B.z>-.05)B=mix(B,A,clamp((B.z+.05)/(B.z-A.z),0.,1.));vec3 p=mix(A.xyz,B.xyz,position.y),d=normalize(B.xyz-A.xyz+1e-5),s=normalize(cross(d,normalize(p)+1e-5));`;
  PLR.m=plRib(PLR.cap,P1+`attribute vec4 iA,iB,iC;varying vec2 vU;varying vec3 vC;varying float vK;
void main(){vec3 a=iA.xyz,b=iB.xyz;${rib}float w0=iA.w*(.35+.65*position.y),pw=-p.z*uPx,w=max(w0,pw*(2.+2.8*position.y));vK=clamp(w0/w,.62,1.)*iB.w;p+=s*position.x*w*2.6;p.xy+=normalize(d.xy+vec2(1e-4))*(position.y*2.-1.)*w*1.1;vU=vec2(position.x*2.,position.y);vC=iC.rgb;gl_Position=projectionMatrix*vec4(p,1.);}`,
  `varying vec2 vU;varying vec3 vC;varying float vK;void main(){float r=abs(vU.x),y=vU.y,c=exp(-r*r*11.),h=exp(-r*r*2.4)*(1.-r),t=.10*y+.90*y*y,cap=smoothstep(1.,.93,y);vec3 k=mix(vC,vec3(1.,.97,.88),c*.85*smoothstep(.62,1.,y));float f=min(1.,(c*1.7+h*.75)*t*cap*vK);gl_FragColor=vec4(k*f*1.12,f*.92);}`,{uPx:{value:.001}},THREE.CustomBlending,{k:['iA','iB','iC']});
  Object.assign(PLR.m.material,{blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendEquation:THREE.AddEquation});PLR.m.renderOrder=6;
  PLR.s=plRib(PLR.sc,P1+`uniform float uT,uV;attribute vec4 iA,iB,iC;varying float vX,vA,vY;
void main(){float g1=uT-iC.x,g2=uT-iC.y,l=iC.z,g=mix(g1,g2,position.y),u=g/l;vec3 W=vec3(sin(iC.w*1.7+g1*.9)*.8*g1,.32*g1+sin(iC.w*1.3+g1*1.3)*.5*g1,uV*g1);vec3 W2=vec3(sin((iC.w+1.)*1.7+g2*.9)*.8*g2,.32*g2+sin((iC.w+1.)*1.3+g2*1.3)*.5*g2,uV*g2);vec3 a=iA.xyz+W,b=iB.xyz+W2;${rib}
 float w0=iA.w*(1.+u*6.),pw=-p.z*uPx,w=max(w0,pw);vA=iB.w*pow(max(0.,1.-u),1.4)*smoothstep(0.,.03,u)*clamp(w0/w,.16,1.)*smoothstep(1.,9.,-p.z);p+=s*position.x*w*2.;vX=position.x*2.;vY=position.y;gl_Position=projectionMatrix*vec4(p,1.);if(g2<-.001||g1<0.||g2>l)gl_Position=vec4(2.,2.,2.,1.);}`,
  `uniform vec3 uC;varying float vX,vA,vY;void main(){float a=(1.-vX*vX);a*=a*vA;if(a<.004)discard;gl_FragColor=vec4(uC,a);}`,{uPx:{value:.001},uT:{value:0},uV:{value:0},uC:{value:new THREE.Color(.78,.78,.76)}},THREE.NormalBlending,{k:['iA','iB','iC']});
  PLR.s.renderOrder=5;PLR.s.geometry.instanceCount=PLR.sc;PLR.s.geometry.attributes.iC.array.fill(-99);}
const _tvA=new THREE.Vector3(),_tvB=new THREE.Vector3();
/* dipanggil sekali setiap bingkai selepas updateBullets */
function plStep(dt){if(!PLR.m)plMk();PLR.t+=dt;const g=PLR.m.geometry,A=g.attributes.iA.array,B=g.attributes.iB.array,C=g.attributes.iC.array,px=2*Math.tan(camera.fov*Math.PI/360)/Math.max(320,innerHeight*(renderer.getPixelRatio?1:1));PLR.m.material.uniforms.uPx.value=PLR.s.material.uniforms.uPx.value=px;PLR.s.material.uniforms.uT.value=PLR.t;PLR.s.material.uniforms.uV.value=SPEED;
  {const f=1-.80*dkF(),q=PLR.s.material.uniforms.uC.value;q.setRGB(.93*f,.94*f,.95*f);}
  let n=0;const lo=QL.lv<1;for(const b of bullets){if(!b.trc)continue;b.run+=dt;const v=b.vel.length(),big=b.cal||1;
    /* panjang garis: laju x masa dedahan; tidak pernah melepasi muncung */
    const L=Math.min(v*.026,v*b.run*.92+.4),k=L/v;_tvA.copy(b.pos).addScaledVector(b.vel,-k);
    if(n<PLR.cap){const i=n*4,c=PLC[b.team]||PLC.p,fl=.86+.14*Math.sin(b.run*140+b.sd);A[i]=_tvA.x;A[i+1]=_tvA.y;A[i+2]=_tvA.z;A[i+3]=.15*big;B[i]=b.pos.x;B[i+1]=b.pos.y;B[i+2]=b.pos.z;B[i+3]=fl*Math.min(1,b.life*4);C[i]=c[0];C[i+1]=c[1];C[i+2]=c[2];n++;}
    /* asap: satu ruas setiap ~26 m, hanya dekat mata */
    if(b.sm){if(!b.sp){b.sp=new V3().copy(b.pos).addScaledVector(b.vel,-b.run);b.st=PLR.t-b.run;}else if(b.pos.distanceToSquared(b.sp)>(lo?2600:900)){if(b.pos.distanceToSquared(camera.position)<810000||b.sp.distanceToSquared(camera.position)<90000){const S=PLR.s.geometry.attributes,j=(PLR.n=(PLR.n+1)%PLR.sc),i=j*4,a=S.iA.array,d=S.iB.array,e=S.iC.array;a[i]=b.sp.x;a[i+1]=b.sp.y;a[i+2]=b.sp.z;a[i+3]=.030*big;d[i]=b.pos.x;d[i+1]=b.pos.y;d[i+2]=b.pos.z;d[i+3]=(big>1?.42:.24);b.sq=(b.sq||b.sd*9)+1;e[i]=b.st;e[i+1]=PLR.t;e[i+2]=big>1?1.9:1.15;e[i+3]=b.sq;S.iA.needsUpdate=S.iB.needsUpdate=S.iC.needsUpdate=true;}b.sp.copy(b.pos);b.st=PLR.t;}}}
  g.instanceCount=n;if(n){g.attributes.iA.needsUpdate=g.attributes.iB.needsUpdate=g.attributes.iC.needsUpdate=true;}PLR.m.visible=n>0;}
/* hentaman pada logam: kilat pembakar API, percikan memantul dan debu cat */
function plHit(p,v,k){const d=p.distanceToSquared(camera.position);if(d>1.2e6)return;spawnPart('flash',p.x,p.y,p.z,0,0,0,(k||1)*2.6,1.4,.07,SPEED);if(d<2.5e5){spawnPart('gsm',p.x,p.y,p.z,rnd(-1,1),rnd(-.5,1.5),rnd(-1,1),.35,1.6,.45,SPEED);for(let i=0;i<2;i++)spawnPart('spark',p.x,p.y,p.z,-v.x*.03+rnd(-9,9),-v.y*.03+rnd(-9,9),-(v.z-SPEED)*.03+rnd(-9,9),.55,0,rnd(.10,.26),SPEED);}}
