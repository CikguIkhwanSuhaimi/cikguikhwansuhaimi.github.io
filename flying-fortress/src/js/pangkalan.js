/* ---------- PANGKALAN HIDUP DI MENU UTAMA ----------
   Kapal pemain sendiri di hardstand (lubang, tampalan dan tanda misi ikut kempen), krew berehat, mekanik bekerja, anjing, radio, cuaca ikut musim.
   PB.g = bingkai kapal di atas tanah: x kanan, y = 0 di tanah, -z ke hidung (meter). */
const pbReady=()=>orOk()&&INT.ok&&(GLB.on||HE.on)&&airfield&&AFX.slots.length>8&&NET.role!=='client';
const pbCamp=()=>camp||saved||null;
const pbKey=()=>{const c=pbCamp();return c?[c.th,c.m,c.date,c.kills,(c.fallen||[]).length,(c.holes||[]).length,pbMood(c)].join():'x';};
function pbWx(){const c=pbCamp(),n=c?(c.m||0)*7+(c.date?Math.floor(c.date/864e5):0):new Date().getDate();const L=['clear','dawn','clear','over','dawn','haze','clear','fog'];return c?L[((n%8)+8)%8]:'dawn';}
/* bingkai di atas slot: roda utama di (s.x, s.z), kapal menghadap ry */
function pbPlace(si){const s=AFX.slots[si],a=s.ry,q={x:s.x,z:s.z-WPIV.z};airfield.position.set(-q.x,-3.4,-q.z);setTilt(TAIL0,0,a);
  if(!PB.g){PB.r=new THREE.Group();PB.g=new THREE.Group();PB.r.add(PB.g);airfield.add(PB.r);PB.r.userData.net=1;}
  PB.r.position.set(s.x,.10,s.z);PB.r.rotation.y=a;PB.g.position.z=-WPIV.z;PB.r.visible=true;PB.si=si;TILT.updateMatrixWorld(true);}
function pbClear(){if(!PB.g)return;for(const A of PB.A)PB.g.remove(A.G);PB.A.length=0;const k=PB.g.children.slice();k.forEach(o=>PB.g.remove(o));PB.dog=null;PB.ball=null;}
/* figura kotak lama dekat hardstand kita disorok: di sini ada orang sebenar */
function pbNear(s,R){const M=new THREE.Matrix4(),V=new THREE.Vector3(),Z=new THREE.Matrix4().makeScale(0,0,0);for(const m of[AFX.figs,AFX.vb,AFX.vj,AFX.vt]){if(!m)continue;for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);V.setFromMatrixPosition(M);if(Math.hypot(V.x-s.x,V.z-s.z)<R)m.setMatrixAt(i,Z);}m.instanceMatrix.needsUpdate=true;}
  /* kapal parkir terdekat sahaja, roda hanya untuk yang jelas kelihatan (jimat ~150k segi tiga di fon) */
  {const L=[];for(let i=0;i<AFX.park.count;i++){const m=new THREE.Matrix4();AFX.park.getMatrixAt(i,m);V.setFromMatrixPosition(m);const d=Math.hypot(V.x-s.x,V.z-s.z);if(d>38)L.push([d,m]);}L.sort((a,b)=>a[0]-b[0]);L.slice(0,10).forEach(([d,m],i)=>{AFX.park.setMatrixAt(i,m);AFX.gear.setMatrixAt(i,m);});AFX.park.count=Math.min(10,L.length);AFX.gear.count=Math.min(DE?3:4,L.length);AFX.park.instanceMatrix.needsUpdate=AFX.gear.instanceMatrix.needsUpdate=true;}
  if(AFX.wk)AFX.wk=AFX.wk.filter(w=>Math.hypot(w.x-s.x,w.z-s.z)>R+30);if(AFX.mvF)AFX.mvF.count=AFX.wk.length;}
function pbOn(){if(!pbReady())return false;const kc=camp;camp=pbCamp();
  fighters.slice().forEach(removeFighter);escorts.forEach(e=>scene.remove(e.m));escorts.length=0;try{clearFlak();}catch(e){}flakRate=0;for(const p of parts)p.age=p.life;DLT.L.length=0;bullets.splice(0).forEach(b=>{b.mesh.visible=false;bpool.push(b);});
  AL=0;P.v=0;P.sink=0;SPEED=0;CLG=1;P.cut=true;P.m.userData.props.forEach(q=>{q.userData.sp=0;});weather=PB.wx=pbWx();{const t=curTh;if(camp&&camp.th)curTh=camp.th;applyWeather(weather);curTh=t;}clouds.forEach(c=>placeCloud(c,false));wingmen.forEach(w=>{w.m.visible=false;});fars.forEach(f=>{f.m.visible=false;});
  gearGroup.visible=true;airfield.visible=true;useCruiseGround(false);groundTex.repeat.set(62.5,62.5);groundTile=960;ground.position.y=-3.4;GROT.on=true;GROT.ox=groundTex.offset.x;GROT.oy=groundTex.offset.y;GROT.x=GROT.x0=GROT.z=GROT.z0=0;
  const si=pbSlot();AFX.rsv=[si];afSetup('land');AFX.rsv=null;pbPlace(si);pbNear(AFX.slots[si],75);
  try{if(camp){holesLoad();refreshLivery();}}catch(e){}
  PB.wet=weather==='fog'||weather==='over';pbClear();STG.cast='work';pbPad();pbCast();pbTally(PB.g);camp=kc;$('frost').style.opacity=0;PB.on=true;PB.key=pbKey();PB.t=0;PB.sh=0;PB.st=0;pbShot(0);return true;}
const pbSlot=()=>{let b=0,bd=1e9;AFX.slots.forEach((s,i)=>{const d=Math.hypot(s.x-(DE?-330:-520),s.z-(DE?-700:-760));if(d<bd){bd=d;b=i;}});return b;};
/* keluar: garaj dan permulaan misi memanggil resetFleet, jadi di sini hanya barang menu sendiri */
function pbOff(){if(!PB.on)return;PB.on=false;PB.g&&(PB.r.visible=false);pbClear();P.cut=false;if(PB.fall)PB.fall.visible=false;camera.up.set(0,1,0);GROT.on=false;if(P.m.userData.crew)P.m.userData.crew.visible=true;}
/* papak konkrit / tanah padat di bawah kapal, bertompok minyak */
function pbPad(){const W=PB.g;if(!PB.pdT){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');let r=7;const R=()=>(r=(r*9301+49297)%233280)/233280;
    if(DE){g.fillStyle='#6d6248';g.fillRect(0,0,1024,1024);for(let i=0;i<5200;i++){g.fillStyle=['rgba(96,104,58,.30)','rgba(130,116,84,.26)','rgba(76,64,44,.26)'][i%3];g.beginPath();g.ellipse(R()*1024,R()*1024,2+R()*14,1+R()*7,R()*3,0,7);g.fill();}}
    else{g.fillStyle='#77797a';g.fillRect(0,0,1024,1024);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=112+R()*18|0;g.fillStyle=`rgb(${v},${v+1},${v+1})`;g.fillRect(x*128+1.5,y*128+1.5,125,125);}for(let i=0;i<9000;i++){const v=R()<.5?70:150;g.fillStyle=`rgba(${v},${v},${v},.13)`;g.fillRect(R()*1024,R()*1024,1+R()*3,1+R()*3);}
      g.strokeStyle='rgba(40,40,40,.35)';g.lineWidth=1.4;for(let i=0;i<14;i++){let x=R()*1024,y=R()*1024;g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){x+=(R()-.5)*60;y+=(R()-.5)*60;g.lineTo(x,y);}g.stroke();}}
    const oil=(X,Z,s)=>{const x=512+X/42*1024,y=512+Z/42*1024;for(let i=0;i<9;i++){const q=g.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,'rgba(18,15,12,.30)');q.addColorStop(1,'rgba(18,15,12,0)');g.save();g.translate((R()-.5)*s*1.4,(R()-.5)*s*1.4);g.fillStyle=q;g.beginPath();g.arc(x,y,s,0,7);g.fill();g.restore();}};
    for(const x of(DE?[-3.1,3.1]:[-7.2,-3.2,3.2,7.2]))oil(x,-2.4,14);oil(DE?-2:-3.2,0,9);oil(DE?2:3.2,0,9);PB.pdT=new THREE.CanvasTexture(c);PB.pdT.anisotropy=8;}
  const m=PB.pad=new THREE.Mesh(new THREE.CircleGeometry(21,48).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:PB.pdT,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-32,depthWrite:false}));m.position.set(0,.0,WPIV.z);m.renderOrder=8;const sn=PB.sn=GSN.s.value;if(PB.wet&&sn<.35)m.material.color.setScalar(.62);m.material.emissive=new THREE.Color(.30*sn,.31*sn,.33*sn);W.add(m);
  /* bayang kapal: badan, sayap, ekor */
  const S=(x,z,rx,rz,o)=>{const q=orShade(W,rx,rz,o);q.position.set(x,.012,z);};if(DE){S(0,-3.4,12.5,2.6,.55);S(0,-1,1.7,8.6,.55);S(0,7.0,4.0,1.3,.35);}else{S(0,-4.6,17,2.9,.55);S(0,-.5,2.0,11.5,.60);S(0,9.2,6.6,1.7,.35);}
  if(PB.wet&&sn<.35)for(const [x,z,a,b] of[[-9,-16,2.6,1.3],[5,-17,3.2,1.6],[-3,-22,2.2,1.0],[8,-10,1.8,1.1],[-12,-9,2.4,1.2]]){const p=new THREE.Mesh(new THREE.CircleGeometry(1,22).rotateX(-Math.PI/2),new THREE.MeshPhongMaterial({color:0x8fa0ab,transparent:true,opacity:.34,depthWrite:false,shininess:120,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-36}));p.scale.set(a,1,b);p.position.set(x,.014,z);p.renderOrder=9;W.add(p);}}
/* titik pada permukaan sebenar kapal */
const _pbR=new THREE.Raycaster();function pbHit(o,d,far){const a=new THREE.Vector3(...o),b=new THREE.Vector3(...d);PB.g.updateWorldMatrix(true,false);PB.g.localToWorld(a);b.transformDirection(PB.g.matrixWorld);_pbR.set(a,b.normalize());_pbR.far=far||6;_pbR.near=0;P.m.updateMatrixWorld(true);let h=null;const T=[];P.m.traverse(m=>{if(m.isMesh&&!m.isSkinnedMesh&&m.visible&&m.geometry.attributes.position&&m!==P.m.userData.intM&&!P.m.userData.props.some(q=>{let w=m;while(w){if(w===q)return true;w=w.parent;}return false;})&&!(P.m.userData.crew&&(()=>{let q=m;while(q){if(q===P.m.userData.crew)return true;q=q.parent;}return false;})()))T.push(m);});
  for(const m of T){let v=true,q=m;while(q&&q!==P.m){if(!q.visible)v=false;q=q.parent;}if(!v||m.userData.tally)continue;const s=m.material.side;let L=[];try{m.raycast(_pbR,L);}catch(e){}for(const x of L)if(!h||x.distance<h.distance)h=x;}
  return h?{p:PB.g.worldToLocal(h.point.clone()),d:h.distance,h}:null;}
/* tanda misi di sisi kiri hidung: bom kuning setiap misi, silang setiap musuh; grid dilekapkan pada kulit sebenar */
function pbTally(W){const c=pbCamp();if(PB.tal){PB.tal.parent&&PB.tal.parent.remove(PB.tal);PB.tal=null;}if(!c)return;const n=Math.min(40,c.m||0),k=Math.min(40,c.kills||0);if(!n&&!k)return;
  const cv=document.createElement('canvas');cv.width=512;cv.height=256;const g=cv.getContext('2d');const bomb=(x,y)=>{g.fillStyle='#e8c23a';g.beginPath();g.ellipse(x,y+3,6.5,13,0,0,7);g.fill();g.beginPath();g.moveTo(x-8,y-21);g.lineTo(x+8,y-21);g.lineTo(x+3,y-6);g.lineTo(x-3,y-6);g.closePath();g.fill();},mk=(x,y)=>{if(DE){g.fillStyle='#e9e6da';g.fillRect(x-3,y-14,6,28);g.fillStyle='#b3261c';g.fillRect(x-3,y-14,6,6);}else{g.fillStyle='#f1eee2';g.fillRect(x-10,y-10,20,20);g.fillStyle='#14161a';g.fillRect(x-8.5,y-3,17,6);g.fillRect(x-3,y-8.5,6,17);}};
  for(let i=0;i<n;i++)bomb(24+(i%16)*30,36+(i/16|0)*52);const y0=Math.max(1,Math.ceil(n/16))*52+34;for(let i=0;i<k&&y0+(i/16|0)*28<248;i++)mk(24+(i%16)*30,y0+(i/16|0)*28);
  const nu=6,nv=3,uv=[],ix=[];let pos=[],ok=false;const t=new THREE.CanvasTexture(cv);t.anisotropy=8;
  /* cari kulit yang rata: beberapa petak dicuba, ditolak kalau ada tingkap, senapang atau lipatan */
  for(const [z0,y0] of DE?[[-3.6,3.22],[-3.4,3.26]]:[[-8.3,2.55],[-8.2,2.7]]){pos=[];uv.length=0;ok=true;const w=DE?1.15:1.5,hh=w/2;let px=null;
    for(let j=0;j<=nv&&ok;j++)for(let i=0;i<=nu;i++){const z=z0+w*i/nu,y=y0+hh*j/nv,h=pbHit([-2.15,y,z],[1,0,0],2);if(!h||h.p.x>-.25||(px!==null&&i&&Math.abs(h.p.x-px)>.16)){ok=false;break;}px=h.p.x;const q=P.m.worldToLocal(PB.g.localToWorld(new THREE.Vector3(h.p.x-.014,h.p.y,h.p.z)));pos.push(q.x,q.y,q.z);uv.push(i/nu,j/nv);}
    if(ok){PB.tz=[z0+w/2,y0+hh/2];break;}}
  if(!ok)return;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();PB.tal=new THREE.Mesh(G,new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));PB.tal.userData.tally=1;PB.tal.renderOrder=3;P.m.add(PB.tal);}
/* ---- pelakon ---- */
function pbCast(){const W=PB.g,c=pbCamp(),A=PB.A,K=DE?[0,5,2,3,8,1]:[0,5,2,3,7,8,6,1,4,9];const ck=k=>c&&c.crew&&k<8?c.crew[k]:null;
  const here=K.filter(k=>{const r=ck(k);return !(r&&r.out>0);}),rook=here.filter(k=>{const r=ck(k);return r&&r.kind==='rook'&&!r.msn;}).slice(0,2),vet=here.filter(k=>!rook.includes(k));
  const lost=c&&!c.over&&(c.fallen||[]).filter(f=>f.m===c.m)||[];PB.sad=lost.length>0;PB.lost=lost;const md=PB.md=PB.sad?'sad':pbMood(c),calm=md==='norm'||md==='warm';PB.wrt=null;const V=PB.V=new THREE.Vector3(),ob=PB.ob=[];
  /* barang */
  const add=(L,x,z,ry,r,sx,sz)=>{const m=obAdd(W,L,x,z,ry,sx,sz);if(r)ob.push([x,z,r]);return m;};
  const C=DE?[-5.2,-13.2]:[-6.0,-17.4];PB.C=C;
  add(obCrate(.95,.46,.62),C[0]-1.25,C[1]+.55,1.05,.6,.75,.55);                              /* tempat duduk 1 */
  add([...obWheel(.42,.26,0,0,0).map(q=>{q.g.rotateZ(Math.PI/2).translate(0,.15,0);return q;}),...obWheel(.42,.26,0,0,0).map(q=>{q.g.rotateZ(Math.PI/2).translate(.03,.42,.02);return q;})],C[0]+1.35,C[1]+.40,0,.6,.7);   /* dua tayar */
  add(obCrate(.62,.55,.45),C[0]+.05,C[1]-.75,.2,.5,.55,.45);PB.rad=add(obRadio(),C[0]+.05,C[1]-.75,.35);PB.rad.position.y=.55;
  if(lost.length){const h=add(obChair(),C[0]+.10,C[1]+1.35,.12,.45,.45);PB.chair=h;
      const cc=DE?[.27,.31,.37]:[.36,.30,.18],cg=new THREE.SphereGeometry(1,20,12);cg.scale(.128,.045,.138);cg.rotateX(-.16);cg.translate(0,.075,.004);const cap=obAdd(W,[oC(.094,.050,0,.030,0,DE?[.12,.13,.15]:[.28,.23,.14],0,.100,24),{g:cg,c:cc},(()=>{const g=new THREE.CylinderGeometry(.100,.104,.007,18,1,false,Math.PI*.62,Math.PI*.76);g.scale(1,1,1.25);g.rotateX(.22);g.translate(0,.012,-.020);return{g,c:[.10,.06,.035]};})(),oB(.030,.034,.010,0,.052,-.100,[.72,.60,.28],0,-.15)],C[0]+.10,C[1]+1.35,2.6);cap.position.y=.468;const jc=DE?[.33,.36,.33]:[.36,.22,.12],jd=[jc[0]*.8,jc[1]*.8,jc[2]*.8],rl=(r,l,x,y,z,ax,c)=>oC(r,l,x,y,z,c||jc,ax,undefined,14),jk=obAdd(W,[rl(.042,.43,0,.905,.188,'x'),...[-.16,-.08,0,.08,.16].flatMap((x,i)=>{const a=new THREE.CylinderGeometry(.050,.056,.40,12);a.scale(1,1,.42);a.translate(x,.70,.232);const b=new THREE.CylinderGeometry(.050,.054,.20,12);b.scale(1,1,.42);b.translate(x,.80,.150);return[{g:a,c:i%2?jd:jc},{g:b,c:i%2?jc:jd}];}),...[-1,1].map(q=>{const g=new THREE.CylinderGeometry(.036,.046,.44,12);g.rotateZ(q*.10);g.translate(q*.232,.68,.205);return{g,c:jd};}),...(DE?[]:[rl(.052,.36,0,.930,.200,'x',[.55,.44,.30])])],C[0]+.10,C[1]+1.35,.12);}
  add(obBox(),DE?-4.6:-5.9,DE?-5.2:-6.6,.5,.3,.34,.2);
  add(obBike(),C[0]-2.9,C[1]+2.3,.9,.6,.3,.8);add(obCrate(.95,.5,.62),C[0]-3.3,C[1]+3.4,.3,.6,.7,.5);add(obCrate(.62,.4,.62),C[0]-3.25,C[1]+3.35,.7).position.y=.5;
  PB.jp=add(obJeep(),DE?8.8:9.6,DE?-15.6:-20.5,.65,1.7,1.2,2.2);
  if(!DE){PB.stand=add(obStand(1.15),-5.02,-7.75,0,.8,.75,.6);}
  for(const [x,z,r] of(DE?[[-2.6,-5,.7],[2.6,-5,.7]]:[[-3.2,-5.45,.8],[3.2,-5.45,.8]]))ob.push([x,z,r]);
  const mk=(k,o)=>{const a=orMk(W,k,o);A.push(a);return a;},at=(a,x,z,ry)=>{a.p.set(x,0,z);a.ry=ry;a.tr=ry;ob.push([x,z,.34]);return a;};
  /* duduk dekat radio */
  if(vet[0]!==undefined){const a=at(mk(vet[0]),C[0]-1.25,C[1]+.55,0);a.tr=a.ry=orFace(a,C[0]+.4,C[1]-.2);a.po='sit';a.lift=0;a.act=PB.sad?pbMourn:pbStory;a.q={...ORP.sit};}
  if(vet[1]!==undefined){const a=at(mk(vet[1]),C[0]+1.35,C[1]+.40,0);a.tr=a.ry=orFace(a,C[0]-.6,C[1]+.1);a.po='sit';a.act=PB.sad?pbMourn:pbListen;a.lift=.04;a.q={...ORP.sit};}
  /* main bola, atau berdiri diam bila baru kehilangan kawan */
  const b1=DE?[2.2,-15.2]:[2.4,-21.4],b2=DE?[7.0,-11.0]:[7.6,-15.6];
  if(PB.sad){[2,3].forEach((q,i)=>{if(vet[q]===undefined)return;const a=at(mk(vet[q]),C[0]+(i?2.05:-2.05),C[1]+1.75,0);a.tr=a.ry=orFace(a,C[0]+.10,C[1]+1.3);a.act=pbStandSad;});}
  else if(!calm&&vet[3]!==undefined){const sw=(c.m%2)?[vet[3],vet[2]]:[vet[2],vet[3]],w=DE?[3.1,-13.5]:[3.3,-19.4],s=DE?[5.7,-12.0]:[6.1,-17.6];add(obCrate(.95,.46,.62),w[0],w[1],DE?.25:.35,.6,.75,.55);
      const a=at(mk(sw[0]),w[0],w[1],0);a.tr=a.ry=orFace(a,w[0]-.45,w[1]-2);a.po='sit';a.q={...ORP.sit};a.act=pbWrite;PB.wrt=a;const b=at(mk(sw[1]),s[0],s[1],0);PB.sq=DE?[0,2.4,-6]:[0,3.1,-9];if(md==='tense'){b.po='kneel';b.q={...ORP.kneel};b.tr=b.ry=orFace(b,s[0]-1.6,s[1]-1.2);b.act=pbPray;}else{b.tr=b.ry=orFace(b,PB.sq[0],PB.sq[2]);b.act=pbStare;}}
  else if(vet[3]!==undefined){const a=at(mk(vet[2]),b1[0],b1[1],0),b=at(mk(vet[3]),b2[0],b2[1],0);ob.splice(-2);a.tr=a.ry=orFace(a,b2[0],b2[1]);b.tr=b.ry=orFace(b,b1[0],b1[1]);a.hm=[...b1];b.hm=[...b2];
      const m=new THREE.Mesh(new THREE.SphereGeometry(DE?.105:.042,16,12),new THREE.MeshLambertMaterial({color:DE?0x8a5a30:0xf0ece0}));W.add(m);const bs=orShade(W,DE?.13:.07,0,.4);PB.ball={m,bs,P:[a,b],i:0,ph:'hold',t:0,n:0,v:new THREE.Vector3(),p:new THREE.Vector3(),miss:3+(Math.random()*3|0)};
      if(!DE)for(const q of[a,b]){const g=new THREE.Mesh(new THREE.SphereGeometry(.095,14,10).scale(1,1.15,.45),new THREE.MeshLambertMaterial({color:0x6a3d1e}));g.position.set(-.072,-.31,-.075);q.B[4].add(g);}a.act=b.act=pbPlay;}
  /* berdiri bersama yang duduk */
  if(vet[4]!==undefined&&(DE||!PB.sad||1)){const a=at(mk(vet[4]),C[0]+(PB.sad?.95:.15),C[1]+(PB.sad?2.35:1.55),0);a.tr=a.ry=orFace(a,C[0]+.1,C[1]-.4);a.act=PB.sad?pbStandSad:pbFold;if(DE&&vet[4]===8&&!PB.sad){ob.pop();a.act=pbRound;a.sp=1.15;}}
  if(!DE&&vet[5]!==undefined){const a=mk(vet[5]);a.p.set(-6.9,0,-11.2);a.act=pbRound;}
  /* mekanik */
  const tm=DE?[.20,.20,.23]:[.52,.58,.44];
  if(DE){if(vet[5]!==undefined){const a=at(mk(vet[5],{tint:tm}),-3.75,-5.0,-Math.PI/2);a.act=pbWheel;}}
  else{if(vet[6]!==undefined){const a=at(mk(vet[6],{tint:tm}),-4.98,-7.75,-Math.PI/2);a.lift=1.175;a.act=pbEngine;}
    if(vet[7]!==undefined){const a=at(mk(vet[7],{tint:tm}),-4.42,-5.40,-Math.PI/2);a.act=pbWheel;}}
  /* orang baru: berdiri sendiri dengan beg */
  rook.forEach((k,i)=>{const x=C[0]-3.4+i*.95,z=C[1]-1.3-i*.35,a=at(mk(k),x,z,0);a.tr=a.ry=orFace(a,C[0],C[1]);a.act=pbRook;add(obBag(),x-.42,z-.12,0,.2,.2);});
  /* anjing */
  const D=PB.dog=dogMk(W);D.ob=ob;D.p.set(C[0]+.7,0,C[1]-1.5);D.ry=2.2;D.st='sit';D.nx=rnd(4,9);if(PB.sad){D.p.set(C[0]-.45,0,C[1]+1.05);D.ry=-2.2;D.st='lie';}
  for(const a of A){if(a.act)a.act(a,.03,0);a.q={...(ORP[a.po]||ORP.stand)};}}
/* ---- kelakuan ---- */
const _pa=new THREE.Vector3(),_pbC=new THREE.Vector3(),pbHead=(A,o)=>o.set(A.p.x-Math.sin(A.ry)*.06,A.p.y+A.lift+(A.q.y+.68)*A.S,A.p.z-Math.cos(A.ry)*.06);
const pbLk=(a,x,y,z)=>{(a.lk||(a.lk=new THREE.Vector3())).set(x,y,z);};
function pbStory(a,dt,t){const B=PB.A[1];a.nod=Math.sin(t*2.2)*.03;const M=PBM[PB.md]||PBM.norm;if((t*.11%1)<M.tk&&B){pbHead(B,_pa);pbLk(a,_pa.x,_pa.y,_pa.z);orTalk(a,.98);a.hL=orLoc(a,-.16,.66,.34,a._b||(a._b=new THREE.Vector3()));}else{if(M.tk<.5&&t*.05%1<.6)pbLk(a,a.p.x-Math.sin(a.ry)*.8,.05,a.p.z-Math.cos(a.ry)*.8);else pbLk(a,PB.rad.position.x,.7,PB.rad.position.z);a.hR=orLoc(a,.16,.66,.34,a._a||(a._a=new THREE.Vector3()));a.hL=orLoc(a,-.16,.66,.34,a._b||(a._b=new THREE.Vector3()));}}
function pbListen(a,dt,t){const B=PB.A[0],L0=(PBM[PB.md]||PBM.norm).lg,lg=L0>1?0:Math.max(0,Math.sin(t*.37)-L0)/(1-L0)*.95;a.le=-.10*lg;a.nod=lg*.16*Math.sin(t*15)*.5+.05*Math.sin(t*1.1);pbHead(B,_pa);pbLk(a,_pa.x,_pa.y,_pa.z);const h=(x,o)=>orLoc(a,x,.67,.33,o);a.hL=h(-.17,a._b||(a._b=new THREE.Vector3()));a.hR=h(.17,a._a||(a._a=new THREE.Vector3()));if(lg>.4)a.hR.y+=Math.abs(Math.sin(t*9))*.05;}
function pbFold(a,dt,t){const w=(t*.045+.2)%1;if(w<.6)orFold(a);else orHip(a);const D=PB.dog,k=(t*.09)%1;if(k<.4&&PB.A[0]){pbHead(PB.A[0],_pa);pbLk(a,_pa.x,_pa.y,_pa.z);}else if(k<.7&&PB.ball)pbLk(a,PB.ball.p.x,PB.ball.p.y,PB.ball.p.z);else a.lk=null;}
function pbMourn(a,dt,t){a.po='slump';a.nod=.10;pbLk(a,PB.chair.position.x,.45,PB.chair.position.z);const y=.60;a.hR=orLoc(a,.035,y,.42,a._a||(a._a=new THREE.Vector3()));a.hL=orLoc(a,-.035,y,.42,a._b||(a._b=new THREE.Vector3()));}
function pbStandSad(a,dt,t){a.nod=.05;pbLk(a,PB.chair.position.x,.50,PB.chair.position.z);a.hR=orLoc(a,.03,.86,.19,a._a||(a._a=new THREE.Vector3()));a.hL=orLoc(a,-.03,.88,.20,a._b||(a._b=new THREE.Vector3()));}
function pbRook(a,dt,t){const w=(t*.06+a.id)%1;a.nod=.02;if(w<.35){pbLk(a,PB.C[0],1.2,PB.C[1]);orFree(a);}else if(w<.55){a.lk=null;a.hR=orLoc(a,.05,1.56,.16,a._a||(a._a=new THREE.Vector3()));a.hL=null;}else if(w<.8){pbLk(a,-1,4.2,-9);orFree(a);}else{pbLk(a,a.p.x-Math.sin(a.ry)*.9,.1,a.p.z-Math.cos(a.ry)*.9);a.hR=orLoc(a,.03,.88,.19,a._a||(a._a=new THREE.Vector3()));a.hL=orLoc(a,-.03,.90,.20,a._b||(a._b=new THREE.Vector3()));}}
/* mekanik enjin: tangan pada permukaan nacelle yang diukur, memutar sepana */
function pbEngine(a,dt,t){if(!a.sf){const h=pbHit([-5.0,1.175+1.42,-7.80],[1,0,0],3),k=pbHit([-5.0,1.175+1.30,-7.55],[1,0,0],3);a.sf=[h?h.p:new THREE.Vector3(-4.1,2.6,-7.8),k?k.p:new THREE.Vector3(-4.1,2.45,-7.55)];
    if(!a.wr0){a.wr0=new THREE.Mesh(mergeGeos([oB(.018,.20,.010,0,-.02,0,[.55,.56,.58]),oC(.024,.012,0,.09,0,[.55,.56,.58],'z')]),obM());a.wr0.position.set(.07,-.31,-.10);a.wr0.rotation.x=1.2;a.B[6].add(a.wr0);}
    a.p.x=a.sf[0].x-.50;PB.stand.position.x=a.p.x-.12;if(PB.stand.sh)PB.stand.sh.position.x=a.p.x-.12;}
  const w=(t*.05)%1,c=t*2.6;a._a=a._a||new THREE.Vector3();a._b=a._b||new THREE.Vector3();if(w<.78){a.hR=a._a.copy(a.sf[0]);a.hR.y+=Math.sin(c)*.05;a.hR.z+=Math.cos(c)*.05;a.hR.x-=.05;a.hL=a._b.copy(a.sf[1]);a.hL.x-=.01;pbLk(a,a.sf[0].x,a.sf[0].y,a.sf[0].z);a.le=.05;}else{a.le=0;a.hL=a._b.copy(a.sf[1]);a.hR=orLoc(a,.10,1.52,.17,a._a);a.lk=null;}}
/* mekanik roda: mencangkung, periksa tayar */
function pbWheel(a,dt,t){a.po='heel';if(!a.sf){const x=DE?-4.6:-5.4,z=a.p.z,h=pbHit([x,.62,z+.10],[1,0,0],3.5),k=pbHit([x,.80,z-.12],[1,0,0],3.5);a.sf=[h?h.p:new THREE.Vector3(-3.5,.62,z),k?k.p:new THREE.Vector3(-3.5,.8,z)];a.p.x=a.sf[0].x-.66;}
  a._a=a._a||new THREE.Vector3();a._b=a._b||new THREE.Vector3();const w=(t*.07)%1;a.hL=a._b.copy(a.sf[1]);a.hL.x-=.01;if(w<.7){a.hR=a._a.copy(a.sf[0]);a.hR.x-=.015;a.hR.y+=Math.sin(t*2.2)*.09;pbLk(a,a.sf[0].x,a.sf[0].y,a.sf[0].z);}else{a.hR=orLoc(a,.20,.52,.30,a._a);pbLk(a,a.sf[1].x,2.4,a.sf[1].z);}}
/* juruterbang mengelilingi kapal: enjin, bawah sayap, badan */
const PBRN=DE?[[-6.4,-9.6,-3.0,2.6,-7.6],[-9.6,-3.6,-7,3.0,-3.4],[-4.2,2.2,-1.0,2.2,2.0]]:[[-7.4,-10.9,-7.2,3.3,-8.2],[-10.6,-2.6,-9.0,3.6,-4.0],[-4.8,2.0,-1.2,2.7,1.8]];
function pbRound(a,dt,t){if(a.rn===undefined){a.rn=0;const q=PBRN[0];a.p.set(q[0],0,q[1]);a.rt=rnd(3,6);}const q=PBRN[a.rn];if(a.path.length){a.lk=null;orFree(a);return;}if(a.v<.05){a.tr=orFace(a,q[2],q[4]);pbLk(a,q[2],q[3],q[4]);const w=(t*.12)%1;if(w<.5)orHip(a);else{a.hL=null;a.hR=orLoc(a,.12,1.46,.42,a._a||(a._a=new THREE.Vector3()));}a.rt-=dt;if(a.rt<=0){a.rn=(a.rn+1)%PBRN.length;a.rt=rnd(6,12);const n=PBRN[a.rn];orGo(a,[[n[0],n[1]]],1.15);}}}
/* baling tangkap: gerak tangan ikut fasa bola */
function pbPlay(a,dt,t){const b=PB.ball,me=b.P[b.i]===a,ot=b.P[me?1-b.i:b.i];a._a=a._a||new THREE.Vector3();a._b=a._b||new THREE.Vector3();a.hs=14;a.pr=6;pbLk(a,b.p.x,b.p.y,b.p.z);if(a.path.length){orFree(a);a.tw=0;return;}
  if(!a.path.length&&Math.hypot(a.p.x-a.hm[0],a.p.z-a.hm[1])>.25&&b.ph!=='roll'&&b.ph!=='fetch'){orGo(a,[a.hm],2.0);return;}
  if(b.ph==='hold'&&me){pbHead(ot,_pa);pbLk(a,_pa.x,_pa.y,_pa.z);const u=b.t/b.T;a.po='stand';a.tr=orFace(a,ot.p.x,ot.p.z);if(DE){const y=u<.6?1.05:1.05+.55*Math.min(1,(u-.6)/.4);a.hR=orLoc(a,.10,y,.34,a._a);a.hL=orLoc(a,-.10,y,.34,a._b);a.tw=0;}
      else if(u<.55){a.hR=orLoc(a,.05,1.16,.26,a._a);a.hL=orLoc(a,-.06,1.14,.30,a._b);a.tw=0;}else{const k=(u-.55)/.45;a.tw=-.55*Math.sin(Math.min(1,k*1.5)*1.57);a.hR=k<.75?orLoc(a,.42,1.55,-.16,a._a):orLoc(a,.20,1.66,.42,a._a);a.hL=orLoc(a,-.26,1.30,.40,a._b);}}
  else if(b.ph==='fly'&&me){const u=b.t/b.T;a.tw=(a.tw||0)*(1-Math.min(1,dt*6));a.hR=u<.35?orLoc(a,DE?.12:-.02,DE?1.3:1.05,.46,a._a):null;a.hL=DE&&u<.35?orLoc(a,-.12,1.3,.46,a._b):null;}
  else if(b.ph==='fly'){a.tw=0;a.po='ready';a.tr=orFace(a,b.P[b.i].p.x,b.P[b.i].p.z);const g=orLoc(a,DE?0:-.10,1.28,.40,_pa);a.hL=a._b.copy(g).lerp(b.p,b.ms?0:.9*clamp(1-(g.distanceTo(b.p)-.12)/.30,0,1));if(DE){a.hL.x-=Math.cos(a.ry)*.10;a.hL.z+=Math.sin(a.ry)*.10;}a.hR=a._a.copy(orLoc(a,DE?.10:.08,1.22,.36,_pa));}
  else{a.tw=0;a.po='stand';a.hR=null;a.hL=null;if(b.ph==='give'&&b.P[b.i]===a){a.po='bend';a.hR=a._a.copy(b.p);}else if((b.ph==='roll'||b.ph==='fetch')&&b.P[b.i]!==a)orHip(a);}}
const _pbP=new THREE.Vector3();
function pbBall(dt){const b=PB.ball;if(!b)return;const [A,B]=[b.P[b.i],b.P[1-b.i]],D=PB.dog,r=DE?.105:.042;b.t+=dt;const palm=(a,s,o)=>{o.set((s?1:-1)*.078,-.285,-.075);a.B[s?6:4].localToWorld(o);return PB.g.worldToLocal(o);};
  if(b.ph==='hold'){b.T=b.T||1.9;if(DE){palm(A,1,b.p);palm(A,0,_pbP);b.p.lerp(_pbP,.5);}else palm(A,1,b.p);if(b.t>=b.T){b.ph='fly';b.t=0;b.n++;b.ms=b.n%b.miss===0;b.T=DE?1.05:.92;b.a=b.p.clone();const g=orLoc(B,DE?0:-.10,1.28,.44,new THREE.Vector3());if(b.ms){g.x+=.55;g.y+=.75;}b.e=g;b.G=4.9*b.T*b.T;}}
  else if(b.ph==='fly'){const u=Math.min(1,b.t/b.T);b.p.lerpVectors(b.a,b.e,u);b.p.y+=b.G*u*(1-u);if(u>=1){if(b.ms){b.v.subVectors(b.e,b.a).divideScalar(b.T);b.v.y=-b.G/b.T;b.ph='roll';b.t=0;b.i=1-b.i;}else{b.ph='hold';b.t=0;b.i=1-b.i;b.T=rnd(1.5,2.6);b.sw=1;if(pbNearCam(b.p)<14&&!muted&&AC)noiseBurst(.05,'bandpass',DE?300:900,DE?120:400,.10);}}}
  else if(b.ph==='roll'){b.v.y-=9.8*dt;b.p.addScaledVector(b.v,dt);if(b.p.y<r){b.p.y=r;b.v.y=Math.abs(b.v.y)*.42;b.v.x*=.72;b.v.z*=.72;}b.v.x*=1-.5*dt;b.v.z*=1-.5*dt;for(const o of PB.ob){const x=b.p.x-o[0],z=b.p.z-o[1],d=Math.hypot(x,z);if(d<o[2]+r&&d>.01){b.p.x=o[0]+x/d*(o[2]+r);b.p.z=o[1]+z/d*(o[2]+r);b.v.x*=-.3;b.v.z*=-.3;}}if(b.t>.5&&!b.dg){b.dg=1;dogBark(D,pbNearCam(D.p)<25?1:.4);}D.to=[b.p.x,b.p.z];D.sp=4.6;D.r=.42;D.lk=b.p;D.wag=1;if(b.t>.8&&Math.hypot(D.p.x-b.p.x,D.p.z-b.p.z)<.55){b.ph='fetch';b.t=0;b.dg=0;}}
  else if(b.ph==='fetch'){D.B.updateWorldMatrix(true,true);PB.g.worldToLocal(D.H.localToWorld(b.p.set(0,-.045,-.165)));if(DE)b.p.y=Math.max(b.p.y,r);const g=orLoc(A,.12,0,.78,_pbP);D.to=[g.x,g.z];D.sp=3.4;D.r=.22;D.lk=pbHead(A,_pbC);A.tr=orFace(A,D.p.x,D.p.z);if(b.t>.6&&Math.hypot(D.p.x-g.x,D.p.z-g.z)<.34){D.to=null;D.st='sit';D.fc=Math.atan2(-(A.p.x-D.p.x),-(A.p.z-D.p.z));b.ph='give';b.t=0;b.r=b.p.clone();}}
  else if(b.ph==='give'){if(b.t<1.1){PB.g.worldToLocal(D.H.localToWorld(b.p.set(0,-.05,-.165)));}else if(b.t<1.35){}else{palm(A,1,_pbP);b.p.lerp(_pbP,Math.min(1,dt*14));}if(b.t>2.3){b.ph='hold';b.t=0;b.T=2.4;D.nx=rnd(5,9);D.fc=null;}}
  b.m.position.copy(b.p);b.m.rotation.x+=dt*(b.ph==='fly'||b.ph==='roll'?9:0);b.bs.position.set(b.p.x,.021,b.p.z);b.bs.material.opacity=(BY.on?.2:.4)*clamp(1-b.p.y/2.4,0,1);}
const pbNearCam=p=>{const o=PB.cp||_pbC;return Math.hypot(p.x-o.x,p.y-o.y,p.z-o.z);};
/* anjing bila tidak mengejar bola */
function pbDog(dt){const D=PB.dog,b=PB.ball;if(!D)return;D.ob=PB.ob.filter(q=>q[2]!==.34).concat(PB.A.map(a=>[a.p.x,a.p.z,.26]));if(b&&(b.ph==='roll'||b.ph==='fetch'||b.ph==='give'))return;D.sp=2.1;D.r=.35;if(PB.sad){D.st='lie';D.wag=0;D.lk=null;return;}
  D.nx-=dt;const C=PB.C;if(D.nx<0&&!D.to){D.nx=rnd(7,15);D.snf=0;const r=Math.random();if(r<.34&&PB.A[0]){D.go='pet';const g=orLoc(PB.A[0],.10,0,.80,_pbP);D.to=[g.x,g.z];}else if(r<.60){D.go='lie';D.to=[C[0]+.9,C[1]-1.55];}else if(r<.8){D.go='sniff';D.to=[rnd(-9,-4.4),rnd(-13.5,-11.5)];if(DE)D.to=[rnd(-9,-6),rnd(-10,-8)];}else{D.go='watch';D.to=b?[(b.P[0].p.x+b.P[1].p.x)/2-1.5,(b.P[0].p.z+b.P[1].p.z)/2-1.0]:PB.wrt?(g=>[g.x,g.z])(orLoc(PB.wrt,.75,0,.55,_pbP)):[C[0],C[1]-2];}}
  if(D.to){D.lk=null;D.snf=0;D.st='stand';D.wag=.3;return;}
  if(D.go==='pet'&&PB.A[0]){D.st='sit';D.wag=.9;D.lk=pbHead(PB.A[0],_pbC.set(0,0,0));D.fc=Math.atan2(-(PB.A[0].p.x-D.p.x),-(PB.A[0].p.z-D.p.z));}else if(D.go==='lie'){D.st='lie';D.wag=.05;D.lk=null;D.fc=null;}else if(D.go==='sniff'){D.st='stand';D.snf=1;D.wag=.4;}else{D.st='sit';D.wag=.45;D.lk=b?b.p:PB.wrt?pbHead(PB.wrt,_pbC.set(0,0,0)):null;D.fc=!b&&PB.wrt?Math.atan2(-(PB.wrt.p.x-D.p.x),-(PB.wrt.p.z-D.p.z)):b?Math.atan2(-(b.p.x-D.p.x),-(b.p.z-D.p.z)):null;}}
let pbDT=null;function pbDot(){if(pbDT)return pbDT;const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),q=g.createRadialGradient(16,16,1,16,16,15);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.5,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32);return pbDT=new THREE.CanvasTexture(c);}
/* ---- hujan dan salji di sekeliling kamera ---- */
function pbFall(dt){const c=pbCamp(),sn=GSN.s.value>.35&&PB.wx!=='clear'&&PB.wx!=='dawn',rn=!sn&&(PB.wx==='over'||PB.wx==='fog'),w=sn?2:rn?1:0;if(PB.fall&&PB.fall.w!==w){PB.g.remove(PB.fall);PB.fall=null;}if(!w)return;const n=sn?1300:520,K=9;
  if(!PB.fall||PB.fall.parent!==PB.g){const a=new Float32Array(n*(sn?3:6));PB.fs=[];for(let i=0;i<n;i++)PB.fs.push([rnd(-K,K),rnd(0,8),rnd(-K,K),rnd(0,6)]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));PB.fall=sn?new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.075,transparent:true,opacity:.9,depthWrite:false,map:pbDot(),alphaTest:.02,fog:false})):new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xc4d2dc,transparent:true,opacity:.34,depthWrite:false,fog:false}));PB.fall.frustumCulled=false;PB.fall.w=w;PB.g.add(PB.fall);}
  PB.fall.visible=true;const a=PB.fall.geometry.attributes.position.array,cp=PB.cp||_pbC,wr=(x,o)=>o+((((x-o+K)%(2*K))+2*K)%(2*K))-K;PB.fs.forEach((f,i)=>{f[1]-=dt*(sn?1.0:9.5);if(sn){f[0]+=Math.sin(PB.t*.8+f[3])*dt*.45+dt*.25;}else f[0]+=dt*1.1;if(f[1]<0)f[1]+=8;const x=wr(f[0],cp.x),z=wr(f[2],cp.z);if(sn)a.set([x,f[1],z],i*3);else a.set([x,f[1],z,x-.035,f[1]+.30,z],i*6);});PB.fall.geometry.attributes.position.needsUpdate=true;}
/* ---- kamera: beberapa sudut perlahan, sentiasa di luar badan kapal dan orang ---- */
function pbShots(){const C=PB.C,D=PB.dog;return DE?[
   {a:[C[0]-3.2,1.55,C[1]-6.2],b:[C[0]-2.2,1.70,C[1]-6.6],l:[C[0]+.6,1.55,C[1]+1.5],m:[C[0]+1.0,1.65,C[1]+1.5],f:46,T:13},
   {a:[-15,3.4,-22],b:[-11,3.0,-24.5],l:[-.6,2.6,-7],m:[.2,2.6,-7],f:48,T:12},
   {a:[-6.6,1.2,-6.9],b:[-6.9,1.4,-6.2],l:[-3.0,.55,-4.9],f:48,T:9},
   {a:[.2,1.5,-18.9],b:[.7,1.7,-19.3],l:[4.7,1.25,-12.3],m:[4.5,1.3,-12.3],f:52,T:12},
   {a:[-13,1.7,-11],b:[-12.6,1.9,-8.5],l:[-2.2,2.5,-5.5],f:44,T:10}]:[
   {a:[C[0]-3.1,1.55,C[1]-6.3],b:[C[0]-2.0,1.75,C[1]-6.8],l:[C[0]+.7,1.75,C[1]+1.6],m:[C[0]+1.2,1.85,C[1]+1.6],f:46,T:13},
   {a:[-19,3.8,-28],b:[-14,3.2,-31],l:[-1.6,3.3,-9],m:[-.4,3.3,-9],f:46,T:12},
   {a:[-8.6,2.6,-10.6],b:[-8.8,2.8,-9.6],l:[-4.6,2.55,-7.6],f:44,T:10},
   {a:[.9,1.55,-25.6],b:[1.4,1.7,-25.9],l:[4.5,1.3,-18.5],m:[4.4,1.35,-18.5],f:52,T:12},
   {a:[-9.6,1.9,-13.2],b:[-8.6,2.3,-14.2],l:[-1.7,3.5,-7.4],f:46,T:10}];}
function pbShot(i){const L=pbShots();PB.sh=i%L.length;PB.S=L[PB.sh];PB.st=0;}
const _pc=new THREE.Vector3(),_pd=new THREE.Vector3(),_pq=new THREE.Quaternion();
function pbCam(dt){if(STG.on){stgCam(dt);return;}const S=PB.S;if(!S)return;PB.st+=dt;if(PB.st>S.T-.45&&!PB.cut){PB.cut=1;const f=$('fade');f.style.opacity=.96;setTimeout(()=>{if(PB.on)pbShot(PB.sh+1);PB.cut=0;f.style.opacity=0;},430);}
  const u=sstep(0,S.T,PB.st),k=.5*u+.5*Math.min(1,PB.st/S.T);_pc.set(S.a[0]+(S.b[0]-S.a[0])*k,S.a[1]+(S.b[1]-S.a[1])*k,S.a[2]+(S.b[2]-S.a[2])*k);(PB.cp=PB.cp||new THREE.Vector3()).copy(_pc);const m=S.m||S.l;_pd.set(S.l[0]+(m[0]-S.l[0])*k,S.l[1]+(m[1]-S.l[1])*k,S.l[2]+(m[2]-S.l[2])*k);
  PB.g.updateWorldMatrix(true,false);camera.up.set(0,1,0).transformDirection(PB.g.matrixWorld);camera.position.copy(PB.g.localToWorld(_pc));camera.lookAt(PB.g.localToWorld(_pd));const W=innerWidth,H=innerHeight,pt=H>W;if(Math.abs(camera.fov-S.f)>.01||camera.near!==.15){camera.fov=S.f;camera.near=.15;camera.updateProjectionMatrix();}camera.setViewOffset(W,H,pt?0:-W*.17,pt?H*.09:0,W,H);}
/* ---- setiap bingkai ---- */
function pbStep(dt){if(state!=='menu'){if(PB.on)pbOff();return;}if(garageOn){return;}if(!PB.on){if(pbReady()&&!PB.w){PB.w=1;const f=$('fade');f.style.opacity=1;setTimeout(()=>{PB.w=0;if(state==='menu'&&!garageOn&&!PB.on)pbOn();f.style.opacity=0;},420);}return;}
  dt=Math.min(dt,.05);PB.t+=dt;ORG.T+=dt;P.m.rotation.set(0,0,0);P.m.position.set(0,0,0);P.cut=true;if(P.m.userData.crew)P.m.userData.crew.visible=false;if(P.m.userData.crewT)P.m.userData.crewT.visible=false;if(P.m.userData.crewB)P.m.userData.crewB.visible=false;
  pbBall(dt);for(const A of PB.A){if(A.act)A.act(A,dt,PB.t+A.id*3);orStep(A,dt);}ripStep(dt);kitStep();if(STG.cast!=='line')pbDog(dt);else if(PB.dog){const D=PB.dog;D.st='sit';D.wag=.4;D.lk=PB.cp||null;D.fc=.12;}if(PB.dog)dogStep(PB.dog,dt);pbFall(dt);afStep(dt,time);pbSnd(dt);}
/* bunyi pangkalan: burung, angin, enjin jauh */
function pbSnd(dt){if(!AC||muted||AC.state!=='running')return;PB.bz=(PB.bz===undefined?2:PB.bz)-dt;if(PB.bz<0){PB.bz=rnd(2.5,8);if(PB.wx!=='over'&&PB.wx!=='fog'&&GSN.s.value<.4){const t0=AC.currentTime,f0=rnd(2600,4200),n=2+(Math.random()*5|0);for(let i=0;i<n;i++){const o=AC.createOscillator(),g=AC.createGain(),t=t0+i*rnd(.09,.16);o.frequency.setValueAtTime(f0*rnd(.9,1.1),t);o.frequency.exponentialRampToValueAtTime(f0*rnd(1.1,1.5),t+.05);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.010,t+.01);g.gain.exponentialRampToValueAtTime(.0002,t+.07);o.connect(g);g.connect(master);o.start(t);o.stop(t+.09);}}else noiseBurst(1.4,'lowpass',500,260,.03);}
  if(PB.S&&PB.sh===2&&!DE){PB.wz=(PB.wz||1)-dt;if(PB.wz<0){PB.wz=rnd(.5,1.6);noiseBurst(.03,'bandpass',rnd(2400,3400),1800,.030);}}}

/* ---------- RADIO LAPANGAN: lagu tari gaya 1940-an ciptaan sendiri, melalui pembesar suara kecil berkeresek ---------- */
const RDO={b:null,n:0,s:0,on:0,cr:null,tn:0};
/* 32 bar AABA; akor [akar, jenis], melodi [langkah lapan, nada, panjang] setiap bar */
const RDC=[[41,'6'],[38,'7'],[43,'m'],[36,'7'],[41,'6'],[38,'7'],[43,'m'],[36,'7'],[45,'m'],[38,'7'],[43,'7'],[43,'7'],[43,'m'],[43,'m'],[36,'7'],[36,'7']],RDQ={'6':[0,4,7,9],'7':[0,4,7,10],'m':[0,3,7,10]};
const RDA=[[[0,72,3],[3,74,1],[4,77,3]],[[0,78,2],[3,77,1],[4,74,4]],[[1,70,1],[2,74,2],[4,77,2],[6,74,2]],[[0,76,3],[3,74,1],[4,72,2]],[[0,72,3],[3,74,1],[4,77,3]],[[0,81,2],[3,80,1],[4,78,4]],[[0,79,2],[2,77,1],[3,74,3],[6,70,2]],[[0,72,1],[1,74,1],[2,77,5]]],
  RDB=[[[0,81,3],[3,79,1],[4,76,4]],[[0,78,3],[3,81,1],[4,84,4]],[[0,83,3],[3,81,1],[4,79,2],[6,77,2]],[[0,74,6]],[[0,79,2],[2,82,2],[4,79,2],[6,74,2]],[[0,77,6]],[[0,76,2],[2,79,2],[4,82,2],[6,79,2]],[[0,76,1],[1,77,1],[2,78,1],[3,79,4]]];
function rdBus(){if(RDO.b)return RDO.b;const g=AC.createGain(),h=AC.createBiquadFilter(),l=AC.createBiquadFilter(),k=AC.createBiquadFilter(),w=AC.createWaveShaper(),o=AC.createGain();g.gain.value=1;h.type='highpass';h.frequency.value=330;l.type='lowpass';l.frequency.value=2900;k.type='peaking';k.frequency.value=1150;k.gain.value=6;k.Q.value=.9;const c=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;c[i]=Math.tanh(x*2.2)/Math.tanh(2.2);}w.curve=c;o.gain.value=0;g.connect(w);w.connect(h);h.connect(k);k.connect(l);l.connect(o);o.connect(master);
  const s=AC.createBufferSource(),B=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),D=B.getChannelData(0);for(let i=0;i<D.length;i++)D[i]=(Math.random()*2-1)*.035+(Math.random()<.00035?(Math.random()*2-1)*.9:0);s.buffer=B;s.loop=true;const cg=AC.createGain();cg.gain.value=.30;s.connect(cg);cg.connect(h);s.start();RDO.o=o;return RDO.b=g;}
function rdTone(t,m,d,v,ty,vb){const o=AC.createOscillator(),g=AC.createGain(),b=rdBus();o.type=ty;o.frequency.value=mhz(m);if(vb&&d>.3){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(14,t+d*.6);l.connect(lg);lg.connect(o.detune);l.start(t);l.stop(t+d+.1);}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.018);g.gain.setValueAtTime(v*.8,t+Math.max(.03,d*.7));g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(b);o.start(t);o.stop(t+d+.02);}
function rdHat(t,v,d){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type='highpass';f.frequency.value=5200;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(f);f.connect(g);g.connect(rdBus());s.start(t,Math.random()*.5);s.stop(t+d+.02);}
/* s = langkah lapan; swing 2:1 */
function rdStep(s,t,q){const bar=(s>>3)%32,e=s%8,sec=bar>>3,B=sec===2,c=B?RDC[8+(bar&7)]:RDC[bar&7],ch=RDQ[c[1]],bt=e>>1,off=e&1,tt=t+(off?q*.667:0),sad=PB.sad;
  if(!off){const w=[0,ch[1],ch[2],ch[3]][bt];rdTone(tt,c[0]+w-(bt===3&&Math.random()<.4?1:0),q*.86,.30,'triangle');if(bt===1||bt===3){for(let i=1;i<4;i++)rdTone(tt,c[0]+12+ch[i]+(i<2?12:0),.10,.055,'sawtooth');rdHat(tt,.10,.05);}else rdHat(tt,.07,.09);}else if(bt===1||bt===3)rdHat(tt,.055,.05);
  const M=(B?RDB:RDA)[bar&7].find(n=>n[0]===e);if(M){const d=M[2]*q*.5*.95,cl=sec!==1;rdTone(tt,M[1]-(cl?0:12),d,cl?.17:.12,cl?'square':'sawtooth',1);if(sec===1||sec===3)rdTone(tt,M[1]-(cl?9:5),d,.055,'sawtooth',1);if(sec===3)rdTone(tt,M[1]-4,d,.05,'sawtooth',1);}}
function rdTick(dt,on){if(!AC||!master||AC.state!=='running')return;if(!on&&!RDO.b)return;rdBus();const near=PB.sh===0?1:.62;RDO.o.gain.setTargetAtTime(on&&!muted?((PBM[PB.md]||PBM.norm).r)*near*(on===true?1:on):0,AC.currentTime,on?.5:.25);if(!on){RDO.n=0;return;}const q=60/(PBM[PB.md]||PBM.norm).q,now=AC.currentTime;if(RDO.n<now){RDO.n=now+.12;if(!RDO.tn){RDO.tn=1;const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(2100,now);o.frequency.exponentialRampToValueAtTime(500,now+.7);g.gain.setValueAtTime(.05,now);g.gain.linearRampToValueAtTime(0,now+.75);o.connect(g);g.connect(RDO.b);o.start(now);o.stop(now+.8);RDO.n=now+.8;}}
  while(RDO.n<now+.30){rdStep(RDO.s,RDO.n,q);if(RDO.s&1)RDO.n+=q;RDO.s=(RDO.s+1)%256;}}
PB.up=1;
