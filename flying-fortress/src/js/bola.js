/* ---------- BOLA B-17: masuk dan keluar cara sebenar ----------
   Pintu berada di belakang bola. Laras mesti menghala tepat ke bawah dahulu supaya pintu itu naik ke dalam badan kapal; kemudian Jack duduk di gelang,
   turunkan kaki, berdiri di dalam, mencangkung, tarik pintu, dan barulah bola berpusing ke bawah. Keluar ialah urutan yang sama secara terbalik.
   BO.u 0 (bergulung) .. 1 (berdiri di lantai) dibaca dari kedudukan Jack pada laluannya, jadi pemain dan kru guna gerakan yang sama. */
const BO={s1:0,dn:false,dr:0,ok:false,ZC:.507,HR:.305,said:{}};
if(!DE){const a=RUTA.find(q=>q.k===1);a.p=[[0,-1.50,.10],[0,-.62,.06],[0,.40,.74],[.22,.32,.86],[.40,-.10,.98]];a.f=[-1.9,-1.4,-.80,-.80,-.80];a.s={gun:0,rest:4};KRSC[1]=.72;
  Object.assign(KRP.ball,{hl:2.41,hr:2.34,kl:-1.34,kr:-1.26});
  /* lorong di tepi bola: kaki kekal di papan sisi dan gelang, bukan di atas lubang */
  for(const q of RUTA)for(const p of q.p){if(Math.abs(p[2]+.32)<.02&&Math.abs(p[0]-.36)<.02){p[0]=.44;p[2]=-.32;}else if(Math.abs(p[2]+.60)<.02&&Math.abs(p[0])<.02&&q.k<4){p[0]=.02;p[2]=-.72;}}}
const bolJ=()=>RUT.on&&RUT.k===1?RUT:krAct(1),bolS1=R=>BO.s1||(BO.s1=rutCv(R.a).d[2]);
/* kunci gerakan: u, pinggul y,z, buku lali y,z, condong badan, pandang (rad ke bawah) */
const BLK=[[0,-1.40,.28,-1.88,.17,1.71,-1.15],[.16,-1.67,.10,-1.95,-.10,.80,-1.0],[.34,-1.60,.05,-1.96,-.12,.42,-.35],[.52,-1.41,-.09,-1.97,-.14,.06,-.10],[.70,-.84,.00,-1.40,-.12,.26,-.45],[.84,-.62,.46,-.96,.04,.12,-.75],[.89,-.58,.60,-.56,.26,-.02,-.65],[.945,-.44,.74,-.64,.54,.62,-.60],[1,-.135,.84,-.69,.82,.05,-.45]];
const _bk=[0,0,0,0,0,0];
function bolKey(u,o){u=clamp(u,0,1);let i=0;while(i<BLK.length-2&&u>BLK[i+1][0])i++;const A=BLK[Math.max(0,i-1)],B=BLK[i],C=BLK[i+1],D=BLK[Math.min(BLK.length-1,i+2)],h=C[0]-B[0],t=(u-B[0])/h,t2=t*t,t3=t2*t;
  for(let j=1;j<7;j++){const s=(P,Q,R)=>{const a=Q[j]-P[j],b=R[j]-Q[j],da=Q[0]-P[0]||1,db=R[0]-Q[0]||1;return P===Q||Q===R?(R[j]-P[j])/(R[0]-P[0]):a*b<=0?0:2/(da/a+db/b);},m0=s(A,B,C)*h,m1=s(B,C,D)*h;o[j-1]=(2*t3-3*t2+1)*B[j]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*C[j]+(t3-t2)*m1;}return o;}
const bolU=R=>clamp(R.s/bolS1(R),0,1);
/* tunggu: bola belum menghala ke bawah, atau orang lain sedang menunggu di bibir */
function bolWait(R){if(DE||R.k!==1||state!=='play')return false;const s1=bolS1(R),rd=BO.dn&&BO.al;if(R.s<.006&&R.to>.1)return !rd||bbHold()||BO.dr<.98;if(R.to<s1&&R.s>=s1-.01&&R.s<s1+.32)return !rd||BO.dr<.98||bbHold();return false;}
const bolIn=R=>!DE&&R.k===1&&state==='play'&&R.s<bolS1(R)-.001;
/* laju: memanjat perlahan; tergesa bila musuh datang */
const bolVm=R=>bolIn(R)?(TH.near||R.gun?.62:.34):0;
function bolStat(R){if(DE||R.k!==1)return;const s1=bolS1(R);if(R.s<s1-.001&&state==='play'){if(R.s<.006){R.st=KRST[1].gun;R.w=1;}else{R.w=0;}R.hold=bolWait(R);}else if(bolWait(R))R.hold=true;}
function bolLook(R){if(!bolIn(R)||R.s<.006)return null;return[0,bolKey(bolU(R),_bk)[5]];}
/* pose: pinggul dan buku lali dari kunci, kaki diselesaikan dengan IK dua tulang dalam satah sisi */
const _bQ=new THREE.Quaternion(),_bQ2=new THREE.Quaternion(),_bV=new THREE.Vector3(),_bW=new THREE.Vector3(),_bE=new THREE.Euler(),_bK2=[0,0,0,0,0,0];
function bolPose(R,dt,S){if(!bolIn(R)||R.s<.006)return 0;const u=bolU(R),K=bolKey(u,_bk),w=1-kjS(.93,1,u),B=R.B,hy=K[0],hz=K[1],T=K[4],rx=-Math.min(T,1.5708)*(1-kjS(.02,.20,u)),q=(b,x)=>{_bQ.setFromEuler(_bE.set(x,0,0));B[b].quaternion.slerp(_bQ,w);};
  _bQ.setFromEuler(_bE.set(rx,0,0));_bV.set(0,-.93*S,0).applyQuaternion(_bQ);_bW.set(0,hy+_bV.y,hz+_bV.z);R.G.position.lerp(_bW,w);R.G.quaternion.slerp(_bQ,w);R.by*=1-w;
  q(0,0);q(1,-(T+rx));const hp=clamp(R.pit+T,-.75,1.0);q(2,hp);R.hp=hp;R.hy=0;
  for(const [a,b,f,d]of[[7,8,11,-.010],[9,10,12,.022]]){const J=bolKey(u+d*(u>.05&&u<.97?1:0),_bK2),dy=J[2]-hy,dz=J[3]-hz,l=.40*S,D=clamp(Math.hypot(dy,dz),.12,2*l*.998),h=Math.atan2(-dz,-dy)+Math.acos(D/(2*l)),k=-2*Math.acos(D/(2*l));q(a,h-rx);q(b,k);q(f,clamp(-(h+k),-.7,.6));}
  const e=kjS(.10,.20,u);q(3,.95-.45*e);q(5,.95-.45*e);q(4,.8);q(6,.8);return w;}
/* tangan: tombol pintu semasa buka/tutup, bibir gelang semasa menurunkan badan */
const _bA=new THREE.Vector3();
function bolArms(R,w){const u=bolU(R);R.G.updateMatrixWorld(true);const ku=kjS(.11,.17,u)*(1-kjS(.215,.27,u)),rg=kjS(.35,.44,u)*(1-kjS(.86,.92,u)),h=kjS(.54,.67,u),z=.02+.38*kjS(.66,.84,u),x=Math.sqrt(Math.max(.01,.52*.52-(z+.05)*(z+.05)));R.iR=R.iL=0;
  const fr=R.wr;R.wr=.060;
  if(ku>.01&&BO.hn){BO.hn.updateWorldMatrix(true,false);R.W.worldToLocal(BO.hn.localToWorld(_bA.set(0,0,0)));krArm(R,1,_bA,ku*w);BO.fd=R.far[1];}
  /* mula-mula pada bibir pintu bola, kemudian pada gelang lantai */
  if(rg>.01){const X=.285+(x-.285)*h,Y=-1.01+.30*h+.10*Math.sin(h*Math.PI),Z=-.10+(z+.10)*h;krArm(R,1,_bA.set(X,Y,Z),rg*w);BO.fr=R.far[1];krArm(R,0,_bA.set(-X,Y,Z),rg*w);BO.fl=R.far[0];}
  R.wr=fr;}
/* ---- geometri: lubang pintu dipotong pada satu satah, jadi tepinya bulat sempurna ---- */
function bolCut(P,N,U,mi){const Z=BO.ZC/BZ,Q=[...P],M=[...N],V=[...U],o=[],mk=(a,b,f)=>{for(let c=0;c<3;c++){Q.push(Q[a*3+c]+(Q[b*3+c]-Q[a*3+c])*f);M.push(M[a*3+c]+(M[b*3+c]-M[a*3+c])*f);}V.push(V[a*2],V[a*2+1]);return Q.length/3-1;};
  for(let i=0;i<mi.length;i+=3){const t=[mi[i],mi[i+1],mi[i+2]],r=[];for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],da=Q[a*3+2]-Z,db=Q[b*3+2]-Z;if(da<=0)r.push(a);if(da<=0!==db<=0)r.push(mk(a,b,da/(da-db)));}for(let k=2;k<r.length;k++)o.push(r[0],r[k-1],r[k]);}
  return{P:new Float32Array(Q),N:new Float32Array(M),U:new Float32Array(V),I:o};}
/* kulit atas bola (separuh belakang) dilukis dari atas: plat, rivet, kesan kaki, tulisan */
function bolTex(inn,od){const W=1024,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d'),m=W/2,k=W/2/.62;let sd=inn?11:5;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;x.fillStyle=inn?'#59604c':od?'#565b45':'#868c8f';x.fillRect(0,0,W,W);
  for(let i=0;i<1500;i++){x.fillStyle=`rgba(${rn()<.55?'22,24,16':'168,170,146'},${(rn()*.075).toFixed(3)})`;const a=rn()*6.3,l=6+rn()*46;x.save();x.translate(rn()*W,rn()*W);x.rotate(a);x.fillRect(0,0,l,1+rn()*5);x.restore();}
  const rv=(X,Y)=>{x.fillStyle='rgba(14,15,10,.65)';x.beginPath();x.arc(X+.9,Y+1.1,3,0,7);x.fill();x.fillStyle='rgba(180,184,160,.75)';x.beginPath();x.arc(X,Y,2.2,0,7);x.fill();},ring=(r,n,w)=>{x.strokeStyle='rgba(12,13,9,.8)';x.lineWidth=w||2.4;x.beginPath();x.arc(m,m,r*k,0,7);x.stroke();if(n)for(let i=0;i<n;i++){const a=i/n*6.2832;rv(m+Math.cos(a)*(r+.017)*k,m+Math.sin(a)*(r+.017)*k);}};
  if(!inn){for(let i=0;i<12;i++){const a=(i+.5)/12*6.2832,C=Math.cos(a),D=Math.sin(a);x.strokeStyle='rgba(12,13,9,.7)';x.lineWidth=2;x.beginPath();x.moveTo(m+C*.36*k,m+D*.36*k);x.lineTo(m+C*.62*k,m+D*.62*k);x.stroke();for(let r=.38;r<.6;r+=.022)rv(m+C*r*k-D*8,m+D*r*k+C*8);}ring(.352,54);ring(.47,64);ring(.56,72);}
  /* pintu */
  const g=x.createRadialGradient(m,m,.05*k,m,m,.305*k);g.addColorStop(0,'rgba(190,190,165,.16)');g.addColorStop(.8,'rgba(0,0,0,.02)');g.addColorStop(1,'rgba(0,0,0,.42)');x.fillStyle=g;x.beginPath();x.arc(m,m,.305*k,0,7);x.fill();ring(.262,40,1.8);
  if(inn){x.strokeStyle='rgba(12,13,9,.55)';x.lineWidth=13;for(const d of[-.11,.11]){x.beginPath();x.moveTo(m+d*k,m-.25*k);x.lineTo(m+d*k,m+.25*k);x.stroke();}x.strokeStyle='rgba(150,155,130,.55)';x.lineWidth=5;for(const d of[-.11,.11]){x.beginPath();x.moveTo(m+d*k-3,m-.25*k);x.lineTo(m+d*k-3,m+.25*k);x.stroke();}}
  else{x.fillStyle=od?'rgba(212,176,52,.86)':'rgba(138,30,22,.88)';x.save();x.translate(m,m-.02*k);x.textAlign='center';x.font='bold 50px HUD,Arial';x.fillText('TURRET DOOR',0,-.020*k);x.font='bold 29px HUD,Arial';x.fillText('GUNS DOWN BEFORE OPENING',0,.030*k);x.restore();x.strokeStyle='rgba(205,204,186,.28)';for(let i=0;i<46;i++){const a=rn()*6.3,r=(.2+rn()*.12)*k;x.lineWidth=1+rn()*2.5;x.beginPath();x.moveTo(m+Math.cos(a)*r,m+Math.sin(a)*r);x.lineTo(m+Math.cos(a+.1)*(r+rn()*16),m+Math.sin(a+.1)*(r+rn()*16));x.stroke();}}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;t.encoding=renderer.outputEncoding;return t;}
/* tudung sfera sekitar paksi +z (m): r jejari, a0..a1 sudut kutub; uv dari atas */
function bolCap(r,a0,a1,nr,na){const p=[],n=[],u=[],I=[];for(let i=0;i<=nr;i++)for(let j=0;j<=na;j++){const a=a0+(a1-a0)*i/nr,b=j/na*6.28319,s=Math.sin(a),X=s*Math.cos(b),Y=s*Math.sin(b),Z=Math.cos(a);p.push(X*r,Y*r,Z*r);n.push(X,Y,Z);u.push(X*.592/1.24+.5,Y*.592/1.24+.5);}
  for(let i=0;i<nr;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;I.push(a,b,a+1,b,b+1,a+1);}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));G.setIndex(I);return G;}
function bolBuild(hs){const Lm=o=>new THREE.MeshPhongMaterial(Object.assign({shininess:14,specular:0x23241c},o)),M=(g,m)=>new THREE.Mesh(g,m),tI=bolTex(true),mO=BO.mO=Lm({shininess:26,specular:0x3a3d3c}),mI=Lm({map:tI,side:THREE.BackSide}),mS=Lm({color:0x6b7060,shininess:30}),mD=Lm({color:0x2b2d27}),aC=Math.acos(BO.ZC/.592),D=BO.D=new THREE.Group();D.scale.z=1/BZ;
  D.add(M(bolCap(.6010,aC+.004,1.64,14,64),mO));                                             /* kulit atas */
  const rim=M(new THREE.TorusGeometry(BO.HR+.004,.011,8,56),mS);rim.position.z=BO.ZC;D.add(rim);
  const lip=M(new THREE.CylinderGeometry(BO.HR,BO.HR-.012,.045,48,1,true).rotateX(Math.PI/2),Lm({color:0x474c3e,side:THREE.DoubleSide}));lip.position.z=BO.ZC-.022;D.add(lip);
  const H=BO.H=new THREE.Group();H.position.set(0,BO.HR+.006,BO.ZC+.004);const d=new THREE.Group();d.position.set(0,-BO.HR-.006,-BO.ZC-.004);H.add(d);
  d.add(M(bolCap(.5965,0,aC-.012,8,56),mO),M(bolCap(.580,0,aC-.030,8,56),mI));const er=M(new THREE.CylinderGeometry(BO.HR-.006,BO.HR-.014,.020,48,1,true).rotateX(Math.PI/2),Lm({color:0x50563f,side:THREE.DoubleSide}));er.position.z=BO.ZC-.003;d.add(er);
  /* selak luar dan pemegang dalam */
  const hl=(z,s)=>{const g=new THREE.Group();g.add(M(new THREE.TorusGeometry(.036,.0075,8,18,Math.PI),mD));for(const q of[-1,1]){const f=M(new THREE.BoxGeometry(.030,.012,.022),mS);f.position.set(q*.036,-.002,0);g.add(f);}g.rotation.x=s*Math.PI/2;g.position.set(0,z<.56?.115:-.17,z);return g;};d.add(hl(.571,1));const hi=hl(.558,-1);d.add(hi);BO.hn=new THREE.Object3D();BO.hn.position.set(0,.115,.532);d.add(BO.hn);
  for(const q of[-1,1]){const g=M(new THREE.BoxGeometry(.055,.050,.016),mS);g.position.set(q*.11,BO.HR+.010,BO.ZC+.012);D.add(g);const c=M(new THREE.CylinderGeometry(.009,.009,.062,10).rotateZ(Math.PI/2),mD);c.position.set(q*.11,BO.HR+.004,BO.ZC+.020);D.add(c);const l=M(new THREE.BoxGeometry(.018,.060,.012),mD);l.position.set(q*.15,-.235,.543);l.rotation.x=.42;d.add(l);}
  D.add(H);hs.add(D);D.traverse(o=>{if(o.isMesh)o.castShadow=false;});
  /* dalam badan kapal: telaga di bawah gelang, rangka gantungan A di kiri kanan */
  const W=ACT[0].W,G=BO.G=new THREE.Group(),n=48,p=[],I=[],uv=[];for(let i=0;i<=n;i++){const a=i/n*6.28319,S=Math.sin(a),C=Math.cos(a);p.push(S*.535,-.775,-.05+C*.535, S*.555,-.96,-.09+C*.555, S*.505,-1.065,-.15+C*.505, S*.405,-1.118,-.17+C*.405);uv.push(i/n*6,0,i/n*6,.4,i/n*6,.7,i/n*6,1);}for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+4;I.push(a,a+1,b,b,a+1,b+1);}
  const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));wg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));wg.setIndex(I);wg.computeVertexNormals();G.add(M(wg,Lm({color:0x34382e,side:THREE.DoubleSide})));
  const tb=(a,b,r,m)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),q=M(new THREE.CylinderGeometry(r,r,A.distanceTo(B),12),m||mS);q.position.copy(A).add(B).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.sub(A).normalize());G.add(q);return q;};
  for(const s of[-1,1]){tb([s*.21,.72,-.05],[s*.525,-.73,-.05],.021);const f=M(new THREE.BoxGeometry(.075,.05,.13),mS);f.position.set(s*.532,-.735,-.05);G.add(f);const t=M(new THREE.BoxGeometry(.07,.06,.09),mS);t.position.set(s*.21,.70,-.05);G.add(t);tb([s*.27,.42,-.05],[s*.12,.70,-.05],.012);}
  W.add(G);}
function bolHull(){  /* buang kubah palsu, tiang tengah dan kotak yang menghalang lubang */
  potong([[[-.56,.56,-.77,-.25,-.60,.50],[0,0,0]],[[-.18,.18,-.21,.81,-.10,.01],[0,0,0]],[[-.23,.23,-.24,-.12,-.16,.06],[0,0,0]],[[-.49,.49,-.56,-.16,-.27,.16],[0,0,0]]],[-.62,.52]);
  /* kulit dan rusuk perut yang melintang di dalam bola */
  const g=INT.g,p=g.attributes.position.array,I=g.index.array;for(let i=0;i<I.length;i+=3){if(I[i]===I[i+1])continue;let y=-9,m=9,c=[0,0];for(let k=0;k<3;k++){const v=I[i+k]*3,X=p[v],Z=p[v+2]*BZ+.16;y=Math.max(y,p[v+1]);m=Math.min(m,Math.hypot(X,Z));c[0]+=X/3;c[1]+=Z/3;}if(y<-1.02&&(Math.hypot(c[0],c[1])<.60||m<.52))I[i+1]=I[i+2]=I[i];}g.index.needsUpdate=true;}
/* B-24: bola ditarik masuk di darat dan diturunkan keluar .44 m selepas Jack di dalam dan pintunya tertutup. Dulu ia kekal di dalam perut kapal, jadi mata Jack berada di dalam badan */
const BXL={d:.44,e:0,y:null,on:false};
function bolLow(dt,want){if(!LB4)return;const pv=P.m.userData.gunPiv[1];if(BXL.y===null){BXL.y=pv.position.y;BXL.t=TURRETS[1].p[1];BXL.g=GUNPOS[1][1];BXL.h=pv.userData.hs.position.y;}
  const t=want?BXL.d:0,o=BXL.e;BXL.e+=clamp(t-o,-.24*dt,.24*dt);if(BXL.e!==o&&BXL.e===t&&AC&&(cur===1||RUT.on&&RUT.k===1))sfxClunk(.6);
  const e=BXL.e;pv.position.y=BXL.y-e;pv.userData.hs.position.y=BXL.h-e;TURRETS[1].p[1]=BXL.t-e;TV[1].y=BXL.t-e;GUNPOS[1][1]=BXL.g-e;
  const fl=state==='play';for(const w of wingmen){const q=w.m&&w.m.userData.gunPiv&&w.m.userData.gunPiv[1];if(!q)continue;w.bx=(w.bx||0)+clamp((fl?BXL.d:0)-(w.bx||0),-.24*dt,.24*dt);q.position.y=BXL.y-w.bx;if(q.userData.hs)q.userData.hs.position.y=BXL.h-w.bx;}}
function bolStep(dt){if(DE||!INT.g||!KRON.v||!ACT.length)return;const pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[1],hs=pv&&pv.userData.hs;if(!hs||!GLB.hsOwn)return;if(!BO.ok){BO.ok=true;bolHull();bolBuild(hs);}
  const R=bolJ(),s1=bolS1(R),pl=state==='play',me=pl&&cur===1&&!RUT.on;if(me){R.s=R.to;R.v=0;}   /* pemain mengambil bola: Jack memang sudah di dalam */
  const out=pl&&!me&&(R.s>.006||R.to>.1),far=R.s>s1+.35&&R.to>s1,go=out&&!(far&&BO.dr<.02&&0);BO.dn=(out||bbKnock())&&!me;
  bolLow(dt,pl&&!BO.dn&&(me||R.s<.006&&R.to<.1));
  const u=pv.userData;BO.al=BO.dn&&BXL.e<.01&&Math.abs((u.pt===undefined?0:u.pt)+1.5708)<.03&&Math.abs(angD(0,u.yw||0))<.05;
  let d=!BO.dn?0:R.s<s1?(R.s<.006&&R.to>.1?(BO.al&&!bbHold()?1:0):R.to>=s1?1:kjS(.16,.30,R.s/s1)):BO.al&&!(bbHold()&&BO.dr<.02)?1:0;if(!pl)BO.dr=0;const v=R.s<s1&&BO.dn&&R.to<.01?9:1.1;BO.dr+=clamp(d-BO.dr,-v*dt,v*dt);if(me)BO.dr=0;BO.H.rotation.x=-BO.dr*1.69;
  {const gp=NCH||(LIVD[0]&&LIVD[0].gp)==='od';if(gp!==BO.gp){BO.gp=gp;if(BO.mO.map)BO.mO.map.dispose();BO.mO.map=bolTex(false,gp);BO.mO.needsUpdate=true;}}   /* sewarna dengan cat kapal */
  BO.G.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);
  if(pl&&NET.role!=='client'){if(BO.ph!==state){BO.said={};BO.ph=state;}const sy=(id,m)=>{if(!BO.said[id]){BO.said[id]=1;TH.cq.push({t:.1,k:-1,m});}};if(R.to<.01&&R.s>=s1&&R.s<s1+.1&&BO.dn&&!TH.near)sy('in','Jack: Guns are pointing down. Opening the door and climbing in.');if(BO.lu>.02&&R.s<.006&&R.to<.01&&!TH.near)sy('ok','Jack: Door is latched. Ball turret is ready.');}else BO.ph=state;BO.lu=R.s;}
