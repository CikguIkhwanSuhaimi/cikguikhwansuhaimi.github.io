/* ---------- KRU YANG BERGERAK: radio, jurutera dan pengebom kapal sendiri buat rutin walaupun tiada siapa tengok melalui mata mereka ----------
   Satu badan bertulang (13 tulang) boleh berjalan, duduk, meniarap, membongkok ikut tinggi lorong. Otak sama dengan pandangan kru (rutThink). */
const ACT=[];
/* stesen badan ikut hentian: p = tapak kerusi/lantai (m), ry, pose, s = skala */
const KRST=DE?{0:{seat:{p:[0,.04,-2.70],ry:Math.PI,po:'sit',s:.88}},1:{gon:{p:[0,-1.19,-.55],ry:Math.PI,po:'lie',s:.86}},5:{sight:{p:[.174,-.475,-7.50],ry:0,po:'lie',s:.84}}}
 :{7:{desk:{p:[-.14,-.88,-1.3],ry:Math.PI/2,po:'desk',s:.9},win:{p:[0,-.86,-.72],ry:Math.PI,po:'gun',s:.9}},0:{tur:{p:[0,-.20,-6.02],ry:0,po:'gun',s:.95,hs:1}},5:{seat:{p:[0,-.78,-9.55],ry:0,po:'sit',s:.82},sight:{p:[0,-.78,-9.55],ry:0,po:'sight',s:.82}}};
const KRSC=DE?{0:.88,1:.86,5:.84}:{7:.9,0:.92,5:.82};
if(!DE)RUTA[1].s.tur=2;
/* tugas di senapang sendiri, dan tugas rehat di tempat biasa */
const KRG=DE?{0:['seat','At his gun',[[[0,1.3,2],4],[[-2,1.2,1],3],[[2,1.2,1],3]]],1:['gon','At his gun',[[[0,-1.6,3],4],[[1,-1.6,2],3]]],5:['sight','At his gun',[[[.1,-.4,-11],4],[[-1,-.4,-11],3]]]}
 :{7:['win','At his gun',[[[0,2,1],4],[[-1.5,1.6,1],3],[[1.5,1.6,1],3]]],0:['tur','At his gun',[[[0,1.3,-12],4],[[-4,1.4,-9],3],[[4,1.4,-9],3]]],5:['seat','At his gun',[[[0,-.4,-13],4],[[-3,-.4,-12],3],[[3,-.4,-12],3]]]};
const KRR=DE?{0:['seat','',[[[0,1.2,1],1],[[-2,1.6,1],1],[[2,1.4,1],1]]],1:['gon','',[[[0,-1.6,2],1],[[.6,-1.6,1],1]]],5:['sight','',[[[.1,-.8,-10],1],[[-.05,-.4,-8.2],1]]]}
 :{7:['desk','',[[[-1,.12,-1.35],1],[[-.55,-.32,-1.24],1],[[-.60,-.32,-1.52],1]]],0:['tur','',[[[0,1.3,-12],1],[[-6,1.6,-7],1],[[6,1.6,-7],1]]],5:['seat','',[[[0,-.5,-12],1],[[-2,-1,-12],1],[[2,-1,-12],1]]]};
const krRest=k=>{const T=KRR[k].slice();T[2]=T[2].map(q=>[q[0],rnd(2,6)]);return T;};
const _krV=new THREE.Vector3(),_krW=new THREE.Vector3();
function krFoe(){let b=null,bd=1500*1500;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const d=f.m.position.lengthSq();if(d<bd){bd=d;b=f.m.position;}}return b;}
/* dua kru tidak boleh berselisih dalam lorong sempit: julat z tidak boleh bertindih */
function krFree(R,st){const L=rutCv(R.a),z0=R.p.z,q=R.a.p[R.a.s[st]][2],a=Math.min(z0,q)-.75,b=Math.max(z0,q)+.75;for(const A of [...ACT,...(RUT.on?[RUT]:[])]){if(A===R||A.a.k===R.a.k)continue;if(RUT.on&&A!==RUT&&A.a.k===RUT.k)continue;const e=A.a.p[0]&&rutCv(A.a),t=e.cv.getPointAt(clamp(e.tot?A.to/e.tot:0,0,1),_krV).z,c=Math.min(A.p.z,t),d=Math.max(A.p.z,t);if(c<b&&d>a)return false;}return true;}
const krAct=k=>ACT.find(A=>A.a.k===k);
const krGS=A=>rutCv(A.a).d[A.a.s[KRG[A.a.k][0]]];
/* gunner tidak menembak selagi dia belum sampai ke senapang */
function krAway(i){if(RUT.on&&i===RUT.k)return !RUT.gun||Math.abs(RUT.s-rutCv(RUT.a).d[RUT.a.s[KRG[i][0]]])>.3;if(!KRON.v)return false;const A=krAct(i);return !!A&&(Math.abs(A.s-krGS(A))>.3||A.w<.6);}
const krS=(i,d)=>{const A=krAct(RUTA[i].k);return A?A.s:d;};
function krBack(){const A=krAct(RUT.k);if(!A)return;A.s=RUT.s;A.v=0;A.yaw=RUT.yaw;A.pit=RUT.pit;A.p.copy(RUT.p);A.w=0;rutNext(A);}
let krG=null;
const KRB=[[0,.93,.02],[0,1.06,.01],[0,1.45,-.005],[-.185,1.35,0],[-.305,1.09,0],[.185,1.35,0],[.305,1.09,0],[-.095,.90,.02],[-.115,.50,0],[.095,.90,.02],[.115,.50,0],[-.12,.105,.03],[.12,.105,.03]],KRPA=[-1,0,1,1,3,1,5,0,7,0,9,8,10];
function krGeo(){const o=CGEO[DALF+'_walk_h'];if(!o||!o.s)return null;const g=new THREE.BufferGeometry(),n=o.p.length/3,I=new Uint8Array(n*4),W=new Float32Array(n*4);
  for(let i=0;i<n;i++){const a=o.s[i*5+3]/255,b=o.s[i*5+4]/255;I.set([o.s[i*5],o.s[i*5+1],o.s[i*5+2],0],i*4);W.set([1-a-b,a,b,0],i*4);}
  g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(o.p,v=>v/8000),3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(o.n,v=>v/127),3));g.setAttribute('color',new THREE.BufferAttribute(Float32Array.from(o.c,v=>v/255),3));
  g.setAttribute('skinIndex',new THREE.BufferAttribute(I,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(W,4));g.setIndex(new THREE.BufferAttribute(o.i,1));return g;}
function krInit(){if(KRON.v||!INT.ok||!cgAt||!P.m.userData.crew)return;krG=krGeo();if(!krG)return;KRON.v=true;
  const W=new THREE.Group();W.scale.z=1/BZ;P.m.userData.crew.add(W);const nm=new THREE.MeshLambertMaterial({map:CGN.tx,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});
  RUTA.forEach((a,i)=>{const t=CGT[a.k%CGT.length],mt=new THREE.MeshLambertMaterial({vertexColors:true,skinning:true});mt.color.setRGB(t[0],t[1],t[2]);
    const m=new THREE.SkinnedMesh(krG,mt),B=KRB.map(()=>new THREE.Bone());KRB.forEach((p,k)=>{const q=KRPA[k];if(q<0){B[k].position.set(...p);m.add(B[k]);}else{B[k].position.set(p[0]-KRB[q][0],p[1]-KRB[q][1],p[2]-KRB[q][2]);B[q].add(B[k]);}B[k].rotation.order='YXZ';});
    m.frustumCulled=false;const G=new THREE.Group();G.rotation.order='YXZ';G.add(m);W.add(G);m.updateMatrixWorld(true);m.bind(new THREE.Skeleton(B),m.matrixWorld);
    {const pg=new THREE.PlaneGeometry(.20,.032,6,1),q=pg.attributes.position,uv=pg.attributes.uv;for(let k=0;k<q.count;k++){const x=q.getX(k);q.setZ(k,-x*x*1.6);uv.setY(k,1-(a.k+.5)/10+(uv.getY(k)-.5)*.092);}const pl=new THREE.Mesh(pg,nm);pl.position.set(0,1.365-1.06-(DE?.02:0),.150+(DE?.012:.010)-.01);pl.rotation.x=-.12;B[1].add(pl);}
    const fl=a.f;   /* tinggi lantai sebenar (m) di setiap titik laluan, diukur dari geometri dalaman */
    const L=rutCv(a),R={a,p:new THREE.Vector3(),k:a.k,s:0,to:0,v:0,h:rnd(0,6),ph:0,lk:0,lt:0,yaw:null,pit:0,w:1,st:null,by:0,rch:0,fl,G,m,B,ps:{},rx:{n:a.k,p:'gun',dT:0,dk:0,s:0,sv:0,sx:0,sxv:0},vm:rnd(.85,1.05),gun:false};
    R.s=R.to=L.d[a.s[KRR[a.k][0]]];L.cv.getPointAt(clamp(L.tot?R.s/L.tot:0,0,1),R.p);KRX.push(R.rx);ACT.push(R);rutTask(krRest(a.k),R);});}
/* sudut (rad): ln badan condong ke depan, hl/kl paha/lutut kiri, hr/kr kanan, sl/sr bahu ke depan, sz bahu rapat, el/er siku, hp kepala tambahan, pr meniarap */
const KRP={sit:{y:.60,ln:.02,hl:1.50,hr:1.46,kl:-1.24,kr:-1.18,sl:.55,sr:.60,sz:-.20,el:.95,er:.90,pr:0},desk:{y:.60,ln:.16,hl:1.50,hr:1.44,kl:-1.52,kr:-1.70,sl:.72,sr:.80,sz:-.30,el:.80,er:.70,pr:0},sight:{y:.60,ln:.42,hl:1.50,hr:1.46,kl:-1.24,kr:-1.18,sl:1.05,sr:1.10,sz:-.34,el:.55,er:.50,pr:0},gun:{y:.93,ln:.05,hl:.10,hr:-.12,kl:-.10,kr:-.04,sl:1.05,sr:1.05,sz:-.22,el:.72,er:.72,pr:0},lie:{y:.15,ln:-.16,hl:.02,hr:.05,kl:-.05,kr:-.12,sl:2.25,sr:2.30,sz:-.25,el:.60,er:.55,pr:1}};
const _krP={};
function krPose(R,dt){const S=KRSC[R.k],st=R.w>0?R.st:null,e=R.w*R.w*(3-2*R.w),o=_krP,L=rutCv(R.a);
  /* lantai di bawah titik laluan */
  let f=R.fl[0];for(let i=0;i<L.d.length-1;i++)if(R.s>=L.d[i])f=R.fl[i]+(R.fl[i+1]-R.fl[i])*clamp((R.s-L.d[i])/(L.d[i+1]-L.d[i]||1),0,1);R.f=R.f===undefined?f:R.f+(f-R.f)*Math.min(1,dt*6);
  /* membongkok supaya mata tepat pada tinggi laluan */
  const dr=clamp(1.60-(R.p.y-R.f)/S,0,.8),b=Math.min(.75,dr*1.6),rem=Math.max(0,dr-.54*(1-Math.cos(b))-.12*Math.sin(b)),c=Math.acos(clamp(1-rem/.80,.35,1));
  const sp=Math.abs(R.v),en=Math.min(1,sp/.8),sw=.40*en*Math.sin(R.h),lf=Math.cos(R.h);
  const near=!R.mv&&e<.5&&R.L_<1.15&&R.ly>-.6?1:0;R.rch+=(near-R.rch)*Math.min(1,dt*2.4);const ru=R.rch*(1.15+clamp(R.pit,-.8,.6)*.8+Math.sin(KRON.t*1.7+R.k)*.07);
  o.ln=b+.05*en;o.hl=c+sw;o.hr=c-sw;o.kl=-(2*c+.12*en+.75*en*Math.max(0,lf));o.kr=-(2*c+.12*en+.75*en*Math.max(0,-lf));o.sl=.10-sw*.65+b*.5;o.sr=.10+sw*.65+b*.5;o.sz=-.17;o.el=.32+en*.18;o.er=.32+en*.18;o.pr=0;o.sr+=(ru-o.sr)*R.rch;o.er+=(.45-o.er)*R.rch;
  /* arah badan: ikut langkah, atau ikut benda yang dibuat */
  let ty=R.by;if(R.mv&&sp>.2){L.cv.getTangentAt(clamp(L.tot?R.s/L.tot:0,0,1),_krV).multiplyScalar(Math.sign(R.v));ty=Math.atan2(-_krV.x,-_krV.z);}else{const d=angD(R.yaw,R.by);if(Math.abs(d)>.45)ty=R.yaw-Math.sign(d)*.3;}
  if(e>.5&&st)R.by=st.ry;else{const d=angD(ty,R.by);R.by+=clamp(d*Math.min(1,dt*5),-3*dt,3*dt);}
  const fw=(.11+.54*Math.sin(b))*S,sy=Math.sin(R.by),cy=Math.cos(R.by);let gx=R.p.x+sy*fw,gz=R.p.z+cy*fw,gy=R.f-.80*(1-Math.cos(c))*S,ry=R.by;
  if(st&&e>0){const q=KRP[st.po];for(const k in o)if(q[k]!==undefined)o[k]+=(q[k]-o[k])*e;let sr=st.ry;const hs=st.hs&&P.m.userData.gunPiv&&P.m.userData.gunPiv[0]&&P.m.userData.gunPiv[0].userData.hs;if(hs)sr=hs.rotation.y;
    const zz=q.pr?.42*S:.02*S,tx=st.p[0]+Math.sin(sr)*zz-(q.pr?0:0),tz=st.p[2]+Math.cos(sr)*zz,ty2=st.p[1]+(q.y-.93)*S;gx+=(tx-gx)*e;gz+=(tz-gz)*e;gy+=(ty2-gy)*e;ry+=angD(sr,ry)*e;}
  /* tunduk / terhuyung */
  const x=R.rx;x.dT-=dt;const wk=x.dT>0?1:0;x.dk+=(wk-x.dk)*Math.min(1,dt*(wk?11:3.2));x.sv+=(-x.s*70-x.sv*7.5)*dt;x.s+=x.sv*dt;x.sxv+=(-x.sx*70-x.sxv*7.5)*dt;x.sx+=x.sxv*dt;
  const id=KRON.t*.55+R.k*1.9,up=1-o.pr;
  R.G.position.set(gx,gy-x.dk*.05*S*up,gz);R.G.scale.setScalar(S);R.G.rotation.set(0,ry,x.s*.35*up);
  const B=R.B;B[0].rotation.set(-o.pr*1.571,0,Math.sin(R.h)*.03*en);B[1].rotation.set(-o.ln-x.dk*.28*up-x.sx*.25+Math.sin(KRON.t*1.5+R.k)*.012,0,Math.sin(id)*.016*up);
  const hy=clamp(angD(R.yaw,ry),-1.15,1.15),hp=clamp(R.pit+(o.pr?1.2*o.pr:0)+o.ln-x.dk*.3,-.75,o.pr>.5?1.35:1.0);R.hy=(R.hy||0)+(hy-(R.hy||0))*Math.min(1,dt*8);R.hp=(R.hp||0)+(hp-(R.hp||0))*Math.min(1,dt*8);
  if(o.pr>.5){B[2].rotation.set(R.hp,0,-R.hy*.7);}else B[2].rotation.set(R.hp,R.hy,0);
  /* rotasi z (tangan rapat ke badan) selepas ayunan: urutan ZXY tidak perlu, sudut kecil */
  B[3].rotation.set(o.sl,0,-o.sz);B[5].rotation.set(o.sr,0,o.sz);B[4].rotation.set(o.el,0,0);B[6].rotation.set(o.er,0,0);
  B[7].rotation.set(o.hl,0,0);B[9].rotation.set(o.hr,0,0);B[8].rotation.set(o.kl,0,0);B[10].rotation.set(o.kr,0,0);
  const an=(h,k)=>o.pr>.5?-1.1:clamp(-(h+k),-.5,.6);B[11].rotation.x=an(o.hl,o.kl);B[12].rotation.x=an(o.hr,o.kr);}
function krStep(dt){krInit();if(!KRON.v)return;dt=Math.min(dt,.05);KRON.t+=dt;const near=state==='play'&&!rutBomb()&&!!krFoe();
  for(const R of ACT){const pov=RUT.on&&RUT.k===R.k;R.G.visible=!pov;if(pov){R.st=null;R.w=0;continue;}
    const gun=near||(cur===R.k&&!RUT.on&&state==='play');if(gun!==R.gun){R.gun=gun;rutNext(R);}else if(rutBomb()!==R.bb){R.bb=rutBomb();rutNext(R);}else{const z=state+rutBrace()+(ckOn&&DE&&R.k===5);if(z!==R.sst){R.sst=z;rutNext(R);}}
    const at=Math.abs(R.to-R.s)<.05,ST=KRST[R.k],st=at&&ST&&ST[R.cur[0]];
    if(st&&!(R.w>0&&R.st&&R.st!==st)){R.st=st;R.w=Math.min(1,R.w+dt/(R.gun?.6:1.3));}else R.w=Math.max(0,R.w-dt/(R.gun?.6:1.2));
    R.hold=R.w>.12&&!st;rutThink(R,dt);krPose(R,dt);
    if(walk||RUT.on){_krV.copy(R.p);_krV.z/=BZ;P.m.localToWorld(_krV);if(_krV.distanceToSquared(camera.position)<.40*.40)R.G.visible=false;}}}
