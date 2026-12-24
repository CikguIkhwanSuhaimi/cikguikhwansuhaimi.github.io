/* ---------- KABIN HIDUP: jarum tolok, api kecil dan lubang yang dibaiki kru, kru bertukar barang ---------- */
/* ---- jarum: kedudukan setiap tolok dibaca terus dari UV mesh dalaman (petak 7 = 3x3, petak 8 = 4x4) ---- */
const JR={m:null,L:[],t:0,i:0};
function jarumInit(){const g=INT.g,U=g.attributes.uv.array,P=g.attributes.position.array,C=g.attributes.color.array,I=g.index.array,L=JR.L,sc=U.BYTES_PER_ELEMENT===2?1/65535:1;
  const uv=k=>[U[k*2]*sc,U[k*2+1]*sc],ps=(k,o)=>o.set(P[k*3],P[k*3+1],P[k*3+2]*BZ),A=new THREE.Vector3(),B=new THREE.Vector3(),D=new THREE.Vector3(),e1=new THREE.Vector3(),e2=new THREE.Vector3(),X=new THREE.Vector3(),Y=new THREE.Vector3(),N=new THREE.Vector3(),M=new THREE.Matrix4();
  for(let i=0;i<I.length;i+=3){const a=uv(I[i]),b=uv(I[i+1]),c=uv(I[i+2]),mu=(a[0]+b[0]+c[0])/3,mv=(a[1]+b[1]+c[1])/3,tl=Math.floor((1-mv)*4)*4+Math.floor(mu*4);if(tl!==7&&tl!==8)continue;const n=tl===7?3:4,tx=tl%4,ty=tl>>2,lo=q=>[q[0]*4-tx,(1-q[1])*4-ty],pa=lo(a),pb=lo(b),pc=lo(c);
    const u1=pb[0]-pa[0],v1=pb[1]-pa[1],u2=pc[0]-pa[0],v2=pc[1]-pa[1],dt=u1*v2-u2*v1;if(Math.abs(dt)<1e-7)continue;ps(I[i],A);ps(I[i+1],B);ps(I[i+2],D);e1.copy(B).sub(A);e2.copy(D).sub(A);
    X.copy(e1).multiplyScalar(v2/dt).addScaledVector(e2,-v1/dt);Y.copy(e2).multiplyScalar(u1/dt).addScaledVector(e1,-u2/dt);   /* satu petak penuh ke kanan / ke bawah */
    for(let r=0;r<n;r++)for(let q=0;q<n;q++){if((r+q)%3===2)continue;const x=(q+.5)/n-pa[0],y=(r+.5)/n-pa[1],s=(x*v2-y*u2)/dt,t=(y*u1-x*v1)/dt;if(s<-1e-4||t<-1e-4||s+t>1.0001)continue;
      const p=new THREE.Vector3().copy(A).addScaledVector(X,x).addScaledVector(Y,y);if(L.some(o=>o.p.distanceToSquared(p)<1e-6))continue;N.crossVectors(Y,X).normalize();const mir=1;const R=.355/n,k=I[i]*3,br=(C[k]+C[k+1]+C[k+2])/765;
      L.push({p:p.addScaledVector(N,.0022),X:X.clone().multiplyScalar(R),Y:Y.clone().multiplyScalar(R),N:N.clone(),v:rnd(.15,.8),b:rnd(.25,.7),h:L.length,br,k:Math.random()});}}
  const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-.05,0,0, .05,0,0, 0,-.82,.004, -.045,0,0, 0,.22,0, .045,0,0]),3));g2.setIndex([0,1,2,3,4,5]);
  JR.m=new THREE.InstancedMesh(g2,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,fog:false}),L.length);JR.m.frustumCulled=false;const c=new THREE.Color();L.forEach((o,i)=>{const b=.35+.75*o.br;c.setRGB(.96*b,.92*b,.80*b);JR.m.setColorAt(i,c);jarumSet(o,i);});ACT[0].W.add(JR.m);}
const _jM=new THREE.Matrix4(),_jA=new THREE.Vector3(),_jB=new THREE.Vector3();
/* sudut 120-420 darjah seperti skala yang dilukis (x kanan, y bawah) */
function jarumSet(o,i){const a=(120+o.v*300)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);_jA.copy(o.X).multiplyScalar(-c).addScaledVector(o.Y,-s);_jB.copy(o.X).multiplyScalar(-s).addScaledVector(o.Y,c);_jM.makeBasis(_jB,_jA,o.N);_jM.setPosition(o.p);JR.m.setMatrixAt(i,_jM);}
function jarumStep(dt){if(!KRON.v||!INT.g)return;const vis=RUT.on||!!walk||photo;if(!JR.m){if(!vis)return;jarumInit();}JR.m.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);if(!vis||(JR.t-=dt)>0)return;JR.t=.05;
  const e=P.e?P.e.reduce((a,b)=>a+b,0)/(100*P.e.length):1,run=state==='takeoff'?(tkPh==='park'?.25:tkPh==='taxi'?.4:1):state==='landing'?.45:.72,al=clamp(AL/9000,0,1),T=KRON.t,sh=shake*.05+.004;
  JR.L.forEach((o,i)=>{let w;const c=o.k;if(c<.28)w=run*e*(.86+.10*o.b);else if(c<.40)w=al;else if(c<.50)w=.55+.12*Math.sin(T*.13+i);else if(c<.62)w=clamp(typeof fuel==='number'?fuel:.7,0,1)*.9;else w=o.b+.10*Math.sin(T*(.18+c*.3)+i*1.7);w+=Math.sin(T*(9+c*8)+i)*.004*run+rnd(-1,1)*sh;o.v+=(clamp(w,.01,.99)-o.v)*.18;jarumSet(o,i);});JR.m.instanceMatrix.needsUpdate=true;}

/* ---- api kecil dan lubang di kabin ---- */
let CAB=null,SH=null;const KB={gap:0,pt:[],fx:[],ex:null,sg:75,cool:0};
/* [k kru, hentian, arah dinding x, y, z, tangan kiri?] */
const KBS=DE?[[1,'mid',1,.12,.35],[1,'aft',-1,.40,1.45],[1,'aft',1,.42,1.30],[0,'aft',1,.42,-2.72]]:[[7,'aft',1,.32,.75],[7,'aft',-1,.30,.55],[7,'help',-1,.36,1.35],[0,'bay',-1,.55,-4.35]];
const KBF=DE?[[1,'aft',.26,-.71,1.22],[1,'tail',-.24,-.66,2.35]]:[[7,'aft',-.42,-.76,1.10],[7,'help',.30,-.78,2.75],[0,'aux',.36,-.17,-5.05]];
const kbTask=k=>CAB&&CAB.go&&CAB.k===k&&(CAB.fire||!rutNear())?CAB.T:SH&&SH.k===k?SH.T1:SH&&SH.v===k?SH.T2:null;
const kbFire=k=>!!(CAB&&CAB.go&&CAB.fire&&CAB.k===k);
const kbFree=k=>{const c=crw(k);return !c.dead&&!c.hurt&&!(c.ox>0)&&!(HELP&&(HELP.k===k||HELP.v===k))&&!(SUB&&SUB.k===k)&&!(cur===k&&!RUT.on);};
function kbHit(a){if(state!=='play'||CAB||KB.cool>0||NET.role==='client'||!KRON.v||rutBomb())return;const r=Math.random();if(r<.035*a)kbStart(true);else if(r<.13*a)kbStart(false);}
function kbWall(sx,y,z){const o=new THREE.Vector3(0,y,z/BZ),d=new THREE.Vector3(sx,0,0),m=P.m.userData.intM;let x=.70;if(m){P.m.updateMatrixWorld(true);P.m.localToWorld(o);d.transformDirection(P.m.matrixWorld);const R=new THREE.Raycaster(o,d,.1,1.4),h=[];m.raycast(R,h);if(h.length){h.sort((a,b)=>a.distance-b.distance);x=h[0].distance;}}return sx*(x-.012);}
function kbStart(fire){const L=(fire?KBF:KBS).filter(q=>kbFree(q[0]));if(!L.length)return false;const q=pickQ(L);let p;if(fire)p=[q[2],q[3],q[4]];else p=[kbWall(q[2],q[3],q[4]),q[3],q[4]];
  const st=RUTA.find(a=>a.k===q[0]),e=st.p[st.s[q[1]]];let H,left=0;if(fire){const dx=p[0]-e[0],dz=p[2]-e[2],l=Math.hypot(dx,dz)||1;H=[e[0]+dx/l*.42-dz/l*.10,e[1]-.52,e[2]+dz/l*.42+dx/l*.10];}else H=[p[0]*.985,p[1],p[2]];
  CAB={fire,k:q[0],p,H,t:0,w:0,go:0,out:0,T:[q[1],fire?'Fighting a fire':'Covering a hole in the skin',[[[p[0],p[1]+(fire?.10:0),p[2]],99,fire?'ext':'cover',H,fire?0:0]],'']};KB.cool=1;kbMk();return true;}
let kbTx=null;function kbTex(){if(kbTx)return;const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(32,92,2,32,80,42);r.addColorStop(0,'rgba(255,250,215,1)');r.addColorStop(.3,'rgba(255,190,70,.9)');r.addColorStop(.7,'rgba(240,80,15,.45)');r.addColorStop(1,'rgba(180,30,0,0)');g.fillStyle=r;g.beginPath();g.moveTo(32,0);g.bezierCurveTo(38,40,62,66,58,96);g.bezierCurveTo(54,126,10,126,6,96);g.bezierCurveTo(2,66,26,44,32,0);g.fill();
  const h=document.createElement('canvas');h.width=h.height=128;const k=h.getContext('2d');k.translate(64,64);const rs=[];for(let i=0;i<22;i++)rs.push((i%2?25:42)+((i*37)%13));const path=m=>{k.beginPath();rs.forEach((q,i)=>{const a=i/22*6.283;k[i?'lineTo':'moveTo'](Math.cos(a)*q*m,Math.sin(a)*q*m);});k.closePath();};path(1.22);k.fillStyle='#17191a';k.fill();path(1.12);k.fillStyle='#8d9294';k.fill();path(.96);k.fillStyle='#d9ecf8';k.fill();
  const p=document.createElement('canvas');p.width=p.height=128;const w=p.getContext('2d');w.fillStyle='#a9acab';w.fillRect(6,6,116,116);w.strokeStyle='rgba(60,62,62,.5)';for(let i=0;i<9;i++){w.beginPath();w.moveTo(8+i*13,8);w.lineTo(20+i*11,120);w.stroke();}w.fillStyle='#c9b98a';w.save();w.translate(64,64);for(const a of[.785,-.785]){w.save();w.rotate(a);w.fillRect(-80,-9,160,18);w.restore();}w.restore();w.fillStyle='#55585a';for(const x of[14,114])for(const y of[14,64,114]){w.beginPath();w.arc(x,y,3,0,7);w.fill();}
  kbTx=[c,h,p].map(q=>new THREE.CanvasTexture(q));}
function kbMk(){kbTex();const W=ACT[0].W,c=CAB,g=c.g=new THREE.Group();g.position.set(...c.p);W.add(g);
  if(c.fire){c.f=[];for(let i=0;i<7;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:kbTx[0],transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));s.userData.a=[rnd(-.11,.11),rnd(-.09,.09),rnd(0,6),rnd(.7,1.2)];g.add(s);c.f.push(s);}const q=new THREE.Mesh(new THREE.CircleGeometry(.24,20).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x0b0a09,transparent:true,opacity:.0,depthWrite:false}));q.position.y=.006;g.add(q);c.sc=q;}
  else{const s=c.p[0]>0?-1:1,h=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24).rotateY(s*Math.PI/2),new THREE.MeshBasicMaterial({map:kbTx[1],transparent:true,alphaTest:.1,fog:false}));g.add(h);c.h=h;}}
function kbExt(R){if(KB.ex)return KB.ex;const g=KB.ex=new THREE.Group(),r=new THREE.MeshPhongMaterial({color:0xa01c12,specular:0x664444,shininess:40}),b=new THREE.MeshLambertMaterial({color:0x8a7440});const c=new THREE.Mesh(new THREE.CylinderGeometry(.042,.042,.24,14),r);g.add(c);const t=new THREE.Mesh(new THREE.CylinderGeometry(.020,.036,.05,12),b);t.position.y=.145;g.add(t);const n=new THREE.Mesh(new THREE.CylinderGeometry(.007,.011,.06,8).rotateX(Math.PI/2),b);n.position.set(0,.16,-.045);g.add(n);ACT[0].W.add(g);return g;}
const kbPalm=(R,sd,o)=>{o.set((sd?1:-1)*.078,-.285,-.062);R.B[sd?6:4].localToWorld(o);return R.W.worldToLocal(o);};
const _kA=new THREE.Vector3(),_kB=new THREE.Vector3(),_kC=new THREE.Vector3();
let kbPl=null;
function cabStep(dt){KB.cool=Math.max(0,KB.cool-dt);const c=CAB;if(!c)return;c.t+=dt;const R=hdBrain(c.k),A=krAct(c.k),bad=state!=='play'||!kbFree(c.k);
  if(!c.go&&c.t>(c.fire?1.2:4)&&(c.fire||!rutNear())&&!HELP&&!SH){if(bad){if(state!=='play'){kbEnd(false);return;}const n=(c.fire?KBF:KBS).find(q=>kbFree(q[0]));if(!n&&c.t>45){kbEnd(false);return;}}else{c.go=1;radio(HDSP[c.k]+(c.fire?': Fire in the cabin! I have the extinguisher.':': Hole in the skin back here. Covering it.'));if(R)rutNext(R);}}
  if(state!=='play'){kbEnd(false);return;}if(c.go&&!c.done&&(crw(c.k).dead||crw(c.k).ox>0)){c.go=0;c.t=0;}
  const at=c.go&&R&&R.cur===c.T&&Math.abs(R.to-R.s)<.05&&A&&A.iR>.85;
  if(c.fire){c.lv=clamp((c.lv||.45)+(at?-dt/5.5:dt*.06),0,1.2);if(!at)P.hull=Math.max(12,P.hull-dt*.12);
    for(const s of c.f){const a=s.userData.a,t=KRON.t*a[3]*7+a[2],h=(.10+c.lv*.42)*(c.lv>.02?1:0)*(1+.28*Math.sin(t)+.14*Math.sin(t*2.3));s.scale.set(h*.50+.001,h+.001,1);s.position.set(a[0]*(.5+c.lv*.6),h*.42,a[1]);s.material.opacity=Math.min(1,c.lv*2.2)*rnd(.75,1);}c.sc.material.opacity=Math.min(.8,(c.sc.material.opacity||0)+dt*.12);
    if((c.st=(c.st||0)-dt)<0){c.st=.13;_kA.set(...c.p).add(_kB.set(rnd(-.1,.1),.18+.2*c.lv,rnd(-.1,.1)));_kA.z/=BZ;hdPuff(_kA,_kB.set(rnd(-.1,.1),.9,rnd(-.1,.25)),.16+.22*c.lv);}
    if(at){if((c.sp=(c.sp||0)-dt)<0){c.sp=.045;const e=KB.ex;if(e){_kA.set(0,.16,-.08);e.localToWorld(_kA);P.m.worldToLocal(_kA);_kB.set(c.p[0]-_kA.x+rnd(-.1,.1),c.p[1]+.08-_kA.y+rnd(-.08,.08),c.p[2]-_kA.z*BZ+rnd(-.1,.1)).multiplyScalar(4.2);hdPuff(_kA,_kB,.42);}if(RUT.on&&!muted&&AC)noiseBurst(.09,'highpass',2600,1800,RUT.k===c.k?.05:.02);}}
    if(c.lv<=.01&&!c.done){c.done=1;c.t=0;radio(HDSP[c.k]+': Fire is out. Just smoke now.');for(const s of c.f)s.visible=false;const Q=hdBrain(c.k);c.go=0;if(Q)rutNext(Q);CAB=null;KB.cool=70;KB.pt.push(c.g);kbTrim();if(KB.ex)KB.ex.visible=false;return;}}
  else{if(RUT.on&&!muted&&AC&&(c.st=(c.st||0)-dt)<0){c.st=.22;const d=Math.hypot(RUT.p.x-c.p[0],RUT.p.z-c.p[2]);if(d<4)noiseBurst(.34,'bandpass',900,700,.045*(1-d/4));}
    if(at){c.w+=dt;if(c.w>.5&&!c.pl){c.pl=new THREE.Mesh(new THREE.PlaneGeometry(.30,.30).rotateY((c.p[0]>0?-1:1)*Math.PI/2),new THREE.MeshLambertMaterial({map:kbTx[2],side:THREE.DoubleSide}));ACT[0].W.add(c.pl);sfxClunk(.3);}}
    if(c.pl){const f=clamp((c.w-.5)/1.1,0,1),s=c.p[0]>0?-1:1;c.pl.position.set(c.p[0]+s*(.012+.16*(1-f)),c.p[1]-.10*(1-f),c.p[2]);if(c.w>1.7&&!c.k1){c.k1=1;if(RUT.on)sfxClunk(.5);}if(c.w>3.1&&!c.k2){c.k2=1;if(RUT.on)sfxClunk(.5);}}
    if(c.w>4.4){radio(HDSP[c.k]+': Covered. That wind can stay outside.');c.g.remove(c.h);c.g.position.set(0,0,0);c.g.add(c.pl);c.go=0;const Q=hdBrain(c.k);CAB=null;KB.cool=55;KB.pt.push(c.g);kbTrim();if(Q)rutNext(Q);return;}}}
function kbTrim(){while(KB.pt.length>7){const g=KB.pt.shift();ACT[0].W.remove(g);}}
function kbEnd(){const c=CAB;if(!c)return;if(c.pl)ACT[0].W.remove(c.pl);ACT[0].W.remove(c.g);CAB=null;KB.cool=20;if(KB.ex)KB.ex.visible=false;const Q=hdBrain(c.k);if(Q)rutNext(Q);}
/* pemadam di tangan kanan kru yang bertugas */
function kbHold(){const c=CAB,on=c&&c.fire&&c.go;if(!on){if(KB.ex)KB.ex.visible=false;return;}const A=krAct(c.k),e=kbExt();e.visible=!!A&&A.G.visible;if(!A)return;kbPalm(A,1,_kA);e.position.copy(_kA);e.position.y-=.02;const at=A.iR>.5,dx=c.p[0]-_kA.x,dz=c.p[2]-_kA.z;e.rotation.set(at?-.75:0,Math.atan2(-dx,-dz),0,'YXZ');}

/* ---- bertukar barang: kopi, peluru, tepuk bahu ---- */
function shObj(kind){const g=new THREE.Group(),L=(G,c,x,y,z)=>{const m=new THREE.Mesh(G,new THREE.MeshLambertMaterial({color:c}));m.position.set(x||0,y||0,z||0);g.add(m);return m;};
  if(kind==='cup'){L(new THREE.CylinderGeometry(.034,.028,.066,14,1,true),0xb9b6a4).material.side=THREE.DoubleSide;L(new THREE.CylinderGeometry(.031,.031,.004,14),0x2a1608,0,.020);L(new THREE.CylinderGeometry(.028,.028,.004,14),0xb9b6a4,0,-.032);}
  else{L(new THREE.BoxGeometry(.10,.15,.22),DE?0x4a4c44:0x4b5134);L(new THREE.BoxGeometry(.104,.018,.226),DE?0x3a3c36:0x3c4229,0,.070);const h=L(new THREE.TorusGeometry(.030,.005,6,14,Math.PI),0x2a2c26,0,.080);h.rotation.y=Math.PI/2;}
  return g;}
function shStart(kind){if(SH||CAB||HELP||rutNear()||rutBomb()||state!=='play'||NET.role==='client')return false;const k=DE?1:7,vs=[2,3].filter(v=>kbFree(v)),v=RUT.on&&(RUT.k===2||RUT.k===3)&&vs.includes(RUT.k)?RUT.k:pickQ(vs);if(!vs.length||!kbFree(k))return false;const s=v===2?-1:1,A=krAct(v);kind=kind||pickQ(['cup','cup','ammo','pat']);
  const M=DE?[s*.13,.10,-.50]:[s*.13,.16,2.06],E=RUTA.find(a=>a.k===v).p[0],nm=CREW[v].name,sv=k===7?0:1;SH={k,v,s,kind,M,t:0,age:0,h1:[...M],h2:[...M],lk1:[E[0],E[1]-.10,E[2]],lk2:[0,.45,DE?-.25:1.95],ob:kind==='pat'?null:shObj(kind)};
  SH.T1=[DE?'mid':'help',{cup:'Sharing coffee with '+nm,ammo:'Bringing ammunition to '+nm,pat:'Checking on '+nm}[kind],[[SH.lk1,99,kind==='pat'?'pat':'give',SH.h1]],''];SH.T2=['stand',{cup:'Taking a sip of coffee',ammo:'Taking fresh ammunition',pat:'A friendly hand on the shoulder'}[kind],[[SH.lk2,99,kind==='pat'?'':'give',SH.h2]],''];if(kind==='pat')SH.T2[2][0].length=2;
  if(SH.ob)ACT[0].W.add(SH.ob);for(const q of[k,v]){const R=hdBrain(q);if(R)rutNext(R);}return true;}
function shEnd(ok){const H=SH;if(!H)return;SH=null;KB.sg=RUT.on?rnd(45,80):rnd(110,200);if(H.ob){if(ok&&H.kind==='ammo'){KB.pt.push(H.ob);kbTrim();}else ACT[0].W.remove(H.ob);}for(const q of[H.k,H.v]){const R=hdBrain(q);if(R)rutNext(R);}}
function shStep(dt){if(!SH){if(state==='play'&&(KB.sg-=dt)<0){KB.sg=20;shStart();}return;}const H=SH,a=hdBrain(H.k),b=hdBrain(H.v),A=krAct(H.k),B=krAct(H.v);H.age+=dt;if(state!=='play'||H.age>45||(RUT.tk&&(H.k===RUT.k||H.v===RUT.k))||rutNear()||rutBomb()||!a||!b||crw(H.k).hurt||crw(H.v).hurt||crw(H.k).ox>0||crw(H.v).ox>0||HELP){shEnd(false);return;}
  const rd=a.cur===H.T1&&b.cur===H.T2&&Math.abs(a.to-a.s)<.05&&Math.abs(b.to-b.s)<.05&&B.w<.1;if(rd||H.t>0)H.t+=dt;const t=H.t,sp=HDSP[H.k],sv=HDSP[H.v],say=(k,m)=>{if(!H[k]){H[k]=1;radio(m);}};
  if(H.kind==='pat'){const E=B.eyeOk?B.eye:null;if(E){H.h1[0]=E.x*.80;H.h1[1]=E.y-.20;H.h1[2]=E.z+(DE?.10:-.10);}if(t>2.6)say('q',sv+': Thanks. I needed that.');if(t>4.6)shEnd(true);return;}
  if(t>.4)say('q',sp+(H.kind==='cup'?': Coffee is still warm. Take a sip.':': Fresh ammunition for you.'));
  let own=1;   /* 1 = pemberi, 2 = penerima */
  if(t>1.9)own=2;H.sip=0;
  if(H.kind==='cup'){if(t>2.1&&t<6.2&&B.eyeOk){H.sip=t>2.5&&t<5.8?H.v:0;const y=B.yaw||0;H.h2[0]=B.eye.x-Math.sin(y)*.105;H.h2[1]=B.eye.y-.085;H.h2[2]=B.eye.z-Math.cos(y)*.105;}else{H.h2[0]=H.M[0];H.h2[1]=H.M[1];H.h2[2]=H.M[2];}if(t>6.4)say('r',sv+': Thanks. That warms me right down to the boots.');if(t>7.4)own=1;if(t>9.4){shEnd(true);return;}
    const rest=t>2.4&&t<6.2;H.h1[1]=H.M[1]-(rest?.22:0);}
  else{const F=[H.s*.34,(DE?-.60:-.66),DE?-.42:2.62];if(t>2.2){for(let i=0;i<3;i++)H.h2[i]=F[i]+(i===1?.09:0);H.T2[2][0][0][1]=.0;H.T2[2][0][0][0]=F[0];H.T2[2][0][0][2]=F[2];if(t>2.8)say('r',sv+': Good. I was getting low.');H.h1[1]=H.M[1]-.22;}if(t>4.3){H.ob.position.set(F[0],F[1],F[2]);H.ob.rotation.set(0,.2,0);H.put=1;}if(t>5.4){shEnd(true);return;}}
  if(H.ob&&!H.put){const R=own===1?A:B;kbPalm(R,1,_kA);H.ob.position.copy(_kA);if(H.kind==='cup'){H.ob.position.y+=.040;{const y=R.yaw||0;H.ob.position.x-=Math.sin(y)*.012;H.ob.position.z-=Math.cos(y)*.012;}_kB.set(0,0,0);H.ob.rotation.set(H.sip&&t>3&&t<5.4?.0:0,0,0);if(H.sip&&t>3&&t<5.4){const y=B.yaw||0,tl=.55+.15*Math.sin(t*2);H.ob.rotation.set(Math.cos(y)*tl,0,-Math.sin(y)*tl);}}else{H.ob.position.y-=.085;H.ob.rotation.set(0,.3,0);}H.ob.visible=true;}}
function kbStep(dt){if(!KRON.v)return;if(state!=='play'&&KB.pt.length&&(state==='menu'||state==='takeoff')){KB.pt.splice(0).forEach(g=>ACT[0].W.remove(g));}cabStep(dt);shStep(dt);kbHold();}
