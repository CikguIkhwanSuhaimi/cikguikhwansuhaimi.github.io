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
function pjArms(R,w){R.iR=R.iL=0;R.G.updateMatrixWorld(true);const o=R.wr,st=R.st;R.wr=.060;R.st=null;for(const sd of[0,1])krArm(R,sd,_pjU[sd],w);R.wr=o;R.st=st;}

/* ================= OTTO: turun ke gondola =================
   PJ.cu 0 (berdiri di tepi lantai belakang) .. 1 (meniarap di senapang). Dia berpusing, melutut, merangkak undur di atas papan, turunkan kaki satu demi satu ke dalam bukaan, kemudian gelongsor ke atas perut. */
const PJF=-.738;
/* u, pinggul y z, condong, pandang, rangkak, buku lali kiri y z x, kanan y z x, tangan y z x, berat tangan */
const OTK=[[0,.075,.70,.05,-.35,0,-.625,.70,.10,-.625,.70,.10,-.40,1.02,.24,0],[.10,-.21,.66,.62,-.75,0,-.625,.72,.12,-.65,.38,.20,-.70,1.06,.24,.9],[.20,-.345,.50,1.16,-.55,.35,-.675,.18,.25,-.675,.16,.25,-.71,.95,.25,1],[.27,-.345,.38,1.22,-.45,1,-.675,.04,.26,-.675,.04,.26,-.71,.82,.26,1],[.54,-.345,-.06,1.22,-.45,1,-.675,-.40,.26,-.675,-.40,.26,-.71,.38,.26,1],[.63,-.33,-.19,1.12,-.85,.15,-.93,-.48,.11,-.675,-.53,.25,-.71,.28,.25,1],[.73,-.56,-.32,.95,-.75,0,-1.12,-.66,.10,-1.07,-.70,.11,-.71,.16,.25,1],[.84,-.85,-.58,1.0,-.45,0,-1.10,-1.18,.10,-1.10,-1.16,.10,-.735,.02,.185,1],[.92,-.98,-.80,1.03,-.35,0,-1.045,-1.46,.09,-1.045,-1.45,.09,-.77,-.10,.17,.95],[1,-1.03,-.89,1.03,-.30,0,-1.03,-1.57,.09,-1.03,-1.57,.09,-.85,-.16,.18,0]];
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
function pjLook(R){if(!DE||R.a.k!==1||PJ.cu<=0||PJ.cu>=.93)return null;return[Math.PI,pjKey(OTK,PJ.cu,_pjO)[3]];}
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
function pjWalt(R){if(DE||R.k!==4)return 0;const z=R.p.z;let w=pjWz(z);if(w<=0)return 0;const c=Math.cos(R.by);w*=kjS(.25,.80,Math.abs(c));if(w<=0)return 0;const d=c<0?1:-1;pjCrawl(R,z-d*.12,d,pjFl,.225,.235,1.24,w);return w;}
/* Walt duduk di waist semasa takeoff dan landing, dan boleh keluar bila sudah rendah dan tenang */
const waOut=()=>!DE&&saHome()&&saLow()&&saCalm()&&thL(4)<=1&&!thKn(4)&&state==='play';
const pjVm=(R,a)=>!DE&&a.k===4?(R.p.z>6.7&&R.p.z<9.3?(TH.near||R.gun&&!R.hw?.95:.52):TH.near?1.5:.85):0;

/* duduk atas tumit: tulang kering dan kaki terletak di atas lantai sebenar, bukan di bawah papan */
function pjHeel(R,S){const st=R.st;if(!st||st.fl===undefined||R.w<.02)return;const e=kjS(0,.6,R.w),y=st.ly!==undefined?st.ly:R.G.rotation.y,fx=-Math.sin(y),fz=-Math.cos(y);
  for(const sd of[0,1]){_pjH.copy(R.B[0].position).multiplyScalar(S).applyQuaternion(R.G.quaternion).add(R.G.position);const s=(sd?1:-1)*.125,hi=_pjH.y-st.fl,b=clamp(hi-.17,0,.30)*.9-.02;const d=st.d||0;_pjK.set(_pjH.x-fz*s-fx*b+d,st.fl+.058,_pjH.z+fx*s-fz*b);_pjF.set(fx,-.25-hi,fz);pjLeg(R,sd,_pjK,_pjF,e,-1.05);}}
function pjPose(R,dt,S){pjHeel(R,S);if(DE&&R.k===1){pjStrad(R,S);return pjOtto(R,S);}return pjWalt(R);}
function pjAfter(R,w){if(PJ.hw>.01)pjArms(R,PJ.hw);}

/* ---- perabot ekor: pelapik lutut dan sadel dialihkan ke bawah badannya; sadel turun bila dia lalu ---- */
function pjBuild(){const g=INT.g,p=g.attributes.position.array;
  const mv=(b,f)=>{for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1],z=p[i+2]*BZ;if(x>=b[0]&&x<=b[1]&&y>=b[2]&&y<=b[3]&&z>=b[4]&&z<=b[5]){const q=f(x,y,z);p[i]=q[0];p[i+1]=q[1];p[i+2]=q[2]/BZ;}}};
  /* penutup roda ekor direndahkan supaya perut lepas */
  mv([-.075,.075,-.41,-.13,8.31,8.59],(x,y,z)=>[x,-.40+(y+.40)*.30,z]);mv([-.135,.135,-.51,-.255,8.04,8.86],(x,y,z)=>[x,-.50+(y+.50)*.72,z]);
  const s=potong([[[-.14,.14,-.41,.07,9.68,9.92],[0,0,0]],[[-.23,.23,-.40,-.08,9.86,10.18],[0,0,0]]],[9.6,10.25]);PJ.sm=s.mt;PJ.nn=s.R.map(q=>q.userData.n);
  g.attributes.position.needsUpdate=true;
  const Lm=(c,o)=>new THREE.MeshPhongMaterial(Object.assign({color:c,shininess:10,specular:0x1c1c18},o)),M=(q,m,x,y,z,r)=>{const e=new THREE.Mesh(q,m);e.position.set(x,y,z);r.add(e);return e;},T=PJ.tl=new THREE.Group(),lt=Lm(0x3b3a30),ln=Lm(0x4a3a28),st=Lm(0x565c4c,{shininess:24});
  for(const x of[-.115,.115]){M(new THREE.BoxGeometry(.135,.050,.20),ln,x,-.180,10.27,T);M(new THREE.BoxGeometry(.145,.014,.21),st,x,-.211,10.27,T);for(const z of[10.20,10.34])M(new THREE.CylinderGeometry(.010,.010,.17,8),st,x,-.295,z,T);}
  const D=PJ.sd=new THREE.Group();M(new THREE.CylinderGeometry(.115,.105,.040,24),ln,0,0,0,D).scale.z=.80;M(new THREE.CylinderGeometry(.108,.108,.012,24),st,0,-.026,0,D).scale.z=.80;D.position.set(0,.115,10.165);T.add(D);PJ.po=M(new THREE.CylinderGeometry(.017,.017,1,10),st,0,0,10.165,T);M(new THREE.CylinderGeometry(.026,.026,.10,12),st,0,-.335,10.165,T);
  /* sekatan di atas roda ekor: dahulu kelihatan kulit luar sirip */
  const b=M(new THREE.PlaneGeometry(.80,.60),Lm(0x24271c,{side:THREE.DoubleSide}),0,.79,7.735,T);for(const x of[-.22,0,.22])M(new THREE.BoxGeometry(.030,.60,.030),Lm(0x31352a),x,.79,7.755,T);
  ACT[0].W.add(T);}
function pjStep(dt){if(!INT.g||!KRON.v||!ACT.length)return;if(DE&&!PJ.ok){PJ.ok=true;/* alas dada gondola dikempiskan di bawah berat badan */const q=INT.g.attributes.position,p=q.array;for(let i=0;i<p.length;i+=3){const z=p[i+2]*BZ;if(Math.abs(p[i])<.18&&p[i+1]>-1.19&&p[i+1]<-1.10&&z>-.50&&z<-.29)p[i+1]=-1.20+(p[i+1]+1.20)*.30;}q.needsUpdate=true;}if(!DE){if(!PJ.ok){PJ.ok=true;pjBuild();}
    const R=hdBrain(4),A=krAct(4),v=!!(P.m.userData.intM&&P.m.userData.intM.visible);PJ.tl.visible=v;const u=A.st===KRST[4].gun&&A.w>.97&&!R.mv?1:R.s>1.2&&0?1:0;PJ.seat+=clamp(u-PJ.seat,-dt*4.5,dt*1.6);const e=kjS(0,1,PJ.seat),y=-.265+.385*e+(A.cr4||0)*e;PJ.sd.position.y=y;PJ.po.scale.y=Math.max(.02,y+.36);PJ.po.position.y=(y-.36)/2;
    ryStep(dt);bbStep(dt);}
  if(state==='play'&&NET.role!=='client'){if(PJ.sp!==state){PJ.sp=state;PJ.said={};}const sy=(id,m,d)=>{if(!PJ.said[id]){PJ.said[id]=1;TH.cq.push({t:d||.1,k:-1,m});}};
    if(DE){if(PJ.cu>.02&&PJ.cu<.2&&(PJ.lc||0)<PJ.cu&&!TH.near)sy('in','Otto: Going down into the gondola. Mind your boots, boys.');if(PJ.cu>=1&&(PJ.lc||0)<1&&!TH.near)sy('ok','Otto: I am on my belly. Looking aft and down.');if(PJ.cu<.98&&(PJ.lc||0)>=.98&&!TH.near&&!R_gun(1))sy('up','Otto: Coming up. Somebody move his feet.');PJ.lc=PJ.cu;}
    else{const R=hdBrain(4),z=R.p.z;if(z>5.6&&z<6.6&&R.to<.5&&!TH.near)sy('in','Walt: Crawling back to the tail. See you boys at home.');if(z>10.05&&(PJ.lz||0)<=10.05&&PJ.said.in&&!TH.near)sy('ok','Walt: Tail position. Guns are up.');if(z<9.3&&(PJ.lz||0)>=9.3&&R.to>4&&!TH.near)sy('up','Walt: Coming out of the tail. It is colder than I remembered.');PJ.lz=z;}}else PJ.sp=state;}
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
const bbFree=k=>kbFree(k)&&!(RUT.tk&&RUT.k===k)&&!(BB.hp&&BB.hp.k===k)&&!(BB.cr&&BB.cr.k===k)&&krAct(k)&&!hdBrain(k).gun;
/* minum dan main kad tidak diganggu; kerja rehat lain boleh ditinggalkan sekejap */
const bbIdle=k=>{const D=DK.T[k];return!D||!['kopi','kad','roti'].includes(D.g);};
const bbQuiet=()=>state==='play'&&!TH.near&&!rutNear()&&!rutBomb()&&NET.role!=='client';
const bbTask=k=>BB.hp&&BB.hp.k===k?BB.hp.T:BB.cr&&BB.cr.k===k?BB.cr.T:null;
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
  if(BB.jam){BB.jt+=dt;if(!BB.cr){BB.jt=Math.min(BB.jt,0);if(q&&!BB.hp&&(BB.no-=dt)<0){const v=[7,2,3].filter(k=>bbFree(k)&&bbIdle(k)&&(k!==7||krFree(krAct(7),'engkol')))[0];if(v===7){bbCall('cr',7,'engkol','Cranking the ball turret by hand','engkol');TH.cq.push({t:.6,k:-1,m:'Dan: No power down there. I will crank you around by hand.'});}else BB.no=3;}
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
