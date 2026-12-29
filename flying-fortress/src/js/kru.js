/* ---------- KRU YANG BERGERAK: radio, jurutera dan pengebom kapal sendiri buat rutin walaupun tiada siapa tengok melalui mata mereka ----------
   Satu badan bertulang (13 tulang) boleh berjalan, duduk, meniarap, membongkok ikut tinggi lorong. Otak sama dengan pandangan kru (rutThink). */
const ACT=[];
/* stesen badan ikut hentian: p = tapak kerusi/lantai (m), ry, pose, s = skala */
const KRST=DE?{0:{seat:{p:[0,.17,-2.68],ry:Math.PI,po:'sit',s:.88,gk:0,mx:.62}},1:{gon:{p:[0,-1.16,-.53],ry:Math.PI,po:'lieu',s:.80,gk:1,mx:.02}},5:{sight:{p:[.174,-.475,-7.47],ry:0,po:'lie',s:.82,gk:5,mx:.16}},8:{seat:{p:[-.27,-.38,-5.70],ry:0,po:'sit',s:.90}}}
 :{7:{desk:{p:d7v(-.175,-.88,-1.3),ry:D7Y*Math.PI/2,po:'desk',s:.9},win:{p:[0,-.62,-1.80],ry:Math.PI,po:'gun',s:.9,g:1,gk:7,mx:.50}},0:{tur:{p:[0,-.05,-6.02],ry:0,po:'gun',s:.95,hs:1}},5:{seat:{p:[0,-.78,-9.55],ry:0,po:'sit',s:.82},sight:{p:[0,-.78,-9.55],ry:0,po:'sight',s:.82},...(NCH?{nose:{p:[0,-.725,-9.78],ry:0,po:'kneel',s:.82,gk:5,mx:.34}}:{})},8:{seat:{fl:-.20,p:[-.40,-.30,-7.05],ry:0,po:'sit',s:.92}},9:{seat:{fl:-.20,p:[.40,-.30,-7.05],ry:0,po:'sit',s:.92}},6:{gun:{p:[-.40,-.745,-9.13],ry:1.20,po:'heel',s:.81,gk:6,mx:.12},table:{p:[-.13,-.74,-8.80],ry:1.35,po:'kneel',s:.81}},1:{gun:{p:[0,-1.58,-.16],ry:0,po:'ball',s:.72,ball:1,gk:1,mx:9},rest:{p:[.50,-.80,.98],ry:Math.PI/2,po:'floor',s:.72}},4:{gun:{p:[0,-.19,10.23],ry:Math.PI,po:'kneel',s:.85,gk:4,mx:.18,nb:1}}};
const KRSC=DE?{0:.88,1:.86,5:.84,2:.80,3:.80,8:.90}:{7:.9,0:.92,5:.82,2:.83,3:.83,8:.92,9:.92,6:.81,1:.72,4:.85};
if(!DE)RUTA[1].s.tur=2;
/* tugas di senapang sendiri, dan tugas rehat di tempat biasa */
const KRG=DE?{0:['seat','At his gun',[[[0,1.3,2],4],[[-2,1.2,1],3],[[2,1.2,1],3]]],1:['gon','At his gun',[[[0,-1.6,3],4],[[1,-1.6,2],3]]],5:['sight','At his gun',[[[.1,-.4,-11],4],[[-1,-.4,-11],3]]]}
 :{7:['win','At his gun',[[[0,2,1],4],[[-1.5,1.6,1],3],[[1.5,1.6,1],3]]],0:['tur','At his gun',[[[0,1.3,-12],4],[[-4,1.4,-9],3],[[4,1.4,-9],3]]],5:['seat','At his gun',[[[0,-.4,-13],4],[[-3,-.4,-12],3],[[3,-.4,-12],3]]]};
const KRR=DE?{0:['seat','',[[[0,1.2,1],1],[[-2,1.6,1],1],[[2,1.4,1],1]]],1:['gon','',[[[0,-1.6,2],1],[[.6,-1.6,1],1]]],5:['sight','',[[[.1,-.8,-10],1],[[-.05,-.4,-8.2],1]]]}
 :{7:d7T(['desk','',[[[-.60,.17,-1.34],1,'knob',[-.52,.17,-1.34]],[[-.48,-.18,-1.20],1,'key',[-.462,-.150,-1.19]],[[-.52,-.22,-1.53],1,'pen',[-.48,-.194,-1.53]]]]),0:['tur','',[[[0,1.3,-12],1],[[-6,1.6,-7],1],[[6,1.6,-7],1]]],5:['seat','',[[[0,-.5,-12],1],[[-2,-1,-12],1],[[2,-1,-12],1]]]};
for(const k of[2,3]){const s=k===2?-1:1,z=DE?-.9:2.26;KRG[k]=['gun','At his gun',[[[s*9,.2,z],4],[[s*9,.6,z-5],3],[[s*9,.6,z+5],3]]];KRR[k]=['gun','',DE?[[[s*9,.5,-6.6],1],[[s*9,1.3,-7.8],1],[[s*9,.9,-5.4],1]]:[[[s*9,-.5,z],1],[[s*9,.6,z-7],1],[[s*9,.4,z+7],1]]];}
if(!DE){KRG[9]=RUTA[6].T[2];KRR[9]=['seat','',RUTA[6].T[0][2]];KRG[6]=['gun','At his gun',[[[-9,.2,-14],4],[[-9,.6,-9],3],[[-9,.4,-20],3]]];KRR[6]=['table','',[[[-.62,-.14,-8.76],1],[[-.72,.20,-8.55],1],[[-.6,-.1,-8.7],1]]];KRG[1]=['gun','At his gun',[[[0,-3,-4],4],[[0,-3,4],4]]];KRR[1]=['gun','',[[[0,-3,-4],1],[[0,-3,4],1]]];KRG[4]=['gun','At his gun',[[[0,.4,30],4],[[-12,1.5,28],3],[[12,1.5,28],3]]];KRR[4]=['gun','',[[[0,.4,30],1],[[-12,1.0,28],1],[[12,1.0,28],1]]];}
KRG[8]=RUTA[5].T[0];KRR[8]=['seat','',RUTA[5].T[0][2]];
const krRest=k=>{const T=KRR[k].slice();T[2]=T[2].map(q=>[q[0],rnd(2,6),q[2],q[3],q[4]]);return T;};
const _krV=new THREE.Vector3(),_krW=new THREE.Vector3();
function krFoe(){let b=null,bd=1500*1500;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const d=f.m.position.lengthSq();if(d<bd){bd=d;b=f.m.position;}}return b;}
/* dua kru tidak boleh berselisih dalam lorong sempit: julat z tidak boleh bertindih */
/* tempat berhenti tidak boleh bertindih dengan orang lain, termasuk penembak yang bangun ke peti peluru */
const _krQ=new THREE.Vector3();function krSpot(R,st){const q=R.a.p[R.a.s[st]],z0=R.p.z;for(const A of [...ACT,...(RUT.on?[RUT]:[])]){if(A===R||A.a.k===R.a.k||RUT.on&&A!==RUT&&A.a.k===RUT.k||A.a.bl||A.a.k>7||crw(A.a.k).dead||!A.p)continue;
  if(DE&&A.a.k===1&&PJ.cu>.5)continue;   /* Otto sudah di bawah, dalam gondola */
  const e=rutCv(A.a);e.cv.getPointAt(clamp(e.tot?A.to/e.tot:0,0,1),_krQ);const d=Math.hypot(q[0]-_krQ.x,q[2]-_krQ.z),dy=Math.abs(q[1]-_krQ.y)<.6;
  if(R.a.fx&&A.a.fx){if(d<.6)return false;}
  else if(R.a.fx){if(R.a.k!==6&&q[2]>Math.min(A.p.z,_krQ.z)-.5&&q[2]<Math.max(A.p.z,_krQ.z)+.5)return false;}   /* orang sedang lalu atau berdiri di situ */
  else{if(dy&&d<.44)return false;const g=A.a.fx&&A.a.k!==6?e.d[A.a.s.gun]:-1;if(g>=0&&(Math.abs(A.to-g)>.2||Math.abs(A.s-g)>.2)&&Math.max(_krQ.z,A.p.z)>Math.min(z0,q[2])-.35&&Math.min(_krQ.z,A.p.z)<Math.max(z0,q[2])+.35)return false;}}return true;}
function krFree(R,st){if(st!==(KRG[R.a.k]||[])[0]&&st!==(KRR[R.a.k]||[])[0]&&!krSpot(R,st))return false;const L=rutCv(R.a),z0=R.p.z,q=R.a.p[R.a.s[st]][2],a=Math.min(z0,q)-.75,b=Math.max(z0,q)+.75;for(const A of [...ACT,...(RUT.on?[RUT]:[])]){if(A===R||A.a.k===R.a.k||A.a.fx||R.a.fx)continue;if(RUT.on&&A!==RUT&&A.a.k===RUT.k)continue;const e=A.a.p[0]&&rutCv(A.a),t=e.cv.getPointAt(clamp(e.tot?A.to/e.tot:0,0,1),_krV).z,c=Math.min(A.p.z,t),d=Math.max(A.p.z,t);if(c<b&&d>a)return false;}return true;}
const krAct=k=>ACT.find(A=>A.a.k===k);
const krGS=A=>rutCv(A.a).d[A.a.s[KRG[A.a.k][0]]];   /* senapang sendiri */
/* gunner tidak menembak selagi dia belum sampai ke senapang */
function krAway(i){if(WT.gn&&(i===2||i===3))return true;if(SUB&&SUB.k===i)return true;if(DE&&i===1&&KRON.v&&PJ.cu<.95&&!(cur===1&&!RUT.on))return true;if(RUT.on&&i===RUT.k)return !!RUT.tk||!RUT.gun||Math.abs(RUT.s-rutCv(RUT.a).d[RUT.a.s[KRG[i][0]]])>.3;if(!KRON.v)return false;if(i===1&&!DE&&BO.dn)return true;if(i===1&&DE&&PJ.cu<.95)return true;const A=krAct(i);return !!A&&(Math.abs(A.s-krGS(A))>.3||A.w<.6);}
const krS=(i,d)=>{const A=krAct(RUTA[i].k);return A?A.s:d;};
function krBack(){const A=krAct(RUT.k);if(!A)return;A.s=RUT.s;A.v=0;A.yaw=RUT.yaw;A.pit=RUT.pit;A.p.copy(RUT.p);krHd(A,false);rutNext(A);}
let krG=null,krG2=null;
const KRB=[[0,.93,.02],[0,1.06,.01],[0,1.45,-.005],[-.185,1.35,0],[-.305,1.09,0],[.185,1.35,0],[.305,1.09,0],[-.095,.90,.02],[-.115,.50,0],[.095,.90,.02],[.115,.50,0],[-.12,.105,.03],[.12,.105,.03]],KRPA=[-1,0,1,1,3,1,5,0,7,0,9,8,10];
/* hujung lengan baju dikecilkan ke dalam sarung tangan (dulu tersembul bila dilihat dekat): sarung tangan = komponen mesh yang berasingan */
function krCuff(g){const P=g.attributes.position,I=g.index.array,n=P.count,S=g.attributes.skinIndex,U=new Int32Array(n);for(let i=0;i<n;i++)U[i]=i;const f=x=>{while(U[x]!==x)x=U[x]=U[U[x]];return x;};for(let q=0;q<I.length;q+=3){const a=f(I[q]);U[f(I[q+1])]=a;U[f(I[q+2])]=f(a);}
  const hi={};for(let i=0;i<n;i++){const r=f(i);hi[r]=Math.max(hi[r]===undefined?-9:hi[r],P.getY(i));}
  for(let i=0;i<n;i++){const b=S.getX(i);if(b!==4&&b!==6)continue;const gl=hi[f(i)]<1.15;const s=b===4?-1:1,ex=s*.305,ey=1.09,hx=s*.07,hy=-.25,hz=-.05,l2=hx*hx+hy*hy+hz*hz,x=P.getX(i)-ex,y=P.getY(i)-ey,z=P.getZ(i),t=(x*hx+y*hy+z*hz)/l2;if(t<.24)continue;const u=Math.min(1,(t-.24)/.20),k=1-(gl?.30*(1-Math.max(0,Math.min(1,(t-.72)/.22))):.62)*u*u*(3-2*u),cx=ex+hx*t,cy=ey+hy*t,cz=hz*t;P.setXYZ(i,cx+(P.getX(i)-cx)*k,cy+(P.getY(i)-cy)*k,cz+(P.getZ(i)-cz)*k);}}
function krGeo(nm){const o=CGEO[DALF+nm];if(!o||!o.s)return null;const g=new THREE.BufferGeometry(),n=o.p.length/3,I=new Uint8Array(n*4),W=new Float32Array(n*4);
  for(let i=0;i<n;i++){const a=o.s[i*5+3]/255,b=o.s[i*5+4]/255;I.set([o.s[i*5],o.s[i*5+1],o.s[i*5+2],0],i*4);W.set([1-a-b,a,b,0],i*4);}
  g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(o.p,v=>v/8000),3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(o.n,v=>v/127),3));g.setAttribute('color',new THREE.BufferAttribute(Float32Array.from(o.c,v=>v/255),3));
  g.setAttribute('skinIndex',new THREE.BufferAttribute(I,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(W,4));g.setIndex(new THREE.BufferAttribute(o.i,1));krCuff(g);return g;}
/* satu badan bertulang */
let krW0=null,krNm=null;
function krMk(a){const W=krW0,nm=krNm;const t=CGT[a.k%CGT.length],mt=new THREE.MeshLambertMaterial({vertexColors:true,skinning:true});mt.color.setRGB(t[0],t[1],t[2]);
    const m=new THREE.SkinnedMesh(krG,mt),B=KRB.map(()=>new THREE.Bone());KRB.forEach((p,k)=>{const q=KRPA[k];if(q<0){B[k].position.set(...p);m.add(B[k]);}else{B[k].position.set(p[0]-KRB[q][0],p[1]-KRB[q][1],p[2]-KRB[q][2]);B[q].add(B[k]);}B[k].rotation.order='YXZ';});
    m.frustumCulled=false;const G=new THREE.Group();G.rotation.order='YXZ';G.add(m);W.add(G);m.updateMatrixWorld(true);m.bind(new THREE.Skeleton(B),m.matrixWorld);
    const m2=new THREE.SkinnedMesh(krG2||krG,mt);m2.frustumCulled=false;m2.visible=false;G.add(m2);m2.updateMatrixWorld(true);m2.bind(m.skeleton,m2.matrixWorld);   /* badan halus tanpa kepala untuk pandangan pertama */
    {const pg=new THREE.PlaneGeometry(.20,.032,6,1),q=pg.attributes.position,uv=pg.attributes.uv;for(let k=0;k<q.count;k++){const x=q.getX(k);q.setZ(k,-x*x*1.6);uv.setY(k,1-(a.k+.5)/10+(uv.getY(k)-.5)*.092);}const pl=new THREE.Mesh(pg,nm);pl.position.set(0,1.365-1.06-(DE?.02:0),.150+(DE?.012:.010)-.01);pl.rotation.x=-.12;B[1].add(pl);}
    const pc=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.0045,.15,6),new THREE.MeshLambertMaterial({color:0xb08a2c}));pc.position.set(.062,-.335,-.075);pc.rotation.set(-.5,0,.25);pc.visible=false;B[6].add(pc);const pl2=pc.clone();pl2.position.x=-.062;B[4].add(pl2);
    return {a,k:a.k,G,m,m2,B,W,pc,pl2};}
function krInit(){if(KRON.v||!INT.ok||!cgAt||!P.m.userData.crew)return;krG=krGeo('_walk_h');if(!krG)return;krG2=krGeo('_pov_h');KRON.v=true;for(const k of[2,3]){const s=k===2?-1:1,g=P.m.userData.gunPiv[k].position;KRST[k]={gun:{p:[g.x-s*(DE?WGR:.61),DE?-.73:-.775,g.z*BZ],ry:-s*Math.PI/2,po:'gun',s:KRSC[k],gk:k,mx:.9,g:DE?1:0}};}
  thStations();
  const W=new THREE.Group();W.scale.z=1/BZ;P.m.userData.crew.add(W);const nm=new THREE.MeshLambertMaterial({map:CGN.tx,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});krW0=W;krNm=nm;
  RUTA.forEach((a,i)=>{const {G,m,m2,B,pc,pl2}=krMk(a);
    const fl=a.f;   /* tinggi lantai sebenar (m) di setiap titik laluan, diukur dari geometri dalaman */
    const L=rutCv(a),R={a,p:new THREE.Vector3(),k:a.k,s:0,to:0,v:0,h:rnd(0,6),ph:0,lk:0,lt:0,yaw:null,pit:0,w:1,st:null,by:0,fl,G,m,m2,B,W,eye:new THREE.Vector3(),eyeOk:false,iR:0,iL:0,tR:new THREE.Vector3(),tL:new THREE.Vector3(),off:new THREE.Vector3(),out:0,rx:{n:a.k,p:'gun',dT:0,dk:0,s:0,sv:0,sx:0,sxv:0},vm:rnd(.85,1.05),gun:false,pc,pl2};
    R.s=R.to=L.d[a.s[KRR[a.k][0]]];L.cv.getPointAt(clamp(L.tot?R.s/L.tot:0,0,1),R.p);KRX.push(R.rx);ACT.push(R);rutTask(krRest(a.k),R);});}
/* sudut (rad): ln badan condong ke depan, hl/kl paha/lutut kiri, hr/kr kanan, sl/sr bahu ke depan, sz bahu rapat, el/er siku, hp kepala tambahan, pr meniarap */
const KRP={sit:{y:.60,ln:.02,hl:1.50,hr:1.46,kl:-1.24,kr:-1.18,sl:.55,sr:.60,sz:-.20,el:.95,er:.90,pr:0},desk:{y:.60,ln:.16,hl:1.50,hr:1.44,kl:-1.52,kr:-1.70,sl:.72,sr:.80,sz:-.30,el:.80,er:.70,pr:0},sight:{y:.60,ln:.42,hl:1.50,hr:1.46,kl:-1.24,kr:-1.18,sl:1.05,sr:1.10,sz:-.34,el:.55,er:.50,pr:0},gun:{y:.93,ln:.05,hl:.10,hr:-.12,kl:-.10,kr:-.04,sl:1.05,sr:1.05,sz:-.22,el:.72,er:.72,pr:0},lie:{y:.15,ln:-.16,hl:-.19,hr:-.17,kl:-.05,kr:-.12,sl:2.25,sr:2.30,sz:-.25,el:.60,er:.55,pr:1},lieu:{y:.15,ln:-.54,hl:.02,hr:.05,kl:-.05,kr:-.12,sl:2.0,sr:2.05,sz:-.25,el:.60,er:.55,pr:1},kneel:{y:.50,ln:.06,hl:.10,hr:.16,kl:-1.55,kr:-1.62,sl:.95,sr:.95,sz:-.24,el:.70,er:.70,pr:0},heel:{y:.29,ln:.16,hl:.98,hr:1.04,kl:-2.45,kr:-2.50,sl:.95,sr:.95,sz:-.24,el:.70,er:.70,pr:0},floor:{y:.13,ln:.03,hl:2.20,hr:1.95,kl:-1.50,kr:-1.05,sl:.42,sr:.48,sz:-.16,el:1.05,er:.95,pr:0},ball:{y:.93,ln:.06,hl:1.95,hr:1.95,kl:-1.05,kr:-1.05,sl:.95,sr:.95,sz:-.20,el:.8,er:.8,pr:0}};KRP.ball.ln=.14;
const _krP={},KDR=LB4?[-.584,-4.164]:[-.584,-1.931,-4.164];
function krPose(R,dt){const S=KRSC[R.k],st=R.w>0?R.st:null,e=R.w*R.w*(3-2*R.w),o=_krP,L=rutCv(R.a);
  /* lantai di bawah titik laluan */
  let f=R.fl[0];for(let i=0;i<L.d.length-1;i++)if(R.s>=L.d[i])f=R.fl[i]+(R.fl[i+1]-R.fl[i])*clamp((R.s-L.d[i])/(L.d[i+1]-L.d[i]||1),0,1);R.f=R.f===undefined?f:R.f+(f-R.f)*Math.min(1,dt*6);
  /* membongkok supaya mata tepat pada tinggi laluan */
  const dr=clamp(1.60-(R.p.y-R.f)/S,0,.8),b=Math.min(.75,dr*1.6),rem=Math.max(0,dr-.54*(1-Math.cos(b))-.12*Math.sin(b)),c=Math.acos(clamp(1-rem/.80,.35,1));
  /* sedang berpusing: langkah pendek, bukan kaki terkangkang ke sisi */
  let tn=1;if(R.mv&&Math.abs(R.v)>.02&&R.by!==undefined){L.cv.getTangentAt(clamp(L.tot?R.s/L.tot:0,0,1),_krV).multiplyScalar(Math.sign(R.v));tn=clamp((Math.abs(Math.cos(angD(Math.atan2(-_krV.x,-_krV.z),R.by)))-.45)/.45,.12,1);}R.tn=(R.tn===undefined?1:R.tn)+(tn-(R.tn===undefined?1:R.tn))*Math.min(1,dt*10);
  const sp=Math.abs(R.v),en=Math.min(1,sp/.8)*R.tn,sw=.40*en*Math.sin(R.h),lf=Math.cos(R.h);
  o.ln=b+.05*en;o.hl=c+sw;o.hr=c-sw;o.kl=-(2*c+.12*en+.75*en*Math.max(0,lf));o.kr=-(2*c+.12*en+.75*en*Math.max(0,-lf));o.sl=.10-sw*.65+b*.5;o.sr=.10+sw*.65+b*.5;o.sz=-.17;o.el=.32+en*.18;o.er=.32+en*.18;o.pr=0;o.ab=0;o.ro=0;
  /* arah badan: ikut langkah, atau ikut benda yang dibuat */
  {const z=cuShiver(R,dt);if(z>.01){const k=KRON.t*1;o.ln+=.035*z+Math.sin(k*53+R.k)*.006*z;o.sl+=Math.sin(k*61)*.030*z;o.sr+=Math.sin(k*59+1)*.030*z;o.el+=.25*z;o.er+=.25*z;}}   /* bahu dan lengan rapat, menggeletar */
  if(R.mv0!==R.to){R.mv0=R.to;R.md=Math.abs(R.to-R.s);}   /* beralih kurang setengah meter: undur sahaja, tidak berpusing penuh */
  let ty=R.by;if(R.mv&&sp>.2&&R.md>.55){L.cv.getTangentAt(clamp(L.tot?R.s/L.tot:0,0,1),_krV).multiplyScalar(Math.sign(R.v));ty=Math.atan2(-_krV.x,-_krV.z);}else{const d=angD(R.yaw,R.by);if(Math.abs(d)>.45)ty=R.yaw-Math.sign(d)*.3;const lk=R.a.by&&R.cur&&Math.abs(R.to-R.s)<.05?R.a.by[R.cur[0]]:undefined;if(lk!==undefined)ty=lk;}   /* tempat sempit: badan tidak berpusing ke arah kru sebelah */
  if(!DE&&R.k===0&&R.p.z>-4.60)ty=Math.PI;   /* mulut bomb bay sempit dan rendah: masuk ke depan, keluar mengundur */
  if(DE&&R.k===5&&R.p.z<-6.95&&!(R.mv&&R.md>.55))ty=clamp(angD(ty,0),-.30,.30);
  if(!DE&&R.k===1&&state==='play'&&R.s<bolS1(R)+.12)ty=0;if(pjWant(R))ty=Math.PI;   /* di bibir bola: menghadap depan, belakang badan ke arah pintu keluar */
  const ht=!DE&&R.k===0&&st&&st.hs&&P.m.userData.gunPiv&&P.m.userData.gunPiv[0]&&P.m.userData.gunPiv[0].userData.hs;if(ht)ty=ht.rotation.y;   /* naik turun platform kubah: badan ikut arah kubah */
  if(e>.995&&st)R.by=ht?ty:st.ry;else{let d=angD(ty,R.by);if((DE?R.k===5:R.k===0&&R.p.z<-5.2)&&Math.abs(d)>1.9){const m=angD(-Math.PI/2,R.by);if(Math.abs(m)>.25)d=m;}   /* Hank di bawah kubah: berpusing dengan punggung ke tengah lorong, bukan ke panel kanan */
    R.by+=clamp(d*Math.min(1,dt*5),-3*dt,3*dt);}
  const fw=(.11+.54*Math.sin(b))*S,sy=Math.sin(R.by),cy=Math.cos(R.by);let gx=R.p.x+sy*fw,gz=R.p.z+cy*fw,gy=R.f-.80*(1-Math.cos(c))*S,ry=R.by;
  if(st&&e>0){const q=KRP[st.po];for(const k in o)if(q[k]!==undefined)o[k]+=(q[k]-o[k])*e;if(DE&&R.k===5&&q.pr){R.gl=(R.gl||0)+((R.gun?1:0)-(R.gl||0))*Math.min(1,dt*4);o.ln-=.36*R.gl*e;}   /* di senapang: bertongkat siku supaya mata setinggi sight */
    let sr=st.ry;const hs=st.hs&&P.m.userData.gunPiv&&P.m.userData.gunPiv[0]&&P.m.userData.gunPiv[0].userData.hs;if(hs)sr=hs.rotation.y;
    let px=st.p[0],pz=st.p[2];const gp=st.gk!==undefined&&(R.gun||R.a.fx||(st.po!=='sit'&&!DE))&&P.m.userData.gunPiv&&P.m.userData.gunPiv[st.gk];
    if(gp){_krW.set(0,0,-1).applyQuaternion(gp.quaternion);const want=clamp(angD(Math.atan2(-_krW.x,-_krW.z),st.ry),-st.mx,st.mx);R.gy=(R.gy||0)+(want-(R.gy||0))*Math.min(1,dt*7);sr=st.ry+R.gy;const cx=gp.position.x,cz=gp.position.z*BZ,D=(px-cx)*Math.sin(st.ry)+(pz-cz)*Math.cos(st.ry);if(!st.nb){px=cx+Math.sin(sr)*D;pz=cz+Math.cos(sr)*D;}}
    const zz=q.pr?.42*S:.02*S,tx=px+Math.sin(sr)*zz,tz=pz+Math.cos(sr)*zz,ty2=st.p[1]+(q.y-.93)*S;gx+=(tx-gx)*e;gz+=(tz-gz)*e;gy+=(ty2-gy)*e+(st.dk&&st.po!=='sit'?.38*e*(1-e)*S:0);ry+=angD(sr,ry)*e;}
  /* penembak sisi menundukkan badan bila laras mendongak, supaya mata nampak keluar tingkap dan bukan dinding di atasnya */
  if(R.k===2||R.k===3){const g=R.gun&&e>.5&&P.m.userData.gunPiv&&P.m.userData.gunPiv[R.k],w=g?clamp((g.userData.pt||0)*(DE?.45:1.05)+(DE?.01:.12),0,DE?.11:.36)*e:0;R.cr=(R.cr||0)+(w-(R.cr||0))*Math.min(1,dt*6);if(R.cr>.002){const c=Math.acos(clamp(1-R.cr/(.80*S),.3,1));o.hl+=c;o.hr+=c;o.kl-=2*c;o.kr-=2*c;gy-=R.cr;}}
  if(R.gs&&(R.gun||R.gs.x*R.gs.x+R.gs.z*R.gs.z>1e-5)){if(!R.gun)R.gs.multiplyScalar(Math.exp(-3*dt));gx+=R.gs.x*e;gz+=R.gs.z*e;gy+=R.gs.y*e;}
  if(!DE&&R.k===4){const u=P.m.userData.gunPiv&&P.m.userData.gunPiv[4],w=(R.gun&&u&&!LB4?-.30*(u.userData.pt||0):0)*e;R.cr4=(R.cr4||0)+(w-(R.cr4||0))*Math.min(1,dt*7);const c=R.cr4;if(c<-.002){const h=Math.acos(clamp(1+c/(.40*S),.4,1));o.hl+=h;o.hr+=h;o.kl-=h;o.kr-=h;}else if(c>.002){const h=Math.asin(Math.min(1,c/(.40*S)));o.kl+=h;o.kr+=h;}gy+=c;}
  /* He 111: kepala mengejar paksi sight senapang sendiri, jadi mata, gelang dan laras segaris pada semua arah */
  if(R.ev){const v=R.ev;gx+=v.x*e;gz+=v.z*e;if(!DE){const y=clamp(v.y,R.k===7?-.125:-.05,.04)*e;gy+=y;if(R.k===7&&y<-.002){const c=Math.acos(clamp(1+y/(.80*S),.3,1));o.hl+=c;o.hr+=c;o.kl-=2*c;o.kr-=2*c;}}else if(o.pr>.5){o.ln-=clamp(v.y/.34,-.35,.60)*e;if(R.k===5)gy+=clamp(v.y-.20,0,.16)*e;}else if(R.k===0){gy+=clamp(v.y,-.12,.10)*e;o.ln+=clamp(-(v.y+.12)/.42,0,.55)*e;}else gy+=clamp(v.y,-.15,.03)*e;}
  if(DE&&R.k===1&&e>.5)gx=clamp(gx,-.075,.075);   /* gondola sempit: badan tidak menembusi dindingnya */
  /* pengebom di sight dagu: kepala beralih mengelilingi sight supaya mata, sight dan sasaran segaris */
  if(!DE&&!NCH&&R.k===5){const u=P.m.userData.gunPiv&&P.m.userData.gunPiv[5],y=R.gun&&u&&!rutBomb()?(u.userData.yw||0):0;R.cy5=(R.cy5||0)+(clamp(y,-.7,.7)*e-(R.cy5||0))*Math.min(1,dt*6);gx+=Math.sin(R.cy5)*.32;gz-=(1-Math.cos(R.cy5))*.32;}
  if(LB4&&R.k===4){const u=P.m.userData.gunPiv&&P.m.userData.gunPiv[4],q=R.gun&&u&&u.userData.yw!==undefined?Math.atan2(Math.sin(u.userData.yw-Math.PI),Math.cos(u.userData.yw-Math.PI)):0;R.cy4=(R.cy4||0)+(q*e-(R.cy4||0))*Math.min(1,dt*6);gx-=Math.sin(R.cy4)*.24;gz+=(1-Math.cos(R.cy4))*.24;}   /* kerusi turret ekor B-24 berpusing bersama senapang */
  /* navigator di senapang pipi: naik dari tumit bila laras menunduk supaya mata kekal di belakang sight */
  if(!DE&&R.k===6){const u=P.m.userData.gunPiv&&P.m.userData.gunPiv[6],w=(R.gun&&e>.5&&u?clamp(.05-.62*(u.userData.pt||0),-.06,.20):0)*e;R.cr6=(R.cr6||0)+(w-(R.cr6||0))*Math.min(1,dt*7);const c=R.cr6;if(Math.abs(c)>.002){const h=Math.acos(clamp(Math.cos(.98)+c/(.40*S),-.2,1))-.98;o.hl+=h;o.hr+=h;o.kl-=h;o.kr-=h;gy+=c;}const g=R.gun?0:e*(st&&st.gk===6?1:0);gz-=.12*g;}
  gy+=thPose(R,o,dt)*S;o.ln+=dkLn(R,dt);
  {const w=wsPose(R,o);gx+=Math.cos(ry)*w;gz-=Math.sin(ry)*w;}
  gx+=R.off.x+kjSide(R,dt);gz+=R.off.z+tlShift(R,dt);if(!DE&&R.k===0&&R.p.z>-4.6)gx=clamp(gx,-.13,.13);   /* antara dua kotak injap */
  /* pintu sekatan sempit (lebar .5 m): badan ke tengah pintu dan bahu diiringkan; kepala kekal memandang ke depan */
  if(!DE&&!(R.k===1&&state==='play')){let q=0;for(const z of KDR){const d=Math.abs(gz-z);q=Math.max(q,1-(z>-1&&gz>z?kjS(.12,.28,d):kjS(.15,.42,d)));}const w=Math.abs(R.v)>.12?1:0;R.dvw=(R.dvw||0)+clamp(w-(R.dvw||0),-dt*2.5,dt*5);q*=R.dvw*(1-e);if(q>.001){gx*=1-q;const t=Math.abs(angD(0,ry))<1.57?0:Math.PI;ry+=(angD(t,ry)+(R.k%2?.62:-.62))*q;}}if(!(o.pr>.5))o.ln+=(R.lean||0)+(st&&st.d?st.d*3*e:0);
  /* hidung sempit: badan navigator beralas ke belakang, tidak menembusi pengebom (>= .42 m) */
  if(!DE&&R.k===6){const F=krAct(5);if(F&&F!==R&&F.eyeOk){const q=F.G.position,dx=gx-q.x,m=.42*.42-dx*dx;if(m>0)gz=Math.max(gz,q.z+Math.sqrt(m));}}
  if(R.out>.01){o.ln+=.42*R.out;o.sl+=(.25-o.sl)*R.out;o.sr+=(.2-o.sr)*R.out;}   /* pengsan: terkulai */
  /* cedera parah: terduduk di lantai kalau berdiri, terkulai kalau di kerusi */
  if(R.dn>0&&!(st&&st.po!=='gun')){const d=R.dn*R.dn*(3-2*R.dn);o.ln+=(.30-o.ln)*d;o.hl+=(2.2-o.hl)*d;o.hr+=(1.62-o.hr)*d;o.kl+=(-1.5-o.kl)*d;o.kr+=(-.14-o.kr)*d;o.sl+=(.35-o.sl)*d;o.sr+=(.2-o.sr)*d;gy-=.78*S*d;}
  /* tunduk / terhuyung */
  const x=R.rx,ply=RUT.on&&RUT.tk&&RUT.k===R.k;if(ply){x.dT=0;x.dk=0;x.s=x.sv=x.sx=x.sxv=0;}x.dT-=dt;const wk=x.dT>0?1:0;x.dkv=(x.dkv||0)+((wk-x.dk)*(wk?11:3.2)-(x.dkv||0))*Math.min(1,dt*13);x.dk=clamp(x.dk+x.dkv*dt,0,1);x.sv+=(-x.s*70-x.sv*7.5)*dt;x.s+=x.sv*dt;x.sxv+=(-x.sx*70-x.sxv*7.5)*dt;x.sx+=x.sxv*dt;
  const id=ply?0:KRON.t*.55+R.k*1.9,up=1-o.pr;
  /* di dalam kubah atas dan kokpit ekor, tunduk dengan membengkokkan lutut dan leher: badan condong akan menembusi bingkai kaca */
  const dkl=(R.k===0||!DE&&R.k===4)&&st?1-e:1;if(!DE&&R.k===0&&dkl<1&&x.dk>.01){const h=.13*x.dk*(1-dkl),c=Math.acos(clamp(1-h/.80,.4,1));o.hl+=c;o.hr+=c;o.kl-=2*c;o.kr-=2*c;gy-=h*S;}
  /* He 111: bukaan gondola di tengah lantai (x < .28), dengan papan pijak sempit di dua belah (siaga.js, sampai x .13). Kaki penembak beam kekal di situ; jarak selebihnya datang daripada badan atas yang condong */
  let tl=0;if(DE&&(R.k===2||R.k===3)){const sd=R.k===2?-1:1,lm=.33+.05*Math.abs(Math.cos(ry)),ov=clamp(lm-sd*gx,0,.42),w=kjS(.18,.30,-gz)*(1-kjS(1.42,1.56,-gz));gx+=sd*ov*w;tl=clamp((R.psd||0)*.66+ov*w/1.18,0,.40);}
  /* B-24: titian ruang bom dan pintu sekatan sempit: badan kekal di tengah antara rak dan sirip bom, dan tidak berundur ke dalam bingkai pintu semasa berdiri */
  if(LB4&&R.k===7&&gz>-4.12&&gz<-.30){if(Math.abs(R.v)<.08&&gz>-.95)gz=Math.min(gz,-.70);const q=.03+Math.max(0,gz+.52)*2.6+Math.max(0,-3.98-gz)*2;gx=clamp(gx,-q,q);}
  R.G.position.set(gx,gy-x.dk*.05*S*up,gz);R.G.scale.setScalar(S);R.G.rotation.set(0,ry,x.s*.35*up);if(tl>.002)R.G.quaternion.premultiply(_hq.setFromAxisAngle(_hU.set(0,0,1),(R.k===2?-1:1)*tl));
  if(st&&st.ball&&e>.5){const g1=P.m.userData.gunPiv[1];R.G.rotation.order='YXZ';R.G.quaternion.copy(g1.quaternion);_krW.set(0,-.44-.93*S,.18).applyQuaternion(g1.quaternion);R.G.position.set(g1.position.x+_krW.x,g1.position.y+_krW.y,g1.position.z*BZ+_krW.z);}
  const B=R.B;B[0].rotation.set(-o.pr*1.571,0,Math.sin(R.h)*.03*en);B[1].rotation.set(-o.ln-x.dk*.28*up*dkl-x.sx*.25+(ply?0:Math.sin(R.brp=(R.brp||R.k)+dt*(1.5+3.2*(TH.k[R.k]?TH.k[R.k].x:0)))*(.012+.010*(TH.k[R.k]?TH.k[R.k].x:0))),0,Math.sin(id)*.016*up);
  const bl=st&&st.ball&&e>.5,hy=bl?0:clamp(angD(R.yaw,ry),-1.35,1.35)*(1-R.out),hp=clamp((bl?0:R.pit)*(1-R.out)-.75*R.out+(o.pr?1.2*o.pr:0)+o.ln-x.dk*.3,-.75,o.pr>.5?1.35:1.0);const sH=suHead(R,dt);R.hy=(R.hy||0)+(clamp(hy+sH[1],-1.35,1.35)-(R.hy||0))*Math.min(1,dt*8);R.hp=(R.hp||0)+(clamp(hp+sH[0],-.95,o.pr>.5?1.35:1)-(R.hp||0))*Math.min(1,dt*8);
  if(o.pr>.5){B[2].rotation.set(R.hp,0,-R.hy*.7);}else B[2].rotation.set(R.hp,R.hy,0);
  /* rotasi z (tangan rapat ke badan) selepas ayunan: urutan ZXY tidak perlu, sudut kecil */
  B[3].rotation.set(o.sl,0,-o.sz);B[5].rotation.set(o.sr,0,o.sz);B[4].rotation.set(o.el,0,0);B[6].rotation.set(o.er,0,0);
  {const w=btLeg(R);if(w>0){o.hr+=.62*w;o.kr-=.30*w;}}
  B[7].rotation.set(o.hl,o.ab,0);B[9].rotation.set(o.hr,-o.ab,0);if(o.ro>.01){B[7].quaternion.multiply(_hq.setFromAxisAngle(_hU.set(0,1,0),o.ro));B[9].quaternion.multiply(_hq.setFromAxisAngle(_hU,-o.ro));}if(R.ti){B[1].rotation.z+=R.ti*.16;B[2].rotation.z+=R.ti*.42;}B[8].rotation.set(o.kl,0,0);B[10].rotation.set(o.kr,0,0);
  const an=(h,k)=>o.pr>.5?-1.1:clamp(-(h+k),-.5,.6);B[11].rotation.x=an(o.hl,o.kl);B[12].rotation.x=an(o.hr,o.kr);const bo=bolPose(R,dt,S);PJ.hw=0;const pj=pjPose(R,dt,S),ph=PJ.hw;krHands(R,dt,S);if(bo)bolArms(R,bo);if(pj){PJ.hw=ph;pjAfter(R,pj);}gjArms(R);}
/* sembunyi hanya bila kamera betul-betul berada di dalam kepalanya. Dulu jarak titik laluan < .40 m, jadi orang yang duduk di sebelah hilang-hilang */
const _krI=new THREE.Vector3();function krInHd(R){if(!R.eyeOk)return false;_krI.copy(R.eye);_krI.z/=BZ;P.m.localToWorld(_krI);return _krI.distanceToSquared(camera.position)<.19*.19;}
function krStep(dt){krInit();if(!KRON.v)return;dt=Math.min(dt,.05);KRON.t+=dt;const near=state==='play'&&!!krFoe();
  for(const R of ACT){const pov=RUT.on&&RUT.k===R.k;if(pov)continue;R.G.visible=true;krHd(R,false);
    const gun=R.k<8&&((near&&thKn(R.k)&&!rutBz(R.k)&&!kbFire(R.k)&&!pilAI(R.k))||wsHold(R.k)&&!pilAI(R.k)&&!cdWork(R.k)&&!rbAW(R.k)&&!hbWork(R.k)||(cur===R.k&&!RUT.on&&state==='play'));R.hw=gun&&!near;if(gun!==R.gun){R.gun=gun;rutNext(R);}else if(rutBomb()!==R.bb){R.bb=rutBomb();rutNext(R);}else{const z=state+(state==='landing'&&landPh==='fadeout')+rutBrace()+(ckOn&&DE&&R.k===5);if(z!==R.sst){R.sst=z;rutNext(R);}}
    if(LK.v===R.k){R.G.visible=false;R.to=R.s;R.v=0;R.gun=false;R.dn=1;continue;}
    if(crw(R.k).dead){R.to=R.s;R.v=0;R.mv=false;R.gun=false;R.dn=Math.min(1,(R.dn||0)+dt/1.4);krPose(R,dt);R.B[2].getWorldPosition(R.eye);R.W.worldToLocal(R.eye);continue;}R.dn=0;
    krStat(R,dt);rutThink(R,dt);krPose(R,dt);if(LK.v===R.k||(R.k>7&&ckOn&&!ckR()))R.G.visible=false;
    if(REAL.on&&R.k===cur){const v=REAL.rw>.25;R.G.visible=v;if(v)krHd(R,true);}else if(walk||RUT.on||REAL.on||ckOn&&ckR()){if(ckOn&&!RUT.on&&!walk&&R.k<8&&Math.hypot(R.p.x,R.p.z+6.46)<.62){R.G.visible=false;continue;}_krV.copy(R.p);_krV.z/=BZ;P.m.localToWorld(_krV);if(walk?_krV.distanceToSquared(camera.position)<.62*.62:krInHd(R))R.G.visible=false;
      else if(!photo){const d=_krV.distanceTo(camera.position);if(d>1.5){camera.getWorldDirection(_krW);const c=_krV.sub(camera.position).dot(_krW)/d,h=Math.tan(camera.fov*Math.PI/360),an=Math.atan(h*Math.hypot(1,camera.aspect))+Math.asin(Math.min(1,1.25/d))+.12;if(c<Math.cos(Math.min(an,3.1)))R.G.visible=false;}}}}   /* luar kon pandangan: jangan lukis (jimat ~5.7k segi tiga seorang) */
  if(walk)for(const h of CGHD){h.G.getWorldPosition(_krV);_krW.copy(camera.position).sub(_krV).applyQuaternion(P.m.getWorldQuaternion(_hq).invert());if(Math.hypot(_krW.x,_krW.z)<.50&&Math.abs(_krW.y)<1.5)h.G.visible=false;}}   /* lalu di celah orang: badan yang terlalu dekat tidak memenuhi skrin */

/* duduk/meniarap di stesen, atau bangun dahulu sebelum berjalan */
const krLeaving=k=>{if(!KRON.v)return false;const q=R=>R&&R.a&&R.a.k===k&&!R.gun&&R.hold;return RUT.on&&RUT.k===k?q(RUT):q(krAct(k));};
function krStat(R,dt){const at=Math.abs(R.to-R.s)<.05,ST=KRST[R.k];let st=at&&ST&&ST[R.cur[0]];if(st&&st.g&&!R.gun&&(state==='play'||R.k===2||R.k===3))st=null;const v=R.gun&&!R.hw?(R.st&&R.st.dk?1.05:.6):R.st&&R.st.dk?1.7:1.25;
  if(st&&!(R.w>0&&R.st&&R.st!==st)){R.st=st;R.w=Math.min(1,R.w+dt/v);}else R.w=Math.max(0,R.w-dt/v);R.hold=R.w>.12&&!st;bolStat(R);pjStat(R,dt);}
/* ---- tangan: IK dua tulang ke benda sebenar (kunci Morse, buku log, tombol, injap, suis, rangka pintu) ---- */
const _hT=new THREE.Vector3(),_hS=new THREE.Vector3(),_hE=new THREE.Vector3(),_hD=new THREE.Vector3(),_hP=new THREE.Vector3(),_hU=new THREE.Vector3(),_hF=new THREE.Vector3(),_hq=new THREE.Quaternion(),_hq2=new THREE.Quaternion(),_hq3=new THREE.Quaternion();
const HU=[new THREE.Vector3(-.12,-.26,0).normalize(),new THREE.Vector3(.12,-.26,0).normalize()],HF=[new THREE.Vector3(-.07,-.25,-.05).normalize(),new THREE.Vector3(.07,-.25,-.05).normalize()];
function krArm(R,sd,T,w){const B=R.B,b=sd?5:3;R.W.localToWorld(_hT.copy(T));B[1].worldToLocal(_hT);_hS.copy(B[b].position);_hD.subVectors(_hT,_hS);const d0=_hD.length();_hD.normalize();const wr=R.wr||.068,d=clamp(d0-wr,.14,.542);R.far=R.far||[0,0];R.far[sd]=d0-wr-d;   /* pergelangan di belakang sasaran: jari menyentuh (6.8 cm) atau tapak tangan menggenggam (4.5 cm) */
  const a=(d*d+.0820-.0702)/(2*d),h=Math.sqrt(Math.max(0,.0820-a*a));if(R.st&&R.st.po[0]==='l'&&R.w>.5)R.gun?_hP.set((sd?1:-1)*(R.k===5?.08:.28),-.9,-.35):_hP.set(sd?.9:-.9,-.35,-.75);else if(R.gun&&R.w>.5)_hP.set(sd?.7:-.7,-1,R.k===7?-.1:.25);else _hP.set(sd?.55:-.55,-1,.30);if(R.tuck)_hP.set(sd?.04:-.04,-1,.25);   /* siku keluar supaya lengan tidak menutup mata */
  _hP.addScaledVector(_hD,-_hP.dot(_hD)).normalize();_hE.copy(_hS).addScaledVector(_hD,a).addScaledVector(_hP,h);
  _hU.subVectors(_hE,_hS).normalize();_hF.copy(_hS).addScaledVector(_hD,d).sub(_hE).normalize();_hq.setFromUnitVectors(HU[sd],_hU);_hq2.setFromUnitVectors(HF[sd],_hF);_hq3.copy(_hq).invert().multiply(_hq2);
  B[b].quaternion.slerp(_hq,w);B[b+1].quaternion.slerp(_hq3,w);{B[1].localToWorld(_hU.copy(_hE));R.W.worldToLocal(_hU);(R.hb=R.hb||new THREE.Vector3()).subVectors(_hU,T);}return d0;}
const _gpR=new THREE.Vector3(),_gpL=new THREE.Vector3(),_gpB=new THREE.Box3(),_gpM=new THREE.Matrix4(),_gpN=new THREE.Matrix4();
/* sedang mengambil dram dari beg di pinggang: badan tidak mengejar tangan */
const krFet=R=>DE&&R.ga==='drum'&&(u=>u>.13&&u<.82)(gnU(STN[R.st&&R.st.gk!==undefined?R.st.gk:R.k]));
function krGrip(R){const gk=R.st&&R.st.gk!==undefined?R.st.gk:R.k,rc=gnS(gk).r*.02;if(!DE&&!NCH&&gk===5){_gpR.set(.13,-.19,-9.99);_gpL.set(-.13,-.19,-9.99);if(P.m.userData.gunPiv[5]){P.m.userData.gunPiv[5].userData.gn5=1;gnHands(R,P.m.userData.gunPiv[5],5,_gpR,_gpL);}return true;}
  /* B-17 atas: tangan pada pemegang kawalan di hadapan dada, ikut kubah */
  if(!DE&&gk===0){const c=krCtl();if(!c)return false;c.updateWorldMatrix(true,false);R.W.worldToLocal(c.localToWorld(_gpR.set(.105,.012,.035)));R.W.worldToLocal(c.localToWorld(_gpL.set(-.105,.012,.035)));{const g0=P.m.userData.gunPiv[0];g0.updateWorldMatrix(true,false);gnHands(R,g0,0,_gpR,_gpL);}return true;}
  const pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[gk];if(!pv||pv.userData.off)return false;pv.updateWorldMatrix(true,true);
  if(!DE&&gk===4){_gpR.set(-.10,LB4?.60:.255,LB4?10.775:10.465);_gpL.set(.10,LB4?.60:.255,LB4?10.775:10.465);gnHands(R,pv,4,_gpR,_gpL);return true;}   /* pemegang ekor yang ada pada dalaman */
  if(!DE&&gk===1){krBall(pv);R.W.worldToLocal(pv.localToWorld(_gpR.set(.105,-.005,-.105)));R.W.worldToLocal(pv.localToWorld(_gpL.set(-.105,-.005,-.105)));gnHands(R,pv,1,_gpR,_gpL);return true;}
  /* .50 tangan: dua pemegang sekop di belakang; MG 15: kanan pada pemegang pistol, kiri menahan penerima dari bawah */
  if(DE){{_gpR.set(.0,-.080,.345+rc);_gpL.set(-.030,-.050,(gk===5?.275:.23)+rc);if(gk===1)_gpL.set(-.30,-.10,.30);}   /* gondola sempit: tangan kiri berpaut pada bingkai */}else{_gpR.set(.052,.0,.125+rc);_gpL.set(-.052,.0,.125+rc);}
  R.W.worldToLocal(pv.localToWorld(_gpR));R.W.worldToLocal(pv.localToWorld(_gpL));if(DE&&gk===1){const e=R.eyeOk?_gpR.x-R.eye.x:0;R.gsd=e>.05?1:e<-.02?0:R.gsd||0;if(R.gsd){_gpL.copy(_gpR);_gpR.set(-.22,-1.13,-.27);}else _gpL.set(.22,-1.13,-.27);}   /* tangan yang lebih dekat memegang; sebelah lagi bertongkat */gnHands(R,pv,gk,_gpR,_gpL);return true;}
function krHands(R,dt,S){const T=R.cur,q=T&&T[2][Math.min(R.lk,T[2].length-1)],near=!R.mv&&!R.hold&&Math.abs(R.to-R.s)<.05,t=KRON.t+R.k*3;let ac=near&&!R.out?q[2]:null,H=ac&&q[3],L=q&&q[4]===1;if(!H)ac=null;
  /* kapal bergegar kuat: capai benda terdekat untuk berpaut */
  if(!ac&&!R.gun&&R.w<.3&&(shake>.28||R.rx.dk>.5)&&R.a.hs&&Math.hypot(R.p.x-R.a.hs[0],R.p.z-R.a.hs[2])<.75){ac='hold';H=R.a.hs;L=false;}
  const kj=ac&&KJH[ac]?kjHands(R,ac,q,dt):0;const both=ac==='sight'||ac==='two'||ac==='grip'||ac==='yoke',md=ac==='yoke'?R.a.p[0][0]:0;let wR=ac&&(!L||both)?1:0,wL=ac&&(L||both)?1:0;
  if(kj){const e=Math.min(1,dt*14),a=L?R.tL:R.tR,b=L?R.tR:R.tL;a.lerp(_kjM,(L?R.iL:R.iR)<.05?1:e);if(kj===true){wR=wL=1;b.lerp(_kjO,(L?R.iR:R.iL)<.05?1:e);}}
  else if(H){const g=R.lt||0;_hP.set(H[0],H[1],H[2]);
    if(ac==='key')knGrip(R,ac,H,_hP,t,L);
    else if(ac==='pen'){krPen(R,H,g,t,L);}
    else if(ac==='yoke'||ac==='thr'){ykHand(R,ac,_hP,L);}
    else if(ac==='plot'){kjPlot(R,g,_hP,t);(R.nt=R.nt||new THREE.Vector3()).copy(_hP);penHold(R,false,_hP);}
    else if(ac==='val'){const c=t*2.1;_hP.x+=Math.cos(c)*.045;_hP.z+=Math.sin(c)*.045;_hP.y+=.02;R.val=c;R.vi=q[5]===1?1:0;}
    else if(ac==='sight'){_hP.y+=Math.cos(t*2.6)*.005;_hP.z+=Math.sin(t*2.6)*.005;}
    else if(ac==='knob')knGrip(R,ac,H,_hP,t,L);
    else if(ac==='sw'){_hP.y+=g>.7&&g<1.0?-.03:.015;}
    else if(ac==='pat'){_hP.y+=Math.abs(Math.sin(g*2.6))*.05;}
    else if(ac==='help'){_hP.y+=Math.sin(t*3)*.012;}
    if(!L||both)R.tR.lerp(_hP,R.iR<.05?1:Math.min(1,dt*(ac==='key'||ac==='pen'||ac==='plot'||ac==='engkol'?22:9)));if(L||both){if(both){if(ac==='yoke')ykHand(R,ac,_hP,true);else if(ac==='sight'){const l=NRH[1];_hP.set(l[0],l[1]+Math.cos(t*1.9)*.004,l[2]);}else _hP.x=2*md-_hP.x;}R.tL.lerp(_hP,R.iL<.05?1:Math.min(1,dt*9));}}
  /* navigator: tangan kiri menekan tepi carta, bukan di bawah meja */
  if(ac==='plot'){wL=1;_gpL.set(-.47,-.075,-8.47);R.tL.lerp(_gpL,R.iL<.05?1:Math.min(1,dt*6));}
  /* tangan kosong dan sejuk: gosok kedua-dua tangan di depan dada */
  const rb=!ac&&near&&!R.gun&&(R.sh||0)>.30&&R.w<.3&&!R.a.fx&&R.eyeOk;if(rb){const y=R.by,s=Math.sin(t*15)*.022,fx=-Math.sin(y),fz=-Math.cos(y);_hP.set(R.eye.x+fx*.20,R.eye.y-.36,R.eye.z+fz*.20);wR=wL=1;_gpR.copy(_hP);_gpR.x+=-fz*.030+fx*s;_gpR.z+=fx*.030+fz*s;_gpL.copy(_hP);_gpL.x+=fz*.030-fx*s;_gpL.z+=-fx*.030-fz*s;R.tR.lerp(_gpR,R.iR<.05?1:Math.min(1,dt*20));R.tL.lerp(_gpL,R.iL<.05?1:Math.min(1,dt*20));}
  /* di senapang: kedua-dua tangan pada pemegang belakang senapang sebenar dan ikut ia bergerak (chin: yoke kawalan jauh) */
  const gg=!ac&&!rb&&(R.gun?R.k<8:(!!R.a.fx&&T[0]==='gun')||DE&&(R.k===0&&T[0]==='seat'||R.k===1&&T[0]==='gon'))&&near&&R.w>.6&&krGrip(R);if(gg){wR=wL=1;const e=Math.min(1,dt*(R.ga?11:30));R.tR.lerp(_gpR,R.iR<.05?1:e);R.tL.lerp(_gpL,R.iL<.05?1:e);}
  const gjh=DE&&BB.gj&&BB.gj.k===R.k&&near&&R.w>.5;if(gjh){wL=1;_gpL.set(-.275,-.690,.36);R.tL.lerp(_gpL,R.iL<.05?1:Math.min(1,dt*10));}   /* kawan di atas gondola: tangan kiri bertongkat pada papan */
  if(!gjh&&!(ac&&(L||both))&&(thHand(R,_gpL)||R.ge&&suHand(R,_gpL))){wL=1;R.tL.lerp(_gpL,R.iL<.05?1:Math.min(1,dt*16));}
  /* tangan kiri Dan berehat di atas meja radio, bukan di dalamnya */
  if(!DE&&R.k===7&&R.w>.25&&R.st&&R.st.po==='desk'){const e=Math.min(1,dt*8);if(!wL){wL=1;_gpL.set(...d7v(-.47,-.150,-1.10));R.tL.lerp(_gpL,R.iL<.05?1:e);}if(!wR&&R.w<.93){wR=1;_gpR.set(...d7v(-.47,-.150,-1.46));R.tR.lerp(_gpR,R.iR<.05?1:e);}}   /* bangun dan duduk: kedua-dua tangan menekan muka meja */
  R.wr=kj&&ac!=='count'?.052:ac==='val'?.092:gg||both||ac==='hold'||ac==='thr'||ac==='give'||ac==='engkol'?.045:.068;
  R.iR+=clamp(wR-R.iR,-dt*2.2,dt*2.2);R.iL+=clamp(wL-R.iL,-dt*2.2,dt*2.2);const ss=x=>x*x*(3-2*x);
  R.G.updateMatrixWorld(true);let far=0;if(R.iR>.001)far=krArm(R,1,thJ(R,R.tR,1),ss(R.iR));if(R.iL>.001)far=Math.max(far,krArm(R,0,thJ(R,R.tL,0),ss(R.iL)));
  /* tangan pada senapang tak sampai: badan beranjak ke arah pemegang, bukan tangan terapung */
  if(R.gun&&!wsFist(R)){const s=R.gs||(R.gs=new THREE.Vector3()),st=R.st&&R.st.ball?null:R.st;if(st&&gg&&!krFet(R)&&!(R.ga==='belt'&&!DE&&(gnU(STN[R.k])>.14&&gnU(STN[R.k])<.68||Math.abs(R.rls||0)>.10))){const lx=DE&&R.k===1?.10:!DE&&R.k===6?.11:.22;for(const [T,f] of [[R.tL,R.far?R.far[0]:0],[R.tR,R.far?R.far[1]:0]])if(f>.004){_hD.copy(R.G.position);_hD.y=R.eye.y-.12;_hD.subVectors(T,_hD).normalize();s.addScaledVector(_hD,Math.min(f,.12)*Math.min(1,dt*6));}s.multiplyScalar(Math.exp(-.25*dt));s.x=clamp(s.x,-lx,lx);s.z=clamp(s.z,-.22,!DE&&R.k===4?.05:.22);s.y=clamp(s.y,-.10,.02);}}
  /* menolong kawan: muka tidak boleh masuk ke dalam kepala atau badan dia, tangan sahaja yang menghampiri */
  const hc=ac==='help'&&HELP&&R.eyeOk&&Math.hypot(R.eye.x-HELP.L[0],R.eye.y-HELP.L[1],R.eye.z-HELP.L[2])<.50;
  /* tangan belum sampai: badan condong ke depan sehingga menyentuh */
  {const up=ac==='hold'&&H[1]>R.eye.y+.02&&R.eyeOk,fet=krFet(R),sh=(ac||gg)&&!fet&&!(kj&&R.kl)&&!up&&!(R.ga==='belt'&&!DE)?Math.max(R.iR>.6&&wR?R.far[1]:0,R.iL>.6&&wL?R.far[0]:0):0;const ex=Math.max(wR?R.far[1]:-1,wL?R.far[0]:-1),lv=fet?-Math.min(.9,(R.lean||0)*5):sh>.004?Math.min(.9,(sh-.004)*9):(ac||gg)&&!(kj&&R.kl)&&!up?(ex<-.012&&R.iR+R.iL>.9?-Math.min(.7,(-.012-ex)*9):R.gun&&gg?-(R.lean||0)*.8:0):-Math.min(.9,(R.lean||0)*5);R.lnv=(R.lnv||0)+((hc?-.7:lv)-(R.lnv||0))*Math.min(1,dt*6);R.lean=clamp((R.lean||0)+R.lnv*dt,0,R.gun&&gg?Math.max(!DE&&R.k===4?.08:.20,(R.lean||0)-dt):LB4&&R.k===7&&R.G.position.z<-.5&&R.G.position.z>-4.2?.26:.86);}
  /* jauh sedikit: badan beralih ke arah benda */
  const tg=wR?R.tR:R.tL,ov=hc?Math.max(0,R.off.length()-.05):ac&&!DKH[ac]&&!(R.st&&R.st.dk)?clamp((far-.60)*S+R.off.length(),0,ac==='hold'&&q[5]?q[5]:R.w>.5?(R.st&&R.st.po[0]==='l'?.12:.14):.34):0;_hP.set(0,0,0);if(ov>.001){_hP.set(tg.x-R.p.x,0,tg.z-R.p.z);const l=_hP.length()||1;_hP.multiplyScalar(Math.min(ov,l*.6)/l);}R.off.lerp(_hP,Math.min(1,dt*3));
  R.pc.visible=R.pl2.visible=false;R.kn=(ac==='knob'||ac==='key')&&!R.gun&&(L?R.iL:R.iR)>.5;R.kd=L?0:1;navPen(R,ac==='plot'&&R.iR>.5);if(R.k!==(DE?0:7)&&(R.k!==6||DE))whShow(R,R.kn,R.kT,R.kd);krPenShow(R,ac==='pen',L?R.iL:R.iR,L?0:1);if(kj)kjAfter(R,ac,q);
  R.B[2].getWorldPosition(R.eye);R.W.worldToLocal((R.pvt=R.pvt||new THREE.Vector3()).copy(R.eye));_hP.set(0,.13,-.09).applyQuaternion(R.B[2].getWorldQuaternion(_hq)).multiplyScalar(S);R.eye.add(_hP);R.W.worldToLocal(R.eye);R.eyeOk=true;
  if(DE?R.k<6:HH(R.k)){const v=R.ev||(R.ev=new THREE.Vector3()),pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[R.st&&R.st.gk!==undefined?R.st.gk:R.k];
    if(R.gun&&gg&&pv){_hD.set(0,0,-1).applyQuaternion(pv.quaternion);_hS.set(R.eye.x-pv.position.x,R.eye.y-pv.position.y,R.eye.z-pv.position.z*BZ);_hS.addScaledVector(_hD,-_hS.dot(_hD));_hE.set(0,DE?(R.k===0?.107:.155):.13,0).applyQuaternion(pv.quaternion).sub(_hS);v.addScaledVector(_hE,Math.min(1,dt*8));{const q=DE?(R.k===1?.10:R.k===0?.13:.32):R.k===7?.26:.16;v.x=clamp(v.x,-q,q);{const z=!DE&&R.k===7?.20:Math.min(q,.26);v.z=clamp(v.z,-z,z);}if(!DE&&R.k===6)v.z=Math.min(v.z,.02);if(!DE&&R.k!==7)v.x=R.k===3||R.k===6&&RY.sd>0?Math.min(v.x,.0):Math.max(v.x,.0);}v.y=clamp(v.y,DE&&R.k===0?-.34:-.15,DE&&R.k===5?.36:DE&&R.k===1?.08:.22);if(DE&&R.k===5)v.z=clamp(v.z,-.05,.10);}else v.multiplyScalar(Math.exp(-3*dt));}}
/* m ialah induk tulang (pensel, papan nama), jadi disembunyikan melalui bahan, bukan visible */
const krHd=(A,p)=>{if(A.m2.visible===p)return;A.m2.visible=p;A.m.material=p?krNo:A.m2.material;};
const krNo=new THREE.MeshBasicMaterial({visible:false,skinning:true});
/* pandangan kru: badan yang sama, kepala dikecilkan supaya topeng dan topi sendiri tidak menutup kamera */
function krPov(R,dt){const A=KRON.v&&krAct(R.k);if(!A)return null;for(const k of['s','to','v','h','L_','ly','mv','yaw','pit','gun','hw','cur','lk','lt'])A[k]=R[k];A.p.copy(R.p);
  A.rx.dT=Math.max(A.rx.dT,R.dT);krStat(A,dt);R.hold=A.hold;krPose(A,dt);krHd(A,true);A.G.visible=true;R.eye=A.eye;R.eyeOk=true;return A;}
/* kedudukan mata (m) untuk arah tertentu, tanpa menggerakkan kamera */
function krEyeAt(A,yw,pt,o){const n=pt*.42,dn=Math.max(0,-Math.sin(pt)),f=.085*Math.cos(n)-.135*Math.sin(n)+.075*dn,h=.135*Math.cos(n)+.085*Math.sin(n),S=KRSC[A.k];o.copy(A.pvt);o.x-=Math.sin(yw)*f*S;o.y+=h*S;o.z-=Math.cos(yw)*f*S;return o;}
function krEye(A){A.G.updateMatrixWorld(true);A.B[2].getWorldPosition(camera.position);const yw=RUT.yaw+userYaw,pt=clamp(RUT.pit+userPitch,-1.5,1.2),n=pt*.42,dn=Math.max(0,-Math.sin(pt));   /* leher membongkok sebahagian sahaja: mata ke depan bila tunduk */
  const f=.085*Math.cos(n)-.135*Math.sin(n)+.075*dn,h=.135*Math.cos(n)+.085*Math.sin(n);_hP.set(-Math.sin(yw)*f,h,-Math.cos(yw)*f).multiplyScalar(KRSC[A.k]).applyQuaternion(P.m.getWorldQuaternion(_hq));camera.position.add(_hP);}
