/* ================= GERAK SEMULA JADI =================
   Untuk orang di hutan (A.nat). Kaki dipacak pada tanah sebenar dan kekal di situ sampai diangkat; pinggul, bahu, lengan dan kepala mengikut kaki,
   bukan gelombang sinus. Berhenti = habiskan langkah, tukar berat badan, buat benda kecil. nk = awalan. */
const _nkA=new THREE.Vector3(),_nkB=new THREE.Vector3(),_nkC=new THREE.Vector3(),_nkM=new THREE.Matrix4(),_nkM2=new THREE.Matrix4(),_nkQ=new THREE.Quaternion(),_nkR=new THREE.Quaternion(),_nkS=new THREE.Quaternion(),_nkE=new THREE.Euler(0,0,0,'YXZ'),_nkD=new THREE.Vector3(),_nkT=new THREE.Quaternion(),_nkU=new THREE.Quaternion(),NKX=new THREE.Vector3(1,0,0),NKZ=new THREE.Vector3(0,0,1);
const nkFr=x=>x-Math.floor(x),nkEz=t=>t*t*(3-2*t);
/* pegas: [nilai, laju], menuju sasaran g dengan frekuensi w dan redaman z */
function nkSp(o,g,w,z,dt){const n=dt>.02?2:1,h=dt/n;for(let i=0;i<n;i++){o[1]+=(w*w*(g-o[0])-2*z*w*o[1])*h;o[0]+=o[1]*h;}return o[0];}
const nkGh=(A,x,z)=>A.fy!==undefined||!RM.P?A.p.y:RM.P.h(x,z);
function nkInit(A){const r=Math.sin(A.id*91.7)*.5+.5,r2=Math.sin(A.id*47.3+1)*.5+.5;A.nk={w:0,ph:r,px:A.p.x,pz:A.p.z,vx:0,vz:0,sp:0,ry:A.ry,rr:0,f:[0,1].map(i=>({x:0,y:0,z:0,yw:0,t:-1,p:0,x0:0,z0:0,y0:0,w0:0,u:0,sl:0})),py:[0,0],sx:[0,0],yw:[0,0],rl:[0,0],ln:[0,0],lr:[0,0],cy:[0,0],aL:[0,0],aR:[0,0],hd:[0,0],af:0,al:0,wt:r<.5?-1:1,wn:2+r*5,o:new THREE.Vector3(),cyw:0,
  /* setiap orang ada cara jalan sendiri */
  c:{st:.92+.16*r,arm:.72+.56*r2,wd:.85+.4*r,roll:.7+.7*r2,toe:.06+.13*r,ln:(r2-.5)*.07,hd:(r-.5)*.10}};nkHome(A,1);}
function nkHome(A,f){const N=A.nk,c=Math.cos(A.ry),s=Math.sin(A.ry);for(const i of[0,1]){const q=N.f[i],k=(i?1:-1)*.105*A.S;q.x=A.p.x+c*k;q.z=A.p.z-s*k;q.y=nkGh(A,q.x,q.z);q.yw=A.ry-(i?1:-1)*N.c.toe;q.t=-1;q.p=0;q.u=0;q.dy=0;}}
/* satu bingkai. q = pose semasa (A.q) sudah dikira; dipanggil sebelum tangan */
function nkStep(A,dt){const N=A.nk||(nkInit(A),A.nk),S=A.S,q=A.q,B=A.B,run0=A.po;let dx=A.p.x-N.px,dz=A.p.z-N.pz;const jump=dx*dx+dz*dz>.5;N.px=A.p.x;N.pz=A.p.z;if(jump||dt<=0){nkHome(A);dx=dz=0;N.vx=N.vz=0;}
  const okp=(run0==='stand'||run0==='sneak'||run0==='bend'||run0==='meja')&&!(A.pit>.12);N.w=clamp(N.w+(okp?dt*4.5:-dt*6),0,1);if(N.w<=0||!A.G.visible){if(N.w<=0||jump)nkHome(A);N.sp=0;return;}
  const k0=Math.min(1,dt*14),ovx=N.vx,ovz=N.vz;if(dt>0){N.vx+=(dx/dt-N.vx)*k0;N.vz+=(dz/dt-N.vz)*k0;}const sp=N.sp=Math.hypot(N.vx,N.vz),c=Math.cos(A.ry),s=Math.sin(A.ry),fx=-s,fz=-c,ux=sp>.05?N.vx/sp:fx,uz=sp>.05?N.vz/sp:fz;
  const rn=clamp((sp-2.35)/.9,0,1),lo=clamp((.93-q.y)/.33,0,1),C=N.c,mov=sp>.16;
  if(dt>0){const ax=(N.vx-ovx)/dt,az=(N.vz-ovz)/dt,k=Math.min(1,dt*9);N.af+=(clamp(ax*fx+az*fz,-6,6)-N.af)*k;N.al+=(clamp(ax*c-az*s,-6,6)-N.al)*k;N.rr+=(clamp(angD(A.ry,N.ry)/dt,-5,5)-N.rr)*k;}N.ry=A.ry;
  /* langkah: panjang ikut laju, macam orang sebenar */
  const Ls=(sp<2.2?.66+.53*sp:1.826+.42*(sp-2.2))*C.st*(1-.30*lo)*S,duty=.62-.26*rn,sw=1-duty,T=Ls/Math.max(sp,.2),hw=(mov?.082-.03*rn+.03*lo:.108)*C.wd*S;
  if(mov&&!N.mv){/* mula berjalan: kaki yang di belakang melangkah dahulu */const b=i=>(N.f[i].x-A.p.x)*ux+(N.f[i].z-A.p.z)*uz;N.ph=b(0)<=b(1)?0:.5;}N.mv=mov;if(mov)N.ph+=dt/T;
  for(const i of[0,1]){const F=N.f[i],sd=i?1:-1,hx=A.p.x+c*sd*hw,hz=A.p.z-s*sd*hw;
    if(mov){const p=nkFr(N.ph+i*.5);if(p<sw){if(F.t<0){F.t=0;F.x0=F.x;F.z0=F.z;F.y0=F.y;F.w0=F.yw;F.p0=F.p;}const t=F.t=p/sw,e=t-Math.sin(6.2832*t)*.115,tl=(sw-p)*T,r=duty*T*.5*(1-.10*rn),X=hx+N.vx*(tl+r),Z=hz+N.vz*(tl+r);F.x=F.x0+(X-F.x0)*e;F.z=F.z0+(Z-F.z0)*e;const g=nkGh(A,X,Z),gm=nkGh(A,F.x,F.z);F.y=Math.max(gm,F.y0+(g-F.y0)*e)+Math.sin(Math.PI*Math.pow(t,.8))*(.045+.03*Math.min(1,sp/2)+.13*rn+.03*lo)*S;F.yw=F.w0+angD(A.ry-sd*C.toe*(1-.6*rn),F.w0)*nkEz(t);
        /* hujung kaki ke bawah semasa diangkat, tumit dahulu semasa mendarat */F.p=t<.42?F.p0+(-(.55+.5*rn)-F.p0)*Math.sin(t/.42*1.57):-(.55+.5*rn)+(.55+.5*rn+.26*(1-rn)*(1-lo*.6))*nkEz((t-.42)/.58);F.u=0;}
      else{if(F.t>=0){F.t=-1;F.y=nkGh(A,F.x,F.z);}const u=(p-sw)/duty;F.u=u;/* tapak rata cepat, kemudian tumit terangkat menolak */F.p=u<.16?(1-u/.16)*.24*(1-rn):u>.58?-nkEz((u-.58)/.42)*(.52+.35*rn)*Math.min(1,sp/1.1):0;}}
    else{/* berdiri: betulkan kaki satu demi satu bila badan sudah beralih */const O=N.f[1-i],hx2=A.p.x+c*sd*.108*C.wd*S,hz2=A.p.z-s*sd*.108*C.wd*S,wy=A.ry-sd*C.toe,d=Math.hypot(F.x-hx2,F.z-hz2),a=Math.abs(angD(wy,F.yw));if(F.t<0){F.p+=(0-F.p)*Math.min(1,dt*10);if(O.t<0&&(d>.085||a>.42||F.y-nkGh(A,F.x,F.z)>.02)&&(d+a*.3>=Math.hypot(O.x-(A.p.x-c*sd*.108*C.wd*S),O.z-(A.p.z+s*sd*.108*C.wd*S)))){F.t=0;F.x0=F.x;F.z0=F.z;F.y0=F.y;F.w0=F.yw;F.p0=F.p;F.id=1;}}
      if(F.t>=0){if(!F.id){F.id=1;F.x0=F.x;F.z0=F.z;F.y0=F.y;F.w0=F.yw;F.p0=F.p;F.t=0;}F.t+=dt/(.30+.25*Math.min(.6,d));const t=Math.min(1,F.t),e=nkEz(t);F.x=F.x0+(hx2-F.x0)*e;F.z=F.z0+(hz2-F.z0)*e;const g=nkGh(A,hx2,hz2);F.y=F.y0+(g-F.y0)*e+Math.sin(Math.PI*t)*(.03+.12*Math.min(.4,d))*S;F.yw=F.w0+angD(wy,F.w0)*e;F.p=F.p0*(1-e)-.35*Math.sin(Math.PI*Math.min(1,t*1.3))*(1-t);if(t>=1){F.t=-1;F.id=0;F.p=0;F.y=g;}}}
    if(mov)F.id=0;}
  /* berat badan: di atas kaki yang memijak; semasa berdiri beralih perlahan */
  const L=N.f[0],R=N.f[1],lp=L.t>=0,rp=R.t>=0;let ws;if(mov)ws=lp&&!rp?1:rp&&!lp?-1:(R.u<L.u?1:-1)*Math.min(1,.4);else{N.wn-=dt;if(N.wn<=0){N.wn=3.5+Math.random()*9;N.wt=-N.wt;if(Math.random()<.25)N.wt*=.3;else N.wt=Math.sign(N.wt);}ws=lp?1:rp?-1:N.wt;}
  const mk=Math.min(1,sp/1.2),sx=nkSp(N.sx,ws*(mov?.026*(1-.5*rn)*C.roll:.042*(1-lo)),mov?11:3.2,.9,dt),fwd=i=>((N.f[i].x-A.p.x)*fx+(N.f[i].z-A.p.z)*fz),dF=clamp((fwd(1)-fwd(0))/Math.max(.35,Ls*.62),-1.2,1.2);
  const yw=nkSp(N.yw,(mov?dF*(.10+.05*rn):0),13,.85,dt),rl=nkSp(N.rl,mov?-ws*.045*C.roll*mk*(1-.4*rn):ws*.060*(1-lo),mov?12:3.4,.85,dt);
  const ln=nkSp(N.ln,clamp(N.af*.040,-.14,.20)+.030*mk+.10*rn+C.ln*(1-rn)+(A.slp||0),7.5,.62,dt),lr=nkSp(N.lr,clamp(-N.al*.028-N.rr*sp*.022,-.20,.20),7,.6,dt),cy=nkSp(N.cy,(mov?-dF*(.15+.08*rn)*C.arm:0)+clamp(N.rr*.055,-.22,.22),9,.55,dt);
  /* tinggi pinggul: ikut pose, tetapi tidak lebih tinggi daripada yang kaki boleh capai. Itulah punca badan naik turun */
  const ah=NKAH*S,gy=Math.min(L.y-(lp?.04:0),R.y-(rp?.04:0)),br=Math.sin(ORG.T*(1.35+.9*(A.pt||0))+A.id);let H=q.y*S-(mov?.012+.022*rn:.004)*S+(A.lift||0)*0,Y=A.p.y*.5+gy*.5+H;
  const px=A.p.x+c*sx,pz=A.p.z-s*sx;const mx=.795*S;for(const i of[0,1]){const F=N.f[i],sd=i?1:-1,jx=px+c*sd*NKHX*S,jz=pz-s*sd*NKHX*S;if(F.t>=0&&mov&&F.t<.8)continue;const pt=F.p<0?-F.p:0,ay=F.y+ah+Math.sin(pt)*.155*S,ex=F.x-Math.sin(F.yw)*.155*S*(1-Math.cos(pt)),ez=F.z-Math.cos(F.yw)*.155*S*(1-Math.cos(pt)),d2=(ex-jx)**2+(ez-jz)**2;if(d2<mx*mx)Y=Math.min(Y,ay+Math.sqrt(mx*mx-d2)+NKHY*S);else Y=Math.min(Y,ay+.30*S);}
  if(rn>.05)Y+=rn*.035*S*Math.abs(Math.sin((nkFr(N.ph*2)-.1)*Math.PI));if(jump||N.py[2]===undefined){N.py=[Y,0,1];}const y=nkSp(N.py,Y,mov?26:15,1,dt);
  /* ---- pasang pada tulang ---- */
  const w=nkEz(N.w),G=A.G,Gy=G.position.y;G.position.x+=(px-G.position.x)*w;G.position.z+=(pz-G.position.z)*w;G.position.y=Gy+(y-.93*S-Gy)*w;const bl=(b,X,Yy,Z)=>{const r=B[b].rotation;r.set(r.x+(X-r.x)*w,r.y+(Yy-r.y)*w,r.z+(Z-r.z)*w);};
  const tl=q.ln+ln+(A.le||0)*.8;bl(0,-(q.ln*.22)*lo-.02*rn,yw+(A.tw?-A.tw*.4:0),rl);bl(1,-tl+(q.ln*.22)*lo+br*.013,cy-yw+(A.tw||0),-rl*1.45+lr);
  const hx=B[2].rotation;B[2].rotation.set(hx.x+(ln*.85+Math.abs(rn)*.05)*w,hx.y-(cy*.9)*w,hx.z+(rl*.5-lr*.7+C.hd*.4)*w);
  /* lengan berayun lawan kaki, lambat sedikit, siku ikut lentur */
  const am=(mov?(.30*mk+.34*rn)*C.arm:0)*(1-.45*lo),aL=nkSp(N.aL,dF*am,9.5,.55,dt),aR=nkSp(N.aR,-dF*am,9.5,.55,dt),e0=.17+.10*mk+1.12*rn+.25*lo;bl(3,(q.sl*(1-.6*mk*(1-lo)))+aL+br*.012+.1*rn,-.10-.18*rn,-q.sz+.02+Math.abs(lr)*.5);bl(5,(q.sr*(1-.6*mk*(1-lo)))+aR+br*.012+.1*rn,.10+.18*rn,q.sz-.02-Math.abs(lr)*.5);bl(4,Math.max(q.el*.55,e0)+Math.max(-.12,aL*.75),0,0);bl(6,Math.max(q.er*.55,e0)+Math.max(-.12,aR*.75),0,0);
  /* kaki: dua tulang ke buku lali */
  B[0].updateWorldMatrix(true,false);_nkM.copy(B[0].matrixWorld).invert();const fr=A.dc>900;for(const i of[0,1]){const F=N.f[i],b=i?9:7,pt=F.p,up=pt<0?Math.sin(-pt)*.155*S:0,bk=pt<0?(1-Math.cos(pt))*.155*S:0;_nkC.set(F.x-Math.sin(F.yw)*bk,F.y+ah+up*(F.t>=0?.35:1),F.z-Math.cos(F.yw)*bk);_nkB.set(0,0,0);const K=B[b+1];if(w<1){_nkT.copy(B[b].quaternion);_nkU.copy(K.quaternion);}
    /* dua pusingan: tulang rehat tidak betul-betul lurus, jadi baki dibetulkan sekali */
    for(let n=0;n<(fr?1:2);n++){_nkA.copy(_nkC).add(_nkB).applyMatrix4(_nkM).sub(B[b].position);const L1=NKL1,L2=NKL2,D=clamp(_nkA.length(),.16,(L1+L2)*.9992);_nkA.normalize();const kn=Math.PI-Math.acos(clamp((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1)),dl=Math.atan2(L2*Math.sin(kn),L1+L2*Math.cos(kn)),p=Math.asin(clamp(-_nkA.z,-1,1)),r=Math.atan2(_nkA.x,-_nkA.y),ty=clamp(angD(F.yw,A.ry+yw*w),-.7,.7);
      B[b].quaternion.setFromAxisAngle(NKZ,r).multiply(_nkS.setFromAxisAngle(NKX,p)).multiply(_nkS.setFromAxisAngle(UP0,ty*.8+(i?-1:1)*.03)).multiply(_nkS.setFromAxisAngle(NKX,dl));K.quaternion.setFromAxisAngle(NKX,-kn);
      if(!n&&!fr){const f=B[i?12:11];B[b].updateWorldMatrix(false,false);K.updateWorldMatrix(false,false);f.updateWorldMatrix(false,false);_nkD.setFromMatrixPosition(f.matrixWorld);_nkB.copy(_nkC).sub(_nkD);if(_nkB.lengthSq()>.012)_nkB.set(0,0,0);}}
    if(w<1){_nkR.copy(B[b].quaternion);B[b].quaternion.copy(_nkT).slerp(_nkR,w);_nkR.copy(K.quaternion);K.quaternion.copy(_nkU).slerp(_nkR,w);}
    /* tapak: rata pada cerun, atau tumit/hujung kaki */
    const l=.12*S,sx2=Math.sin(F.yw),cz=Math.cos(F.yw),gp=F.t>=0?F.gp||0:A.fy!==undefined?0:Math.atan2(nkGh(A,F.x-sx2*l,F.z-cz*l)-nkGh(A,F.x+sx2*l*.6,F.z+cz*l*.6),l*1.6);F.gp=F.t>=0?(F.gp||0)*(1-Math.min(1,dt*6)):gp;B[b].updateWorldMatrix(false,false);K.updateWorldMatrix(false,false);_nkS.setFromRotationMatrix(_nkM2.extractRotation(K.matrixWorld)).invert();_nkR.setFromEuler(_nkE.set(pt+F.gp,F.yw,0,'YXZ'));_nkS.multiply(_nkR);const f=B[i?12:11];f.quaternion.slerp(_nkS,w);}
  /* barang di tangan mengikut badan, bukan titik mati di udara */
  N.cyw=cy*w;N.o.set(px-A.p.x,(y-(A.p.y+q.y*S))*.8,pz-A.p.z).multiplyScalar(w);N.o.x+=fx*ln*.42*S*w;N.o.z+=fz*ln*.42*S*w;}
/* titik badan → titik selepas badan bergerak */
function nkOff(A,v){const N=A.nk;if(!N||N.w<=0)return v;const c=Math.cos(N.cyw),s=Math.sin(N.cyw),x=v.x-A.p.x,z=v.z-A.p.z;v.x=A.p.x+x*c+z*s+N.o.x;v.z=A.p.z-x*s+z*c+N.o.z;v.y+=N.o.y;return v;}
const NKL1=Math.abs(KRB[8][1]-KRB[7][1]),NKL2=Math.abs(KRB[11][1]-KRB[8][1]),NKHX=Math.abs(KRB[9][0]),NKHY=KRB[0][1]-KRB[7][1],NKAH=KRB[11][1]+(.93-KRB[0][1]);
/* ---- benda kecil yang orang buat bila berdiri ---- */
const NKF=[['leher',2.6],['peluh',2.0],['pinggang',5],['nyamuk',1.1],['tali',2.4],['regang',3.2],['jam',2.4]];
function nkFid(A,dt,rate){const N=A.nk;if(!N)return false;if(N.fk){const f=N.fk;f.t+=dt;const u=f.t/f.d,e=nkEz(clamp(Math.min(u*5,(1-u)*5),0,1));if(u>=1||N.sp>.3){N.fk=null;rmHands(A);A.nod=0;A.tw=0;return false;}const a=A._a||(A._a=new THREE.Vector3()),b=A._b||(A._b=new THREE.Vector3()),k=Math.sin(f.t*9),H=A.q.y-.93;
    if(e<.15&&u>.5){rmHands(A);}else switch(f.k){case'leher':orLoc(A,.06+.015*k,1.50+H+.02*k,-.04,a);A.hR=a;A.hL=null;A.nod=-.16*e;break;case'peluh':orLoc(A,.10-.18*clamp((u-.2)*1.8,0,1),1.60+H,.13,a);A.hR=a;A.hL=null;A.nod=-.10*e;break;case'pinggang':A.hR=orLoc(A,.20,.98+H,.02,a);A.hL=orLoc(A,-.20,.98+H,.02,b);break;case'nyamuk':if(u<.35){A.hR=orLoc(A,.25,1.25+H,.30,a);}else A.hR=orLoc(A,-.20,1.28+H,.10,a);A.hL=null;if(!f.s&&u>.42){f.s=1;const d=RM.me?Math.hypot(A.p.x-RM.me.p.x,A.p.z-RM.me.p.z):0;if(d<14)noiseBurst(.03,'bandpass',2100,1200,.10/(1+d*.4));}break;case'tali':A.hR=orLoc(A,.09,1.02+H+.01*k,.15,a);A.hL=orLoc(A,-.09,1.02+H-.01*k,.15,b);A.nod=-.42*e;break;case'regang':A.hR=orLoc(A,.30-.10*e,1.05+H+.88*e,.06,a);A.hL=orLoc(A,-.30+.10*e,1.05+H+.88*e,.06,b);A.nod=.16*e;break;case'jam':A.hL=orLoc(A,-.04,1.18+H,.26,b);A.hR=null;A.nod=-.36*e;break;}return true;}
  if(N.sp<.1&&N.w>.95){N.fn=(N.fn===undefined?rnd(2,7):N.fn)-dt*(rate||1);if(N.fn<0){N.fn=rnd(4,13);const f=NKF[Math.random()*NKF.length|0];N.fk={k:f[0],t:0,d:f[1]*rnd(.85,1.25)};}}return false;}
/* ---- mata manusia: pandang sekejap-sekejap, tidak menyapu macam kipas. Kembalikan titik untuk A.lk ---- */
function nkLook(A,dt,o){const N=A.nk;if(!N)return;o=o||{};let G=N.gz;if(!G)G=N.gz={t:0,a:0,p:0,v:new THREE.Vector3()};G.t-=dt;if(G.t<=0){const r=Math.random();G.t=o.idle?rnd(.7,3.4):rnd(.5,2.0);if(o.base!==undefined&&r<.45)G.a=angD(o.base,A.ry)+rnd(-.25,.25);else if(N.sp>.25)G.a=r<.62?rnd(-.18,.18):rnd(-.95,.95);else G.a=r<.3?rnd(-.15,.15):rnd(-1.05,1.05);G.p=N.sp>.25&&r<.5?rnd(-.42,-.16):rnd(-.12,.10);if(o.wide)G.a*=1.25;}const a=A.ry+G.a;G.v.set(A.p.x-Math.sin(a)*6,A.p.y+1.5*A.S+Math.tan(G.p)*6,A.p.z-Math.cos(a)*6);A.lk=G.v;}
