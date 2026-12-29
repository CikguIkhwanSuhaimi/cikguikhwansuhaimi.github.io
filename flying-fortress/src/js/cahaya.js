/* ---------- KAWALAN PENERBANGAN BERGERAK: yoke, tiang dan throttle dipotong keluar dari mesh dalaman dan digerakkan ---------- */
const YK={ok:false,w:[],t:[],roll:0,pit:0,pw:.6,b:null};
/* [x pusat, y hab, z hab, x/y/z pangkal tiang] */
const YKD=DE?[{c:[-.27,.375,-6.105],b:[-.05,-.30,-6.28],col:[[-.31,-.02,-.34,.40,-6.33,-6.09]],wh:[-.46,-.08,.27,.52,-6.17,-6.075]}]:[-.4,.4].map(x=>({c:[x,.52,-7.49],b:[x,-.20,-7.66],col:[[x-.05,x+.05,-.24,.53,-7.71,-7.47]],wh:[x-.20,x+.20,.39,.68,-7.56,-7.43]}));
const YTH=DE?[[-.61,-.56,-.02,.20,-5.94,-5.82],[-.558,-.51,-.02,.20,-5.94,-5.82]]:[-.075,-.025,.025,.075].map(x=>[x-.02,x+.02,.15,.37,-7.76,-7.655]);
function ykInit(){if(YK.ok||!INT.g||!KRON.v)return;YK.ok=true;const g=INT.g,P0=g.attributes.position.array,I=g.index.array,n=g.attributes.position.count,U=new Int32Array(n);for(let i=0;i<n;i++)U[i]=i;const f=x=>{while(U[x]!==x)x=U[x]=U[U[x]];return x;};
  const zl=DE?[-6.4,-5.75]:[-7.8,-7.4],sel=[];for(let i=0;i<I.length;i+=3){if(I[i]===I[i+1])continue;const z=P0[I[i]*3+2]*BZ;if(z<zl[0]||z>zl[1])continue;sel.push(i);const a=f(I[i]);U[f(I[i+1])]=a;U[f(I[i+2])]=f(a);}
  const bb={};for(const i of sel){const r=f(I[i]),b=bb[r]||(bb[r]=[99,-99,99,-99,99,-99]);for(let k=0;k<3;k++){const v=I[i+k]*3;for(let c=0;c<3;c++){const q=P0[v+c]*(c===2?BZ:1);b[c*2]=Math.min(b[c*2],q);b[c*2+1]=Math.max(b[c*2+1],q);}}}
  const inb=(b,q)=>b[0]>=q[0]&&b[1]<=q[1]&&b[2]>=q[2]&&b[3]<=q[3]&&b[4]>=q[4]&&b[5]<=q[5];
  const mt=YK.m=new THREE.MeshBasicMaterial({map:INT.m[0].map,vertexColors:true,side:THREE.DoubleSide,fog:false});
  const take=(bx,o)=>{const L=[];for(const i of sel){if(I[i]===I[i+1])continue;if(bx.some(q=>inb(bb[f(I[i])],q)))L.push(i);}const p=[],u=[],c=[],A=g.attributes;for(const i of L){for(let k=0;k<3;k++){const v=I[i+k];p.push(P0[v*3]-o[0],P0[v*3+1]-o[1],P0[v*3+2]*BZ-o[2]);u.push(A.uv.array[v*2]/65535,A.uv.array[v*2+1]/65535);c.push(A.color.array[v*3]/255,A.color.array[v*3+1]/255,A.color.array[v*3+2]/255);}}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));G.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return{m:new THREE.Mesh(G,mt),L};};
  const R=YK.root=new THREE.Group(),kill=[];
  for(const d of YKD){const cg=new THREE.Group();cg.position.set(...d.b);const w=take([d.wh],d.c),c=take(d.col,d.b);const wg=new THREE.Group();wg.position.set(d.c[0]-d.b[0],d.c[1]-d.b[1],d.c[2]-d.b[2]);wg.add(w.m);cg.add(c.m,wg);R.add(cg);kill.push(...w.L,...c.L);YK.w.push({cg,wg,n:w.L.length,nc:c.L.length});}
  for(const q of YTH){const b=[(q[0]+q[1])/2,DE?0:.17,DE?-5.84:-7.68],t=take([q],b),tg=new THREE.Group();tg.position.set(...b);tg.add(t.m);R.add(tg);kill.push(...t.L);YK.t.push({g:tg,n:t.L.length});}
  for(const i of kill)I[i+1]=I[i+2]=I[i];g.index.needsUpdate=true;ACT[0].W.add(R);}
/* tangan ikut yoke / tuas. o = sasaran asal (m) */
const _yV=new THREE.Vector3(),_yW=new THREE.Vector3();
function ykHand(R,ac,o,left){if(!YK.ok)return;const cp=!DE&&R.k===9;if(ac==='yoke'){const w=YK.w[cp?1:0],d=YKD[cp?1:0],H=R.cur[2][Math.min(R.lk,R.cur[2].length-1)][3],s=left?-1:1;_yV.set(s*Math.abs(H[0]-d.c[0]),H[1]-d.c[1],H[2]-d.c[2]);w.wg.updateWorldMatrix(true,false);w.wg.localToWorld(_yV);R.W.worldToLocal(_yV);o.copy(_yV);return;}
  if(cp)return;const t=YK.t[DE?0:1];if(!t)return;_yV.set(o.x-t.g.position.x,o.y-t.g.position.y,o.z-t.g.position.z);t.g.updateWorldMatrix(true,false);t.g.localToWorld(_yV);R.W.worldToLocal(_yV);o.copy(_yV);}
function ykStep(dt){ykInit();if(!YK.ok)return;const T=KRON.t;let pw=.72,pt=.0;
  if(state==='takeoff'){pw=tkPh==='park'?.12:tkPh==='taxi'?.32:tkPh==='runup'?.5:1;pt=tkPh==='roll'?(tkV>TK_ROT-7?.16:-.05):tkPh==='climb'?.09:.02;}else if(state==='landing'){pw=landPh==='approach'?.36:.12;pt=landPh==='approach'?.05+Math.sin(T*.9)*.03:.10;}
  else pw=.70+.05*Math.sin(T*.31)+(rutNear()?.08:0);
  YK.pw+=(pw-YK.pw)*Math.min(1,dt*1.8);YK.pit+=(pt+.018*Math.sin(T*.53)-YK.pit)*Math.min(1,dt*2.5);
  const rl=clamp(-(EV.rate||0)*9,-.95,.95)+Math.sin(T*.7)*.05+Math.sin(T*2.1)*.02+shake*.35*Math.sin(T*17);YK.roll+=(rl-YK.roll)*Math.min(1,dt*4);
  for(const w of YK.w){w.cg.rotation.set(YK.pit,0,0);w.wg.rotation.set(-YK.pit*.6,0,-YK.roll);}
  YK.t.forEach((t,i)=>{const e=P.e[DE?i*2:i],dd=e<=0;const a=(.42-.84*YK.pw)+(dd?.35:0)+.02*Math.sin(T*1.3+i*2);t.a=(t.a===undefined?a:t.a+(a-t.a)*Math.min(1,dt*3));t.g.rotation.x=t.a;});}
function ykVis(){if(!YK.ok)return;YK.m.color.copy(INT.m[0].color);YK.root.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);
  /* kapal kawan: salinan pegun supaya kokpit mereka tidak kosong */
  for(const m of B17S){if(m===bomber)continue;const o=m.userData.intM;if(o&&o.visible&&!m.userData.yk){const c=m.userData.yk=YK.root.clone();c.visible=true;c.scale.z=1/BZ;o.add(c);}}}
/* pemegang kawalan bola + kotak bidik */
let krBl=null;function krBall(pv){if(krBl)return krBl;const g=krBl=new THREE.Group(),k=new THREE.MeshLambertMaterial({color:0x24261f}),b=new THREE.MeshLambertMaterial({color:0x111210}),M=(G,m,x,y,z,rx)=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;q.userData.dr=1;g.add(q);};
  const add=(G,x,y,z,rx,mt)=>{const q=new THREE.Mesh(G,mt||k);q.position.set(x,y+.022,z+.10);if(rx)q.rotation.x=rx;q.userData.dr=1;g.add(q);return q;};
  /* sight pantulan kecil di antara dua laras: rumah lampu di bawah, kaca condong berpenyangga, dan tuil ke rangka kiri kanan */
  add(new THREE.BoxGeometry(.052,.040,.080),0,-.100,-.385);add(new THREE.CylinderGeometry(.018,.022,.036,20),0,-.062,-.37);add(new THREE.CylinderGeometry(.010,.010,.030,14).rotateX(Math.PI/2),0,-.100,-.335);for(const s of[-1,1])add(new THREE.BoxGeometry(.0045,.10,.013),s*.044,0,-.365,-.62);mkRefl(add);
  add(new THREE.CylinderGeometry(.0065,.0065,.56,12).rotateZ(Math.PI/2),0,-.126,-.385);
  for(const s of[-1,1]){M(new THREE.CylinderGeometry(.0145,.0165,.105,16),b,s*.105,-.005,-.115,.35);M(new THREE.SphereGeometry(.0146,14,8),b,s*.105,.044,-.097);const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(s*.105,-.052,-.133),new THREE.Vector3(s*.108,-.085,-.150),new THREE.Vector3(s*.120,-.120,-.200),new THREE.Vector3(s*.130,-.140,-.285)]),14,.0075,8),k);t.userData.dr=1;g.add(t);}
  g.userData.dr=1;g.userData.z0=0;pv.add(g);return g;}
/* pensel navigator di atas carta */
let nvP=null;function navPen(R,on){if(R.k!==6||DE)return;if(!nvP){if(!on){whShow(R,R.kn,R.kT,R.kd);return;}nvP=new THREE.Group();const y=new THREE.Mesh(new THREE.CylinderGeometry(.0038,.0038,.14,6),new THREE.MeshLambertMaterial({color:0x7a2418}));y.position.y=.084;const c=new THREE.Mesh(new THREE.CylinderGeometry(.0038,.0004,.014,6),new THREE.MeshLambertMaterial({color:0xd8b88a}));c.position.y=.007;nvP.add(y,c);R.W.add(nvP);}
  nvP.visible=on&&R.G.visible;whShow(R,on||R.kn,on?R.nt:R.kT,on?1:R.kd);if(!on)return;nvP.position.copy(R.nt);_yW.copy(R.pa);nvP.quaternion.setFromUnitVectors(_yV.set(0,1,0),_yW);}

/* gelang bukaan kubah atas + tampal takuk rusuk hatch radio: ditambah bila mesh dalaman wujud (dulu kadang-kadang tidak pernah dipasang) */
let rimOn=false;function topRim(){if(rimOn||DE||!P.m.userData.intM)return;rimOn=true;{const m=new THREE.MeshLambertMaterial({color:0x34382c,side:THREE.DoubleSide}),q=new THREE.Mesh(new THREE.CylinderGeometry(.412,.412,.13,40,1,true),m),t=new THREE.Mesh(new THREE.TorusGeometry(.412,.012,6,40).rotateX(Math.PI/2),m),c=new THREE.Group();q.position.y=1.205;t.position.y=1.268;c.add(q,t);c.position.z=-6.39;c.scale.z=1/BZ;P.m.userData.intM.add(c);}const k=new THREE.MeshLambertMaterial({color:0x7c7f74}),f=(h,d,y,z,r)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(.034,h,d),k);q.position.set(0,y,z/BZ);q.rotation.x=r;P.m.userData.intM.add(q);};f(.040,.056,1.100,-1.466,.42);f(.040,.030,.964,-1.100,.5);}

/* ---------- KERUSI GANTUNG B-STAND (He 111): dipotong dari mesh dalaman; dilipat ke atas bila tiada orang duduk supaya laluan di bawahnya kosong ---------- */
const ST2={ok:false,f:1,g:[],own:1};
function potong(boxes,zl){const g=INT.g,P0=g.attributes.position.array,A=g.attributes,I=g.index.array,n=A.position.count,U=new Int32Array(n);for(let i=0;i<n;i++)U[i]=i;const f=x=>{while(U[x]!==x)x=U[x]=U[U[x]];return x;},sel=[],bb={};
  for(let i=0;i<I.length;i+=3){if(I[i]===I[i+1])continue;const z=P0[I[i]*3+2]*BZ;if(z<zl[0]||z>zl[1])continue;sel.push(i);const a=f(I[i]);U[f(I[i+1])]=a;U[f(I[i+2])]=f(a);}
  for(const i of sel){const r=f(I[i]),b=bb[r]||(bb[r]=[99,-99,99,-99,99,-99]);for(let k=0;k<3;k++)for(let c=0;c<3;c++){const q=P0[I[i+k]*3+c]*(c===2?BZ:1);b[c*2]=Math.min(b[c*2],q);b[c*2+1]=Math.max(b[c*2+1],q);}}
  const mt=new THREE.MeshBasicMaterial({map:INT.m[0].map,vertexColors:true,side:THREE.DoubleSide,fog:false}),kill=[],R=boxes.map(([q,o])=>{const p=[],u=[],c=[];let m=0;for(const i of sel){if(I[i]===I[i+1])continue;const b=bb[f(I[i])];if(!(b[0]>=q[0]&&b[1]<=q[1]&&b[2]>=q[2]&&b[3]<=q[3]&&b[4]>=q[4]&&b[5]<=q[5]))continue;kill.push(i);m++;for(let k=0;k<3;k++){const v=I[i+k];p.push(P0[v*3]-o[0],P0[v*3+1]-o[1],P0[v*3+2]*BZ-o[2]);u.push(A.uv.array[v*2]/65535,A.uv.array[v*2+1]/65535);c.push(A.color.array[v*3]/255,A.color.array[v*3+1]/255,A.color.array[v*3+2]/255);}}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));G.setAttribute('color',new THREE.Float32BufferAttribute(c,3));const w=new THREE.Group();w.position.set(...o);w.add(new THREE.Mesh(G,mt));w.userData.n=m;return w;});
  for(const i of kill)I[i+1]=I[i+2]=I[i];g.index.needsUpdate=true;return{R,mt};}
function stStep(dt){if(!DE||!INT.g||!KRON.v||!ACT.length)return;if(!ST2.ok){ST2.ok=true;const r=potong([[[-.26,.26,.06,.875,-2.90,-2.50],[0,.86,-2.722]],[[-.27,.27,.06,.90,-2.36,-2.00],[0,.86,-2.308]]],[-2.98,-1.95]);ST2.g=r.R;ST2.m=r.mt;ST2.root=new THREE.Group();ST2.root.add(...r.R);ACT[0].W.add(ST2.root);}
  const R=hdBrain(0),L=R&&rutCv(R.a),up=!R||crw(0).dead?0:(R.cur&&R.cur[0]==='seat'&&Math.abs(R.s-L.d[R.a.s.seat])<.22)||R.st&&R.w>.35?0:1;const own=1;ST2.f+=clamp(up-ST2.f,-dt*1.9,dt*1.2);const e=ST2.f*ST2.f*(3-2*ST2.f);
  ST2.g[0].rotation.x=e*1.50;ST2.g[1].rotation.x=-e*1.20;ST2.m.color.copy(INT.m[0].color);ST2.root.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);
  for(const m of B17S){if(m===bomber)continue;const o=m.userData.intM;if(o&&o.visible&&!m.userData.st2){const c=m.userData.st2=ST2.root.clone();c.traverse(x=>x.rotation.set(0,0,0));c.visible=true;c.scale.z=1/BZ;o.add(c);}}}
