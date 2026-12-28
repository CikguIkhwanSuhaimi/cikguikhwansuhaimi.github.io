/* ---------- MEMANJAT DAN MERANGKAK: Otto turun ke gondola, Walt merangkak ke ekor, Ray bertukar senapang pipi, bola tersangkut dan kawan di pintu bola ----------
   Lutut dan tapak tangan dipacak pada lantai sebenar (tidak menggelongsor) dan badan bergerak di atasnya; kaki diselesaikan dengan IK dua tulang dalam ruang. */
const PJ={cu:0,ok:false,seat:0,said:{},ph:''};
const _pjA=new THREE.Vector3(),_pjB=new THREE.Vector3(),_pjC=new THREE.Vector3(),_pjH=new THREE.Vector3(),_pjT=new THREE.Vector3(),_pjS=new THREE.Vector3(),_pjN=new THREE.Vector3(),_pjZ=new THREE.Vector3(),_pjq=new THREE.Quaternion(),_pjq2=new THREE.Quaternion(),_pjq3=new THREE.Quaternion(),_pjM=new THREE.Matrix4(),_pjX=new THREE.Vector3(1,0,0);
/* kaki sd (0 kiri, 1 kanan): buku lali tepat pada A (m, ruang kabin), lutut ke arah pole */
function pjLeg(R,sd,A,pole,w,ft){const S=KRSC[R.k],B=R.B,a=sd?9:7,q0=_pjq.copy(R.G.quaternion).multiply(B[0].quaternion),L=.40*S;
  _pjH.copy(B[0].position).multiplyScalar(S).applyQuaternion(R.G.quaternion).add(R.G.position);_pjH.add(_pjA.copy(B[a].position).multiplyScalar(S).applyQuaternion(q0));
  _pjT.subVectors(A,_pjH);const D=clamp(_pjT.length(),.12,2*L*.998);_pjT.normalize();const c=D/2,h=Math.sqrt(Math.max(0,L*L-c*c));_pjN.copy(pole).addScaledVector(_pjT,-pole.dot(_pjT)).normalize();
  _pjB.copy(_pjH).addScaledVector(_pjT,c).addScaledVector(_pjN,h);const t=_pjS.subVectors(_pjB,_pjH).normalize(),s=_pjC.copy(_pjH).addScaledVector(_pjT,D).sub(_pjB).normalize(),bas=(v,q)=>{_pjZ.crossVectors(_pjN2,_pjA.copy(v).negate());return q.setFromRotationMatrix(_pjM.makeBasis(_pjN2,_pjA,_pjZ));};
  _pjN2.crossVectors(s,t);if(_pjN2.lengthSq()<1e-6)_pjN2.crossVectors(_pjT,_pjN).negate();_pjN2.normalize();bas(t,_pjq2);bas(s,_pjq3);
  _pjq4.copy(q0).invert().multiply(_pjq2);B[a].quaternion.slerp(_pjq4,w);_pjq4.copy(_pjq2).invert().multiply(_pjq3);B[a+1].quaternion.slerp(_pjq4,w);
  if(ft!==undefined){const f=B[sd?12:11];f.rotation.x+=(ft-f.rotation.x)*w;}}
const _pjN2=new THREE.Vector3(),_pjq4=new THREE.Quaternion();
/* langkah merangkak: 62% masa dipacak di lantai, bakinya diangkat ke hadapan. g = jarak pinggul sepanjang arah muka */
const PJL=.40,_pjg=[0,0];
function pjGait(g,o){let c=g/PJL+o;c-=Math.floor(c);const a=.124;if(c<.62){_pjg[0]=a*(1-2*c/.62);_pjg[1]=0;}else{const t=(c-.62)/.38;_pjg[0]=-a+2*a*kjS(0,1,t);_pjg[1]=.035*Math.sin(t*Math.PI);}return _pjg;}
/* badan: pinggul (0,hy,hz), condong T, arah ry; w berat berbanding pose biasa */
function pjBody(R,hy,hz,T,ry,pit,w,sx){const S=KRSC[R.k],B=R.B;_pjA.set(sx||0,hy-.93*S,hz);R.G.position.lerp(_pjA,w);_pjq.setFromEuler(_bE.set(0,ry,0));R.G.quaternion.slerp(_pjq,w);const q=(b,x)=>{_pjq.setFromEuler(_bE.set(x,0,0));B[b].quaternion.slerp(_pjq,w);};q(0,-T*.62);q(1,-T*.38);const hp=clamp(pit+T,-.75,1.0);q(2,hp);R.hp+=(hp-R.hp)*w;R.hy*=1-w;}
const _pjK=new THREE.Vector3(),_pjF=new THREE.Vector3(),_pjU=[new THREE.Vector3(),new THREE.Vector3()];
/* pintu sekatan ekor sempit: tangan dan lutut dirapatkan */
const pjNr=z=>DE?0:.062*(1-kjS(.10,.34,Math.abs(z-7.30)));
/* rangkak pada lantai gy(z); d = +1 menghadap ekor, -1 menghadap hidung */
function pjCrawl(R,hz,d,gy,kx,hx,T,w,o){const S=KRSC[R.k],L=.40*S,ry=d>0?Math.PI:0,hy=gy(hz)+.055+L*.965,g=d*hz;pjBody(R,hy,hz,T,ry,R.pit,w,Math.sin(g/PJL*6.283)*.018);
  for(const sd of[0,1]){const X=(sd?1:-1)*(d>0?-1:1),q=pjGait(g,sd?.5:0),kz=hz+d*q[0],up=q[1],az=kz-d*L*.985;_pjK.set(X*(kx-pjNr(az+.10)),gy(az)+.062+up,az);_pjF.set(X*.18,-.35,d);pjLeg(R,sd,_pjK,_pjF,w,-1.05);
    const h=pjGait(g,sd?.06:.56),sh=hz+d*.43*S*Math.sin(T);_pjU[sd].set(X*hx,0,sh+d*(.06+h[0]));_pjU[sd].x-=X*pjNr(_pjU[sd].z);_pjU[sd].y=gy(_pjU[sd].z)+.026+h[1]*1.3;}
  PJ.hw=w;}
function pjArms(R,w){R.iR=R.iL=0;R.G.updateMatrixWorld(true);const o=R.wr,st=R.st;R.wr=.060;R.st=null;R.tuck=DE&&R.k===1&&PJ.cu>.70&&PJ.cu<1;for(const sd of[0,1])krArm(R,sd,_pjU[sd],w);R.wr=o;R.st=st;R.tuck=false;}

/* ================= OTTO: turun ke gondola =================
   PJ.cu 0 (berdiri di tepi lantai belakang) .. 1 (meniarap di senapang). Dia berpusing, melutut, merangkak undur di atas papan, turunkan kaki satu demi satu ke dalam bukaan, kemudian gelongsor ke atas perut. */
const PJF=-.738;
/* u, pinggul y z, condong, pandang, rangkak, buku lali kiri y z x, kanan y z x, tangan y z x, berat tangan */
const OTK=[[0,.075,.70,.05,-.35,0,-.625,.70,.10,-.625,.70,.10,-.40,1.02,.24,0],[.10,-.21,.66,.62,-.75,0,-.625,.72,.12,-.65,.38,.20,-.70,1.06,.24,.9],[.20,-.345,.50,1.16,-.55,.35,-.675,.18,.25,-.675,.16,.25,-.71,.95,.25,1],[.27,-.345,.38,1.22,-.45,1,-.675,.04,.26,-.675,.04,.26,-.71,.82,.26,1],[.54,-.345,-.06,1.22,-.45,1,-.675,-.40,.26,-.675,-.40,.26,-.71,.38,.26,1],[.585,-.338,-.13,1.17,-.65,.35,-.575,-.45,.17,-.675,-.47,.25,-.71,.33,.255,1],[.63,-.33,-.19,1.12,-.85,.15,-.93,-.48,.11,-.675,-.53,.25,-.71,.28,.25,1],[.68,-.44,-.255,1.03,-.80,.05,-1.02,-.57,.10,-.585,-.62,.16,-.71,.22,.25,1],[.73,-.56,-.32,.95,-.75,0,-1.12,-.66,.10,-1.07,-.70,.11,-.71,.16,.25,1],[.84,-.85,-.58,1.0,-.45,0,-1.055,-1.18,.10,-1.055,-1.16,.10,-.735,.02,.185,1],[.92,-.98,-.80,1.03,-.35,0,-1.02,-1.46,.09,-1.02,-1.45,.09,-.77,-.10,.17,.95],[1,-1.03,-.89,1.03,-.30,0,-1.03,-1.57,.09,-1.03,-1.57,.09,-.85,-.16,.18,0]];
const _pjO=new Array(15).fill(0);
function pjKey(K,u,o){u=clamp(u,0,1);let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const A=K[Math.max(0,i-1)],B=K[i],C=K[i+1],D=K[Math.min(K.length-1,i+2)],h=C[0]-B[0],t=(u-B[0])/h,t2=t*t,t3=t2*t;
  for(let j=1;j<B.length;j++){const s=(P,Q,R)=>{const a=Q[j]-P[j],b=R[j]-Q[j],da=Q[0]-P[0]||1,db=R[0]-Q[0]||1;return P===Q||Q===R?0:a*b<=0?0:2/(da/a+db/b);},m0=s(A,B,C)*h,m1=s(B,C,D)*h;o[j-1]=(2*t3-3*t2+1)*B[j]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*C[j]+(t3-t2)*m1;}return o;}
if(DE){const a=RUTA.find(q=>q.k===1);a.f[1]=-1.20;a.f[2]=a.f[3]=PJF;a.p[2]=[0,.36,-.22];a.p[3]=[0,.38,.38];a.s.gon=a.s.aft;}
const pjOT=()=>RUT.on&&RUT.k===1?RUT:krAct(1);
function pjStat(R,dt){
  if(DE&&R.k===1){const T=R.cur,want=T&&T[0]==='gon',s1=rutCv(R.a).d[R.a.s.gon],me=cur===1&&!RUT.on&&state==='play';if(me&&want){R.s=R.to;R.v=0;PJ.cu=1;}
    if(state==='menu')PJ.cu=0;PJ.ph=state;const at=Math.abs(R.s-s1)<.05;
    if(want&&at){if(PJ.cu>0||Math.abs(angD(Math.PI,R.by))<.25&&Math.abs(R.v)<.05)PJ.cu=Math.min(1,PJ.cu+dt/(TH.near||R.gun&&!R.hw?3.0:6.2));}else if(PJ.cu>0){PJ.cu=Math.max(0,PJ.cu-dt/(TH.near?3.4:6.0));}
    if(PJ.cu>0||want&&at){R.st=KRST[1].gon;R.w=kjS(.80,.985,PJ.cu);R.hold=!want&&PJ.cu>0;}}
  if(!DE&&R.k===4)PJ.sg=R.st===KRST[4].gun?R.w:0;}
const pjWant=R=>DE&&R.k===1&&(PJ.cu>0||R.cur&&R.cur[0]==='gon'&&Math.abs(R.to-R.s)<.05);
function pjLook(R){if(DE&&R.a.k===1&&GJ.on&&PJ.cu>=.93&&!R.tk){const e=R.eye,d=GJ.look,h=Math.hypot(d.x-e.x,d.z-e.z);return[Math.atan2(-(d.x-e.x),-(d.z-e.z)),clamp(Math.atan2(d.y-e.y,h),-1,.75)];}if(!DE||R.a.k!==1||PJ.cu<=0||PJ.cu>=.93)return null;return[Math.PI,pjKey(OTK,PJ.cu,_pjO)[3]];}
function pjOtto(R,S){const u=PJ.cu;if(u<=0||u>=1)return 0;const K=pjKey(OTK,u,_pjO),w=kjS(0,.07,u)*(1-kjS(.84,1,u)),cr=K[4],hz=K[1];PJ.hw=0;pjBody(R,K[0],hz,K[2],Math.PI,K[3],w,cr*Math.sin(hz/PJL*6.283)*.018);const L=.40*S;
  for(const sd of[0,1]){const X=sd?-1:1,o=sd?8:5,q=pjGait(hz,sd?.5:0),kz=hz+q[0],az=kz-L*.985;_pjK.set(X*(K[o+2]+(.26-K[o+2])*cr),K[o]+(PJF+.062+q[1]-K[o])*cr,K[o+1]+(az-K[o+1])*cr);const kn=kjS(.06,.20,u);_pjF.set(X*.18*kn,-.35*kn,1);pjLeg(R,sd,_pjK,_pjF,w,-1.05*kn);
    const h=pjGait(hz,sd?.06:.56),sh=hz+.43*S*Math.sin(K[2]),z=K[12]+(sh+.06+h[0]-K[12])*cr;_pjU[sd].set(X*K[13],K[11]+(PJF+.026+h[1]*1.3-K[11])*cr,z);}
  PJ.hw=w*K[14];return w;}
/* berjalan di tepi bukaan: kaki dibuka supaya kedua-dua tapak di atas papan, bukan di atas kaca */
function pjStrad(R,S){if(!DE||R.k!==1||PJ.cu>0)return;const z=R.G.position.z,x=R.G.position.x,w=kjS(-1.0,-.80,R.f)*kjS(-1.62,-1.45,z)*(1-kjS(.60,.74,z));if(w<.01)return;R.G.updateMatrixWorld(true);const c=Math.cos(R.G.rotation.y)<0?-1:1;
  for(const sd of[0,1]){const b=R.B[sd?12:11];b.getWorldPosition(_pjK);R.W.worldToLocal(_pjK);_pjK.x=(sd?1:-1)*c*.275;_pjF.set((sd?1:-1)*c*.35,0,-c);pjLeg(R,sd,_pjK,_pjF,w);}}

/* ================= WALT: dari waist ke ekor ================= */
if(!DE){const a=RUTA.find(q=>q.k===4);a.p=[[0,.74,10.12],[0,.36,9.75],[0,.22,9.42],[0,.14,8.90],[0,.05,8.20],[0,.02,7.50],[0,.17,6.90],[0,.30,6.10],[-.02,.36,5.20],[-.18,.36,4.30]];a.f=[-.33,-.43,-.45,-.48,-.53,-.55,-.58,-.62,-.67,-.70];a.s.rest=a.p.length-1;a.tw=1;
  KRST[4].rest={p:[-.44,-.665,4.12],ry:-Math.PI/2,po:'floor',s:KRSC[4]};
  RUTBR[4]=['rest',[[.6,-.1,4.1],3.6,'riba',[0,0,0]],[[-.1,.1,2.4],2.8,'riba',[0,0,0]]];}
const PJG=[[4,-.71],[6,-.62],[7,-.57],[7.6,-.55],[8,-.54],[8.6,-.50],[9,-.47],[9.6,-.425],[10,-.385],[10.6,-.31]],pjFl=z=>{let i=0;while(i<PJG.length-2&&z>PJG[i+1][0])i++;const A=PJG[i],B=PJG[i+1];return A[1]+(B[1]-A[1])*clamp((z-A[0])/(B[0]-A[0]),0,1);};
const pjWz=z=>kjS(6.75,7.15,z)*(1-kjS(8.98,9.30,z));
function pjWalt(R){if(DE||LB4||R.k!==4)return 0;const z=R.p.z;let w=pjWz(z);if(w<=0)return 0;const c=Math.cos(R.by);w*=kjS(.25,.80,Math.abs(c));if(w<=0)return 0;const d=c<0?1:-1;pjCrawl(R,z-d*.12,d,pjFl,.225,.235,1.24,w);return w;}
/* Walt duduk di waist semasa takeoff dan landing, dan boleh keluar bila sudah rendah dan tenang */
const waOut=()=>!DE&&saHome()&&saLow()&&saCalm()&&thL(4)<=1&&!thKn(4)&&state==='play';
const pjVm=(R,a)=>!DE&&a.k===4?(R.p.z>6.7&&R.p.z<9.3?(TH.near||R.gun&&!R.hw?.95:.52):TH.near?1.5:.85):0;

/* duduk atas tumit: tulang kering dan kaki terletak di atas lantai sebenar, bukan di bawah papan */
function pjHeel(R,S){const st=R.st;if(!st||st.fl===undefined||R.w<.02)return;const e=kjS(0,.6,R.w),y=st.ly!==undefined?st.ly:R.G.rotation.y,fx=-Math.sin(y),fz=-Math.cos(y);
  if(st.po==='sit'){for(const sd of[0,1]){R.B[sd?12:11].getWorldPosition(_pjK);R.W.worldToLocal(_pjK);if(_pjK.y<st.fl+.102){_pjK.y=st.fl+.102;_pjF.set(fx,.6,fz);pjLeg(R,sd,_pjK,_pjF,e,-.20);}}return;}
  if(st.po==='lie'){for(const sd of[0,1]){_pjH.copy(R.B[0].position).multiplyScalar(S).applyQuaternion(R.G.quaternion).add(R.G.position);const s=(sd?1:-1)*.105;_pjK.set(_pjH.x-fz*s-fx*.70*S/.82,st.fl+.062,_pjH.z+fx*s-fz*.70*S/.82);_pjF.set(-fz*s*2,-1,fx*s*2);pjLeg(R,sd,_pjK,_pjF,e,-1.10);}
    /* di tengah peralihan duduk ke meniarap: but dan lutut kekal di atas lantai */if(e<.999){R.G.updateMatrixWorld(true);for(const sd of[0,1]){R.B[sd?10:8].getWorldPosition(_pjH);R.W.worldToLocal(_pjH);R.B[sd?12:11].getWorldPosition(_pjK);R.W.worldToLocal(_pjK);const y0=st.fl+.075,n=Math.max(0,y0-_pjK.y,(st.fl+.07-_pjH.y)*1.6);if(n>.004){_pjK.y+=n;_pjF.set(fx*.3,1,fz*.3);pjLeg(R,sd,_pjK,_pjF,1);}}}return;}
  for(const sd of[0,1]){_pjH.copy(R.B[0].position).multiplyScalar(S).applyQuaternion(R.G.quaternion).add(R.G.position);const s=(sd?1:-1)*(st.sp||.125),hi=_pjH.y-st.fl,b=clamp(hi-.17,0,.30)*.9-.02;const d=st.d||0;_pjK.set(_pjH.x-fz*s-fx*b+d,st.fl+.058+.30*e*(1-e),_pjH.z+fx*s-fz*b);_pjF.set(fx,-.25-hi,fz);pjLeg(R,sd,_pjK,_pjF,e,-1.05);}}
function pjPose(R,dt,S){pjHeel(R,S);if(DE&&R.k===1){pjStrad(R,S);const o=pjOtto(R,S);if(!o&&GJ.w>0&&PJ.cu>=1&&!R.tk){R.G.position.z+=.20*kjS(0,1,GJ.w)*(R.w>.9?1:0);R.G.updateMatrixWorld(true);}return o;}return pjWalt(R);}
function pjAfter(R,w){if(PJ.hw>.01)pjArms(R,PJ.hw);}

/* ---- perabot ekor: pelapik lutut dan sadel dialihkan ke bawah badannya; sadel turun bila dia lalu ---- */
function pjBuild(){const g=INT.g,p=g.attributes.position.array;
  const mv=(b,f)=>{for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1],z=p[i+2]*BZ;if(x>=b[0]&&x<=b[1]&&y>=b[2]&&y<=b[3]&&z>=b[4]&&z<=b[5]){const q=f(x,y,z);p[i]=q[0];p[i+1]=q[1];p[i+2]=q[2]/BZ;}}};
  /* penutup roda ekor direndahkan supaya perut lepas */
  mv([-.075,.075,-.41,-.13,8.31,8.59],(x,y,z)=>[x,-.40+(y+.40)*.30,z]);mv([-.135,.135,-.51,-.255,8.04,8.86],(x,y,z)=>[x,-.50+(y+.50)*.72,z]);
  /* kerusi Dan: tapaknya berengsel di sandaran dan terlipat naik bila dia bangun */
  {const f5=potong([[[-.20,.20,-.46,-.325,-9.66,-9.26],[0,0,0]],[[-.06,.06,-.76,-.42,-9.55,-9.38],[0,0,0]]],[-9.8,-9.2]);PJ.fn=f5.R.map(q=>q.userData.n);}
  {const dc=potong([[LB4?[.16,.52,-.215,.235,-4.98,-4.62]:[-.30,.06,-.895,-.445,-1.40,-1.04],[0,0,0]]],LB4?[-5.02,-4.52]:[-1.5,-1.0]);PJ.dn=dc.R[0].userData.n;}
  const s=potong([[[-.14,.14,-.41,.07,9.68,9.92],[0,0,0]],[[-.23,.23,-.40,-.08,9.86,10.18],[0,0,0]]],[9.6,10.25]);PJ.sm=s.mt;PJ.nn=s.R.map(q=>q.userData.n);
  /* kusyen Frank dan juruterbang mampat di bawah berat badan; kerusi Dan: sandaran rendah dan tapak lebih kecil supaya dia boleh bangun tanpa menembusinya */
  for(const s of[-1,1])mv([s*.4-.185,s*.4+.185,.119,.185,-7.175,-6.805],(x,y,z)=>[x,y-.045,z]);
  if(LB4)mv([.155,.205,.225,.66,-4.97,-4.63],(x,y,z)=>[x-.045,.23+(y-.23)*.48,-4.80+(z+4.80)*.80]);else mv([.015,.065,-.455,-.02,-1.39,-1.05],(x,y,z)=>[x+.045,-.45+(y+.45)*.48,-1.22+(z+1.22)*.80]);
  g.attributes.position.needsUpdate=true;
  const Lm=(c,o)=>new THREE.MeshPhongMaterial(Object.assign({color:c,shininess:10,specular:0x1c1c18},o)),M=(q,m,x,y,z,r)=>{const e=new THREE.Mesh(q,m);e.position.set(x,y,z);r.add(e);return e;},T=PJ.tl=new THREE.Group(),lt=Lm(0x3b3a30),ln=Lm(0x4a3a28),st=Lm(0x565c4c,{shininess:24}),sk=Lm(0x4a4b44,{shininess:20});
  const T0=T;
  /* bangku Frank: tiang di sisi kiri, tapak berengsel terlipat naik bila dia bangun ke kanan */
  {const q=PJ.fc=new THREE.Group();q.position.set(-.185,-.480,-9.46);M(new THREE.BoxGeometry(.36,.020,.34),sk,.180,-.004,0,q);M(new THREE.BoxGeometry(.335,.028,.315),ln,.180,.020,0,q);M(new THREE.CylinderGeometry(.010,.010,.35,10).rotateX(Math.PI/2),sk,0,-.004,0,q);ACT[0].W.add(q);M(new THREE.CylinderGeometry(.018,.020,.245,12),sk,-.195,-.600,-9.46,T);M(new THREE.CylinderGeometry(.060,.068,.012,16),sk,-.195,-.715,-9.46,T);}
  {const W7=new THREE.Group(),T=new THREE.Group();T0.add(W7);W7.add(T);if(LB4){W7.position.set(.22,.68,-6.02);W7.rotation.y=Math.PI;}const q=PJ.dc=new THREE.Group();q.position.set(.070,-.482,-1.22);M(new THREE.BoxGeometry(.31,.022,.25),sk,-.155,-.011,0,q);M(new THREE.BoxGeometry(.285,.030,.225),ln,-.155,.010,0,q);M(new THREE.CylinderGeometry(.010,.010,.262,10).rotateX(Math.PI/2),sk,0,-.011,0,q);W7.add(q);M(new THREE.CylinderGeometry(.020,.022,.40,12),sk,.085,-.68,-1.22,T);M(new THREE.CylinderGeometry(.070,.078,.014,16),sk,.085,-.873,-1.22,T);M(new THREE.BoxGeometry(.018,.10,.12),sk,.092,-.475,-1.22,T);}
  {const T=LB4?new THREE.Group():T0;   /* B-24: ekor ada turret dengan kerusi sendiri (lb_tail.py) */
  for(const x of[-.115,.115]){M(new THREE.BoxGeometry(.135,.050,.20),ln,x,-.180,10.27,T);M(new THREE.BoxGeometry(.145,.014,.21),st,x,-.211,10.27,T);for(const z of[10.20,10.34])M(new THREE.CylinderGeometry(.010,.010,.17,8),st,x,-.295,z,T);}
  const D=PJ.sd=new THREE.Group();M(new THREE.CylinderGeometry(.115,.105,.040,24),ln,0,0,0,D).scale.z=.80;M(new THREE.CylinderGeometry(.108,.108,.012,24),st,0,-.026,0,D).scale.z=.80;D.position.set(0,.115,10.165);T.add(D);PJ.po=M(new THREE.CylinderGeometry(.017,.017,1,10),st,0,0,10.165,T);M(new THREE.CylinderGeometry(.026,.026,.10,12),st,0,-.335,10.165,T);
  /* sekatan di atas roda ekor: dahulu kelihatan kulit luar sirip */
  const b=M(new THREE.PlaneGeometry(.80,.60),Lm(0x24271c,{side:THREE.DoubleSide}),0,.79,7.735,T);for(const x of[-.22,0,.22])M(new THREE.BoxGeometry(.030,.60,.030),Lm(0x31352a),x,.79,7.755,T);}
  ACT[0].W.add(T);}
function pjStep(dt){nrStep(dt);if(!INT.g||!KRON.v||!ACT.length)return;if(DE&&!PJ.ok){PJ.ok=true;/* alas dada gondola dikempiskan di bawah berat badan */const q=INT.g.attributes.position,p=q.array;for(let i=0;i<p.length;i+=3){const z=p[i+2]*BZ;if(Math.abs(p[i])<.18&&p[i+1]>-1.19&&p[i+1]<-1.10&&z>-.50&&z<-.29)p[i+1]=-1.20+(p[i+1]+1.20)*.30;/* gelang senapang dorsal dibulatkan ke belakang supaya dada Willi muat di dalamnya */if(p[i+1]>.875&&p[i+1]<.925&&Math.abs(p[i])<.505&&z>-3.04&&z<-2.325){if(z>-2.68)p[i+2]=(-2.68+(z+2.68)*1.6)/BZ;p[i]*=1.12;p[i+1]-=.05;}}q.needsUpdate=true;}if(DE)gjStep(dt);if(!DE){if(!PJ.ok){PJ.ok=true;pjBuild();}{const R=krAct(7),q=PJ.dc;const F=krAct(5),u=PJ.fc;if(u){const sit=F&&F.st?kjS(.45,.90,F.w):0;PJ.ff=(PJ.ff===undefined?sit:PJ.ff)+clamp(sit-(PJ.ff||0),-dt*2.6,dt*2.6);u.rotation.z=(1-PJ.ff)*1.50;u.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);}if(q){const sit=R&&R.st&&R.st.po==='desk'?kjS(.50,.92,R.w):0;PJ.df=(PJ.df===undefined?sit:PJ.df)+clamp(sit-(PJ.df||0),-dt*2.6,dt*2.6);q.rotation.z=-(1-PJ.df)*1.45;q.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);}}
    const R=hdBrain(4),A=krAct(4),v=!!(P.m.userData.intM&&P.m.userData.intM.visible);PJ.tl.visible=v;const u=A.st===KRST[4].gun&&A.w>.97&&!R.mv?1:R.s>1.2&&0?1:0;PJ.seat+=clamp(u-PJ.seat,-dt*4.5,dt*1.6);const e=kjS(0,1,PJ.seat),y=-.265+.385*e+(A.cr4||0)*e;PJ.sd.position.y=y;PJ.po.scale.y=Math.max(.02,y+.36);PJ.po.position.y=(y-.36)/2;
    ryStep(dt);bbStep(dt);}
  if(state==='play'&&NET.role!=='client'){if(PJ.sp!==state){PJ.sp=state;PJ.said={};}const sy=(id,m,d)=>{if(!PJ.said[id]){PJ.said[id]=1;TH.cq.push({t:d||.1,k:-1,m});}};
    if(DE){if(PJ.cu>.02&&PJ.cu<.2&&(PJ.lc||0)<PJ.cu&&!TH.near)sy('in','Otto: Going down into the gondola. Mind your boots, boys.');if(PJ.cu>=1&&(PJ.lc||0)<1&&!TH.near)sy('ok','Otto: I am on my belly. Looking aft and down.');if(PJ.cu<.98&&(PJ.lc||0)>=.98&&!TH.near&&!R_gun(1))sy('up','Otto: Coming up. Somebody move his feet.');PJ.lc=PJ.cu;}
    else{const R=hdBrain(4),z=R.p.z;if(z>5.6&&z<6.6&&R.to<.5&&!TH.near)sy('in',LB4?'Walt: Going back to the tail turret. See you boys at home.':'Walt: Crawling back to the tail. See you boys at home.');if(z>10.05&&(PJ.lz||0)<=10.05&&PJ.said.in&&!TH.near)sy('ok','Walt: Tail position. Guns are up.');if(z<9.3&&(PJ.lz||0)>=9.3&&R.to>4&&!TH.near)sy('up','Walt: Coming out of the tail. It is colder than I remembered.');PJ.lz=z;}}else PJ.sp=state;}
const R_gun=k=>{const R=hdBrain(k);return!!(R&&R.gun);};

/* ================= RAY: dua senapang pipi, seorang penembak =================
   Dia menembak hanya di sisi tempat dia berada. Kalau musuh berada di sebelah lain, dia merangkak ke sana dahulu. */
const RY={sd:-1,to:-1,t:0,cd:0,q:60,n:0};
if(!DE){const a=RUTA.find(q=>q.k===6);a.p=[[-.40,.10,-9.22],[-.12,.20,-8.80],[.37,.10,-9.20]];a.f=[-.735,-.735,-.735];KRST[6].gun.p[1]=KRST[6].table.p[1]=-.775;KRST[6].gun.p[0]=-.37;KRST[6].gun.fl=KRST[6].table.fl=-.72;KRST[6].gun.ly=.50;
  const G=RY.G={[-1]:KRST[6].gun,1:{p:[.37,-.775,-9.10],ry:-1.20,fl:-.72,ly:-.50,po:'heel',s:KRST[6].gun.s,gk:6,mx:.12}};a.s.gun=0;}
const ryBear=p=>bearingDeg(p);
function ryGo(sd){if(RY.to===sd)return;RY.to=sd;RY.cd=3.5;RY.t=0;const a=RUTA.find(q=>q.k===6);a.s.gun=sd>0?2:0;KRST[6].gun=RY.G[sd];const R=hdBrain(6);if(R&&R.cur&&R.cur[0]==='gun')R.to=rutCv(a).d[a.s.gun];}
function rySet(sd){RY.sd=sd;const pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[6];if(TURRETS[6].side!==sd)setCheek(sd);if(pv&&pv.position.x*sd<0){pv.position.x=sd*Math.abs(pv.position.x);chkSwap(sd);if(pv.userData.yw!==undefined)pv.userData.yw*=-1;}}
function ryStep(dt){if(DE||!KRON.v)return;const R=hdBrain(6);if(!R)return;const me=cur===6&&!RUT.on&&state==='play';RY.cd-=dt;
  if(me){const s=TURRETS[6].side;if(RY.to!==s)ryGo(s);if(RY.sd!==s)rySet(s);if(R.cur&&R.cur[0]==='gun'&&R.s!==R.to){R.s=R.to;R.v=0;}RY.t=0;return;}
  if(state!=='play'){if(RY.to>0&&state!=='down'){ryGo(-1);rySet(-1);}return;}
  if(NET.role!=='client'&&!(RUT.tk&&RUT.k===6)&&!crw(6).dead){let L=9e9,G=9e9;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const b=ryBear(f.m.position),d=f.m.position.length(),ab=Math.abs(b);if(d>1300||ab<30||ab>125)continue;if(b<0)L=Math.min(L,d);else G=Math.min(G,d);}
    const own=RY.to<0?L:G,oth=RY.to<0?G:L,go=oth<1100&&(own>1300||oth<own*.45);RY.t=go?RY.t+dt:Math.max(0,RY.t-dt*2);const F=hdBrain(5),mp=F&&F.cur&&F.cur[0]==='map';
    if(RY.t>.7&&RY.cd<0&&!mp){ryGo(-RY.to);if(R.gun&&RUT.on)show('RAY TO THE '+(RY.to>0?'RIGHT':'LEFT')+' CHEEK GUN');if(mt-(RY.sy||-99)>45){RY.sy=mt;TH.cq.push({t:.1,k:-1,m:RY.to>0?'Ray: Right side! Moving to the right gun.':'Ray: Left side! Moving to the left gun.'});}}
    else if(!TH.near&&!rutBomb()&&!mp&&(RY.q-=dt)<0){RY.q=rnd(35,75);if(R.cur&&R.cur[0]==='gun'&&!R.gun||Math.random()<.5)ryGo(-RY.to);}}
  if(RY.sd!==RY.to&&R.cur&&R.cur[0]==='gun'&&Math.abs(R.s-R.to)<.05&&krAct(6).st===RY.G[RY.to])rySet(RY.to);}

/* ================= KAWAN DI PINTU BOLA dan BOLA TERSANGKUT ================= */
const BB={hp:null,cr:null,jam:0,jw:0,jt:0,kt:0,kn:0,wk:0,no:0,ca:0,T:0};
if(!DE){for(const k of[2,3]){const a=RUTA.find(q=>q.k===k);let i=a.p.findIndex(p=>p[0]>.6&&Math.abs(p[2]+.04)<.03);a.p[i]=[.64,.42,.10];a.s.bola=i;}
  const d=RUTA.find(q=>q.k===7);d.s.engkol=5;}
function bbStations(){for(const k of[2,3])if(KRST[k])KRST[k].bola={p:[.625,-.80,.25],ry:.90,fl:-.775,po:'heel',s:KRSC[k]};KRST[7].engkol={fl:-.85,p:[-.02,-.87,-.905],ry:Math.PI,po:'heel',s:KRSC[7]};}
const gjFree=k=>kbFree(k)&&!(RUT.tk&&RUT.k===k)&&krAct(k)&&(!hdBrain(k).gun||!!hdBrain(k).hw);   /* penembak beam yang hanya berjaga boleh melepaskan senapangnya sekejap */
const bbFree=k=>kbFree(k)&&!(RUT.tk&&RUT.k===k)&&!(BB.hp&&BB.hp.k===k)&&!(BB.cr&&BB.cr.k===k)&&!(BB.gj&&BB.gj.k===k)&&krAct(k)&&!hdBrain(k).gun;
/* minum dan main kad tidak diganggu; kerja rehat lain boleh ditinggalkan sekejap */
const bbIdle=k=>{const D=DK.T[k];return!D||!['kopi','kad','roti'].includes(D.g);};
const bbQuiet=()=>state==='play'&&!TH.near&&!rutNear()&&!rutBomb()&&NET.role!=='client';
const bbTask=k=>BB.gj&&BB.gj.k===k?BB.gj.T:BB.hp&&BB.hp.k===k?BB.hp.T:BB.cr&&BB.cr.k===k?BB.cr.T:null;
function bbJam(){if(DE||BB.jam||GOFF.has(1)||crw(1).dead||state!=='play')return;BB.jam=1;BB.jw=0;BB.jt=0;BB.no=0;if(NET.role!=='client'){TH.cq.push({t:2.2,k:-1,m:'Jack: Turret is dead! The ball will not turn!'});show('BALL TURRET STUCK');tlAdd('Ball turret stuck, needs the hand crank');}}
const bbEnd=w=>{const H=BB[w];if(!H)return;BB[w]=null;const R=hdBrain(H.k);if(R)rutNext(R);};
function bbCall(w,k,st,nm,ac){const H=[0,-.5,0],L=[0,-.5,-.2];if(KRST[k].bola){KRST[k].bola.d=0;KRST[k].bola.p[0]=.625;}BB[w]={k,H,L,t:0,at:0,T:[st,nm,[[L,99,ac,H]],'']};const R=hdBrain(k);if(R){kjClear(R);dkEnd(k);rutTask(BB[w].T,R);}}
const bbAt=H=>{const R=H&&hdBrain(H.k),A=H&&krAct(H.k);return!!(R&&A&&R.cur===H.T&&Math.abs(R.to-R.s)<.05&&A.w>.9);};
const _bbV=new THREE.Vector3();
/* bola yang tersangkut: laju pusing (rad/s) yang ada sekarang */
const bbRate=()=>BB.cr&&bbAt(BB.cr)&&BB.jt>1?.24:0;
/* pintu tunggu kawan sampai (paling lama 9 s) */
const bbHold=()=>!!(BB.hp&&!bbAt(BB.hp)&&BB.hp.t<9);
const bbKnock=()=>BB.kt>0||!!(BB.hp&&BB.hp.in&&bbAt(BB.hp)&&bolJ().to<.01);
/* titik pada pintu yang paling dekat dengan bahu kanan kawan itu: tangannya benar-benar sampai, walau pintu sedang bergerak */
const _bbS=new THREE.Vector3(),_bbT=new THREE.Vector3();
function bbNear(A,r,z,b){A.B[b].getWorldPosition(_bbS);A.W.worldToLocal(_bbS);let m=9;for(let i=0;i<24;i++){const a=i/24*6.2832;A.W.worldToLocal(BO.H.localToWorld(_bbT.set(r*Math.cos(a),-BO.HR+r*Math.sin(a),z)));const d=_bbT.distanceTo(_bbS);if(d<m){m=d;_bbV.copy(_bbT);}}return _bbV;}
function bbStep(dt){if(!BO.ok)return;if(!KRST[7].engkol)bbStations();if(!BB.m)bbBuild();const J=bolJ(),s1=bolS1(J),q=bbQuiet(),W=ACT[0].W;if(state!=='play'){if(BB.hp)BB.hp=null;if(BB.cr)BB.cr=null;BB.jam=0;BB.kt=0;BB.kn=0;}
  /* ---- kawan ---- */
  const mvJ=state==='play'&&!(cur===1&&!RUT.on)&&(J.to<.01&&J.s>s1-.02&&J.s<s1+.5||J.to>=s1&&J.s<s1-.01);
  if(mvJ&&!BB.hp&&!BB.wk&&q&&!BB.jam){const v=[2,3].filter(k=>bbFree(k)&&bbIdle(k)&&(RUT.on&&RUT.k===k||krFree(krAct(k),'bola')));if(v.length){BB.wk=1;const k=RUT.on&&v.includes(RUT.k)?RUT.k:pickQ(v);bbCall('hp',k,'bola',J.to<.01?'Holding the ball door for Jack':'Opening the ball door for Jack','help');BB.hp.in=J.to<.01;
      if(!BB.sv||mt-BB.sv>60){BB.sv=mt;TH.cq.push({t:.4,k:-1,m:k===2?'Zeke: I have your door, Jack. Go on.':'Eddie: I have your door, Jack. Go on.'});}}}
  if(!mvJ&&!BB.hp)BB.wk=0;
  if(BB.hp){const H=BB.hp,h=H.H,at=bbAt(H);H.t+=dt;if(!q&&!(BB.kt>0)||H.t>40||crw(H.k).hurt||crw(H.k).dead)bbEnd('hp');else{
      BO.H.updateWorldMatrix(true,false);const r=BO.HR;/* tepi kanan pintu, ikut engselnya */const lh=H.in&&BO.dr<.30&&J.s<s1*.5;H.T[2][0][4]=lh?1:0;{const B=KRST[H.k].bola;B.d=(B.d||0)+clamp((lh||BB.kt>0?.17:0)-(B.d||0),-dt*.3,dt*.3);B.p[0]=.625-B.d;}bbNear(krAct(H.k),r*.97,-.004,lh?3:5);let tx=_bbV.x+.012,ty=_bbV.y+.02,tz=_bbV.z;
      if(BB.kt>0){BB.kt-=dt;const g=1.55-BB.kt;bbNear(krAct(H.k),r*.72,.040,3);const n=[.55,.95];let up=.11;for(const a of n)up=Math.min(up,.11*Math.min(1,Math.abs(g-a)/.13));tx=_bbV.x;ty=_bbV.y+.015+up;tz=_bbV.z;
        while(BB.kn<2&&g>n[BB.kn]){BB.kn++;sfxKnock();}if(BB.kt<=0){BB.kt=0;if(BB.kn>=2&&(!BB.sk||mt-BB.sk>60)){BB.sk=mt;TH.cq.push({t:.2,k:-1,m:'Jack: Two knocks. I hear you. Turning the ball.'});}bbEnd('hp');}}
      if(BB.hp){const e=Math.min(1,dt*14);h[0]+=(tx-h[0])*e;h[1]+=(ty-h[1])*e;h[2]+=(tz-h[2])*e;H.L[0]=h[0]*.5;H.L[1]=h[1]-.05;H.L[2]=h[2]+.08;if(BB.kt>0){H.L[0]=h[0];H.L[1]=h[1];H.L[2]=h[2];}
        if(H.in&&J.to<.01&&J.s<.006&&!BB.kt&&BO.dr<.02){BB.kt=at?1.55:0;BB.kn=0;if(!at)bbEnd('hp');}else if(!H.in&&J.to>=s1&&J.s>s1+.25)bbEnd('hp');else if(H.in&&J.to>=s1||!H.in&&J.to<.01)H.in=J.to<.01;}}}
  /* ---- engkol ---- */
  if(BB.jam){BB.jt+=dt;if(!BB.cr){BB.jt=Math.min(BB.jt,0);if(q&&!BB.hp&&(BB.no-=dt)<0){const v=[7,2,3].filter(k=>gjFree(k)&&bbIdle(k)&&(k!==7||krFree(krAct(7),'engkol')))[0];if(v===7){bbCall('cr',7,'engkol','Cranking the ball turret by hand','engkol');TH.cq.push({t:.6,k:-1,m:'Dan: No power down there. I will crank you around by hand.'});}else BB.no=3;}
      if(crw(7).dead||crw(7).hurt){BB.sf=(BB.sf||0)+dt;if(q&&BB.sf>25){BB.jam=0;BB.sf=0;TH.cq.push({t:.1,k:-1,m:'Jack: Got her free myself. Turret is turning again.'});}}}
    else{const H=BB.cr,at=bbAt(H);H.t+=dt;if(!at)BB.jt=0;if(!q||H.t>60||crw(7).hurt||crw(7).dead)bbEnd('cr');else{if(at&&BB.jt>1){BB.ca+=dt*5.2;BB.jw+=dt/11;if((BB.ck=(BB.ck||0)-dt)<0){BB.ck=.30;noiseBurst(.05,'bandpass',900,500,.035);}}
        BB.g.updateWorldMatrix(true,false);const a=BB.ca+.22;W.worldToLocal(BB.g.localToWorld(_bbV.set(Math.sin(a)*.085,Math.cos(a)*.085,-.075)));H.H[0]=_bbV.x;H.H[1]=_bbV.y;H.H[2]=_bbV.z;H.L[0]=0;H.L[1]=-.67;H.L[2]=-.57;
        if(BB.jw>=1&&BO.al!==false&&(!BO.dn||BO.al)){BB.jam=0;BB.jw=0;TH.cq.push({t:.1,k:-1,m:'Dan: There she goes. The clutch has caught. Try her now, Jack.'});bbEnd('cr');}}}}
  BB.g.rotation.z=-BB.ca;BB.m.visible=!!(P.m.userData.intM&&P.m.userData.intM.visible);}
function sfxKnock(){if(!AC||muted)return;noiseBurst(.045,'bandpass',1150,620,.34);noiseBurst(.13,'lowpass',330,120,.42);}
/* kotak gear dan engkol pada gelang bola */
function bbBuild(){const Lm=(c,s)=>new THREE.MeshPhongMaterial({color:c,shininess:s||16,specular:0x2a2b26}),M=(g,m,x,y,z,r)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);r.add(q);return q;},R=BB.m=new THREE.Group(),a=Lm(0x4b5042),b=Lm(0x74796c,34),c=Lm(0x2a2620);
  M(new THREE.BoxGeometry(.15,.13,.075),a,0,-.665,-.600,R);M(new THREE.BoxGeometry(.19,.022,.10),a,0,-.735,-.597,R);for(const x of[-.058,.058])for(const y of[-.045,.045])M(new THREE.CylinderGeometry(.006,.006,.008,8).rotateX(Math.PI/2),b,x,-.665+y,-.640,R);M(new THREE.CylinderGeometry(.034,.038,.022,20).rotateX(Math.PI/2),b,0,-.650,-.645,R);
  const g=BB.g=new THREE.Group();g.position.set(0,-.650,-.655);M(new THREE.CylinderGeometry(.013,.013,.030,12).rotateX(Math.PI/2),b,0,0,-.012,g);M(new THREE.BoxGeometry(.022,.110,.010),b,0,.042,-.026,g);M(new THREE.CylinderGeometry(.012,.013,.085,12).rotateX(Math.PI/2),c,0,.085,-.072,g);R.add(g);ACT[0].W.add(R);}

/* ================= HE 111: MG gondola tersangkut, kawan hulur alat dari atas =================
   ph: 0 Otto cuba sendiri, 1 kawan sampai dan hulur, 2 Otto mencungkil kelongsong, 3 kokang dan simpan alat, 4 ambil pisau sendiri */
const GJ={on:0,ph:0,t:0,wt:0,w:0,no:0,look:new THREE.Vector3(),R:new THREE.Vector3(),L:new THREE.Vector3(),tR:new THREE.Vector3(),tL:new THREE.Vector3(),by:0,kn:0,kt:0,tl:null};
const _gjA=new THREE.Vector3(),_gjB=new THREE.Vector3(),GJM=new THREE.Vector3(.04,-.60,-.10);
if(DE)KRST[5].sight.fl=-.47;
const gjMe=()=>cur===1&&!RUT.on||RUT.tk&&RUT.k===1;
function gjStart(){if(!DE||GJ.on||GOFF.has(1)||crw(1).dead||crw(1).hurt||state!=='play'||NET.role==='client'||PJ.cu<1||gjMe())return false;GJ.on=1;GJ.ph=0;GJ.t=0;GJ.wt=0;GJ.no=2.5;GJ.kn=0;GJ.by=0;STN[1].jam=1;STN[1].jamT=99;TH.cq.push({t:.3,k:-1,m:'Otto: The case is stuck in the breech! I need the extractor!'});show('GONDOLA GUN STUCK');tlAdd('Gondola gun stuck, needs the extractor');return true;}
function gjEnd(ok){GJ.on=0;GJ.ph=0;if(BB.gj)bbEnd('gj');if(GJ.tl)GJ.tl.visible=false;const S=STN[1];S.jam=ok||state!=='play'?0:gjMe()?3:1;S.jamT=ok?0:4;}
/* alat pencungkil: batang keluli berhujung cangkuk dan pemegang kayu */
function gjTool(){const g=GJ.tl=new THREE.Group(),a=new THREE.MeshPhongMaterial({color:0x8a8f90,shininess:60,specular:0x555a5c}),b=new THREE.MeshPhongMaterial({color:0x6a4424,shininess:12}),M=(q,m,x,y,z)=>{const e=new THREE.Mesh(q,m);e.position.set(x,y,z);g.add(e);return e;};M(new THREE.CylinderGeometry(.013,.015,.095,12),b,0,0,0);M(new THREE.CylinderGeometry(.016,.016,.008,12),a,0,-.050,0);M(new THREE.CylinderGeometry(.0050,.0050,.14,8),a,0,-.118,0);M(new THREE.BoxGeometry(.018,.008,.008),a,.006,-.188,0);g.visible=false;return g;}
const gjHold=(R,b,x)=>{const T=GJ.tl;if(T.parent!==R.B[b])R.B[b].add(T);T.position.set(x,-.325,-.075);T.rotation.set(-1.15,0,x>0?.15:-.15);};
const _gjV=new THREE.Vector3();
function gjStep(dt){if(!KRST[2]||!KRST[2].duduk)return;if(!KRST[2].ulur)for(const k of[2,3]){const s=k===2?-1:1;KRST[k].ulur={p:[s*.03,-.735,.70],ry:0,po:'heel',s:KRSC[k],fl:-.738,sp:.262,ln:.62};RUTA.find(a=>a.k===k).s.ulur=2;}
  if(!GJ.on){GJ.w=Math.max(0,GJ.w-dt*2.5);return;}const O=krAct(1),pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[1],S=STN[1];if(!O||!pv)return;if(!GJ.tl)gjTool();
  if(state!=='play'||gjMe()||crw(1).dead||crw(1).hurt||PJ.cu<.9){gjEnd(0);return;}
  S.jam=1;S.jamT=99;GJ.t+=dt;GJ.w=Math.min(1,GJ.w+dt*2.5);let t=GJ.t;const W=O.W,q=bbQuiet(),lc=(o,x,y,z)=>{o.set(x,y,z);pv.localToWorld(o);return W.worldToLocal(o);};let H=BB.gj;
  if(GJ.ph===0){GJ.wt+=dt;/* tarik tuil kokang, sekejap-sekejap periksa */const c=(t*.62)%1,p=c<.30?c/.30:c<.62?1+.05*Math.sin(c*70):Math.max(0,1-(c-.62)/.12);lc(GJ.tR,.045,.005,.25+.085*p);lc(GJ.tL,-.030,.060,.22);lc(GJ.look,0,.03,.24);
    if(c>.30&&GJ.ck!==1){GJ.ck=1;if(gnIn(1))sfxClunk(.45);}else if(c<.25)GJ.ck=0;
    if(!H&&q&&(GJ.no-=dt)<0){GJ.no=1.5;const v=[2,3].filter(k=>gjFree(k)&&bbIdle(k));if(v.length){const k=RUT.on&&v.includes(RUT.k)?RUT.k:pickQ(v);bbCall('gj',k,'ulur','Passing the extractor down to Otto','help');H=BB.gj;H.h0=0;TH.cq.push({t:.5,k:-1,m:(k===2?'Hans':'Heinz')+': Hold on, Otto. I am coming with the tool.'});}}
    if(!H&&GJ.wt>24){GJ.ph=4;GJ.t=t=0;GJ.by=1;}}
  if(H){const A=krAct(H.k),at=bbAt(H),h=H.H;H.t+=dt;if(!q&&GJ.ph<2||crw(H.k).hurt||crw(H.k).dead||H.t>45){if(GJ.ph===1){GJ.ph=0;GJ.t=t=0;}if(GJ.tl.parent===A.B[6])GJ.tl.visible=false;bbEnd('gj');H=null;}
    else{if(at)H.at+=dt;A.G.updateMatrixWorld(true);W.worldToLocal(A.B[0].localToWorld(_gjA.set(.21,-.03,-.10)));/* pinggang sendiri */
      if(GJ.ph===0){h[0]=_gjA.x;h[1]=_gjA.y;h[2]=_gjA.z;H.L[0]=0;H.L[1]=-.72;H.L[2]=-.20;if(H.at>.7){gjHold(A,6,.078);GJ.tl.visible=true;}if(H.at>1.1){GJ.ph=1;GJ.t=t=0;}}
      else if(GJ.ph===1){const e=kjS(0,1.0,t);h[0]=_gjA.x+(GJM.x+.03-_gjA.x)*e;h[1]=_gjA.y+(GJM.y+.04-_gjA.y)*e+.06*Math.sin(e*Math.PI);h[2]=_gjA.z+(GJM.z+.07-_gjA.z)*e;}
      else{const z0=H.r0===undefined?(H.r0=0):(H.r0+=dt),e=kjS(0,.8,z0);if(GJ.kt>0){GJ.kt-=dt;const g=1.35-GJ.kt;let up=.10;for(const n of[.45,.85])up=Math.min(up,.10*Math.min(1,Math.abs(g-n)/.13));h[0]=.265;h[1]=-.700+up;h[2]=.30;while(GJ.kn<2&&g>[.45,.85][GJ.kn]){GJ.kn++;sfxKnock();}if(GJ.kt<=0){GJ.kt=0;GJ.by=0;gjEnd(1);TH.cq.push({t:.3,k:-1,m:'Otto: There, she is free. The gondola gun is working again.'});gjTest();return;}}
        else{h[0]=.03+.235*e;h[1]=-.52-.165*e;h[2]=.05+.25*e;}H.L[0]=0;H.L[1]=-.95;H.L[2]=.05;}}}
  if(GJ.ph===1){const e=kjS(.15,1.1,t);lc(GJ.tR,-.03+.075,.005,.25);lc(GJ.tL,-.030,.060,.22);_gjB.copy(GJM);_gjB.x-=.02;GJ.tL.lerp(_gjB,e);GJ.look.copy(GJM);if(t>1.55){gjHold(O,4,-.078);GJ.tl.visible=true;GJ.ph=2;GJ.t=t=0;TH.cq.push({t:.1,k:-1,m:'Otto: Got it. Give me a moment.'});}}
  if(GJ.ph===4){const e=kjS(0,.7,t)-kjS(1.1,1.8,t);O.G.updateMatrixWorld(true);W.worldToLocal(O.B[0].localToWorld(_gjB.set(-.20,.06,-.12)));lc(GJ.tR,.045,.005,.25);lc(GJ.tL,-.030,.060,.22);GJ.tL.lerp(_gjB,e);lc(GJ.look,0,.03,.22);if(t>.95){gjHold(O,4,-.078);GJ.tl.visible=true;}if(t>1.8){GJ.ph=2;GJ.t=t=0;}}
  if(GJ.ph===2){const D=GJ.by?11:6.2,j=Math.sin(t*7.5)*(t%2.2<1.4?1:.15);lc(GJ.tL,-.012+.010*j,0.095+.012*j,.21+.014*Math.sin(t*4.1));lc(GJ.tR,.045,.005,.25+.03*Math.max(0,Math.sin(t*2.8)));lc(GJ.look,0,.05,.22);if(j>.9&&GJ.cj!==1){GJ.cj=1;if(gnIn(1))noiseBurst(.04,'bandpass',1500,900,.10);}else if(j<0)GJ.cj=0;if(t>D){GJ.ph=3;GJ.t=t=0;if(gnIn(1))sfxClunk(.6);gjCase(pv);}}
  if(GJ.ph===3){const e=kjS(.1,.8,t)-(H?0:kjS(1.2,1.7,t)),c=kjS(.9,1.15,t)-kjS(1.25,1.36,t);O.G.updateMatrixWorld(true);W.worldToLocal(O.B[0].localToWorld(_gjB.set(-.20,.06,-.12)));lc(GJ.tL,-.012,.095,.21);GJ.tL.lerp(_gjB,Math.max(0,e));lc(GJ.tR,.045,.005,.25+.12*c);lc(GJ.look,0,.03,.25);if(t>.85)GJ.tl.visible=false;if(c>.95&&GJ.ck!==2){GJ.ck=2;if(gnIn(1))sfxClunk(.7);}
    if(t>1.45&&!(GJ.kt>0)){if(H&&bbAt(H)){GJ.kt=1.35;GJ.kn=0;}else{const by=GJ.by;gjEnd(1);TH.cq.push({t:.2,k:-1,m:by?'Otto: I dug it out with my knife. The gun is clear.':'Otto: There, she is free. The gondola gun is working again.'});gjTest();return;}}}
  const e=Math.min(1,dt*7);GJ.R.lerp(GJ.tR,e);GJ.L.lerp(GJ.tL,e);}
/* kelongsong yang tersangkut terpelanting keluar */
function gjCase(pv){if(!GN.c)return;const q=GN.p[GN.n++%GNN];_gjA.set(.04,.05,.06);pv.localToWorld(_gjA);ACT[0].W.worldToLocal(_gjA);q.p.copy(_gjA);q.v.set(.8,1.1,.2);q.w.set(rnd(-14,14),rnd(-14,14),rnd(-14,14));q.r.set(1,2,0);q.k=1;q.o=0;q.b=0;q.f=-1.27;q.on=true;}
/* cuba tembak beberapa butir ke arah kosong */
function gjTest(){if(TH.near||rutBomb())return;const s=WS.k[1]=WS.k[1]||{on:false,t:0};s.on=true;s.t=Math.max(s.t||0,12);WS.q.push({k:1,t:mt+1.6,n:rnd(5,8)|0,x:0,say:false});}
function gjArms(R){if(!DE||R.k!==1||GJ.w<=.01||!GJ.on)return;const w=kjS(0,1,GJ.w)*(R.w>.9?1:0);if(w<=0)return;if(GJ.t<.05&&GJ.ph===0){GJ.R.copy(GJ.tR);GJ.L.copy(GJ.tL);}R.G.updateMatrixWorld(true);const o=R.wr,st=R.st,g=R.gun;R.wr=.060;krArm(R,1,GJ.R,w);krArm(R,0,GJ.L,w);GJ.fr=[...R.far];R.wr=o;
  /* mata alat sentiasa menghala ke dalam kebuk peluru, bukan ke udara */
  const T=GJ.tl,pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[1];if(T&&T.visible&&T.parent===R.B[4]&&pv&&GJ.ph!==1){R.B[4].updateWorldMatrix(true,false);_gjA.set(0,.035,.035);pv.localToWorld(_gjA);R.B[4].worldToLocal(_gjA).sub(T.position).normalize();_gjq.setFromUnitVectors(_gjB.set(0,-1,0),_gjA);T.quaternion.slerp(_gjq,GJ.ph===2?kjS(0,.6,GJ.t):1);}}
const _gjq=new THREE.Quaternion();
