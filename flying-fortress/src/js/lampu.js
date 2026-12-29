/* ---------- LAMPU KAPAL IKUT FASA, SUBUH, DAN LAMPU KABIN ----------
   Navigasi (merah kiri, hijau kanan, putih ekor): menyala masa taxi, takeoff, berkumpul dan balik dekat pangkalan; dipadam sebelum pantai.
   Formasi biru malap (B-17) masa berkumpul. Lampu mendarat putih masa roll dan final. Elektrik rosak = gelap. */
const dkF=()=>Math.max(clamp(1-(hemi.intensity-.25)/.40,0,1),RB.g*.55);   /* 1 = malam, 0 = siang */
const LP={n:0,on:false,said:0,g:null,geo:null,max:420,cone:[],pool:[],a:0,qt:0,dkS:0};
/* subuh: 0 gelap -> 1 fajar -> 2 siang (cuaca mis.dl.end) */
WX.pre={fog:.00034,fogc:0x272c44,hemi:.30,hc:0x8090bc,hg:0x1c2030,sun:.10,sc:0xc09a90,spc:0xffa070,sunS:30,cm:1.3,co:.85,cc:0x50586f,gl:.1,sd:[.25,.03,-.95],gnd:0x2a3040,rl:1,sky:['#050a1c','#141c3c','#74505a','#3c3a4e','#1c2236']};
function dawnPlan(){if(!mis)return;mis.dl=null;const w=mis.wx;if(state==='menu'&&!camp)return;if(w==='dawn'||(!DE&&w==='night')){mis.dl={x:w==='night'?0:1,p:w==='night'?0:1,end:Math.random()<.6?'clear':Math.random()<.5?'haze':'over'};weather='dawn';}}
const _lA=new THREE.Color(),_lB=new THREE.Color(),lC=(a,b,k)=>_lA.setHex(a).lerp(_lB.setHex(b),k);
const lcs=(a,b,k)=>'#'+_lA.set(a).lerp(_lB.set(b),k).getHexString();
function wxLerp(A,B,k){const L=(a,b)=>a+(b-a)*k,SN=seasonNow();scene.fog.density=L(A.fog,B.fog);scene.fog.color.copy(lC(A.fogc,B.fogc,k));
  hemi.intensity=L(A.hemi,B.hemi);hemi.color.copy(lC(A.hc||0xdfeeff,B.hc||0xdfeeff,k));hemi.groundColor.copy(lC(A.hg||0x6b7a62,B.hg||0x6b7a62,k));
  const by=B.sd[1]*(B.rl?1:SN.sy);SX.b.set(L(A.sd[0],B.sd[0]),L(A.sd[1],by),L(A.sd[2],B.sd[2])).normalize();SX.c.copy(lC(A.sc||0xfff0d0,B.sc||0xfff0d0,k));SX.i=L(A.sun,B.sun);SX.night=false;SX.dawn=k<1||!!B.rl;SX.day=!SX.dawn;
  sunL.intensity=SX.i;sunL.color.copy(SX.c);sun.material.color.copy(lC(A.spc||0xffffff,B.spc||0xffffff,k));const ss=L(A.sunS,B.sunS)*LGT.ss;sun.scale.set(ss,ss,1);
  cloudMul=L(A.cm,B.cm);wxGlare=L(A.gl,B.gl);ground.material.color.copy(lC(A.gnd||0xffffff,B.gnd||0xffffff,k));
  clouds.forEach(c=>{c.material.opacity=L(A.co,B.co);c.material.color.copy(lC(A.cc,B.cc,k));});
  drawSky(A.sky.map((s,i)=>lcs(s,B.sky[i],k)),lC(A.fogc,B.fogc,k).getHex());}
function dawnSet(){const d=mis.dl,x=d.x;if(x<1)wxLerp(WX.pre,WX.dawn,x);else wxLerp(WX.dawn,WX[d.end],Math.min(1,x-1));
  stars.visible=x<.75;stars.material.opacity=clamp(1-x*1.35,0,1);rwLights.forEach(l=>{l.visible=x<1.5;});}
function dawnStep(dt){const d=mis&&mis.dl;if(!d||d.done||state==='menu')return;const cl=NET.role==='client';
  if(!cl){let t=d.p;if(state==='takeoff')t=d.p?1:tkPh==='park'||tkPh==='taxi'?.12:.3;else if(state==='play'){const f=rs/Math.max(sT,1);t=rstate==='form'?(d.p?1:.62):rstate==='in'?(f<.10?Math.max(d.p,.7+f*3):1+clamp((f-.10)/.26,0,1)):2;}else if(state==='landing')t=2;
    if(d.st!==state){d.st=state;if(state==='play'&&formT<1)d.x=Math.max(d.x,t-.12);if(state==='landing')d.x=2;}
    if(!tcOld()&&TC.e!==undefined)t=state==='landing'?2:Math.max(d.p,tcX(TC.e));
    d.x=Math.max(d.x,Math.min(t,d.x+dt*.022*(rstate==='in'&&state==='play'?1.6:1)*Math.max(1,TC.c/8)));}
  LP.qt-=dt;if(LP.qt>0&&d.x<2)return;LP.qt=.25;dawnSet();
  if(!d.said&&d.p===0&&d.x>.95&&state==='play'){d.said=1;if(!cl)radio(pick(['Pilot: Sun is coming up. Now we can see each other.','Hank: First light. I never get tired of that.']));}
  if(d.x>=2){d.done=1;stars.material.opacity=1;if(!cl){weather=d.end;if(mis.fr&&state==='play')mis.fr=mkFronts(weather).filter(f=>f.f*routeL>rs+routeL*.05);tlAdd('Full daylight');}}}
/* ---- titik cahaya: satu Points untuk semua kapal ---- */
function lpInit(){const g=new THREE.BufferGeometry(),n=LP.max;for(const [k,s] of [['position',3],['aC',3],['aD',4],['aS',1]])g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n*s),s));g.setDrawRange(0,0);
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uH:{value:800},uF:{value:0}},
    vertexShader:`attribute vec3 aC;attribute vec4 aD;attribute float aS;uniform float uH,uF;varying vec3 vC;varying float vK;void main(){vec4 w=modelMatrix*vec4(position,1.0);vec4 mv=viewMatrix*w;float d=length(mv.xyz);vec3 v=(cameraPosition-w.xyz)/max(d,.01);float a=aD.w<-1.5?1.0:smoothstep(aD.w-.10,aD.w+.10,dot(v,aD.xyz));float px=aS*uH/max(d,1.0);float p=clamp(px,uH*.0056,uH*.085);vK=clamp(px/p,.05,1.0);vK=pow(vK,.45);vC=aC*a*exp(-d*uF);gl_PointSize=a<.01?0.0:p;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying vec3 vC;varying float vK;void main(){float r=length(gl_PointCoord-.5)*2.0;if(r>1.0)discard;float h=pow(1.0-r,2.6),c=smoothstep(.26,.10,r);gl_FragColor=vec4((vC*h*.75+mix(vC,vec3(dot(vC,vec3(.34))),.55)*c)*vK,1.0);}`});
  LP.g=new THREE.Points(g,m);LP.g.frustumCulled=false;LP.g.renderOrder=6;LP.geo=g;scene.add(LP.g);
  /* pancaran lampu mendarat: kon lembut + tompok di landasan */
  const cg=new THREE.CylinderGeometry(5.2,.16,60,32,10,true).translate(0,30,0).rotateX(-Math.PI/2),P0=cg.attributes.position,col=[];for(let i=0;i<P0.count;i++){const k=Math.pow(1-Math.min(1,-P0.getZ(i)/60),1.7);col.push(k,k*.97,k*.88);}cg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const pt=softTex('rgba(255,250,232,1)','rgba(255,240,205,0)');
  for(let i=0;i<4;i++){const c=new THREE.Mesh(cg,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));/* tepi kon pudar ikut sudut pandang: dulu nampak sebagai jalur bertepi keras di landasan */c.material.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec3 cn=normalize(normalMatrix*normal);float cf=abs(dot(cn,normalize(mvPosition.xyz)));vColor*=cf*cf*1.5*smoothstep(3.0,22.0,-mvPosition.z);}');};c.material.customProgramCacheKey=()=>'lpkon';c.visible=false;scene.add(c);LP.cone.push(c);
    const p=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:pt,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-44}));p.visible=false;p.renderOrder=3;airfield.add(p);LP.pool.push(p);}}
/* kedudukan lampu diukur pada badan sebenar yang sedang dipakai (hujung sayap, hujung ekor, belakang badan) */
function lpFix(){const G=P.m.children[0].geometry;if(!G||LP.fx===G)return LP.F;LP.fx=G;const Q=G.attributes.position,n=Q.count,top=(x,z,r)=>{let b=-9;for(let i=0;i<n;i++)if(Math.abs(Q.getX(i)-x)<r&&Math.abs(Q.getZ(i)-z)<r)b=Math.max(b,Q.getY(i));return b;};
  let r=0,l=0,t=-1,le=9,lr=9;const lx=DE?6.2:8.6;for(let i=0;i<n;i++){if(Q.getX(i)>Q.getX(r))r=i;if(Q.getX(i)<Q.getX(l))l=i;if(Math.abs(Q.getX(i))<.16&&Q.getY(i)>.75&&(t<0||Q.getZ(i)>Q.getZ(t)))t=i;}
  let fl=0,fr=0;for(let i=0;i<n;i++){const x=Q.getX(i),z=Q.getZ(i);if(Math.abs(x+lx)<.5&&z<le){le=z;fl=i;}if(Math.abs(x-lx)<.5&&z<lr){lr=z;fr=i;}}
  const V=(i,x,y,z)=>new THREE.Vector3(Q.getX(i)+x,Q.getY(i)+y,Q.getZ(i)+z),F={L:V(l,-.12,.02,0),R:V(r,.12,.02,0),T:V(Math.max(0,t),0,.05,.16),ld:DE?[V(fl,0,0,-.15)]:[V(fl,0,0,-.15),V(fr,0,0,-.15)],fm:[]};
  if(!DE)for(const [x,z] of [[0,-1],[0,3.2],[-5.2,-2],[5.2,-2],[-10.5,-1.2],[10.5,-1.2]]){const y=top(x,z,.55);if(y>-2)F.fm.push(new THREE.Vector3(x,y+.07,z));}
  return LP.F=F;}
const _lp=new THREE.Vector3(),_ld=new THREE.Vector3(),_lq=new THREE.Quaternion(),_lm=new THREE.Matrix4();
function lpPut(x,y,z,c,a,s,dx,dy,dz,w){if(LP.n>=LP.max||a<.01)return;const A=LP.geo.attributes,i=LP.n++;A.position.array.set([x,y,z],i*3);A.aC.array.set([c[0]*a,c[1]*a,c[2]*a],i*3);A.aD.array.set([dx||0,dy||0,dz||0,w===undefined?-2:w],i*4);A.aS.array[i]=s;}
const LCR=[1,.10,.06],LCG=[.08,1,.34],LCW=[1,.93,.78],LCB=[.16,.36,1],LCA=[1,.62,.22];
/* patut menyala? */
function lpWant(){if(state==='takeoff'||state==='landing')return 1;if(state!=='play')return 0;if(rstate==='form'||rstate==='finish')return 1;
  if(fighters.some(f=>f.state==='fly'&&f.m.position.lengthSq()<2.6e7))return 0;
  if(rstate==='in')return rs<rcum[1]*.72?1:0;
  if(rstate==='out'){const q=mis&&mis.recalled?routeL*.6:rcum[3]+(routeL-rcum[3])*.45;return rs>q?1:0;}return 0;}
function lampSay(w,dk){if(NET.role==='client'||state!=='play'||dk<.12)return;if(LP.sw===undefined){LP.sw=w;return;}if(w===LP.sw)return;LP.sw=w;if(fighters.some(f=>f.state==='fly'))return;
  if(!w&&rstate==='in'){radio('Pilot: Coast ahead. Navigation lights off.');tlAdd('Lights out');}
  else if(w&&rstate==='out'){radio('Pilot: Navigation lights on. Home field is close.');if(wingmen.some(o=>o.ok&&!o.sep&&lpDead(o)))setTimeout(()=>{if(state==='play'||state==='landing')radio('Pilot: One of ours has no lights. Watch for him on the way down.');},6500);}}
/* elektrik: kapal kita ikut kerosakan elektrik sebenar; kapal lain bila badan teruk atau hampir semua generator mati */
const lpDead=T=>T.isPlayer?(!DE&&NY.el>0)||T.hull<14:(T.hull!==undefined&&T.hull<30)||(T.e&&T.e.filter(v=>v<=0).length>=(DE?4:3));
function lpShip(T,i,want,dk,dt){const m=T.m;if(!m||!m.visible||!m.parent||T.ok===false&&T.state!=='form')return;
  let v=T.lpv===undefined?want:T.lpv;T.lpw=want!==T.lpt?(T.lpt=want,((i*2.37)%5)+.2):Math.max(0,(T.lpw||0)-dt);if(T.lpw<=0||LP.snap)v=want;T.lpv=v;const dead=lpDead(T);if(dead&&!(T.hull>20&&Math.random()<.04))v=0;
  const eng=T.cutE?T.cutE.every(q=>q):!!T.cut;if(!v||eng&&state!=='play')return;const F=lpFix();m.updateWorldMatrix(true,false);const M=m.matrixWorld,a=v*(.16+.84*dk);m.getWorldQuaternion(_lq);
  const put=(p,c,al,s,dx,dy,dz,w)=>{_lp.copy(p).applyMatrix4(M);if(dx!==undefined)_ld.set(dx,dy,dz).applyQuaternion(_lq);else _ld.set(0,0,0);lpPut(_lp.x,_lp.y,_lp.z,c,al,s,_ld.x,_ld.y,_ld.z,w);};
  if(!(T.wl<=0))put(F.L,LCR,a,.85,-.819,0,-.574,.30);if(!(T.wr<=0))put(F.R,LCG,a,.85,.819,0,-.574,.30);if(!(T.tail<=0))put(F.T,LCW,a*.85,.75,0,0,1,.34);
  if(!DE&&dk>.25&&(state!=='play'||rstate==='form'))for(const p of F.fm)put(p,LCB,a*.55,.26,0,1,.18,.12);
  /* lampu mendarat: roll, final dan rollout */
  const gy=m.getWorldPosition(_lp).clone();airfield.worldToLocal(gy);const h=gy.y,lt=(state==='landing'&&h<260||state==='takeoff'&&h<60)&&dk>.12&&!(state==='takeoff'&&T.isPlayer&&tkPh==='park');
  if(lt){for(const p of F.ld)put(p,LCW,1.0*Math.max(.35,dk),1.5,0,-.10,-1,.55);LP.lit.push([T,h,gy,m]);}}
function lampStep(dt){if(!LP.g)lpInit();dawnStep(dt);const dk=dkF(),fl=state==='takeoff'||state==='play'||state==='landing';LP.n=0;LP.lit=[];cabLamp(dk);afDark(dk);
  const w=fl?lpWant():0;if(LP.st!==state){LP.st=state;LP.snap=2;if(state==='takeoff')LP.sw=undefined;
    if(state==='landing'&&dk>.6&&NET.role!=='client')setTimeout(()=>{if(state==='landing')radio('Control: Runway lights are on. Follow them in and keep your lights burning.');},3800);
    if(state==='takeoff'&&dk>.6&&NET.role!=='client')setTimeout(()=>{if(state==='takeoff')radio('Control: Dark takeoff this morning. Lights on, follow the ship ahead.'.replace(' this morning',DE?'':' this morning'));},3400);}
  if(fl&&!NET.net){lampSay(w,dk);}
  if(fl){fleet.forEach((T,i)=>lpShip(T,i,w,dk,dt));sqShips.forEach((f,i)=>{if(f.m.visible)lpShip(f,i+6,w,dk,dt);});
    if(state!=='play'&&dk>.3&&AFX.slots){/* lampu kerja di hardstand */const S=AFX.slots;for(let i=0;i<S.length;i+=2){_lp.set(S[i].x+9,1.9,S[i].z+4);airfield.localToWorld(_lp);if(_lp.lengthSq()<1.7e6)lpPut(_lp.x,_lp.y,_lp.z,LCA,.55*dk,.55);}}}
  if(LP.snap)LP.snap--;
  const A=LP.geo.attributes;LP.geo.setDrawRange(0,LP.n);LP.g.visible=LP.n>0;if(LP.n)for(const k in A){A[k].needsUpdate=true;}
  {const s=renderer.getDrawingBufferSize(LP.v2||(LP.v2=new THREE.Vector2()));LP.g.material.uniforms.uH.value=s.y*.5/Math.tan(camera.fov*Math.PI/360);LP.g.material.uniforms.uF.value=scene.fog.density*.55;}
  LP.lit.sort((a,b)=>(b[0].isPlayer?1:0)-(a[0].isPlayer?1:0)||a[2].lengthSq()-b[2].lengthSq());
  for(let i=0;i<4;i++){const q=LP.lit[i],c=LP.cone[i],p=LP.pool[i];if(!q){c.visible=p.visible=false;continue;}const [T,h,g,m]=q,own=T.isPlayer;
    const D=clamp((h+1.4)/.13,42,260),K=clamp(70/D,.12,1)*dk;_ld.set(0,0,-1).applyQuaternion(m.getWorldQuaternion(_lq));airfield.getWorldQuaternion(_lq).invert();_ld.applyQuaternion(_lq);const L=Math.hypot(_ld.x,_ld.z)||1,dx=_ld.x/L,dz=_ld.z/L;
    p.visible=K>.04;p.position.set(g.x+dx*D*.86,.24,g.z+dz*D*.86);p.rotation.y=Math.atan2(-dx,-dz);p.scale.set(20+D*.16,1,58+D*.55);p.material.opacity=.42*K;
    c.visible=dk>.3&&!(own&&(ckOn||FPV));if(c.visible){m.getWorldQuaternion(c.quaternion);const F=lpFix();c.position.copy(F.ld[0]).applyMatrix4(m.matrixWorld);c.rotateX(-.10);c.material.opacity=.13*dk*(1+scene.fog.density*900);}}}
/* pangkalan: bahan tanpa cahaya (rumput, jalan, landasan) ikut gelap; dulu terang macam siang waktu malam */
function afDark(dk){const on=(state==='takeoff'||state==='landing'||state==='menu'&&PB.on)&&airfield.visible;if(!on){if(LP.af){LP.af.forEach(o=>o.m.color.copy(o.c));LP.af=null;}return;}
  if(!LP.af){LP.af=[];const S=new Set(LP.pool.map(p=>p.material));airfield.traverse(o=>{if(!o.isMesh)return;let w=o;while(w&&w!==airfield){if(w.userData.net||fleet.some(T=>T.m===w))return;w=w.parent;}
      for(const m of [].concat(o.material))if(m.isMeshBasicMaterial&&m.color&&(m.blending===THREE.NormalBlending||m.userData.afd)&&!S.has(m)&&!m.isDisc&&m!==propDiscMat){S.add(m);LP.af.push({m,c:m.color.clone()});}});LP.ak=-1;}
  /* warna fajar pada rumput, tanah dan landasan (bahan Basic tidak terkena cahaya matahari berwarna) */const k=Math.round(dk*50)/50,gc=ground.material.color,q=1-k,ky=k+'|'+gc.getHex();if(ky===LP.ak)return;LP.ak=ky;const r=(1-.86*k)*(1+(gc.r-1)*q),g=(1-.82*k)*(1+(gc.g-1)*q),b=(1-.72*k)*(1+(gc.b-1)*q);LP.af.forEach(o=>o.m.color.setRGB(o.c.r*r,o.c.g*g,o.c.b*b));}
/* ---- lampu kabin: meja, panel dan kubah malap; dail bercat radium ---- */
const LMU={uLp:{value:(DE?[[-.30,1.02,-6.12,.34],[-.50,.22,-3.02,.40],[.52,.12,-6.02,.30],[-.60,.40,-5.92,.24],[0,.85,-.55,.75]]:[[0,.50,-7.55,.40],[...d7v(-.50,.28,-1.36),.42],[-.60,.18,-8.68,.40],[-.42,.46,-4.74,.30],[0,1.05,2.3,.70]]).map(a=>new THREE.Vector4(...a))},uLq:{value:[0,1,2,3,4].map(()=>new THREE.Vector3())},uGl:{value:0},uTo:{value:new THREE.Vector4(0,0,0,0)},uTd:{value:new THREE.Vector3(0,0,-1)}};
const LMQ=[[.22,.46,.36],[1.35,.86,.36],[1.35,.86,.36],[.85,.54,.24],[1.05,.42,.24]];
const _nrA=new THREE.Color(1,1,1),_nrB=new THREE.Color(.42,.86,.56);
function lampPatch(sh){sh.uniforms.uLp=LMU.uLp;sh.uniforms.uLq=LMU.uLq;sh.uniforms.uGl=LMU.uGl;sh.uniforms.uTo=LMU.uTo;sh.uniforms.uTd=LMU.uTd;Object.assign(sh.uniforms,DLT.u);const T='gl_FragColor = vec4( outgoingLight, diffuseColor.a );';
  sh.fragmentShader=sh.fragmentShader.replace('void main() {','uniform vec4 uLp[5];uniform vec3 uLq[5];uniform float uGl;uniform vec4 uTo;uniform vec3 uTd;uniform vec4 uFp;uniform float uFr;uniform vec3 uFc;\nvoid main() {');
  if(!sh.fragmentShader.includes(T)){console.warn('lampPatch: sasaran tiada');return;}
  sh.fragmentShader=sh.fragmentShader.replace(T,DLG+`if(uTo.w>.01){vec3 q=vec3(vOP.xy,vOP.z*${BZ.toFixed(6)});vec3 L=q-uTo.xyz;float d=length(L);vec3 l=L/max(d,.01);float c=dot(l,uTd),s=smoothstep(.945,.978,c)*.55+smoothstep(.978,.997,c)*.75;if(s>.001){vec3 fn=normalize(cross(dFdx(q),dFdy(q)));vec3 alb=min(diffuseColor.rgb/max(diffuse,vec3(.03)),vec3(1.0));outgoingLight+=alb*vec3(1.0,.88,.62)*2.3*s*uTo.w*(.30+.70*abs(dot(fn,l)))/(1.0+d*d*.35)*smoothstep(.10,.30,d);}}
  if(uGl>.01){vec3 alb=min(diffuseColor.rgb/max(diffuse,vec3(.03)),vec3(1.0));vec3 q=vec3(vOP.xy,vOP.z*${BZ.toFixed(6)});vec3 fn=normalize(cross(dFdx(q),dFdy(q)));for(int i=0;i<5;i++){vec3 L=uLp[i].xyz-q;float d=length(L),r=uLp[i].w;outgoingLight+=alb*uLq[i]*(.45+.55*abs(dot(fn,L/max(d,.01))))/(1.0+d*d/(r*r)*2.2)*smoothstep(r*3.4,r*.6,d);}
   float tl=floor((1.0-vUv.y)*4.0)*4.0+floor(vUv.x*4.0);if(tl==7.0||tl==8.0){float lm=dot(alb,vec3(.3,.6,.1));outgoingLight+=vec3(.36,.85,.50)*smoothstep(.26,.75,lm)*uGl*1.05;}}\n`+T);}
function cabLamp(dk){const on=clamp((dk-.15)/.4,0,1)*(LIF.fl||1)*(!DE&&NY.el>0?.25:1);LMU.uGl.value=on;for(let i=0;i<5;i++)LMU.uLq.value[i].set(LMQ[i][0]*on,LMQ[i][1]*on,LMQ[i][2]*on);if(JR.m)JR.m.material.color.copy(_nrA).lerp(_nrB,on);}
/* baris tentang matahari tidak disebut waktu gelap */
const lpMute=m=>dkF()>.7&&/\bsun\b|sunburn|blue sky/i.test(m)&&!/coming up|is low/i.test(m);
