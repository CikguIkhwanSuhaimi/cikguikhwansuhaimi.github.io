/* ---------- ORANG DI DARAT, ANJING, DAN BARANG PANGKALAN ----------
   Badan bertulang dan muka yang sama dengan kru dalam kapal (krMk, fcRig), tetapi berdiri di atas tanah dan dikawal oleh tugas ringkas.
   Koordinat dalam meter; W = kumpulan induk (y = 0 di tanah). Hadapan orang = -z bila ry = 0. */
const ORG={T:0,v:new THREE.Vector3(),a:new THREE.Vector3(),b:new THREE.Vector3()};
const orOk=()=>KRON.v&&FC.ok&&!!krG;
const ORP={stand:{y:.93,ln:.02,hl:.03,hr:-.02,kl:-.05,kr:-.03,sl:.04,sr:.08,sz:-.10,el:.18,er:.24},
  sit:{y:.60,ln:.12,hl:1.44,hr:1.38,kl:-1.40,kr:-1.30,sl:.50,sr:.55,sz:-.20,el:.70,er:.65},
  slump:{y:.60,ln:.42,hl:1.44,hr:1.38,kl:-1.40,kr:-1.30,sl:.75,sr:.75,sz:-.18,el:.60,er:.60},
  heel:{y:.31,ln:.22,hl:1.05,hr:.10,kl:-2.35,kr:-1.75,sl:.95,sr:.95,sz:-.20,el:.60,er:.60},
  kneel:{y:.52,ln:.10,hl:.02,hr:1.50,kl:-1.62,kr:-1.52,sl:.6,sr:.6,sz:-.12,el:1.3,er:1.3},
  bend:{y:.80,ln:.70,hl:.62,hr:.50,kl:-1.05,kr:-.95,sl:.9,sr:.9,sz:-.15,el:.4,er:.4},
  ready:{y:.86,ln:.22,hl:.46,hr:.40,kl:-.80,kr:-.72,sl:.55,sr:.55,sz:-.12,el:.9,er:.9}};
function orMk(W,k,o){o=o||{};const s=krW0;krW0=W;const A=krMk({k});krW0=s;A.S=o.S||[.97,1.0,.98,1.02,.96,1.01,.99,.98,1.0,1.03][k%10];A.p=new THREE.Vector3();A.ry=0;A.q={...ORP.stand};A.po='stand';A.h=rnd(0,6);A.v=0;A.path=[];A.sp=o.sp||1.25;A.lk=null;A.hy=A.hp=0;A.tR=new THREE.Vector3();A.tL=new THREE.Vector3();A.hR=null;A.hL=null;A.iR=A.iL=0;A.wr=.068;A.lift=0;A.id=rnd(0,9);A.gl=0;
  if(FC.g[k]){fcRig(A,k);if(A.fm)A.fm.visible=false;}
  if(o.tint){A.m2.material=A.m.material;A.m.material.color.setRGB(o.tint[0],o.tint[1],o.tint[2]);for(const c of A.B[1].children)if(c.isMesh&&c.geometry.type==='PlaneGeometry')c.visible=false;}
  A.sh=orShade(W,.62);return A;}
/* bayang lembut di bawah kaki dan barang */
let orShT=null;function orShade(W,r,rz,o){if(!orShT){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.45,'rgba(0,0,0,.62)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64);orShT=new THREE.CanvasTexture(c);}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:orShT,transparent:true,opacity:o||.42,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-40}));m.scale.set(r*2,1,(rz||r)*2);m.position.y=.02;m.renderOrder=9;W.add(m);m.material.userData.o0=m.material.opacity;if(BY.on)m.material.opacity*=.65;BY.bl.push(m);if(BY.bl.length>400)BY.bl=BY.bl.filter(b=>b.parent);return m;}
/* titik dalam bingkai badan: x kanan, y tinggi dari tanah, f ke depan (meter, skala badan) */
function orLoc(A,x,y,f,o){const s=Math.sin(A.ry),c=Math.cos(A.ry),S=A.S;return(o||new THREE.Vector3()).set(A.p.x+(c*x-s*f)*S,A.p.y+A.lift+y*S,A.p.z+(-s*x-c*f)*S);}
const orFace=(A,x,z)=>Math.atan2(-(x-A.p.x),-(z-A.p.z));
function orGo(A,pts,sp){A.path=pts.map(p=>[p[0],p[1]]);if(sp)A.sp=sp;}
/* badan rebah ke depan (meniarap): pusing sekitar pinggul, ikut cerun */
function orPit(A,t,dt){A.pit+=clamp((t.pi||0)-A.pit,-2.6*dt,2.6*dt);if(Math.abs(A.pit)<.001)return;const k=Math.sin(A.pit)*.93*A.S;A.G.position.x+=Math.sin(A.ry)*k;A.G.position.z+=Math.cos(A.ry)*k;A.G.rotation.set(-A.pit+(A.sl||0)*Math.min(1,A.pit),A.ry,0,'YXZ');}
function orStep(A,dt){const S=A.S,q=A.q;
  /* berjalan ikut titik */
  let vt=0;if(A.path.length){const g=A.path[0],dx=g[0]-A.p.x,dz=g[1]-A.p.z,L=Math.hypot(dx,dz);if(L<(A.path.length>1?.35:.06)){A.path.shift();}else{const d=angD(Math.atan2(-dx,-dz),A.ry);A.ry+=clamp(d*Math.min(1,dt*7),-4*dt,4*dt);vt=Math.abs(d)>1?0:A.sp*(A.path.length>1?1:Math.min(1,.18+L*1.4));const m=Math.min(L,A.v*dt);A.p.x+=dx/L*m;A.p.z+=dz/L*m;}}
  else if(A.tr!==undefined&&A.tr!==null){A.ry+=clamp(angD(A.tr,A.ry)*Math.min(1,dt*4),-2.6*dt,2.6*dt);}
  if(A.mv!==undefined)A.v=vt=A.mv;else A.v+=clamp(vt-A.v,-3.4*dt,3*dt);if(A.v<.02&&!vt)A.v=0;A.h+=A.v*dt/(.62+.16*Math.max(0,A.v-1.4))*Math.PI;
  const t=ORP[A.po]||KRP[A.po]||ORP.stand,e=Math.min(1,dt*(A.pr||3.6));if(A.nat){/* pegas: mula perlahan, sampai lembut */const V=A.qv||(A.qv={}),w=(A.pr||3.6)*1.7,h=Math.min(dt,.034);for(const k in q){const g=t[k]===undefined?0:t[k];V[k]=(V[k]||0)+(w*w*(g-q[k])-1.8*w*(V[k]||0))*h;q[k]+=V[k]*h;}}else for(const k in q)q[k]+=((t[k]===undefined?0:t[k])-q[k])*e;
  const en=Math.min(1,A.v/.8)*(1-.74*Math.min(1,A.pit||0)),rn=clamp((A.v-2.2)/1.6,0,1),sw=(.40+.34*rn)*en*Math.sin(A.h),lf=Math.cos(A.h),br=Math.sin(ORG.T*1.4+A.id)*.012;
  const sl=q.sl-sw*(.75+.5*rn),sr=q.sr+sw*(.75+.5*rn),el=q.el+en*.16+rn*.95,er=q.er+en*.16+rn*.95,hl=q.hl+sw+rn*.12,hr=q.hr-sw+rn*.12,kl=q.kl-(.10*en+(.75+.75*rn)*en*Math.max(0,lf)),kr=q.kr-(.10*en+(.75+.75*rn)*en*Math.max(0,-lf)),ln=q.ln+.03*en+.17*rn+(A.le||0);
  const sway=A.po==='stand'&&A.v<.1?Math.sin(ORG.T*.31+A.id*2)*.020:0;
  A.G.position.set(A.p.x+Math.cos(A.ry)*sway,A.p.y+A.lift+(q.y-.93)*S+Math.abs(Math.sin(A.h))*(.012+.03*rn)*en+(A.hop||0),A.p.z-Math.sin(A.ry)*sway);A.G.scale.setScalar(S);A.G.rotation.set(0,A.ry,0,'XYZ');if(A.pit!==undefined)orPit(A,t,dt);
  const B=A.B;B[0].rotation.set(0,A.tw?-A.tw*.4:0,-sway*1.2);B[1].rotation.set(-ln+br,A.tw||0,sway*1.1);
  /* kepala: pandang sasaran, atau meliar perlahan */
  let hy=Math.sin(ORG.T*.23+A.id*3)*.30,hp=-.04+Math.sin(ORG.T*.31+A.id)*.05;const eh=(.69+q.y)*S;if(A.lk){const dx=A.lk.x-A.p.x,dz=A.lk.z-A.p.z,d=Math.hypot(dx,dz);if(d>.2){hy=clamp(angD(Math.atan2(-dx,-dz),A.ry+(A.tw||0)*.6),-1.15,1.15);hp=clamp(Math.atan2(A.lk.y-(A.p.y+A.lift+eh),d),-.8,.62);}}else if(A.v>.3){hy*=.3;hp=-.10;}
  hp+=A.nod||0;A.hy+=clamp((hy-A.hy)*Math.min(1,dt*5),-3*dt,3*dt);A.hp+=clamp((hp-A.hp)*Math.min(1,dt*5),-2.5*dt,2.5*dt);B[2].rotation.set(clamp(A.hp+ln+(A.pit||0)*.85,-.75,A.pit>.5?1.2:1.0),A.hy*(A.pit>.5?.55:1),A.tilt||0);
  B[3].rotation.set(sl+br*2,0,-q.sz);B[5].rotation.set(sr+br*2,0,q.sz);B[4].rotation.set(el,0,0);B[6].rotation.set(er,0,0);
  B[7].rotation.set(hl,0,0);B[9].rotation.set(hr,0,0);B[8].rotation.set(kl,0,0);B[10].rotation.set(kr,0,0);const an=(h,k)=>clamp(-(h+k),-.5,.6);B[11].rotation.x=an(hl,kl);B[12].rotation.x=an(hr,kr);if(A.pit>.05){const u=A.pit/1.46;for(const b of[11,12])B[b].rotation.x+=(-1.25-B[b].rotation.x)*u;}
  if(A.nat)nkStep(A,dt);
  /* tangan */
  const wR=A.hR?1:0,wL=A.hL?1:0,f=Math.min(1,dt*(A.hs||9));if(A.hR)A.tR.lerp(A.hR,A.iR<.05?1:f);if(A.hL)A.tL.lerp(A.hL,A.iL<.05?1:f);A.iR+=clamp(wR-A.iR,-dt*2.6,dt*3.4);A.iL+=clamp(wL-A.iL,-dt*2.6,dt*3.4);const ss=x=>x*x*(3-2*x);
  if(A.iR>.001||A.iL>.001){if(A.nat)A.B[1].updateWorldMatrix(true,false);else A.G.updateMatrixWorld(true);if(A.iR>.001)krArm(A,1,A.tR,ss(A.iR));if(A.iL>.001)krArm(A,0,A.tL,ss(A.iL));}
  if(A.sh){A.sh.position.set(A.p.x,A.p.y+.02,A.p.z);A.sh.visible=A.G.visible;}
  if(A.fh&&A.G.visible)fcLive(A,A.fh,A.k,dt,0,0,0);}
/* ---- pose tangan yang biasa ---- */
const orHip=A=>{A.hR=orLoc(A,.215,1.02,.0,A._a||(A._a=new THREE.Vector3()));A.hL=orLoc(A,-.215,1.02,.0,A._b||(A._b=new THREE.Vector3()));};
const orFold=A=>{A.hR=orLoc(A,-.13,1.19,.245,A._a||(A._a=new THREE.Vector3()));A.hL=orLoc(A,.13,1.13,.215,A._b||(A._b=new THREE.Vector3()));};
const orFree=A=>{A.hR=A.hL=null;};
/* bercakap: tangan kanan bergerak mengikut cerita */
function orTalk(A,y){const t=ORG.T*1.0+A.id,k=Math.sin(t*.7);if(k>-.1){A.hR=orLoc(A,.20+.10*Math.sin(t*2.1),y+.10*Math.sin(t*3.0),.34+.06*Math.sin(t*1.7),A._a||(A._a=new THREE.Vector3()));}else A.hR=null;}

/* ---------- ANJING PANGKALAN ---------- */
function dogMk(W){const c1=DE?[.085,.075,.07]:[.43,.27,.14],c2=DE?[.46,.30,.16]:[.86,.81,.71],blk=[.05,.045,.04],M=new THREE.MeshLambertMaterial({vertexColors:true}),D={W,p:new THREE.Vector3(),ry:0,v:0,h:0,st:'sit',t:0,tail:0,hy:0,hp:0,sit:0,lie:0,q:1};
  const el=(x,y,z,rx,ry,rz,c,rt)=>{const g=new THREE.SphereGeometry(1,14,10);g.scale(rx,ry,rz);if(rt)g.rotateX(rt);g.translate(x,y,z);return{g,c};},mesh=(L,p)=>{const m=new THREE.Mesh(mergeGeos(L),M);p.add(m);return m;};
  /* badan licin: gelang bujur sepanjang tulang belakang [z, y, rx, ry], perut cerah, bulu bertona */
  const hs=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5;return v-Math.floor(v);},loft=(R,cf,n)=>{n=n||20;const p=[],c=[],ix=[],m=R.length;R.forEach((r,i)=>{for(let j=0;j<=n;j++){const a=j/n*6.2832,x=Math.sin(a),y=Math.cos(a);p.push((r[4]||0)+x*r[2],r[1]+y*r[3],r[0]);const q=cf(i/(m-1),y,x),k=.93+.14*hs(i,j%n);c.push(q[0]*k,q[1]*k,q[2]*k);}});
      for(let i=0;i<m-1;i++)for(let j=0;j<n;j++){const A=i*(n+1)+j,E=A+n+1;ix.push(A,A+1,E,A+1,E+1,E);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<m;i++){const A=i*(n+1),E=A+n,v=[N.getX(A)+N.getX(E),N.getY(A)+N.getY(E),N.getZ(A)+N.getZ(E)],l=Math.hypot(...v)||1;N.setXYZ(A,v[0]/l,v[1]/l,v[2]/l);N.setXYZ(E,v[0]/l,v[1]/l,v[2]/l);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;};
  const mix=(a,b,t)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*clamp(t,0,1)),LM=(R,cf,p,n)=>{const m=new THREE.Mesh(loft(R,cf,n),M);p.add(m);return m;};
  const G=D.G=new THREE.Group();W.add(G);const B=D.B=new THREE.Group();G.add(B);   /* asal badan = tengah, tinggi .40 */
  LM([[-.300,.035,.010,.010],[-.290,.030,.052,.062],[-.255,.012,.088,.108],[-.195,-.004,.108,.136],[-.12,-.006,.110,.138],[-.03,.008,.101,.118],[.06,.020,.092,.100],[.14,.018,.094,.100],[.21,.006,.100,.112],[.27,.004,.090,.104],[.315,.014,.060,.074],[.335,.022,.012,.014]],(u,y)=>DE?mix(c1,c2,(-y-.10)*2.4+(u<.2?.35:0)):mix(c1,c2,(-y-.38)*3.4+(u<.17?.5:0)),B,26);
  const N=D.N=new THREE.Group();N.position.set(0,.07,-.22);B.add(N);LM([[.070,-.055,.086,.098],[.020,-.005,.084,.096],[-.030,.050,.070,.080],[-.065,.105,.060,.068],[-.090,.150,.056,.060],[-.10,.185,.020,.020]],(u,y)=>DE?mix(c1,c2,(-y-.05)*2.2):mix(c1,c2,(-y-.15)*3),N,20);
  const H=D.H=new THREE.Group();H.position.set(0,.165,-.105);N.add(H);LM([[.080,.020,.012,.014],[.070,.022,.046,.050],[.035,.024,.070,.066],[-.005,.018,.074,.066],[-.040,.008,.062,.055],[-.066,-.004,.046,.042],[-.095,-.012,.036,.033],[-.130,-.015,.031,.028],[-.158,-.014,.026,.024],[-.172,-.012,.008,.009]],(u,y,x)=>DE?mix(c1,c2,(-y+.05)*2.4+(u>.55?.15:0)):(Math.abs(x)<.30&&y>0?c2:mix(c1,c2,(u-.52)*5+(-y-.55)*2)),H,20);
  mesh([el(0,.002,-.168,.016,.013,.012,blk),el(-.038,.034,-.052,.0115,.0125,.010,blk),el(.038,.034,-.052,.0115,.0125,.010,blk),el(-.040,.038,-.060,.0028,.0028,.0028,[1,1,1]),el(.036,.038,-.060,.0028,.0028,.0028,[1,1,1])],H);
  D.jw=mesh([el(0,0,-.045,.026,.012,.056,c2),el(0,.009,-.052,.015,.005,.044,[.72,.30,.32])],H);D.jw.position.set(0,-.036,-.050);
  D.er=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.050,.066,.012);mesh(DE?[el(0,.045,0,.024,.058,.012,c1),el(0,.040,-.007,.015,.042,.007,[.42,.27,.20])]:[el(s*.018,-.030,-.004,.011,.050,.034,[c1[0]*.66,c1[1]*.66,c1[2]*.66])],e);H.add(e);return e;});
  D.tl=new THREE.Group();D.tl.position.set(0,.045,.305);B.add(D.tl);LM([[-.02,0,.028,.028],[.05,.020,.030,.030],[.12,.055,.031,.031],[.175,.100,.026,.028],[.205,.145,.016,.019],[.215,.170,.003,.003]],(u)=>DE?c1:mix(c1,c2,(u-.66)*8),D.tl,12);
  D.L=[[-.062,-.03,-.185],[.062,-.03,-.185],[-.066,.0,.215],[.066,.0,.215]].map((p,i)=>{const f=i<2,u=new THREE.Group();u.position.set(...p);B.add(u);const k=new THREE.Group();k.position.set(0,f?-.185:-.195,f?.0:.020);
    const lg=(R,cf,P)=>{const g=loft(R.map(r=>[r[0],-(r[1]),r[2],r[3]]),cf,14);g.rotateX(-Math.PI/2);const q=g.attributes.position;const m=new THREE.Mesh(g,M);P.add(m);return m;};
    lg(f?[[.055,0,.010,.012],[.040,0,.034,.044],[-.02,0,.044,.054],[-.09,0,.034,.040],[-.15,0,.026,.030],[-.200,0,.021,.024]]:[[.070,0,.012,.014],[.050,0,.040,.060],[-.02,0,.054,.086],[-.09,.004,.044,.064],[-.15,.012,.030,.038],[-.205,.020,.021,.025]],(t)=>DE?mix(c1,c2,(t-.55)*4):mix(c1,c2,(t-.72)*5),u);u.add(k);
    lg([[.012,0,.021,.024],[-.05,0,.019,.021],[-.12,0,.017,.019],[-.160,0,.020,.022],[-.178,0,.012,.014]],()=>c2,k);mesh([el(0,-.176,-.018,.024,.017,.038,c2),el(-.012,-.180,-.046,.009,.009,.012,mix(c2,blk,.25)),el(.012,-.180,-.046,.009,.009,.012,mix(c2,blk,.25))],k);return{u,k};});
  D.sh=orShade(W,.24,.42,.4);return D;}
/* gerak: D.to=[x,z] sasaran, D.sp laju; st 'sit','lie','stand','play' bila sampai */
function dogStep(D,dt){D.t+=dt;let vt=0;if(D.to){let dx=D.to[0]-D.p.x,dz=D.to[1]-D.p.z;const L=Math.hypot(dx,dz);if(L<(D.r||.35)){D.to=null;}else{dx/=L;dz/=L;
      for(const o of D.ob||[]){const x=D.p.x-o[0],z=D.p.z-o[1],d=Math.hypot(x,z),R=o[2]+.55;if(d<R&&d>.01){const w=(R-d)/R*2.2,s=(dx*z-dz*x)>0?1:-1;dx+=x/d*w-z/d*s*w*-.8;dz+=z/d*w+x/d*s*w*-.8;}}
      const w=Math.atan2(-dx,-dz),d=angD(w,D.ry);D.ry+=clamp(d*Math.min(1,dt*8),-5*dt,5*dt);vt=(D.sp||2.2)*(Math.abs(d)>1.2?.25:1)*Math.min(1,.3+L*.8);}}
  D.v+=clamp(vt-D.v,-7*dt,5*dt);if(!vt&&D.v<.05)D.v=0;D.p.x-=Math.sin(D.ry)*D.v*dt;D.p.z-=Math.cos(D.ry)*D.v*dt;
  for(const o of D.ob||[]){const x=D.p.x-o[0],z=D.p.z-o[1],d=Math.hypot(x,z),R=o[2]+.24;if(d<R&&d>.001){D.p.x=o[0]+x/d*R;D.p.z=o[1]+z/d*R;}}
  if(!D.to&&D.fc!==undefined&&D.fc!==null&&D.v<.1)D.ry+=clamp(angD(D.fc,D.ry)*Math.min(1,dt*4),-3*dt,3*dt);
  const mv=D.v>.15,s1=!mv&&D.st==='sit'?1:0,l1=!mv&&D.st==='lie'?1:0,e=Math.min(1,dt*5);D.sit+=(s1-D.sit)*e;D.lie+=(l1-D.lie)*e;const S=D.sit,Y=D.lie,rn=clamp((D.v-2.6)/1.4,0,1),am=Math.min(1,D.v/1.2)*(.45+.42*rn);D.h+=D.v*dt*(rn>.5?5.4:8.2);
  const gt=rn>.5?[0,.55,Math.PI+.3,Math.PI+.8]:[0,Math.PI,Math.PI,0];
  D.G.position.set(D.p.x,D.p.y,D.p.z);D.G.rotation.y=D.ry;D.B.position.y=.395-.075*S-.265*Y+Math.abs(Math.sin(D.h))*(.012+.05*rn)*Math.min(1,D.v)+(D.hop||0);D.B.rotation.x=.62*S+Math.sin(D.h+.6)*.13*rn;
  D.L.forEach((l,i)=>{const f=i<2,a=Math.sin(D.h+gt[i])*am,b=Math.max(0,Math.cos(D.h+gt[i]))*am;l.u.rotation.x=a+(f?-.62*S+1.45*Y:(1.15*S)+1.25*Y)*1;l.k.rotation.x=f?-b*1.3-.0*S-.0*Y:b*.9+(-1.75*S)-2.30*Y+(1-S-Y)*-.0;if(f&&Y>.01)l.k.rotation.x=-b-.0;});
  const wg=D.wag||0;D.tl.rotation.set(-.2+.5*S-.35*rn,Math.sin(D.t*(9+wg*7))*(.12+wg*.62),0);
  let hy=Math.sin(D.t*.6)*.25,hp=0;if(D.lk){const dx=D.lk.x-D.p.x,dz=D.lk.z-D.p.z,d=Math.hypot(dx,dz);if(d>.12){hy=clamp(angD(Math.atan2(-dx,-dz),D.ry),-1.2,1.2);hp=clamp(Math.atan2(D.lk.y-(D.p.y+.68-.05*S-.28*Y),d),-.7,.8);}}
  if(D.snf)hp=-.9;D.hy+=(hy-D.hy)*Math.min(1,dt*7);D.hp+=(hp-D.hp)*Math.min(1,dt*7);D.N.rotation.set(-.50*S-.55*Y*0+(D.snf?-1.0:0)+D.hp*.35,D.hy*.45,0);D.H.rotation.set(D.hp*.65-(D.snf?.0:0),D.hy*.55,D.ti||0);
  D.bk=Math.max(0,(D.bk||0)-dt*5);D.jw.rotation.x=-(.10+.16*Math.max(0,Math.sin(D.t*13))*(D.v>1||wg>.3?1:.3)+.55*D.bk);D.er.forEach((q,i)=>{q.rotation.z=(i?-1:1)*(.10+.25*rn+.05*Math.sin(D.t*2+i));});sprDog(D,dt);
  D.sh.position.set(D.p.x,.02,D.p.z);D.sh.rotation.y=D.ry;D.sh.visible=D.G.visible;}
function dogBark(D,v){D.bk=1;if(!AC||muted)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.8;o.type='sawtooth';o.frequency.setValueAtTime(230,t);o.frequency.linearRampToValueAtTime(420,t+.04);o.frequency.exponentialRampToValueAtTime(170,t+.16);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16*v,t+.02);g.gain.exponentialRampToValueAtTime(.0004,t+.19);o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+.2);noiseBurst(.10,'bandpass',1200,500,.10*v);}

/* ---------- BARANG: satu mesh gabungan setiap kumpulan ---------- */
const OB={M:null};const obM=()=>OB.M||(OB.M=new THREE.MeshLambertMaterial({vertexColors:true}));
const oB=(x,y,z,X,Y,Z,c,ry,rx,rz)=>{const g=new THREE.BoxGeometry(x,y,z);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);g.translate(X,Y,Z);return{g,c};};
const oC=(r,h,X,Y,Z,c,ax,r2,n)=>{const g=new THREE.CylinderGeometry(r2===undefined?r:r2,r,h,n||16);if(ax==='x')g.rotateZ(Math.PI/2);if(ax==='z')g.rotateX(Math.PI/2);g.translate(X,Y,Z);return{g,c};};
const oT=(R,r,X,Y,Z,c,ax,a)=>{const g=new THREE.TorusGeometry(R,r,8,22,a||6.2832);if(ax==='x')g.rotateY(Math.PI/2);if(ax==='y')g.rotateX(Math.PI/2);g.translate(X,Y,Z);return{g,c};};
const OCO=DE?[.27,.285,.29]:[.30,.32,.215],OCD=[.075,.075,.07],OCW=[.42,.31,.19],OCK=[.055,.055,.055],OCC=DE?[.36,.37,.35]:[.40,.38,.27];
const obAdd=(W,L,x,z,ry,sx,sz)=>{const m=new THREE.Mesh(byCol(mergeGeos(L),.62),obM());m.position.set(x,0,z);m.rotation.y=ry||0;W.add(m);if(sx){const s=orShade(W,sx,sz||sx,.45);s.position.set(x,.018,z);s.rotation.y=ry||0;m.sh=s;}return m;};
const obCrate=(w,h,d)=>{const L=[oB(w,h,d,0,h/2,0,OCW)],e=[OCW[0]*.72,OCW[1]*.72,OCW[2]*.72];for(const s of[-1,1]){for(const y of[.05,h-.05]){L.push(oB(w+.03,.07,.02,0,y,s*(d/2+.008),e));L.push(oB(.02,.07,d+.03,s*(w/2+.008),y,0,e));}for(const u of[-1,1])L.push(oB(.07,h,.022,u*(w/2-.03),h/2,s*(d/2+.009),e));}return L;};
/* roda: tayar bertelapak, rim dan nat */
const obWheel=(R,w,X,Y,Z,s)=>{const L=[oC(R,w,X,Y,Z,OCK,'x',undefined,22),oC(R*.60,w+.02,X,Y,Z,OCO,'x',undefined,18),oC(R*.24,w+.06,X,Y,Z,[OCO[0]*.7,OCO[1]*.7,OCO[2]*.7],'x')];for(let i=0;i<5;i++){const a=i/5*6.283;L.push(oC(.014,w+.05,X,Y+Math.sin(a)*R*.38,Z+Math.cos(a)*R*.38,[.5,.5,.46],'x',undefined,6));}for(let i=0;i<18;i++){const a=i/18*6.283;L.push(oB(w*.96,.03,.045,X,Y+Math.sin(a)*(R+.004),Z+Math.cos(a)*(R+.004),[.04,.04,.04],0,-a+Math.PI/2));}return L;};
/* jeep / Kübelwagen: hadapan = -z */
function obJeep(){const o=OCO,d=[o[0]*.62,o[1]*.62,o[2]*.62],L=[oB(1.24,.44,2.0,0,.68,.36,o),oB(1.10,.10,2.0,0,.50,.36,d),oB(1.0,.42,.98,0,.75,-1.12,o),oB(.98,.04,.96,0,.975,-1.12,[o[0]*1.08,o[1]*1.08,o[2]*1.08]),oB(1.06,.44,.05,0,.74,-1.63,d)];
  for(let i=0;i<7;i++)L.push(oB(.045,.34,.02,-.30+i*.1,.76,-1.665,OCD));for(const s of[-1,1]){L.push(oC(.085,.05,s*.43,.80,-1.665,[.85,.85,.74],'z'),oB(.34,.05,.92,s*.62,.86,-1.18,o),oB(.34,.26,.05,s*.62,.74,-1.63,o),oB(.05,.62,.05,s*.56,1.22,-.60,o),oB(.30,.05,.86,s*.62,.86,.86,o),oB(.44,.10,.44,s*.30,.90,.18,[.20,.20,.14]),oB(.44,.44,.09,s*.30,1.12,.42,[.20,.20,.14],0,.16));for(const z of[-1.06,.98])L.push(...obWheel(.37,.18,s*.68,.37,z));}
  L.push(oB(1.17,.05,.05,0,1.52,-.60,o),oB(1.17,.05,.05,0,1.02,-.60,o),oB(.03,.50,.04,0,1.27,-.60,o),oB(1.30,.12,.08,0,.52,-1.76,d),oB(1.24,.12,.08,0,.52,1.42,d),oB(1.0,.10,.40,0,.88,1.02,[.20,.20,.14]),oT(.18,.014,-.30,1.10,-.30,OCD),...obWheel(.35,.16,0,0,0).map(q=>{q.g.rotateY(Math.PI/2).translate(.12,.98,1.50);return q;}));return L;}
/* trak kru berbangku (GMC / Opel Blitz): hadapan = -z, lantai belakang y = 1.05 */
const TRK={fl:1.05,seat:1.50,n:5};
function obTruckW(){const L=[];for(const s of[-1,1])L.push([.46,.26,s*.88,-2.70],[.46,.44,s*.84,1.05],[.46,.44,s*.84,2.25]);return L;}
function obTruck(){const o=OCO,d=[o[0]*.6,o[1]*.6,o[2]*.6],w=[.33,.27,.18],L=[oB(.86,.20,6.2,0,.74,.2,d),oB(1.20,.62,1.30,0,1.18,-2.72,o),oB(1.24,.05,1.32,0,1.505,-2.72,[o[0]*1.08,o[1]*1.08,o[2]*1.08]),oB(1.16,.66,.06,0,1.14,-3.40,d),oB(1.86,.72,.10,0,1.42,-2.04,o),oB(1.86,.10,1.24,0,.98,-1.46,[o[0]*.6,o[1]*.6,o[2]*.6]),oB(1.6,.36,.46,0,1.21,-1.06,[.20,.20,.14]),oB(1.6,.50,.10,0,1.62,-.80,[.20,.20,.14]),oB(.06,.62,1.24,-.90,1.32,-1.46,o),oB(.06,.62,1.24,.90,1.32,-1.46,o),oB(2.2,.13,.12,0,.76,-3.62,d)];
  for(let i=0;i<8;i++)L.push(oB(.05,.52,.03,-.42+i*.12,1.16,-3.44,OCD));
  for(const s of[-1,1]){L.push(oB(.06,.62,.06,s*.88,2.10,-2.04,o),oC(.12,.08,s*.62,1.34,-3.36,[.85,.85,.74],'z'),oB(.46,.06,1.30,s*.84,1.20,-2.76,o),oB(.46,.42,.06,s*.84,1.02,-3.40,o),
      oB(.05,.34,3.5,s*1.02,1.26,1.42,o),oB(.05,.09,3.5,s*1.02,1.60,1.42,w),oB(.05,.09,3.5,s*1.02,1.82,1.42,w),oB(.36,.05,3.4,s*.80,TRK.seat,1.42,w));for(let i=0;i<5;i++)L.push(oB(.07,.86,.07,s*1.03,1.44,-.28+i*.86,d));for(let i=0;i<4;i++)L.push(oB(.05,.44,.05,s*.66,1.27,0+i*.95,w));
      }
  L.push(oB(2.10,.10,3.6,0,TRK.fl-.05,1.42,w),oB(2.08,.80,.06,0,1.45,-.36,o),oB(1.80,.06,.06,0,2.40,-2.04,o),oB(.05,.60,.05,0,2.10,-2.04,o),oT(.20,.016,-.42,1.92,-1.80,OCD));return L;}
function obAmb(){const o=OCO,d=[o[0]*.6,o[1]*.6,o[2]*.6],W=[.86,.86,.82],R=[.72,.08,.07],L=[oB(.86,.20,5.0,0,.70,.1,d),oB(1.20,.60,1.20,0,1.14,-2.30,o),oB(1.24,.05,1.22,0,1.455,-2.30,o),oB(1.16,.62,.06,0,1.10,-2.92,d),oB(1.90,1.30,1.10,0,1.56,-1.22,o),oB(1.70,.46,.04,0,1.98,-1.785,[.16,.20,.22]),oB(2.06,1.75,2.70,0,1.75,.72,o),oB(2.10,.06,2.76,0,2.64,.72,d),oB(2.0,.13,.12,0,.72,-3.10,d),oB(1.4,.10,.36,0,.50,2.24,d),oB(1.30,1.45,.03,0,1.66,2.075,[.10,.10,.10])];
  for(const s of[-1,1]){L.push(oC(.11,.07,s*.60,1.28,-2.90,[.85,.85,.74],'z'),oB(.46,.06,1.20,s*.80,1.14,-2.34,o),oB(.62,1.45,.05,s*1.34,1.66,2.20,o,s*-.35),oB(.02,.80,.80,s*1.035,1.80,.60,W),oB(.022,.54,.18,s*1.040,1.80,.60,R),oB(.022,.18,.54,s*1.040,1.80,.60,R),oB(.03,.42,.62,s*.95,1.98,-1.20,[.16,.20,.22]),...obWheel(.42,.24,s*.84,.42,-2.28),...obWheel(.42,.40,s*.80,.42,1.35));}
  L.push(oB(.40,.17,.02,0,2.52,2.085,W),oB(.14,.045,.024,0,2.52,2.09,R),oB(.045,.14,.024,0,2.52,2.09,R));L.push(oB(.55,.06,2.2,-.55,1.06,.75,[.80,.80,.74]),oB(.55,.06,2.2,.55,1.06,.75,[.80,.80,.74]));return L;}
/* kerusi lipat, radio lapangan, basikal, tangga kerja, beg galas, kotak alat */
const obChair=()=>{const L=[oB(.42,.03,.40,0,.45,0,OCW),oB(.42,.20,.025,0,.80,.19,OCW,0,.12)];for(const s of[-1,1]){L.push(oB(.03,.50,.03,s*.19,.225,-.16,OCD),oB(.03,.92,.03,s*.19,.44,.17,OCD,0,.09));}return L;};
const obRadio=()=>[oB(.46,.30,.24,0,.15,0,DE?[.10,.09,.08]:[.32,.19,.10]),oB(.40,.24,.01,0,.15,-.122,[.55,.47,.30]),oC(.075,.02,-.10,.15,-.13,[.18,.15,.10],'z'),oB(.16,.06,.012,.10,.20,-.128,[.92,.80,.45]),oC(.022,.03,.05,.09,-.135,OCD,'z'),oC(.022,.03,.15,.09,-.135,OCD,'z'),oB(.18,.02,.03,0,.32,0,OCD),oC(.003,.6,.20,.60,.05,[.6,.6,.6])];
const obBag=()=>[oC(.155,.60,0,.30,0,OCC,0,.145),oC(.145,.07,0,.635,0,OCC,0,.045),oC(.045,.07,0,.705,0,OCC,0,.075),oT(.047,.010,0,.672,0,[.75,.72,.6],'y')];
const obBox=()=>[oB(.44,.17,.20,0,.085,0,DE?[.22,.24,.25]:[.42,.14,.10]),oB(.30,.02,.02,0,.235,0,OCD),oB(.02,.07,.02,-.14,.20,0,OCD),oB(.02,.07,.02,.14,.20,0,OCD)];
const obStand=h=>{const L=[oB(1.1,.05,.8,0,h,0,OCW)];for(const s of[-1,1])for(const u of[-1,1])L.push(oB(.05,h,.05,s*.50,h/2,u*.35,[.50,.42,.10]));for(let i=1;i<4;i++)L.push(oB(.04,.04,.74,-.50,h*i/4,0,[.50,.42,.10]));for(const s of[-1,1])L.push(oB(.03,Math.hypot(h,.95),.03,0,h/2,s*.36,[.50,.42,.10],0,0,s*.72));return L;};
const obBike=()=>{const c=[.07,.09,.07],L=[],tb=(a,b,r)=>{const v=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=v.length(),g=new THREE.CylinderGeometry(r||.014,r||.014,l,8);g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(UP0,v.normalize())));g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);L.push({g,c});};
  for(const z of[-.52,.52]){L.push(oT(.33,.016,0,.34,z,OCK,'x'),oC(.02,.08,0,.34,z,c,'x'));for(let i=0;i<8;i++){const a=i/8*3.1416;L.push(oB(.003,.65,.003,0,.34,z,[.5,.5,.5],0,a));}}
  tb([0,.34,.52],[0,.30,.05]);tb([0,.34,.52],[0,.80,.16]);tb([0,.30,.05],[0,.84,.17]);tb([0,.30,.05],[0,.74,-.32]);tb([0,.80,.16],[0,.82,-.34]);tb([0,.34,-.52],[0,.95,-.30]);tb([-.24,.98,-.24],[.24,.98,-.24]);L.push(oB(.16,.05,.24,0,.89,.20,[.22,.12,.06]),oB(.02,.40,.02,.12,.19,.05,c,0,0,.5));return L;};
