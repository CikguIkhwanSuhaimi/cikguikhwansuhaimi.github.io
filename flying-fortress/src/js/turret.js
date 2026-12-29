/* ---------- turret ---------- */
let FPV=false;   /* pandangan gunner sendiri (kru kapal sendiri disorok) */
const TURRETS=[
  {n:'TOP',p:[0,2.4,-3.4],b:0,yl:Math.PI,pl:[-6,88]},
  {n:'BALL',p:[0,-1.5,0.4],b:0,yl:Math.PI,pl:[-90,10]},
  {n:'LEFT WAIST',p:[-.6,0.24,3.0],b:Math.PI/2,yl:42*D,pl:[-18,18]},
  {n:'RIGHT WAIST',p:[.6,0.24,4.4],b:-Math.PI/2,yl:42*D,pl:[-18,18]},
  {n:'TAIL',p:[0,0.48,12.7],b:Math.PI,yl:42*D,pl:[-16,22]},
  {n:'CHIN',p:[0,-.75,-9.0],b:0,yl:60*D,pl:[-38,16]},
  {n:'CHEEK',p:[-.45,0.07,-7.4],b:Math.PI/2,yl:36*D,pl:[-18,18],side:-1},
  {n:'RADIO ROOM',p:[0,1.0,1.6],b:Math.PI,yl:38*D,pl:[18,64]}
];
TURRETS.forEach(T=>{T.p[2]*=BZ;});
if(DE){Object.assign(TURRETS[0],{p:[0,1.36,-2.78],b:Math.PI,yl:62*D,pl:[-10,58]});Object.assign(TURRETS[1],{p:[0,-.93,-.42],b:Math.PI,yl:40*D,pl:[-48,4]});
  Object.assign(TURRETS[2],{p:[-.42,.47,-.77],yl:36*D,pl:[-28,24]});Object.assign(TURRETS[3],{p:[.42,.47,-.77],yl:36*D,pl:[-28,24]});Object.assign(TURRETS[5],{p:[.17,-.05,-7.58],yl:34*D,pl:[-38,18]});}
const TV=TURRETS.map(T=>new V3(T.p[0],T.p[1],T.p[2]));
const RINGS=[2,3,6,7],REFL=[0,1,4,5];
let cheekHold=false;
function setCheek(sd){const T=TURRETS[6];T.side=sd;T.b=-sd*(typeof GLIM==='undefined'||DE?Math.PI/2:GLIM[6][0]);T.p[0]=sd*(GLB.on?.86:.45);TV[6].set(T.p[0],T.p[1],T.p[2]);GUNPOS[6][0]=sd*.45;const bt=document.querySelector('#turrets button[data-i="6"]');if(bt)bt.innerHTML='<i>7</i>CHK '+(sd<0?'L':'R');}
function bearingDeg(p){return Math.atan2(p.x,-p.z)/D;}
function inArc(i,p){
  const b=bearingDeg(p);
  if(DE){if(GOFF.has(i))return false;if(i===0)return Math.abs(b)>112&&p.y>-8;if(i===1)return Math.abs(b)>154&&p.y<10;if(i===5)return Math.abs(b)<23;}
  if(i===0)return p.y>-12;
  if(i===1)return p.y<8;
  if(!DE&&(i===2||i===3))return Math.abs(angD(-b*D,GLIM[i][0]))<GLIM[i][1]+.03;
  if(i===2)return b<-35&&b>-145;
  if(i===3)return b>35&&b<145;
  if(i===4)return Math.abs(b)>135;
  if(i===5&&NCH)return Math.abs(b)<32&&Math.abs(Math.atan2(p.y,Math.hypot(p.x,p.z)))<.42;if(i===5)return Math.abs(b)<37&&p.y<Math.hypot(p.x,p.z)*.13+4;
  if(i===6){const sd=TURRETS[6].side,ab=Math.abs(b);if(DE?ab<45||ab>135:Math.abs(ab*D-GLIM[6][0])>GLIM[6][1]+.03)return false;return DE?(cur===6?(b*sd>0):true):b*sd>0;}
  return Math.abs(b)>100&&p.y>-5;
}
let cur=0,userYaw=0,userPitch=0,shake=0;
const barrels=new THREE.Group();camera.add(barrels);
const gunMat=new THREE.MeshPhongMaterial({color:0x2b2e28,shininess:45,specular:0x666666});
const brassMat=new THREE.MeshPhongMaterial({color:0xb28b3c,shininess:70,specular:0x886622});
const dkM=new THREE.MeshPhongMaterial({color:0x0b0c09,shininess:10});
const gunGroups=[-1,1].map(sd=>{
  const g=new THREE.Group();g.position.set(sd*0.2,-0.33,-1.0);g.rotation.y=-sd*0.03;
  const fore=new THREE.Group(),rear=new THREE.Group();g.add(fore);g.add(rear);g.userData.fore=fore;g.userData.rear=rear;
  const part=(geo,mat,x,y,z,gr)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);(gr||g).add(m);return m;};
  /* penerima (bergerak lebih jauh bila tembak) */
  part(new THREE.BoxGeometry(0.08,0.1,0.4),gunMat,0,0,0,rear);
  part(new THREE.BoxGeometry(0.062,0.026,0.24),gunMat,0,0.062,0.0,rear);
  part(new THREE.BoxGeometry(0.07,0.012,0.26),dkM,0,0.078,0.0,rear);
  part(new THREE.BoxGeometry(0.092,0.03,0.05),gunMat,0,-0.01,0.21,rear);
  part(new THREE.CylinderGeometry(0.009,0.009,0.05,8).rotateZ(Math.PI/2),gunMat,sd*0.062,0.02,-0.05,rear);
  part(new THREE.SphereGeometry(0.014,8,6),gunMat,sd*0.092,0.02,-0.05,rear);
  part(new THREE.BoxGeometry(0.03,0.1,0.03),gunMat,0,-0.09,0.14,rear);
  part(new THREE.BoxGeometry(0.1,0.018,0.026),gunMat,0,-0.135,0.14,rear);
  for(let i=0;i<9;i++)part(new THREE.BoxGeometry(0.036,0.03,0.05),i%2?brassMat:gunMat,sd*(0.075+0.02*i),-0.02-0.002*i*i,0.02,rear);
  /* jaket laras berlubang, kolar, laras, penyembunyi api (bergerak sedikit) */
  part(new THREE.CylinderGeometry(0.034,0.034,0.55,12).rotateX(Math.PI/2),gunMat,0,0,-0.45,fore);
  [-0.2,-0.3,-0.45,-0.6,-0.7].forEach(z=>part(new THREE.CylinderGeometry(0.04,0.04,0.026,12).rotateX(Math.PI/2),gunMat,0,0,z,fore));
  for(let k=0;k<11;k++){const z=-0.24-k*0.04;for(let a=0;a<8;a++){const th=a/8*Math.PI*2+(k%2?0.39:0);const h=part(new THREE.BoxGeometry(0.014,0.014,0.017),dkM,Math.cos(th)*0.0345,Math.sin(th)*0.0345,z,fore);h.rotation.z=th;}}
  part(new THREE.CylinderGeometry(0.014,0.014,0.5,8).rotateX(Math.PI/2),gunMat,0,0,-0.98,fore);
  part(new THREE.CylinderGeometry(0.026,0.018,0.1,10).rotateX(Math.PI/2),gunMat,0,0,-1.24,fore);
  for(let k=0;k<3;k++)part(new THREE.BoxGeometry(0.008,0.03,0.04),dkM,0,0,-1.24+(k-1)*0.03,fore);
  part(new THREE.BoxGeometry(0.07,0.082,0.02),gunMat,0,0,-0.72,fore);
  part(new THREE.CylinderGeometry(0.006,0.006,0.1,6),gunMat,0,-0.075,-0.72,fore);
  barrels.add(g);return g;
});
const mountBar=new THREE.Group();barrels.add(mountBar);
{const mb=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.035,0.05),gunMat);mb.position.set(0,-.12,0);mountBar.add(mb);
 [-0.31,0.31].forEach(x=>{const r=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.25,0.03),gunMat);r.position.set(x,-.24,0);mountBar.add(r);});}
gunGroups.forEach(g=>{mergeByMat(g.userData.fore);mergeByMat(g.userData.rear);mergeByMat(g);});mergeByMat(mountBar);
const MZ={xd:.14,x1:0,y:-.36,z:-2.8};
/* ---- tangan gunner ---- */
const lethM=new THREE.MeshPhongMaterial({color:0x6b4a2a,shininess:18,specular:0x2a2018}),lethD=new THREE.MeshPhongMaterial({color:0x4a3220,shininess:12}),woolM=new THREE.MeshPhongMaterial({color:0xe2dcc8,shininess:4}),jackM=new THREE.MeshPhongMaterial({color:0x474a38,shininess:6});
function mkHand(sd){const g=new THREE.Group();
  const a=(geo,m,x,y,z,rx,ry)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;if(ry)q.rotation.z=ry;g.add(q);return q;};
  a(new THREE.SphereGeometry(.04,12,10).scale(1,.85,1.35),lethM,0,0,0);
  [-.022,-.007,.008,.023].forEach(x=>a(new THREE.CylinderGeometry(.011,.011,.05,6),lethD,x*sd,.012,-.04,Math.PI/2));
  a(new THREE.SphereGeometry(.02,8,8),lethM,-sd*.038,.008,-.012);
  a(new THREE.CylinderGeometry(.037,.04,.07,10),woolM,0,-.004,.075,Math.PI/2);
  a(new THREE.CylinderGeometry(.046,.052,.5,10),jackM,sd*.03,-.07,.34,Math.PI/2+.32,-sd*.12);
  return g;}
const hands=[-1,1].map(sd=>{const h=mkHand(sd);h.visible=false;h.position.set(sd*.15,-.27,-.95);h.scale.setScalar(1.3);barrels.add(h);return h;});
/* ---- rangka 3D, rumah sight, ring sight, tali peluru ---- */
const fMat=new THREE.MeshPhongMaterial({color:0x3a3f2c,shininess:40,specular:0x55574a});
const fDark=new THREE.MeshPhongMaterial({color:0x14160f,shininess:20,specular:0x222222});
const bolt=new THREE.MeshPhongMaterial({color:0x6a6c5c,shininess:70,specular:0xaaaaaa});
const gl=new THREE.MeshPhongMaterial({color:0x9fc0c8,transparent:true,opacity:.1,shininess:120,specular:0xffffff,depthWrite:false});
const FZ=-.7;
function strut(pts,r,mat,bolts){
  const g=new THREE.Group(),c=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(q[0],q[1],FZ+(q[2]||0))));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(c,24,r,8,false),mat||fMat));
  if(bolts){const n=Math.round(c.getLength()/.07);for(let k=1;k<n;k++){const q=c.getPoint(k/n);const b=new THREE.Mesh(new THREE.SphereGeometry(r*.62,6,5),bolt);b.position.copy(q);b.position.z+=r*.5;g.add(b);}}
  return g;
}
const frames=[0,1,2,3,4,5,6,7].map(()=>{const g=new THREE.Group();g.visible=false;camera.add(g);return g;});
// 0 atas: kubah, dua tiang melengkung, gelang atas dan tengah
frames[0].add(strut([[-.19,-.5,.05],[-.17,-.1],[-.17,.25],[-.21,.5,.05]],.017,fMat,true));
frames[0].add(strut([[.19,-.5,.05],[.17,-.1],[.17,.25],[.21,.5,.05]],.017,fMat,true));
frames[0].add(strut([[-.172,.2],[-.1,.3],[0,.33],[.1,.3],[.172,.2]],.015,fMat,true));
[-1,1].forEach(sd=>{const j=new THREE.Mesh(new THREE.SphereGeometry(.026,10,8),fMat);j.position.set(sd*.172,.2,FZ);frames[0].add(j);const j2=new THREE.Mesh(new THREE.SphereGeometry(.022,10,8),fMat);j2.position.set(sd*.172,-.34,FZ);frames[0].add(j2);});
frames[0].add(strut([[-.172,-.34],[0,-.38],[.172,-.34]],.012,fMat,true));
// 4 ekor: dua tiang serong dan palang atas
frames[4].add(strut([[-.2,.4],[-.15,0],[-.2,-.5,.05]],.016,fMat,true));
frames[4].add(strut([[.2,.4],[.15,0],[.2,-.5,.05]],.016,fMat,true));
frames[4].add(strut([[-.25,.3],[0,.27],[.25,.3]],.013,fMat,true));
// 5 dagu: rumah kaca hidung, palang atas dan gelang turret dagu
frames[5].add(strut([[-.2,.5],[-.17,.1],[-.15,-.2],[-.2,-.42,.05]],.015,fMat,true));
frames[5].add(strut([[.2,.5],[.17,.1],[.15,-.2],[.2,-.42,.05]],.015,fMat,true));
frames[5].add(strut([[-.19,.38],[0,.43],[.19,.38]],.014,fMat,true));
frames[5].add(strut([[0,.43],[0,.25]],.011,fMat,true));
frames[5].add(strut([[-.2,-.34],[0,-.4],[.2,-.34]],.019,fMat,true));
frames[5].add(strut([[-.17,-.3],[-.09,-.44],[0,-.48],[.09,-.44],[.17,-.3]],.01,fDark,true));
// 2/3 waist: tingkap segi empat, dinding dalam badan, rusuk dan sill
const wallM=new THREE.MeshPhongMaterial({color:0x3b4430,shininess:12,specular:0x222222,side:THREE.DoubleSide});
const wallD=new THREE.MeshPhongMaterial({color:0x1b2014,shininess:8,specular:0x111111,side:THREE.DoubleSide});
function buildWin(g,hw,ht,hb){
  g.add(strut([[-hw,ht],[-hw,hb]],.02,fMat,true));g.add(strut([[hw,ht],[hw,hb]],.02,fMat,true));
  g.add(strut([[-hw,ht],[0,ht+.012],[hw,ht]],.024,fMat,true));
  const pl=(w,h,x,y,m,z)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m||wallM);q.position.set(x,y,FZ+(z||0));g.add(q);};
  pl(.9,1.4,-hw-.45,0,wallM,.01);pl(.9,1.4,hw+.45,0,wallM,.01);   // dinding kiri dan kanan
  pl(.32,.8,0,ht+.4,wallD,.01);                                   // siling atas
  // rusuk badan melengkung dari tingkap ke siling
  [-1,1].forEach(sd=>{[.12,.3,.48].forEach((o,k)=>{g.add(strut([[sd*(hw+.02),ht+o*.15,-.06],[sd*(hw+.16+o*.3),ht+.12+o*.6,-.12],[sd*(hw+.5),ht+.2+o*.9,-.18]],.0065-k*.001,fDark,true));});
    [.22,.42].forEach((o,k)=>g.add(strut([[sd*(hw+o),.5,-.1],[sd*(hw+o),-.5,-.1]],.007,fDark,true)));});
  [.5,.62].forEach(y=>g.add(strut([[-.5,y,-.1],[.5,y,-.1]],.006,fDark,true)));
}
[frames[2],frames[3]].forEach(g=>buildWin(g,.15,.2,-.2));
buildWin(frames[6],.085,.14,-.14);
// 7 radio: bukaan hatch bumbung, dinding bilik radio
{const g=frames[7],hw=.14,ht=.26,hb=-.24;
 g.add(strut([[-hw,ht],[-hw,hb]],.022,fMat,true));g.add(strut([[hw,ht],[hw,hb]],.022,fMat,true));
 g.add(strut([[-hw,ht],[0,ht+.014],[hw,ht]],.024,fMat,true));g.add(strut([[-hw,hb],[0,hb-.01],[hw,hb]],.022,fMat,true));
 const pl=(w,h,x,y,m)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m||wallD);q.position.set(x,y,FZ+.012);g.add(q);};
 pl(.8,2,-hw-.4,0);pl(.8,2,hw+.4,0);pl(.5,.8,0,ht+.4);pl(.5,.8,0,hb-.4);
 [-1,1].forEach(sd=>{[.09,.2,.32].forEach((o,k)=>g.add(strut([[sd*(hw+o),.9,.03],[sd*(hw+o),-.9,.03]],.0065-k*.001,fMat,false)));});
 [.42,.58].forEach(y=>g.add(strut([[-.5,y,.03],[.5,y,.03]],.0065,fMat,false)));[-.4,-.56].forEach(y=>g.add(strut([[-.5,y,.03],[.5,y,.03]],.0065,fMat,false)));
}
// 1 bola: cangkerang sfera dalam (plat berbaut), gelang tingkap, pemegang tangan
{
  const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const g=cv.getContext('2d');
  let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#6a6f5e');gr.addColorStop(.18,'#4a5040');gr.addColorStop(.5,'#2a2e22');gr.addColorStop(1,'#14160f');g.fillStyle=gr;g.fillRect(0,0,1024,512);
  const RY=[0,64,150,270,512];
  for(let y=0;y<4;y++)for(let x=0;x<8;x++){g.fillStyle=R()<.5?`rgba(0,0,0,${.05+R()*.09})`:`rgba(255,255,225,${.03+R()*.05})`;g.fillRect(x*128,RY[y],128,RY[y+1]-RY[y]);}
  for(let k=0;k<700;k++){g.fillStyle=R()<.6?`rgba(10,10,5,${.04+R()*.08})`:`rgba(150,140,110,${.03+R()*.06})`;g.fillRect(R()*1024,R()*512,1+R()*16,1+R()*2);}
  for(let k=0;k<30;k++){const x=R()*1024,l=30+R()*140;const q=g.createLinearGradient(0,40,0,40+l);q.addColorStop(0,'rgba(20,16,8,.28)');q.addColorStop(1,'rgba(20,16,8,0)');g.fillStyle=q;g.fillRect(x,40,2+R()*3,l);}
  g.strokeStyle='rgba(6,7,4,.9)';g.lineWidth=3;
  [64,150,270].forEach(y=>{g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();});
  for(let x=0;x<=1024;x+=128){g.beginPath();g.moveTo(x,64);g.lineTo(x,512);g.stroke();}
  g.strokeStyle='rgba(150,150,125,.22)';g.lineWidth=1.2;
  [66,152,272].forEach(y=>{g.beginPath();g.moveTo(0,y);g.lineTo(1024,y);g.stroke();});
  const rv=(x,y)=>{g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(x+1,y+1.5,3.4,0,6.283);g.fill();g.fillStyle='#8a8c78';g.beginPath();g.arc(x,y,3,0,6.283);g.fill();g.fillStyle='rgba(255,255,235,.5)';g.beginPath();g.arc(x-.8,y-.9,1.1,0,6.283);g.fill();};
  [64,150,270].forEach(y=>{for(let x=8;x<1024;x+=26){rv(x,y-8);rv(x,y+9);}});
  for(let x=0;x<1024;x+=128)for(let y=84;y<512;y+=28){rv(x-9,y);rv(x+9,y);}
  const tex=new THREE.CanvasTexture(cv);tex.wrapS=THREE.RepeatWrapping;tex.anisotropy=4;
  const SX=.38,SY=.66,RR=2.2,T0=Math.PI/6;
  const shell=new THREE.Mesh(new THREE.SphereGeometry(RR,72,12,0,Math.PI*2,T0,Math.PI/4).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:tex,side:THREE.BackSide,fog:false}));
  shell.scale.set(SX,SY,1);frames[1].add(shell);
  const rz=-RR*Math.cos(T0),rr=RR*Math.sin(T0);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(rr,.07,10,64),fMat);rim.position.z=rz+.02;rim.scale.set(SX,SY,1);frames[1].add(rim);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(rr*.985,.014,8,64),new THREE.MeshPhongMaterial({color:0x9a9c86,shininess:90,specular:0xffffff}));lip.position.z=rz+.1;lip.scale.set(SX,SY,1);frames[1].add(lip);
  for(let k=0;k<28;k++){const a=k/28*Math.PI*2,b=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),bolt);b.position.set(Math.sin(a)*rr*SX*1.0,Math.cos(a)*rr*SY,rz+.07);b.scale.set(1,1,.6);frames[1].add(b);}
  // pemegang tangan berkembar dan butang tembak
  [-1,1].forEach(sd=>{const h=new THREE.Group();h.position.set(sd*.085,-.27,FZ+.05);
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.24,8),fMat);arm.position.set(0,-.15,-.01);h.add(arm);
    const grip=new THREE.Mesh(new THREE.CylinderGeometry(.013,.016,.16,10),fDark);grip.position.y=-.02;grip.rotation.z=sd*.1;h.add(grip);
    const knob=new THREE.Mesh(new THREE.SphereGeometry(.021,10,8),fMat);knob.position.set(sd*.014,.07,0);h.add(knob);
    const btn=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.012,8),new THREE.MeshPhongMaterial({color:0xaa2a1e,shininess:60}));btn.rotation.x=Math.PI/2;btn.position.set(0,.075,.02);h.add(btn);
    frames[1].add(h);});
}
// cermin kaca halus (kilauan)
frames.forEach((g,i)=>{if(i!==1&&i!==7){const q=new THREE.Mesh(new THREE.PlaneGeometry(.5,1.2),gl);q.position.z=FZ-.05;g.add(q);}});

/* ---- tingkap tetap: dinding diam dalam ruang, kamera berputar di dalamnya ---- */
const PORTZ=2.4;const rig=new THREE.Group();scene.add(rig);rig.rotation.order='YXZ';
const portals=[null,null,null,null,null,null,null,null];const NOP=i=>i===4||i===5||i===7;
const PCFG={2:{yaw:42,p0:-18,p1:18,bars:[],sill:1,pz:.75},3:{yaw:42,p0:-18,p1:18,bars:[],sill:1,pz:.75},4:{yaw:42,p0:-16,p1:22,bars:[],pz:.6},5:{yaw:60,p0:-38,p1:16,bars:[],pz:.55},6:{yaw:36,p0:-18,p1:18,bars:[],sill:1,pz:.65},7:{yaw:38,p0:18,p1:64,bars:[],pz:.5}};
const PCEN=i=>{const c=PCFG[i];return c?(c.p0+c.p1)/2:0;};
const ribM=new THREE.MeshPhongMaterial({color:0x56604a,shininess:25,specular:0x333333});
function makePortal(c){
  const g=new THREE.Group(),Z=1,m=7,TR=a=>Math.tan(a*Math.PI/180);
  const xr=Z*TR(c.yaw+m),yt=Z*TR((c.p1-c.p0)/2+m),yb=-yt;
  const BW=9,XO=xr+BW,YO=yt+BW;const sh=new THREE.Shape();sh.moveTo(-XO,-YO);sh.lineTo(XO,-YO);sh.lineTo(XO,YO);sh.lineTo(-XO,YO);sh.lineTo(-XO,-YO);
  const hole=new THREE.Path();hole.moveTo(-xr,yb);hole.lineTo(-xr,yt);hole.lineTo(xr,yt);hole.lineTo(xr,yb);hole.lineTo(-xr,yb);sh.holes.push(hole);
  const wall=new THREE.Mesh(new THREE.ShapeGeometry(sh),wallM);wall.position.z=-Z;g.add(wall);
  const bx=(w,h,d,x,y,z,mat)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat||ribM);q.position.set(x,y,z);g.add(q);return q;};
  // rusuk badan di dinding (langkau di tempat tingkap)
  for(let x=-8;x<=8;x+=.55)if(Math.abs(x)>xr+.12)bx(.045,18,.04,x,0,-Z+.025);
  for(let y=-8;y<=8;y+=.62)if(Math.abs(y)>yt+.12)bx(18,.04,.04,0,y,-Z+.03);
  // panel gelap dan paku di sekeliling tingkap
  const T=.04;
  const fr=[[0,yt+T/2,2*xr+2*T,T],[0,yb-T/2,2*xr+2*T,T],[-xr-T/2,0,T,yt-yb],[xr+T/2,0,T,yt-yb]];
  fr.forEach(a=>bx(a[2],a[3],.1,a[0],a[1],-Z+.04,fMat));
  const bolt2=new THREE.SphereGeometry(.013,6,5);
  const row=(x0,y0,x1,y1)=>{const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/.14));for(let k=0;k<=n;k++){const q=new THREE.Mesh(bolt2,bolt);q.position.set(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,-Z+.095);g.add(q);}};
  row(-xr,yt+T*.5,xr,yt+T*.5);row(-xr,yb-T*.5,xr,yb-T*.5);row(-xr-T*.5,yb,-xr-T*.5,yt);row(xr+T*.5,yb,xr+T*.5,yt);
  // palang tengah tingkap
  (c.bars||[]).forEach(b=>{if(b.x!==undefined){const x=Z*TR(b.x);bx(.035,yt-yb,.05,x,0,-Z+.05,fMat);row(x,yb,x,yt);}else{const y=Z*TR(b.y);bx(2*xr,.035,.05,0,y,-Z+.05,fMat);row(-xr,y,xr,y);}});
  // ambang bawah tebal (dudukan senapang)
  if(c.sill){bx(2*xr+.1,.09,.2,0,yb-.02,-Z+.1,fMat);bx(.05,.5,.05,-xr*.55,yb-.3,-Z+.08);bx(.05,.5,.05,xr*.55,yb-.3,-Z+.08);}
  // cincin kaca ekor
  if(c.ring){const t=new THREE.Mesh(new THREE.TorusGeometry(Math.min(xr,yt)*.98,.02,8,48),fMat);t.position.z=-Z+.05;t.scale.set(xr/Math.min(xr,yt),yt/Math.min(xr,yt),1);g.add(t);}
  {const cv=document.createElement('canvas');cv.width=512;cv.height=Math.max(128,Math.round(512*(yt-yb)/(2*xr)));const tx=new THREE.CanvasTexture(cv);
   const pm=new THREE.Mesh(new THREE.PlaneGeometry(2*xr,yt-yb),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));pm.position.set(0,(yt+yb)/2,-Z+.02);pm.renderOrder=3;g.add(pm);g.userData.cr={cv,tx,n:0};}
  {const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.max(256,Math.round(1024*(yt-yb)/(2*xr)));const tx=new THREE.CanvasTexture(cv);
   const pm=new THREE.Mesh(new THREE.PlaneGeometry(2*xr,yt-yb),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));pm.position.set(0,(yt+yb)/2,-Z+.03);pm.renderOrder=4;g.add(pm);g.userData.wt={cv,tx};}
  g.scale.setScalar(c.pz||PORTZ);
  g.visible=false;rig.add(g);return g;
}
[2,3,4,5,6,7].forEach(i=>{frames[i].children.slice().forEach(ch=>frames[i].remove(ch));portals[i]=makePortal(PCFG[i]);});
// rumah reflector sight (atas, bola, ekor)
const refl=new THREE.Group();refl.visible=false;camera.add(refl);
{
 [-1,1].forEach(sd=>{});
 const gp=new THREE.Mesh(new THREE.PlaneGeometry(.14,.1),new THREE.MeshPhongMaterial({color:0xcfe8ee,transparent:true,opacity:.025,shininess:150,specular:0xffffff,depthWrite:false}));gp.position.set(0,0,-.6);gp.visible=false;refl.add(gp);}   /* kaca reflector: rumahnya sudah tiada, jadi nampak seperti kotak terapung */
// ring sight (waist dan hidung): gelang, tiang, jaring
const sightH=new THREE.Group();sightH.visible=false;camera.add(sightH);sightH.position.z=-.6;
{const hm=new THREE.MeshPhongMaterial({color:0x202428,shininess:20,specular:0x30343a}),hl=new THREE.MeshPhongMaterial({color:0x9aa0a4,shininess:50,specular:0xbbbbbb}),mg=new THREE.MeshPhongMaterial({color:0x3a3f44,shininess:25,specular:0x555555});
 const bar=(w,h,x,y,d,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d||.03),m||hm);q.position.set(x,y,0);sightH.add(q);return q;};
 const OU=.15,T=.02;
 bar(2*OU,T,0,OU,.04);bar(2*OU,T,0,-OU,.04);bar(T,2*OU,-OU,0,.04);bar(T,2*OU,OU,0,.04);
 const IQ=OU-T;bar(2*IQ,.006,0,IQ,.045,mg);bar(2*IQ,.006,0,-IQ,.045,mg);bar(.006,2*IQ,-IQ,0,.045,mg);bar(.006,2*IQ,IQ,0,.045,mg);
 const ringG=new THREE.Mesh(new THREE.TorusGeometry(.108,.0022,8,48),fDark);sightH.add(ringG);
 /* plat, dua tiang penyokong, tiang silinder */
 bar(.56,.03,0,-.2,.13,hm);bar(.4,.012,0,-.182,.11,mg);
 [-1,1].forEach(sd=>{const pst=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,.2,10),hl);pst.position.set(sd*.2,-.095,0);sightH.add(pst);
   const el=new THREE.Mesh(new THREE.BoxGeometry(.06,.016,.02),hl);el.position.set(sd*.172,-.045,0);sightH.add(el);
   const kn=new THREE.Mesh(new THREE.SphereGeometry(.019,10,8),hl);kn.position.set(sd*.2,.005,0);sightH.add(kn);});
 const colM=new THREE.MeshPhongMaterial({color:0x2b3034,shininess:30,specular:0x666a70});
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1,28),colM);ped.scale.z=.9;sightH.add(ped);sightH.userData.ped=ped;}
const ringS=new THREE.Group();ringS.visible=false;camera.add(ringS);ringS.position.z=-.6;
{const rt=new THREE.Mesh(new THREE.TorusGeometry(.1,.0055,8,48),fDark);rt.position.z=0;ringS.add(rt);
 const rt2=new THREE.Mesh(new THREE.TorusGeometry(.03,.0045,6,24),fDark);rt2.position.z=0;ringS.add(rt2);
 [0,1,2,3].forEach(k=>{const sp=new THREE.Mesh(new THREE.BoxGeometry(.005,.07,.005),fDark);sp.position.z=0;sp.rotation.z=k*Math.PI/2;sp.position.x=Math.sin(k*Math.PI/2)*-.065;sp.position.y=Math.cos(k*Math.PI/2)*.065;ringS.add(sp);});
 const post=new THREE.Mesh(new THREE.BoxGeometry(.016,1,.016),fDark);ringS.add(post);ringS.userData.post=post;
 const bd=new THREE.Mesh(new THREE.SphereGeometry(.0062,10,8),new THREE.MeshBasicMaterial({color:0x3a3a30}));bd.position.set(0,0,0);ringS.add(bd);
}
// tali peluru dan kotak peluru: tali naik dari kotak peluru di bawah, menyusur dulang suapan ke penerima
const beltGrp=new THREE.Group();barrels.add(beltGrp);
const canM=new THREE.MeshPhongMaterial({color:0x3a4a2c,shininess:30,specular:0x333333});
[-1,1].forEach(sd=>{
  const bg=new THREE.Group();bg.userData.sd=sd;beltGrp.add(bg);
  const rel=(x,y,z)=>new THREE.Vector3(sd*x-sd*.2,y+.33,z+1.0);
  const can=new THREE.Mesh(new THREE.BoxGeometry(.13,.1,.17),canM);can.position.copy(rel(.45,-.66,-.88));bg.add(can);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(.135,.018,.175),fDark);lid.position.copy(rel(.45,-.605,-.88));bg.add(lid);
  const c=new THREE.CatmullRomCurve3([[.45,-.6,-.9],[.455,-.52,-.95],[.435,-.455,-.975],[.355,-.36,-.975],[.28,-.33,-.975]].map(q=>rel(q[0],q[1],q[2])));
  const N=70;
  for(let k=0;k<N;k++){const q=c.getPoint(k/(N-1));
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.0062,.0062,.034,7),k%5===2?new THREE.MeshPhongMaterial({color:0xaa3322,shininess:60}):brassMat);
    m.position.copy(q);m.rotation.z=Math.PI/2;bg.add(m);
    const l=new THREE.Mesh(new THREE.BoxGeometry(.012,.014,.018),gunMat);l.position.copy(q);l.position.y-=.012;bg.add(l);}
});
beltGrp.children.forEach(bg=>mergeByMat(bg));
const casings=[],casGeo=new THREE.CylinderGeometry(.007,.007,.028,6);
for(let k=0;k<20;k++){const m=new THREE.Mesh(casGeo,brassMat);m.visible=false;barrels.add(m);casings.push({m,l:0,v:new THREE.Vector3()});}
let casI=0;
function ejectCasing(x,y){const c=casings[casI++%casings.length];c.l=.8;c.m.visible=true;c.m.position.set(x,y===undefined?-.36:y,-.9);c.v.set((x<0?-1:1)*(.3+Math.random()*.25),.25+Math.random()*.25,.35+Math.random()*.3);c.m.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);}
function casStep(dt){for(const c of casings){if(c.l<=0)continue;c.l-=dt;c.v.y-=1.9*dt;c.m.position.addScaledVector(c.v,dt);c.m.rotation.x+=dt*9;c.m.rotation.z+=dt*7;if(c.l<=0)c.m.visible=false;}}
let frameSc=1;
let fovK=1;
function fitSight(){const xs=Math.min(1.3,Math.max(.45,(innerWidth/innerHeight)/.62));frames.forEach(g=>g.scale.set(frameSc*xs*fovK,frameSc*fovK,frameSc*fovK));
  const H=innerHeight,W=innerWidth,sz=Math.min(.34*Math.min(W,H),150),rpx=.31*sz;
  const k=2*Math.tan(camera.fov*Math.PI/360)*.6/H;ringS.scale.setScalar(rpx*k/.1);sightH.scale.setScalar(rpx*k/.1);
  {const sc=rpx*k/.1,ped=sightH.userData.ped,yT=-.215,yB=-.317*fovK/sc-.06;ped.scale.y=Math.max(.05,yT-yB);ped.position.y=(yT+yB)/2;
   const post=ringS.userData.post,x1=0,y1=-.0804*fovK/sc,x0=0,y0=-.1,L=Math.hypot(x1-x0,y1-y0);post.scale.y=L;post.position.set((x0+x1)/2,(y0+y1)/2,0);post.rotation.z=Math.atan2(x1-x0,-(y1-y0));}
}
let single=false;
function setGunMode(i){
  single=RINGS.includes(i);
  const F=fovK,gs=single?1.5:1.35,G=gs*F;
  gunGroups[0].visible=!single;mountBar.visible=!single;
  gunGroups.forEach(g=>{g.scale.setScalar(single?G:G*.78);g.userData.fore.scale.set(single?1:.85,single?1:.85,single?.75:1.3);});
  if(single){gunGroups[1].position.set(0,-.26*F,-1.0);}
  else{gunGroups[0].position.set(-.26*F,-.34*F,-1.0);gunGroups[1].position.set(.26*F,-.34*F,-1.0);}
  gunGroups.forEach((g,k)=>{const sd=k?1:-1;g.rotation.set(single?0:.1,single?-sd*.03:-sd*.03,0);});
  mountBar.position.set(0,-.36*F,-1.0);mountBar.scale.setScalar(G);
  beltGrp.children.forEach(bg=>{bg.visible=!single||bg.userData.sd===1;const g=gunGroups[bg.userData.sd>0?1:0];bg.position.copy(g.position);bg.rotation.copy(g.rotation);bg.scale.copy(g.scale);});
  const tp=new THREE.Vector3(0,0,-(single?.97:1.29*1.3*.78)*G).applyEuler(gunGroups[1].rotation).add(gunGroups[1].position);const tipZ=tp.z;MZ.xd=Math.abs(tp.x);MZ.x1=0;MZ.y=single?-.26*F:tp.y;MZ.z=tipZ;
  flashes[0].position.set(-MZ.xd,MZ.y,tipZ+.1);flashes[1].position.set(single?MZ.x1:MZ.xd,MZ.y,tipZ+.1);
  if(single){hands[1].position.set(.07,-.27,-.95);hands[0].position.set(-.1,-.24,-.85);}else{hands[1].position.set(.26,-.34,-.95);hands[0].position.set(-.26,-.34,-.95);}
  deGunMode(G,F);
}
function showFrames(i){applyFov();setGunMode(i);
  frames.forEach((g,j)=>g.visible=(!DE&&j===i&&(j>1&&j!==4&&j!==5&&j!==7)));/* turret bola: pandangan terbuka, tiada rangka */
  refl.visible=REFL.includes(i);sightH.visible=false;ringS.visible=RINGS.includes(i);
  $('sight').style.display=RINGS.includes(i)?'none':'';
  fitSight();
}
addEventListener('resize',fitSight);
const rec=[0,0];
const flashes=[-0.16,0.16].map(x=>{
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xffd27a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));
  s.position.set(x*1.25,-0.32,-2.3);s.scale.set(0.5,0.5,1);s.visible=false;camera.add(s);return s;
});
let flashT=0;
function setTurret(i,autoAim){
  if(i===6&&autoAim&&!cheekHold){let bd=1e9,bs=0;for(const f of fighters){if(f.state!=='fly')continue;const bb=bearingDeg(f.m.position);if(Math.abs(bb)>25&&Math.abs(bb)<150){const d=f.m.position.length();if(d<bd){bd=d;bs=bb<0?-1:1;}}}if(bs)setCheek(bs);}
  cheekHold=false;
  cur=i;userYaw=DE&&i===0?.035:0;userPitch=i===0?10*D:(i===1?-25*D:(i===7?42*D:(i===5?-10*D:0)));
  if(autoAim){
    const f=nearestFor(i,1e9);
    if(f){
      tmp.copy(f.m.position).sub(TV[i]);
      let y=Math.atan2(-tmp.x,-tmp.z)-TURRETS[i].b;
      while(y>Math.PI)y-=2*Math.PI;while(y<-Math.PI)y+=2*Math.PI;
      userYaw=y;userPitch=Math.atan2(tmp.y,Math.hypot(tmp.x,tmp.z));
    }
  }
  document.querySelectorAll('#turrets button').forEach(b=>b.classList.toggle('act',+b.dataset.i===i));
  ['fA','fB','fW','fT','fN'].forEach(id=>{$(id).style.display='none';});
  $('tname').textContent=TURRETS[i].n;showFrames(i);
}
const SETK='kubuTerbangSet1',ENDK=DE?'kubuTerbangEndlessDE1':'kubuTerbangEndless1';
let SET={pace:'real',ori:'auto',fsl:true,gfx:true,bcam:'sight',crewf:'watch',fate:'real',k13:'hist',tlv:'cockpit',hap:true,frame:'nipis',killcam:false,voice:true,music:true,walk:true,sens:'normal',fov:'wide',gq:'auto',fps:false};try{Object.assign(SET,JSON.parse(localStorage.getItem(SETK)||'{}'));}catch(e){}
const saveSet=()=>{try{localStorage.setItem(SETK,JSON.stringify(SET));}catch(e){}};
const FOVV={normal:52,wide:68,ultra:82};
function applyFov(){const base=FOVV[SET.fov]||68;camera.fov=[2,3,5,6,7].includes(cur)?Math.min(base,54):base;camera.updateProjectionMatrix();fovK=Math.tan(camera.fov*Math.PI/360)/Math.tan(26*Math.PI/180);fitSight();try{setGunMode(cur);}catch(e){}}
applyFov();
function applyFrame(){$('frame').style.display=SET.frame==='tiada'?'none':'';frames.forEach(g=>{g.children.forEach(c=>{});});const sc=SET.frame==='penuh'?1.5:SET.frame==='tiada'?0:1;frameSc=sc||.0001;fitSight();}
let kcT=0,kcF=null,kcA=0,garageOn=false,gSel=0,gZ=1,mT=0,mI=0,mA=0;
const dispM=makeFighter('escort'),dispE=makeFighter('enemy'),dispT=makeFighter('escort'),dispZ=makeFighter('escort');dispM.userData.noP47=true;dispT.userData.forceP47=true;
if(DE){dispM.userData.rk='bfE';dispE.userData.rk='spit';dispT.userData.rk='hurri';dispZ.userData.rk='zE';}if(JV){dispE.userData.rk='a6m';dispT.userData.rk='ki43';dispM.userData.rk=LBR?'p38':'a6m';}
[dispM,dispE,dispT,dispZ].forEach(m=>{m.position.set(0,-4000,0);m.rotation.y=Math.PI;m.visible=false;scene.add(m);});
function garageList(){return DE?[{n:'Anton',o:P.m,k:34},...wingmen.map(w=>({n:w.name,o:w.m,k:34})),{n:'Bf 109',o:dispM,k:15},{n:'Bf 110',o:dispZ,k:25},{n:'Spitfire',o:dispE,k:15},{n:'Hurricane',o:dispT,k:15}]:[
  {n:LB4?'Liberator 1':'Fortress 1',o:P.m,k:46},...wingmen.map(w=>({n:w.name,o:w.m,k:46})),
  ...(JV?[{n:'Zero',o:dispE,k:15},{n:'Ki-43',o:dispT,k:15},...(LBR?[{n:'P-38',o:dispM,k:16}]:[{n:'B-24D',o:LIB.o,k:29,lib:1}])]:[{n:'Mustang',o:dispM,k:15},{n:'Bf 109',o:dispE,k:15},{n:'Thunderbolt',o:dispT,k:15},{n:'B-24D',o:LIB.o,k:29,lib:1}])];}
let mbT=6,mfT=3,mShot=null;const V3UP=new THREE.Vector3(0,1,0);
function menuBattle(dt){
  if(garageOn||PB.on){if(fighters.length)fighters.slice().forEach(removeFighter);return;}
  if(!escorts.length&&Math.random()<dt*.05)spawnEscorts(2,true);
  for(const e of escorts.slice())if(e.state!=='fly'&&e.m.position.length()>4000){scene.remove(e.m);escorts.splice(escorts.indexOf(e),1);}
  mbT-=dt;mfT-=dt;
  const live=fighters.filter(f=>f.state==='fly').length;
  if(mbT<=0&&live<5){mbT=rnd(6,12);const k=Math.random()<.55?2:(Math.random()<.3?3:1),ty=pick(['head','rear','side','rear']);
    for(let i=0;i<k;i++){spawnFighter(ty,i?-1:1);const f=fighters[fighters.length-1];if(f){const tc=f.tgt.m.position;f.m.position.lerp(tc,.62);}}}
  if(mfT<=0){mfT=rnd(1.2,3.5);{const a=rnd(0,6.283),r=Math.random()<.4?rnd(90,230):rnd(380,900);flakBurst(Math.cos(a)*r,rnd(-80,120),Math.sin(a)*r*.8-60,false);}}
  for(const f of fighters)if(f.state!=='fly'&&f.m.position.length()>3200)removeFighter(f);
}
/* elak kamera masuk dalam badan pesawat (nampak tembus) */
const _cf=new V3(),_cl=new V3(),_cd=new V3();
function camFix(own){
  _cd.set(0,0,-1).applyQuaternion(camera.quaternion);_cf.copy(camera.position).addScaledVector(_cd,120);
  for(const m of [P.m,...wingmen.filter(w=>w.m.visible&&w.m.parent).map(w=>w.m)]){
    _cl.copy(camera.position);m.worldToLocal(_cl);const x=_cl.x,y=_cl.y,z=_cl.z;let ch=false;
    if(z>-12.5&&z<14){const r=Math.hypot(x/1.25,y/1.35);if(r<1.5){const k=1.5/Math.max(r,.01);_cl.x=x*k||1.9;_cl.y=y*k;ch=true;}}
    if(Math.abs(x)<16.5&&z>-6&&z<1.5&&Math.abs(y+.4)<1.1&&Math.abs(x)>1.5){_cl.y=y>-.4?.75:-1.6;ch=true;}
    if(z>8.5&&z<14.5&&Math.abs(x)<.9&&y>0&&y<4.6){_cl.x=x>=0?1.2:-1.2;ch=true;}
    if(z>9&&z<13.5&&Math.abs(x)<6.5&&Math.abs(y-.6)<.6&&Math.abs(x)>.9){_cl.y=y>.6?1.35:-.15;ch=true;}
    if(ch){m.localToWorld(_cl);camera.position.copy(_cl);}}
  for(const f of [...fighters,...escorts]){if(f===own||!f.m.visible)continue;_cd.copy(camera.position).sub(f.m.position);const d=_cd.length();if(d<5.5){camera.position.copy(f.m.position).addScaledVector(_cd.normalize(),5.5);}}
  camera.lookAt(_cf);
}
function menuCamera(dt){libStep(dt);
  {const g=garageOn&&bsLs();if(g)camera.setViewOffset(innerWidth,innerHeight,Math.min(innerWidth*.23,210),0,innerWidth,innerHeight);else if(menuCamera.g)camera.clearViewOffset();menuCamera.g=g;}   /* melintang: kapal di tengah ruang di sebelah panel */
  if(PB.on&&!garageOn){pbCam(dt);return;}
  mT+=dt;
  let o,R,pit,ang;
  if(garageOn){const L=garageList(),it=L[gSel];o=it.o.position;R=it.k*gZ*(gSel>=5&&innerHeight>innerWidth?Math.min(1.9,Math.max(1,innerHeight/innerWidth*.85)):1);pit=extPitch;ang=extYaw+mT*.14;}
  else{
    const seq=[[P.m,.85,.18],[wingmen[0].m,1.0,.22],[P.m,3.2,.1],[wingmen[2].m,1.0,.15],[wingmen[1].m,.9,.26]];
    const near=fighters.filter(f=>f.state==='fly'&&f.m.position.length()<1500);
    if(mT>(mShot?6.5:9)||(mShot&&(!fighters.includes(mShot.f)||mShot.f.m.position.length()>1900))){mT=0;const f=$('fade');f.style.opacity=.9;setTimeout(()=>{f.style.opacity=0;},260);
      const esc=escorts.filter(e=>e.state==='fly'&&e.m.position.length()<1600);
      camera.up.set(0,1,0);if(mShot&&mShot.hp)mShot.hp.visible=true;
      const cls=fighters.filter(f=>f.state==='fly'&&f.m.position.length()<420);
      if(cls.length&&Math.random()<.5){mShot={f:pick(cls),k:pick(['turret','turret','close'])};}
      else if(near.length&&Math.random()<.72){const f=pick(near),k=pick(['chase','gun','nose','nose','flyby','bnose','turret']);mShot={f,k};
        if(k==='flyby'){const fw=f.fw||tmp.set(0,0,-1),fp=f.m.position;mShot.cp=new V3(fp.x+fw.x*320+rnd(-40,40),fp.y+fw.y*320+rnd(6,25),fp.z+fw.z*320+rnd(-40,40));}}
      else if(esc.length&&Math.random()<.55){mShot={f:pick(esc),k:pick(['chase','nose']),e:1};}
      else{mShot=null;mI=(mI+1)%seq.length;mA=rnd(0,6.28);}}
    if(mShot){const F=mShot.f,fp=F.m.position,fw=F.fw||tmp.set(0,0,-1),up=F.up||V3UP;
      if(mShot.k==='chase'){camera.up.set(0,1,0);camera.position.set(fp.x-fw.x*26+up.x*5,fp.y-fw.y*26+up.y*5,fp.z-fw.z*26+up.z*5);camera.lookAt(fp.x+fw.x*60,fp.y+fw.y*60,fp.z+fw.z*60);}
      else if(mShot.k==='nose'){camera.up.copy(up);camera.position.set(fp.x-fw.x*.6+up.x*1.55,fp.y-fw.y*.6+up.y*1.55,fp.z-fw.z*.6+up.z*1.55);if(F.m.userData.prop&&!mShot.hp){mShot.hp=F.m.userData.prop;mShot.hp.visible=false;}camera.lookAt(fp.x+fw.x*120,fp.y+fw.y*120,fp.z+fw.z*120);}
      else if(mShot.k==='flyby'){camera.up.set(0,1,0);camera.position.copy(mShot.cp);camera.lookAt(fp);}
      else if(mShot.k==='turret'){camera.up.set(0,1,0);const W2=mShot.w||(mShot.w=wingmen.find(w=>w.ok&&w.m.visible)||wingmen[0]),wp=W2.m.position;
        const OW=[[0,1,0],[0,-1,0],[-1,0,0],[1,0,0],[0,.2,1],[0,-.4,-1],[-1,0,-.3],[0,1,.2]];let bk=0,bd=-9;const dv=new V3(),ow=new V3();
        GUNPOS.forEach((g,k)=>{tmp.set(g[0],g[1],g[2]).add(wp);dv.copy(fp).sub(tmp).normalize();ow.set(OW[k][0],OW[k][1],OW[k][2]).normalize();const d=dv.dot(ow);if(d>bd){bd=d;bk=k;}});
        const g=GUNPOS[bk];tmp.set(g[0],g[1],g[2]).add(wp);dv.copy(fp).sub(tmp).normalize();ow.set(OW[bk][0],OW[bk][1],OW[bk][2]).normalize();
        camera.position.set(tmp.x-dv.x*1.7+ow.x*1.1,tmp.y-dv.y*1.7+ow.y*1.1+.3,tmp.z-dv.z*1.7+ow.z*1.1);camera.lookAt(fp);}
      else if(mShot.k==='close'){camera.up.set(0,1,0);const T=F.tgt&&F.tgt.m?F.tgt.m.position:P.m.position;if(!mShot.cp){mShot.cp=new V3(T.x+rnd(-14,14),T.y+rnd(3,8),T.z+rnd(-6,10));}camera.position.copy(mShot.cp);camera.lookAt(fp);}
      else if(mShot.k==='bnose'){camera.up.set(0,1,0);const b=P.m.position;camera.position.set(b.x,b.y-1.3,b.z-13.5);camera.lookAt(fp);}
      else{camera.up.set(0,1,0);const W2=wingmen.find(w=>w.ok&&w.m.visible)||wingmen[1],g=W2.m.position,rr=fp.z>g.z;camera.position.set(g.x,g.y+(rr?.8:3.4),g.z+(rr?13.6:-1.5));camera.lookAt(fp.x,fp.y,fp.z);}
      camFix(mShot.k==='nose'?F:null);
      const W=innerWidth,H=innerHeight;camera.setViewOffset(W,H,mShot.k==='nose'?0:-W*.12,0,W,H);return;}
    camera.up.set(0,1,0);
    const q=seq[mI];o=q[0].position;R=46*q[1]*(1+.06*Math.sin(time*.4));pit=q[2];ang=mA+mT*.1;
  }
  camera.position.set(o.x+R*Math.sin(ang)*Math.cos(pit),o.y+R*Math.sin(pit),o.z+R*Math.cos(ang)*Math.cos(pit));camera.lookAt(o.x,o.y+.6,o.z);
  const W=innerWidth,H=innerHeight;camera.setViewOffset(W,H,garageOn?(W>H?Math.min(W*.23,innerWidth*.23):0):-W*.17,garageOn&&W<=H?H*.2:0,W,H);
}
const _extV=new THREE.Vector3(),_extL=new THREE.Vector3(),_gN=new THREE.Vector3(0,1,0),_gO=new THREE.Vector3(),_gQ=new THREE.Quaternion();
/* satah tanah dalam bingkai kamera (TILT/WORLD boleh condong): _gN = normal, _gO = titik pada tanah */
function gndQ(){TILT.updateMatrixWorld(true);ground.parent.getWorldQuaternion(_gQ);_gN.set(0,1,0).applyQuaternion(_gQ);ground.getWorldPosition(_gO);return _gQ;}
const gndH=p=>(p.x-_gO.x)*_gN.x+(p.y-_gO.y)*_gN.y+(p.z-_gO.z)*_gN.z;
function gndLift(p,h){const d=gndH(p);if(d<h)p.addScaledVector(_gN,h-d);}
let extOz=0,ext=false,extI=0,extYaw=.7,extPitch=.22,extZ=1;
function extList(){
  const L=[{n:DE?'Anton':LB4?'Liberator 1':'Fortress 1',o:P.m,k:DE?34:44}];
  wingmen.forEach(w=>{if(w.state!=='gone'&&w.m.parent&&w.m.visible)L.push({n:w.name,o:w.m,k:DE?34:44});});
  let bd=1e9,bf=null;fighters.forEach(f=>{if(f.state==='fly'){const d=f.m.position.length();if(d<bd){bd=d;bf=f;}}});if(bf)L.push({n:bf.ace?'Enemy ace':'Enemy fighter',o:bf.m,k:15});
  bd=1e9;let be=null;escorts.forEach(e=>{if(e.state!=='bye'){const d=e.m.position.length();if(d<bd){bd=d;be=e;}}});if(be)L.push({n:DE?(be.m.userData.rk==='zE'?'Bf 110':'Bf 109'):'Mustang',o:be.m,k:15});
  if(photo&&INT.g)INSPOT.forEach(s=>L.push({n:s[0],o:P.m,k:DE?34:44,in:s}));
  return L;
}

/* ---------- interior: jalan antara turret ---------- */
const interior=new THREE.Group();interior.visible=false;scene.add(interior);
const iWL=new THREE.PointLight(0xffd9a0,0,11);scene.add(iWL);iWL.decay=2;
const IPROF=[[0.06,-10.3],[0.7,-9.8],[1.25,-8.8],[1.62,-7.4],[1.76,-5.4],[1.8,-2],[1.8,3],[1.62,5.6],[1.3,8],[.95,10.2],[.62,11.8],[.3,12.9]];
const iR=z=>{for(let k=0;k<IPROF.length-1;k++){const a=IPROF[k],b=IPROF[k+1];if(z>=a[1]&&z<=b[1])return(a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))*.86;}return .3;};
const iLift=z=>{const t=Math.max(0,Math.min(1,(z-3)/9.9));return[1+.28*t,.5*t*t];};
const IMat=c=>new THREE.MeshLambertMaterial({color:c});
const iOl=IMat(0x4a5233),iOl2=IMat(0x3a4128),iDk=IMat(0x1f221b),iMt=IMat(0x6b6f66),iPl=IMat(0x56603e);
const iGl=new THREE.MeshBasicMaterial({color:0xaecbe0});
{
  const pts=IPROF.filter(a=>a[1]>=-7.4).map(a=>[a[0]*.86,a[1]]);
  const lg=new THREE.LatheGeometry(smoothProf(pts,50),48).rotateX(Math.PI/2).scale(.95*FSX,FSY,1);
  const pa=lg.attributes.position;for(let i=0;i<pa.count;i++){const z=pa.getZ(i);if(z>3){const t=Math.min(1,(z-3)/9.9);pa.setY(i,pa.getY(i)*(1+.28*t)+.5*t*t*FSY);}}
  lg.computeVertexNormals();
  const sh=new THREE.Mesh(lg,new THREE.MeshLambertMaterial({color:0x5d6a42,side:THREE.BackSide}));sh.userData.noSq=1;interior.add(sh);
  const bx=(w,h,d,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||iDk);q.position.set(x,y,z);interior.add(q);return q;};
  for(let z=-7;z<=12.4;z+=.62){const r=iR(z),L=iLift(z),t=new THREE.Mesh(new THREE.TorusGeometry(r*.985,.035,5,44),iPl);t.scale.set(.95*FSX,L[0]*FSY,1);t.position.set(0,L[1]*FSY,z);t.userData.noSq=1;interior.add(t);}
  // lantai
  const plT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#4b4f3f';g.fillRect(0,0,128,128);g.strokeStyle='#2a2d22';g.lineWidth=3;g.strokeRect(1,1,126,126);g.fillStyle='#6c7059';for(let x=16;x<128;x+=32)for(let y=16;y<128;y+=32){g.beginPath();g.arc(x,y,4,0,6.283);g.fill();}g.strokeStyle='rgba(180,180,150,.25)';g.lineWidth=2;for(let k=-128;k<128;k+=16){g.beginPath();g.moveTo(k,0);g.lineTo(k+128,128);g.stroke();}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,30);return t;})();
  const plM=new THREE.MeshLambertMaterial({map:plT});
  bx(1.5,.08,4.5,0,-.62,-4.4,plM);bx(1.1,.06,11.9,0,-1.06,4.15,plM);bx(.4,.06,4.9,0,-1.0,.2,iMt);
  bx(.06,.5,4.4,-.72,-.82,-4.4,iOl2);bx(.06,.5,4.4,.72,-.82,-4.4,iOl2);
  // bomb bay: rak dan bom
  const bays=[];for(let k=0;k<4;k++)for(const sx of[-1,1])for(const lv of[0,1]){
    const g=new THREE.Group();const b1=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.8,10).rotateX(Math.PI/2),IMat(0x5a6038));const b2=new THREE.Mesh(new THREE.ConeGeometry(.17,.3,10).rotateX(-Math.PI/2),IMat(0x5a6038));b2.position.z=-.55;const b3=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.07,10).rotateX(Math.PI/2),IMat(0xc9a527));b3.position.z=-.28;g.add(b1,b2,b3);
    g.position.set(sx*.62,-.4+lv*.5,-1.7+k*1.1);if(lv===0&&k%2)continue;interior.add(g);bays.push(g);}
  interior.userData.bombs=bays;
  for(const sx of[-1,1]){bx(.05,1.7,.05,sx*.85,-.1,-2.2);bx(.05,1.7,.05,sx*.85,-.1,2.7);bx(.05,.05,5,sx*.85,.7,.25);}
  // radio room
  bx(.9,.06,.55,.5,-.3,.75,iMt);bx(.5,.38,.3,.5,-.1,.95,iDk);[-.15,0,.15].forEach(x=>{x+=.5;const d=new THREE.Mesh(new THREE.CircleGeometry(.04,10),new THREE.MeshBasicMaterial({color:0xffb84a}));d.position.set(x,-.06,.795);d.rotation.y=Math.PI;interior.add(d);});
  bx(.4,.5,.5,.5,-.55,1.6,iOl2);
  // peti peluru, silinder oksigen
  [[-1.0,-.85,2.5],[-1.0,-.85,3.5],[1.0,-.85,3.8],[1.0,-.85,5.1]].forEach(a=>bx(.5,.35,.38,a[0],a[1],a[2],iPl));
  [[-1.2,.1,5.4],[1.2,.1,6.0],[-1.2,-.1,7.0],[1.1,-.1,7.5]].forEach(a=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.6,8),IMat(0x7a8a5a));c.position.set(a[0],a[1],a[2]);interior.add(c);});
  // kokpit
  bx(1.5,.75,.12,0,.15,-6.5,iDk);for(let k=0;k<12;k++){const d=new THREE.Mesh(new THREE.CircleGeometry(.03,8),new THREE.MeshBasicMaterial({color:k%3?0xe8e0b0:0xff7a3a}));d.position.set(-.6+k*.11,.2+((k%3)-1)*.14,-6.435);interior.add(d);}
  [-.6,.6].forEach(x=>{bx(.5,.1,.5,x,-.15,-5.0,iMt);bx(.5,.7,.1,x,.2,-4.75,iMt);bx(.05,.05,.5,x,.1,-5.9,iDk);const w=new THREE.Mesh(new THREE.TorusGeometry(.17,.02,5,12),iDk);w.position.set(x,.15,-5.95);interior.add(w);});
  bx(.3,.35,.6,0,-.45,-5.0,iDk);
  // tingkap pinggang
  [[-1,3.0],[1,4.4]].forEach(([sx,z])=>{const r=iR(z)*.95;const w=new THREE.Mesh(new THREE.PlaneGeometry(.55,.5),iGl);w.position.set(sx*(r-.02),.35,z);w.rotation.y=-sx*Math.PI/2;interior.add(w);});
  // bola turret
  const bl=new THREE.Mesh(new THREE.SphereGeometry(.85,14,10),iMt);bl.position.set(0,-1.16,.2);bl.scale.setScalar(.66);bl.userData.noSq=1;interior.add(bl);
  bx(.9,.05,.9,0,-1.04,.2,iDk);
  // dome atas dan palang radio
  const td=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,.25,12),iDk);td.position.set(0,.82,-3.4);td.scale.set(.62,.68,.62);td.userData.noSq=1;interior.add(td);
  const rr=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,5,12).rotateX(Math.PI/2),iDk);rr.position.set(0,.98,1.6);rr.scale.setScalar(.7);rr.userData.noSq=1;interior.add(rr);
  interior.children.forEach(c=>{if(c.userData.noSq)return;c.position.x*=FSX;c.position.y*=FSY;if(c.geometry&&c.geometry.type==='BoxGeometry'){c.scale.x*=FSX;c.scale.y*=FSY;}});
}
{ // perincian interior ikut skala sebenar
  const M=(c)=>new THREE.MeshLambertMaterial({color:c}),B=c=>new THREE.MeshBasicMaterial({color:c});
  const bxm=(w,h,d,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.userData.noSq=1;interior.add(q);return q;};
  const cym=(r,h,x,y,z,m,rx,rz)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10),m);q.position.set(x,y,z);q.rotation.set(rx||0,0,rz||0);q.userData.noSq=1;interior.add(q);return q;};
  const R=z=>{const t=Math.max(0,Math.min(1,(z-3)/9.9)),r=iR(z);return{x:r*.95*FSX,y:r*FSY*(1+.28*t),cy:.5*t*t*FSY};};
  const gc=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));return new THREE.CanvasTexture(c);};
  const mt=M(0x6b6f66),dk=M(0x1f221b),ol=M(0x4a5233),tan=M(0x8a7a52),red=M(0xaa2a1e);
  // rusuk memanjang (stringer) dan wayar
  {const pts=[],wp=[];for(let k=0;k<22;k++){const a=k/22*Math.PI*2;for(let z=-7;z<12.2;z+=.6){const A=R(z),Bq=R(z+.6);pts.push(new V3(Math.sin(a)*A.x*.99,A.cy+Math.cos(a)*A.y*.99,z),new V3(Math.sin(a)*Bq.x*.99,Bq.cy+Math.cos(a)*Bq.y*.99,z+.6));}}
   [[.62,.55],[-.62,.55],[1.4,.2],[-1.4,.2]].forEach(([a,k])=>{for(let z=-6.8;z<12;z+=.6){const A=R(z),Bq=R(z+.6),sg=Math.sin(z*1.7)*.012;wp.push(new V3(Math.sin(a)*A.x*.96,A.cy+Math.cos(a)*A.y*.96+sg,z),new V3(Math.sin(a)*Bq.x*.96,Bq.cy+Math.cos(a)*Bq.y*.96-sg,z+.6));}});
   interior.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x2c3220})));
   interior.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wp),new THREE.LineBasicMaterial({color:0x9a6a2a})));}
  // lampu siling
  [-5.2,-2,1,4,7,10].forEach(z=>{const A=R(z);bxm(.14,.04,.14,0,A.cy+A.y*.92,z,B(0xfff0c0));});
  // titian bomb bay: papan sempit, pagar tangan, rak bom
  bxm(.26,.04,4.9,0,-.7,.2,M(0x7a7c70));
  [-1,1].forEach(sx=>{bxm(.02,.02,4.9,sx*.16,-.2,.2,mt);for(let z=-2;z<=2.5;z+=1.1)bxm(.02,.5,.02,sx*.16,-.45,z,mt);bxm(.05,.05,4.9,sx*.4,.1,.2,dk);bxm(.03,.9,4.9,sx*.5,-.3,.2,ol);});
  // tempat duduk dan kawalan kokpit
  [-1,1].forEach(sx=>{const x=sx*.38;bxm(.38,.07,.42,x,-.3,-4.95,M(0x5a5a42));bxm(.36,.5,.08,x,0,-4.72,M(0x5a5a42));cym(.015,.5,x,-.12,-5.75,mt,1.15);const w=new THREE.Mesh(new THREE.TorusGeometry(.12,.012,6,16),dk);w.position.set(x,.05,-5.9);w.rotation.x=.35;w.userData.noSq=1;interior.add(w);cym(.025,.16,x,-.38,-5.1,mt);});
  bxm(.2,.12,.24,0,-.05,-5.6,dk);[-.06,-.02,.02,.06].forEach((x,k)=>cym(.007,.14,x,.06,-5.6,k%2?red:tan));
  {const pt=gc(512,288,g=>{g.fillStyle='#16180f';g.fillRect(0,0,512,288);for(let r=0;r<2;r++)for(let k=0;k<7;k++){const x=44+k*70,y=72+r*112;g.fillStyle='#0b0c08';g.beginPath();g.arc(x,y,31,0,6.283);g.fill();g.strokeStyle='#8a8c78';g.lineWidth=3;g.stroke();g.strokeStyle='#e8e0b0';g.lineWidth=2;const a=(k*.9+r*1.7)%6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*24,y+Math.sin(a)*24);g.stroke();g.fillStyle='#cfc7a0';for(let t=0;t<12;t++){const b=t/12*6.283;g.fillRect(x+Math.cos(b)*26-1,y+Math.sin(b)*26-1,2,2);}}});
   const pl=new THREE.Mesh(new THREE.PlaneGeometry(.9,.5),new THREE.MeshBasicMaterial({map:pt}));pl.position.set(0,.1,-6.42);interior.add(pl);}
  // radio: set, dail, kunci Morse, kerusi
  {const rt=gc(256,192,g=>{g.fillStyle='#14160f';g.fillRect(0,0,256,192);for(let k=0;k<3;k++){g.fillStyle='#0a0b07';g.beginPath();g.arc(50+k*78,70,30,0,6.283);g.fill();g.strokeStyle='#ffb84a';g.lineWidth=3;g.stroke();g.beginPath();g.moveTo(50+k*78,70);g.lineTo(50+k*78+Math.cos(k*1.2+1)*22,70+Math.sin(k*1.2+1)*22);g.stroke();}g.fillStyle='#ffb84a';for(let k=0;k<8;k++)g.fillRect(20+k*28,140,12,8);});
   const pl=new THREE.Mesh(new THREE.PlaneGeometry(.3,.24),new THREE.MeshBasicMaterial({map:rt}));pl.position.set(.31,-.06,.79);pl.rotation.y=Math.PI;interior.add(pl);}
  bxm(.1,.03,.16,.42,-.19,.62,dk);bxm(.34,.07,.34,.3,-.45,2.0,M(0x5a5a42));bxm(.34,.4,.06,.3,-.2,2.2,M(0x5a5a42));
  // peralatan nipis di dinding: parasut, pemadam, kit pertolongan cemas, kapak
  [[-1,2.2],[1,5.6],[-1,6.4]].forEach(([sx,z])=>{const A=R(z);bxm(.18,.3,.4,sx*(A.x-.12),.55,z,tan);bxm(.2,.04,.42,sx*(A.x-.12),.72,z,dk);});
  [[-1,1.0],[1,0.1]].forEach(([sx,z])=>{const A=R(z);cym(.05,.32,sx*(A.x-.07),-.05,z,red);});
  {const A=R(6.9);bxm(.16,.16,.08,-(A.x-.05),.15,6.9,M(0xcfcfc0));bxm(.1,.04,.02,-(A.x-.05),.15,6.86,red);}
  // peti peluru, tali peluru di waist
  [[-1,2.7],[-1,3.4],[1,4.1],[1,4.8]].forEach(([sx,z])=>{bxm(.3,.22,.3,sx*.66,-.56,z,M(0x56603e));bxm(.3,.03,.3,sx*.66,-.44,z,dk);});
  // bola turret: lubang masuk
  {const h=new THREE.Mesh(new THREE.TorusGeometry(.3,.018,6,22).rotateX(Math.PI/2),dk);h.position.set(0,-.68,.2);h.userData.noSq=1;interior.add(h);}
  // pengebom: tempat tunduk dan sight
  bxm(.2,.16,.3,0,-.48,-8.2,dk);cym(.05,.3,0,-.4,-8.4,mt,Math.PI/2);bxm(.34,.06,.34,0,-.62,-7.6,M(0x5a5a42));
  // kokpit: bingkai kaca depan dan siling
  [-.5,0,.5].forEach(x=>bxm(.04,.8,.04,x,.35,-6.4,ol));bxm(1.1,.04,.04,0,.75,-6.4,ol);
  // bingkai tingkap pinggang
  [[-1,3.0],[1,4.4]].forEach(([sx,z])=>{const A=R(z),x=sx*(A.x-.03);bxm(.03,.04,.62,x,.46,z,ol);bxm(.03,.04,.62,x,.02,z,ol);bxm(.03,.5,.04,x,.24,z-.31,ol);bxm(.03,.5,.04,x,.24,z+.31,ol);});
}
function mkFig(pose,jc,guns,fac){
  const LW=fac==='de';   /* Luftwaffe 1940: overal terbang (Kombination) kelabu-coklat, jaket kapok, topi kulit gelap, sarung tangan hitam */
  const g=new THREE.Group();g.userData.fig={p:pose,f:fac};const jk=IMat(jc),sk=IMat(0x9c7656),lth=IMat(LW?0x2c2620:0x5a4326),pn=IMat(LW?jc:0x6a5e44),dk=IMat(0x1a1c17),hn=IMat(LW?0x8d8a7a:0xc9b88a),vest=IMat(LW?0xc8a24c:0xd9a521),gv=IMat(LW?0x17140f:0x4a3a24);
  const cy=(r,h,x,y,z,m,rx,rz,sx,sz)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),m);q.position.set(x,y,z);q.rotation.set(rx||0,0,rz||0);if(sx||sz)q.scale.set(sx||1,1,sz||1);g.add(q);return q;};
  const bx=(w,h,d,x,y,z,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);g.add(q);return q;};
  const sp=(r,x,y,z,m,sx,sy,sz)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);q.position.set(x,y,z);q.scale.set(sx||1,sy||1,sz||1);g.add(q);return q;};
  let hb;
  if(pose==='stand'){hb=.78;[-1,1].forEach(sx=>{cy(.075,.78,sx*.1,.39,0,pn);bx(.13,.1,.28,sx*.1,.05,-.06,dk);});}
  else if(pose==='sit'){hb=.5;[-1,1].forEach(sx=>{cy(.08,.5,sx*.1,.42,-.25,pn,Math.PI/2);cy(.07,.5,sx*.1,.2,-.52,pn);bx(.13,.1,.28,sx*.1,.04,-.58,dk);});}
  else{hb=.5;[-1,1].forEach(sx=>{cy(.075,.5,sx*.1,.25,0,pn);cy(.07,.5,sx*.1,.07,.3,pn,Math.PI/2);});}
  // badan: jaket terbang, tali parasut, jaket keselamatan
  cy(.2,.6,0,hb+.3,0,jk,0,0,1.15,.78);
  cy(.21,.12,0,hb+.04,0,dk,0,0,1.15,.8);
  bx(.04,.62,.02,-.08,hb+.32,-.16,hn);bx(.04,.62,.02,.08,hb+.32,-.16,hn);bx(.4,.04,.02,0,hb+.28,-.16,hn);
  if(LW){bx(.44,.28,.08,0,hb+.4,-.15,vest);bx(.36,.1,.06,0,hb+.58,-.13,vest);[-1,1].forEach(sx=>bx(.1,.3,.07,sx*.17,hb+.4,.1,vest));}   /* Schwimmweste kapok */
  else bx(.14,.08,.1,0,hb+.5,-.17,vest);
  // lengan ke depan, sarung tangan
  [-1,1].forEach(sx=>{cy(.058,.3,sx*.27,hb+.45,-.1,jk,Math.PI/2.4);cy(.05,.3,sx*.27,hb+.43,-.36,jk,Math.PI/2);sp(.055,sx*.27,hb+.43,-.54,gv);});
  // leher, kepala, topi kulit, goggle, topeng oksigen
  cy(.06,.1,0,hb+.64,0,sk);cy(.11,.07,0,hb+.62,0,IMat(0xd8cfb4),0,0,1,.9);
  [-1,1].forEach(sx=>{sp(.07,sx*.2,hb+.56,0,jk,1,.6,1);});bx(.46,.03,.3,0,hb+.12,0,lth);
  sp(.115,0,hb+.78,0,sk,1,1.1,1);
  sp(.13,0,hb+.82,0,lth,1,.95,1.05);
  [-1,1].forEach(sx=>{bx(.025,.1,.08,sx*.125,hb+.76,0,lth);cy(.035,.04,sx*.14,hb+.77,0,dk,0,Math.PI/2);});
  bx(.2,.06,.04,0,hb+.82,-.12,dk);
  cy(.05,.1,0,hb+.73,-.12,dk,Math.PI/2);cy(.012,.4,.06,hb+.55,-.14,dk,0,.3);
  for(let k=0;k<(guns||0);k++){const x=guns===1?0:(k?.12:-.12);const b=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.1,6).rotateX(Math.PI/2),GUNM);b.position.set(x,hb+.5,-.95);g.add(b);}
  return g;
}
const FIGS=[
 [0,'stand',0x5b4a32,2,[0,-.72,-3.4],0],[1,null],[2,'stand',0x5b4a32,1,[-.3,-.72,3.0],Math.PI/2],[3,'stand',0x6a5a40,1,[.3,-.72,4.4],-Math.PI/2],
 [4,'kneel',0x5b4a32,2,[0,-.12,10.9],Math.PI,.8],[5,'kneel',0x6a5a40,2,[0,-1.0,-8.0],0],[6,'stand',0x5b4a32,1,[-.3,-.72,-6.9],Math.PI/2],[7,'sit',0x5b4a32,1,[.3,-.72,1.9],Math.PI]];
const figs=[];FIGS.forEach(f=>{if(!f[1]){figs[f[0]]=new THREE.Group();return;}const g=mkFig(f[1],f[2],f[3]);g.position.set(...f[4]);g.rotation.y=f[5];if(f[6])g.scale.setScalar(f[6]);interior.add(g);figs[f[0]]=g;});
/* ---------- kokpit (takeoff & landing): pandangan dari belakang dua juruterbang ---------- */
let CKZ=0,CKY=0;const ckpt=new THREE.Group();ckpt.visible=false;ckpt.scale.z=BZ;ckpt.position.y=.85;scene.add(ckpt);
{const L=c=>new THREE.MeshLambertMaterial({color:c}),ol=L(0x3f4630),dk=L(0x17180f),mt=L(0x6d6f66),bk=L(0x0c0d0a),rd=L(0xb02a1e),lt=L(0xcfc6a8);
 const bx=(w,h,d,x,y,z,m,rx,ry,rz)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.rotation.set(rx||0,ry||0,rz||0);ckpt.add(q);return q;};
 const cy=(r,h,x,y,z,m,rx,rz)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10),m);q.position.set(x,y,z);q.rotation.set(rx||0,0,rz||0);ckpt.add(q);return q;};
 const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;};
 const dialG=(g,x,y,r,a,lbl)=>{g.fillStyle='#050604';g.beginPath();g.arc(x,y,r+4,0,6.283);g.fill();g.fillStyle='#0d0f0b';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.strokeStyle='#8c8e80';g.lineWidth=3;g.stroke();
   g.strokeStyle='#d9d2b0';g.lineWidth=1.4;for(let k=0;k<12;k++){const b=k/12*6.283;g.beginPath();g.moveTo(x+Math.cos(b)*r*.78,y+Math.sin(b)*r*.78);g.lineTo(x+Math.cos(b)*r*.92,y+Math.sin(b)*r*.92);g.stroke();}
   g.strokeStyle='#f2ead0';g.lineWidth=2.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75);g.stroke();g.fillStyle='#bfb898';g.font=`${Math.round(r*.32)}px monospace`;g.textAlign='center';g.fillText(lbl,x,y+r*.5);};
 const PNA={ALT:0,SPD:0,ATT:0,DIR:0,RPM:0,MAN:0,TURN:0,VSI:0,OIL:2.2,CYL:2.6,FUEL:0,TEMP:1.8,CLK:0,bank:0,pitch:0};
 const drawPanel=g=>{g.fillStyle='#1b1d15';g.fillRect(0,0,1024,460);g.fillStyle='#24271c';g.fillRect(0,0,1024,40);
   const A=PNA,L1=[['ALT',A.ALT],['SPD',A.SPD],['ATT',0],['DIR',A.DIR],['RPM',A.RPM],['RPM',A.RPM*.995],['MAN',A.MAN],['MAN',A.MAN*.99]];
   L1.forEach(([l,a],k)=>{const x=70+k*126,y=110;if(l==='ATT'){g.save();g.beginPath();g.arc(x,y,48,0,6.283);g.clip();g.translate(x,y+A.pitch*90);g.rotate(-A.bank);g.fillStyle='#3a5a7a';g.fillRect(-80,-120,160,120);g.fillStyle='#5a4426';g.fillRect(-80,0,160,120);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(-60,0);g.lineTo(60,0);g.stroke();g.restore();
       g.strokeStyle='#8c8e80';g.lineWidth=3;g.beginPath();g.arc(x,y,48,0,6.283);g.stroke();g.strokeStyle='#ffb84a';g.lineWidth=3;g.beginPath();g.moveTo(x-22,y);g.lineTo(x-7,y);g.moveTo(x+7,y);g.lineTo(x+22,y);g.stroke();}
     else dialG(g,x,y,48,a,l);});
   const L2=[['TURN',-Math.PI/2+A.TURN],['VSI',A.VSI],['OIL',A.OIL],['CYL',A.CYL],['FUEL',A.FUEL],['FUEL',A.FUEL*1.01],['TEMP',A.TEMP],['CLK',A.CLK]];L2.forEach(([l,a],k)=>dialG(g,70+k*126,250,44,a,l));
   for(let k=0;k<16;k++){g.fillStyle=k%5===0?'#a83226':'#555848';g.fillRect(40+k*60,350,26,40);}g.fillStyle='#c9c0a0';g.font='18px monospace';g.fillText('IGNITION   BOOST   MIXTURE',260,425);};
 const pcv=document.createElement('canvas');pcv.width=1024;pcv.height=460;drawPanel(pcv.getContext('2d'));const panelT=new THREE.CanvasTexture(pcv);panelT.anisotropy=4;
 ckpt.userData.panel=()=>{drawPanel(pcv.getContext('2d'));panelT.needsUpdate=true;};ckpt.userData.PNA=PNA;
 const pnl=new THREE.Mesh(new THREE.PlaneGeometry(1.18,.53),new THREE.MeshBasicMaterial({map:panelT}));pnl.position.set(0,-.02,-6.22);pnl.rotation.x=-.12;ckpt.add(pnl);
 bx(1.24,.08,.36,0,.27,-6.18,bk);bx(1.26,.62,.06,0,-.06,-6.27,dk);                          /* glare shield, panel backing */
 bx(.42,.12,.08,0,.38,-6.18,dk);const fb=tex(256,72,g=>{g.fillStyle='#141510';g.fillRect(0,0,256,72);for(let k=0;k<4;k++){g.fillStyle='#b8261b';g.fillRect(16+k*60,14,40,40);g.fillStyle='#ffd8c0';g.fillRect(30+k*60,26,12,12);}});
 {const q=new THREE.Mesh(new THREE.PlaneGeometry(.4,.11),new THREE.MeshBasicMaterial({map:fb}));q.position.set(0,.38,-6.135);ckpt.add(q);}       /* feathering buttons */
 [-.62,0,.62].forEach(x=>bx(x?.05:.06,.6,.05,x*.9,.62,-6.32,bk,x?0:0,0,x*.25));bx(1.3,.05,.05,0,.93,-6.25,bk);   /* windscreen frame */
 [-1,1].forEach(sx=>{bx(.05,.05,1.9,sx*.7,.88,-5.3,bk);bx(.05,.05,1.9,sx*.73,.3,-5.3,bk);[-6.1,-5.4,-4.7].forEach(z=>bx(.05,.6,.05,sx*.72,.6,z,bk));
   bx(.06,.92,2.0,sx*.74,-.2,-5.3,ol);bx(.18,.06,1.7,sx*.66,.3,-5.3,dk);});                                      /* side windows + walls */
 bx(1.5,.06,3.9,0,.98,-4.4,ol);bx(.5,.07,.55,0,.92,-5.35,dk);                                                     /* ceiling + overhead panel */
 [-1,1].forEach(sx=>{bx(.06,1.7,1.9,sx*.76,.15,-3.55,ol);bx(.05,.05,1.9,sx*.73,.95,-3.55,bk);for(const z of [-4.45,-3.65,-2.85])bx(.02,1.6,.04,sx*.72,.15,z,dk);});   /* solid walls behind the side windows */
 bx(1.5,1.7,.06,0,.15,-2.6,ol);                                                                                   /* bulkhead behind */
 [-1,1].forEach(sx=>{bx(.06,.36,3.9,sx*.8,1.1,-4.4,ol);bx(.3,.05,3.9,sx*.66,.97,-4.4,ol,0,0,sx*-.5);});bx(1.75,.06,4.0,0,1.27,-4.4,ol);   /* roof closes over the glazing */
 {const gm=new THREE.MeshBasicMaterial({color:0xa8bcc0,transparent:true,opacity:.09,depthWrite:false,side:THREE.DoubleSide});
  for(const sx of [-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.6,.62),gm);q.position.set(sx*.3,.62,-6.3);q.rotation.y=sx*.18;ckpt.add(q);
    const w=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.56),gm);w.position.set(sx*.73,.6,-5.4);w.rotation.y=Math.PI/2;ckpt.add(w);}}   /* glazing */
 bx(1.4,.04,2.2,0,-.66,-5.3,L(0x33382a));bx(1.55,.95,.05,0,-.42,-6.42,dk);                                                                                  /* floor */
 bx(.22,.28,.62,0,-.32,-5.6,dk);
 const thr=[-.07,-.025,.025,.07].map(x=>{const p=new THREE.Group();p.position.set(x,-.18,-5.6);const l=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.2,6).translate(0,.1,0),lt);const k=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),rd);k.position.y=.2;p.add(l,k);ckpt.add(p);return p;});
 bx(.05,.04,.05,.13,-.17,-5.92,dk);const gsw=new THREE.Group();gsw.position.set(.13,-.15,-5.92);gsw.add(new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.06,6).translate(0,.03,0),lt));ckpt.add(gsw);
 const yk=[-1,1].map(sx=>{const x=sx*.36,p=new THREE.Group();p.position.set(x,-.68,-5.95);const col=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.62,8).translate(0,.31,0),mt);p.add(col);
   const wh=new THREE.Group();wh.position.y=.62;const w=new THREE.Mesh(new THREE.TorusGeometry(.13,.014,6,18,Math.PI),dk);w.rotation.set(Math.PI/2-.3,0,Math.PI);w.rotation.order='YXZ';wh.add(w);
   const bar=new THREE.Mesh(new THREE.BoxGeometry(.22,.05,.05),dk);wh.add(bar);p.add(wh);ckpt.add(p);bx(.42,.08,.46,x,-.36,-4.98,L(0x4e4a36));bx(.42,.62,.09,x,-.02,-4.74,L(0x4e4a36));return{p,wh};});
 const mkP=(sx,col)=>{const g=mkFig('sit',col,0);g.scale.setScalar(.84);g.position.set(sx*.4,-.5,-5.05);ckpt.add(g);
   g.children.slice().forEach(c=>{if(Math.abs(Math.abs(c.position.x)-.27)<.002)g.remove(c);});
   const hd=new THREE.Group();hd.position.set(0,1.12,0);g.children.slice().forEach(c=>{if(c.position.y>=1.1&&Math.abs(c.position.x)<=.2&&c!==hd){g.remove(c);c.position.y-=1.12;hd.add(c);}});g.add(hd);
   const jk=new THREE.MeshLambertMaterial({color:col}),gv=new THREE.MeshLambertMaterial({color:0x4a3a24}),U=new THREE.CylinderGeometry(.058,.05,.3,10),F=new THREE.CylinderGeometry(.05,.045,.3,10),Gl=new THREE.SphereGeometry(.055,10,8);
   const arms=[-1,1].map(s=>{const u=new THREE.Mesh(U,jk),f=new THREE.Mesh(F,jk),h=new THREE.Mesh(Gl,gv);g.add(u,f,h);return{s,u,f,h,S:new THREE.Vector3(s*.232,.945,-.035),T:new THREE.Vector3(s*.27,.7,-.4),C:new THREE.Vector3(s*.27,.7,-.4)};});
   const lth=[],msk=[];hd.children.forEach(c=>{const p=c.geometry&&c.geometry.parameters||{};if(c.geometry.type==='SphereGeometry'&&Math.abs(p.radius-.13)<.001)lth.push(c);else if(c.geometry.type==='BoxGeometry'&&(Math.abs(p.width-.025)<.001||Math.abs(p.width-.2)<.001))lth.push(c);
     else if(c.geometry.type==='CylinderGeometry'&&Math.abs(p.radiusTop-.035)<.001)lth.push(c);else if(c.geometry.type==='CylinderGeometry'&&Math.abs(p.radiusTop-.05)<.001)msk.push(c);});
   const om=new THREE.MeshLambertMaterial({color:0x4a4a30}),bm=new THREE.MeshLambertMaterial({color:0x3a2616}),hm=new THREE.MeshLambertMaterial({color:0x111111}),M=(gm,m,x,y,z,sx2,sy,sz)=>{const q=new THREE.Mesh(gm,m);q.position.set(x,y,z);if(sx2)q.scale.set(sx2,sy,sz);return q;};
   const cap=new THREE.Group();cap.add(M(new THREE.CylinderGeometry(.124,.12,.07,18),om,0,.245,0,1,1,1.08),M(new THREE.SphereGeometry(.14,18,8,0,6.283,0,Math.PI/2),om,0,.275,-.005,1,.32,1.12),M(new THREE.CylinderGeometry(.145,.145,.012,16,1,false,Math.PI*.6,Math.PI*.8),bm,0,.215,-.03),M(new THREE.BoxGeometry(.2,.012,.01),bm,0,.222,-.135));
   const hair=M(new THREE.SphereGeometry(.12,16,10,0,6.283,0,Math.PI*.62),new THREE.MeshLambertMaterial({color:0x2a1d12}),0,.165,.008,1,1.02,1.08);hd.add(hair);
   const hs=new THREE.Group();hs.add(M(new THREE.TorusGeometry(.13,.01,6,16,Math.PI),hm,0,.14,0));[-1,1].forEach(s=>hs.add(M(new THREE.CylinderGeometry(.045,.045,.035,12).rotateZ(Math.PI/2),hm,s*.125,.14,0)));
   hs.add(M(new THREE.TorusGeometry(.07,.006,5,14),hm,0,.03,-.01,1,1,1));
   const fh=M(new THREE.SphereGeometry(.15,14,10,0,6.283,0,Math.PI/2),om,0,.18,0,1,.8,1.1);fh.visible=false;
   hd.add(cap,hs,fh);
   const fv=new THREE.Group();{const cl=(r,h,y,c)=>{const q=M(new THREE.CylinderGeometry(r,r*1.03,h,18,1,true,Math.PI-.98,1.96),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}),0,y,.012);q.scale.set(1.08,1,.86);fv.add(q);};
     for(let k=0;k<5;k++)cl(.232-.002*k,.082,.955-k*.086,k%2?0x505338:0x585c40);cl(.226,.43,.785,0x2a2c1e);   /* vest flak M1: plat bertindih, melengkung ikut dada */
     [-1,1].forEach(s=>{const q=M(new THREE.BoxGeometry(.055,.02,.24),new THREE.MeshLambertMaterial({color:0x505338}),s*.115,1.012,-.07);q.rotation.x=-.25;fv.add(q);});}fv.visible=false;g.add(fv);
   // goggle lama (kotak di mata) dibuang; ganti B-8 di dahi
   for(let i=lth.length-1;i>=0;i--){const p=lth[i].geometry.parameters;if(lth[i].geometry.type==='BoxGeometry'&&Math.abs(p.width-.2)<.001){lth[i].visible=false;lth.splice(i,1);}}
   const gg=new THREE.Group(),lens=new THREE.MeshPhongMaterial({color:0x6a5a2a,shininess:90,specular:0x777766}),rim=new THREE.MeshLambertMaterial({color:0x2a2a26});
   [-1,1].forEach(s=>{gg.add(M(new THREE.CylinderGeometry(.034,.034,.018,14).rotateX(Math.PI/2),lens,s*.044,0,0),M(new THREE.TorusGeometry(.035,.007,6,14),rim,s*.044,0,-.009));});
   gg.add(M(new THREE.BoxGeometry(.02,.012,.012),rim,0,0,-.006));gg.position.set(0,.25,-.132);gg.rotation.x=-.55;hd.add(gg);
   const st=M(new THREE.TorusGeometry(.133,.008,5,22),new THREE.MeshLambertMaterial({color:0x6b5b3a}),0,.235,-.01);st.rotation.x=Math.PI/2+.25;hd.add(st);lth.push(gg,st);
   // mikrofon tekak T-30
   const tm=new THREE.Group();tm.add(M(new THREE.TorusGeometry(.062,.006,5,16),hm,0,0,0));tm.children[0].rotation.x=Math.PI/2;[-1,1].forEach(s=>tm.add(M(new THREE.BoxGeometry(.018,.03,.026),hm,s*.05,0,-.04)));tm.position.set(0,.05,0);hd.add(tm);
   tm.add(M(new THREE.CylinderGeometry(.004,.004,.25,5),hm,.06,-.13,-.02));
   // sarung tangan kulit bergauntlet
   arms.forEach(A=>{const c=M(new THREE.CylinderGeometry(.068,.056,.09,10),gv,0,.11,0);A.f.add(c);A.h.scale.set(1,.85,1.25);});
   // jaket A-2: patch 8th AF di bahu kiri, lukisan belakang (nama kapal + bom misi)
   const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=Math.round(w*1000);c.height=Math.round(h*1000);const t=new THREE.CanvasTexture(c);const o={c,t,fn};o.redraw=()=>{try{fn(c.getContext('2d'),c.width,c.height);t.needsUpdate=true;}catch(e){}};o.redraw();return o;};
   const pt=cv(.08,.08,(g2,W,H)=>{g2.clearRect(0,0,W,H);g2.fillStyle='#1d3a7a';g2.beginPath();g2.arc(W/2,H/2,W*.47,0,6.283);g2.fill();g2.strokeStyle='#d8b84a';g2.lineWidth=W*.05;g2.stroke();
     g2.fillStyle='#d8b84a';g2.beginPath();g2.moveTo(W*.1,H*.45);g2.lineTo(W*.9,H*.45);g2.lineTo(W*.75,H*.55);g2.lineTo(W*.25,H*.55);g2.fill();
     g2.fillStyle='#fff';g2.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?W*.07:W*.17;g2.lineTo(W/2+Math.cos(a)*r,H*.5+Math.sin(a)*r);}g2.fill();
     g2.fillStyle='#c33';g2.font=`bold ${Math.round(H*.24)}px serif`;g2.textAlign='center';g2.fillText('8',W/2,H*.88);});
   const pq=M(new THREE.PlaneGeometry(.08,.08),new THREE.MeshLambertMaterial({map:pt.t,transparent:true}),-.24,1.0,-.01);pq.rotation.y=-Math.PI/2;g.add(pq);
   const bk=cv(.3,.2,(g2,W,H)=>{g2.clearRect(0,0,W,H);const m=camp&&!endless?camp.m:0;g2.globalAlpha=.82;g2.fillStyle='#e6dcc0';g2.textAlign='center';g2.font=`bold ${Math.round(H*.13)}px serif`;
     g2.fillText(lvN(0).toUpperCase(),W/2,H*.24);
     const n=Math.min(25,m),per=Math.min(13,Math.max(1,n));for(let i=0;i<n;i++){const r=(i/13)|0,c2=i%13,cnt=r?n-13:per,x=W/2+(c2-(cnt-1)/2)*W*.06,y=H*.45+r*H*.22;
       g2.fillStyle='#efe6cc';g2.beginPath();g2.ellipse(x,y,W*.012,H*.07,0,0,6.283);g2.fill();g2.fillRect(x-W*.012,y-H*.11,W*.024,H*.035);}
});
   const bq=M(new THREE.CylinderGeometry(.205,.205,.17,20,1,true,-.62,1.24),new THREE.MeshLambertMaterial({map:bk.t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),0,.93,0,1.15,1,.78);g.add(bq);
   return{g,hd,arms,sx,ly:0,lp:0,ty:0,tp:0,lt:rnd(2,5),lth,msk,cap,hs,fh,fv,gg,bk,hair};};
 const pf=[mkP(-1,0x5b4a30),mkP(1,0x3a3c30)];
 /* --- butiran B-17G sebenar: pedestal penuh, panel sisi oksigen, panel jurutera, pedal, siling --- */
 const plate=(w,h,fn,x,y,z,ry,rx)=>{const t=tex(Math.round(w*900),Math.round(h*900),fn);const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));q.position.set(x,y,z);q.rotation.set(rx||0,ry||0,0,'YXZ');ckpt.add(q);return{q,t};};
 // pedestal: turbo boost, mixture (merah), prop pitch, trim wheel, autopilot C-1
 const lever=(x,z,c,len)=>{const p=new THREE.Group();p.position.set(x,-.18,z);const l=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,len,6).translate(0,len/2,0),lt);const k=new THREE.Mesh(new THREE.BoxGeometry(.025,.018,.018),c);k.position.y=len;p.add(l,k);ckpt.add(p);return p;};
 const turbo=[-.07,-.025,.025,.07].map(x=>lever(x,-5.46,bk,.13)),mix=[-.07,-.025,.025,.07].map(x=>lever(x,-5.36,rd,.11)),prp=[-.07,-.025,.025,.07].map(x=>lever(x,-5.75,L(0x2a3f8a),.12));
 [-1,1].forEach(sx=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.02,18).rotateZ(Math.PI/2),bk);w.position.set(sx*.125,-.3,-5.48);ckpt.add(w);});   /* trim wheels */
 plate(.2,.09,g=>{g.fillStyle='#121310';g.fillRect(0,0,180,81);g.fillStyle='#c9c0a0';g.font='12px monospace';g.fillText('AUTOPILOT C-1',30,16);[30,90,150].forEach((x,k)=>{g.strokeStyle='#8c8e80';g.lineWidth=2;g.beginPath();g.arc(x,50,16,0,6.28);g.stroke();g.beginPath();g.moveTo(x,50);g.lineTo(x+10,40-k*3);g.stroke();});},0,-.17,-5.28,0,-Math.PI/2);
 // panel sisi: regulator oksigen dengan blinker, kotak jack interphone
 const oxy=[-1,1].map(sx=>{const p=plate(.2,.16,g=>{g.fillStyle='#101109';g.fillRect(0,0,180,144);g.fillStyle='#c9c0a0';g.font='11px monospace';g.fillText('OXYGEN',8,14);
     g.strokeStyle='#8c8e80';g.lineWidth=2;g.beginPath();g.arc(55,70,30,0,6.28);g.stroke();g.strokeStyle='#e8e0b0';g.beginPath();g.moveTo(55,70);g.lineTo(75,52);g.stroke();g.fillStyle='#bbb';g.fillText('PSI',45,95);
     g.fillStyle='#2a2a22';g.fillRect(110,40,50,30);g.fillStyle='#c9c0a0';g.fillText('FLOW',115,90);g.fillStyle='#555848';g.fillRect(20,115,140,18);g.fillStyle='#c9c0a0';g.fillText('AUTO-MIX  ON',40,128);},sx*.705,.05,-5.45,sx*-Math.PI/2);
   const b=new THREE.Mesh(new THREE.PlaneGeometry(.05,.03),new THREE.MeshBasicMaterial({color:0x222218}));b.position.set(sx*.7,.067,-5.455+(sx<0?.03:-.03));b.rotation.y=sx*-Math.PI/2;ckpt.add(b);
   plate(.12,.1,g=>{g.fillStyle='#14150f';g.fillRect(0,0,108,90);g.fillStyle='#c9c0a0';g.font='10px monospace';g.fillText('INTERPHONE',8,14);['COMP','LIAI','CMD','INTER'].forEach((t,k)=>{g.fillStyle='#555';g.beginPath();g.arc(20+k*24,45,8,0,6.28);g.fill();g.fillStyle='#c9c0a0';g.fillText(t[0],16+k*24,72);});},sx*.705,.05,-4.95,sx*-Math.PI/2);
   return b;});
 // panel jurutera penerbangan di dinding kanan belakang kopilot
 plate(.42,.3,g=>{g.fillStyle='#16180f';g.fillRect(0,0,378,270);g.fillStyle='#c9c0a0';g.font='13px monospace';g.fillText("ENGINEER'S PANEL",110,18);
   for(let r=0;r<2;r++)for(let k=0;k<4;k++)dialG(g,52+k*92,80+r*95,34,(k+r*2)*.8,['VOLT','AMP','FUEL P','OIL T'][k]);},.72,.25,-3.95,-Math.PI/2);
 for(let k=0;k<4;k++){const v=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.03,10).rotateZ(Math.PI/2),rd);v.position.set(.7,-.12,-4.12+k*.1);ckpt.add(v);}   /* fuel transfer valves */
 // pedal rudder
 const ped=[];[-1,1].forEach(sx=>[-1,1].forEach(s2=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.1,.16,.03),mt);p.position.set(sx*.36+s2*.1,-.58,-6.0);p.rotation.x=-.5;ckpt.add(p);ped.push({p,s2,z:-6.0});}));
 // siling: hatch kecemasan, lampu kubah, kotak peta, visor
 bx(.6,.02,.5,0,.94,-4.3,bk);bx(.56,.015,.46,0,.935,-4.3,ol);[-.25,.25].forEach(x=>bx(.03,.03,.03,x,.92,-4.08,mt));
 {const dl=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.04,10),L(0xd8d0a8));dl.position.set(0,.9,-5.0);ckpt.add(dl);}
 bx(.22,.12,.3,-.6,-.1,-3.2,L(0x5a4a30));bx(.2,.02,.28,-.6,-.03,-3.2,L(0x7a6a48));                                    /* map case */
 plate(.5,.12,g=>{g.fillStyle='#141510';g.fillRect(0,0,450,108);g.fillStyle='#c9c0a0';g.font='12px monospace';g.fillText('BATTERY  GEN 1-4  INVERTER  PITOT HT  LANDING LT',8,20);for(let k=0;k<10;k++){g.fillStyle='#3a3c30';g.fillRect(16+k*43,40,26,46);g.fillStyle='#c8c0a0';g.fillRect(25+k*43,44+(k%3?0:24),8,16);}},0,.88,-5.38,0,Math.PI/2);
 // placard di glare shield
 plate(.3,.04,g=>{g.fillStyle='#d8cfa8';g.fillRect(0,0,270,36);g.fillStyle='#2a2317';g.font='bold 15px monospace';g.fillText((LB4?'B-24D  42-':JV?'B-17E  41-':'B-17G  42-')+((LB4?40000:JV?2400:31000)+((Math.random()*900)|0)),40,24);},-.32,.315,-6.0,0,-1.2);
 /* --- barang peribadi kru: gambar, poster, tangkal, tally misi, nota peringatan --- */
 const pers={};
 const pic=(w,h,x,y,z,ry,rz,draw)=>{const c=document.createElement('canvas');c.width=Math.round(w*1400);c.height=Math.round(h*1400);const t=new THREE.CanvasTexture(c);const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t}));q.position.set(x,y,z);q.rotation.set(0,ry||0,rz||0,'YXZ');ckpt.add(q);const o={c,t,draw,q};o.redraw=()=>{try{draw(c.getContext('2d'),c.width,c.height);}catch(e){}t.needsUpdate=true;};o.redraw();return o;};
 const portrait=(g,W,H,hair,txt)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#cdb894');gr.addColorStop(1,'#9a8260');g.fillStyle='#efe6cf';g.fillRect(0,0,W,H);g.fillStyle=gr;g.fillRect(W*.07,H*.06,W*.86,H*.7);
   g.fillStyle='#5a4630';g.beginPath();g.ellipse(W*.5,H*.36,W*.2,H*.17,0,0,6.283);g.fill();g.fillStyle='#d9c3a0';g.beginPath();g.ellipse(W*.5,H*.4,W*.14,H*.13,0,0,6.283);g.fill();
   g.fillStyle=hair;g.beginPath();g.ellipse(W*.5,H*.3,W*.17,H*.08,0,Math.PI,6.283);g.fill();g.fillStyle='#6a5640';g.fillRect(W*.25,H*.55,W*.5,H*.21);
   g.fillStyle='#3a2a6a';g.font=`italic ${Math.round(H*.09)}px Georgia`;g.textAlign='center';g.fillText(txt,W*.5,H*.9);};
 pers.ph1=pic(.07,.09,-.5,.21,-6.17,0,.12,(g,W,H)=>portrait(g,W,H,'#3a2618','Love, Mary'));                     /* foto isteri pilot di bingkai panel */
 pers.ph2=pic(.065,.085,.52,.2,-6.17,0,-.1,(g,W,H)=>portrait(g,W,H,'#8a6a30','Come home, son'));                /* foto ibu kopilot */
 pers.pin=pic(.2,.28,-.722,.5,-4.05,Math.PI/2,.03,(g,W,H)=>{g.fillStyle='#e9dcc0';g.fillRect(0,0,W,H);g.fillStyle='#b53a2e';g.fillRect(W*.06,H*.05,W*.88,H*.66);
   g.fillStyle='#f3d9b8';g.beginPath();g.ellipse(W*.52,H*.2,W*.09,H*.065,0,0,6.283);g.fill();g.fillStyle='#4a2a18';g.beginPath();g.ellipse(W*.52,H*.17,W*.12,H*.06,0,Math.PI,6.283);g.fill();
   g.fillStyle='#1f3f7a';g.beginPath();g.moveTo(W*.42,H*.28);g.lineTo(W*.62,H*.28);g.lineTo(W*.66,H*.46);g.lineTo(W*.38,H*.46);g.closePath();g.fill();
   g.fillStyle='#f3d9b8';g.fillRect(W*.4,H*.46,W*.07,H*.2);g.fillRect(W*.55,H*.46,W*.07,H*.2);g.fillStyle='#1f3f7a';g.fillRect(W*.4,H*.46,W*.22,H*.05);
   g.fillStyle='#fff';g.font=`bold ${Math.round(H*.07)}px Georgia`;g.textAlign='center';g.fillText("KEEP 'EM FLYING!",W*.5,H*.82);g.fillStyle='#2a2317';g.font=`${Math.round(H*.045)}px Georgia`;g.fillText('Buy War Bonds',W*.5,H*.92);});
 pers.tally=pic(.21,.16,.722,.62,-4.05,-Math.PI/2,0,(g,W,H)=>{g.fillStyle='#3f4630';g.fillRect(0,0,W,H);const m=camp&&!endless?camp.m:0,k=camp&&camp.crew?camp.crew.reduce((a,r)=>a+(r.k||0),0):0;
   g.fillStyle='#e8e0c8';g.font=`bold ${Math.round(H*.13)}px monospace`;g.fillText(lvN(0),W*.04,H*.16);
   for(let i=0;i<Math.min(25,m);i++){const x=W*.05+(i%13)*W*.072,y=H*.27+((i/13)|0)*H*.25;g.fillStyle='#e8e0c8';g.beginPath();g.ellipse(x+W*.025,y+H*.07,W*.012,H*.07,0,0,6.283);g.fill();g.fillRect(x+W*.017,y,W*.016,H*.04);}
   for(let i=0;i<Math.min(16,k);i++){const x=W*.05+i*W*.058,y=H*.8;g.fillStyle='#111';g.fillRect(x,y-H*.06,W*.035,H*.025);g.fillRect(x+W*.012,y-H*.11,W*.011,H*.13);}});
 pers.mem=pic(.2,.09,-.722,.16,-4.05,Math.PI/2,-.02,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#3f4630';g.fillRect(0,0,W,H);const F=(camp&&camp.fallen||[]).slice(-3);
   g.fillStyle='#e8e0c8';g.font=`italic ${Math.round(H*.17)}px Georgia`;if(F.length){g.fillText('Never forgotten:',W*.04,H*.28);g.font=`${Math.round(H*.16)}px Georgia`;g.fillText(F.map(f=>f.nm).join(', '),W*.04,H*.58);}else{g.fillText('Kilroy was here',W*.2,H*.45);g.strokeStyle='#e8e0c8';g.lineWidth=3;g.beginPath();g.arc(W*.5,H*.85,W*.07,Math.PI,6.283);g.stroke();}});
 pers.chk=pic(.09,.06,-.36,.0,-5.9,0,0,(g,W,H)=>{g.fillStyle='#f2ecd8';g.fillRect(0,0,W,H);g.fillStyle='#222';g.font=`bold ${Math.round(H*.16)}px monospace`;g.fillText('BEFORE TAKEOFF',W*.05,H*.2);g.font=`${Math.round(H*.12)}px monospace`;['Tail wheel - LOCKED','Gyros - UNCAGED','Generators - ON','Mixture - AUTO RICH','Flaps - UP'].forEach((t,i)=>g.fillText('☐ '+t,W*.05,H*.36+i*H*.13));});
 // tangkal: anak patung maskot & pingat St Christopher berayun; topi keledar flak, vest flak, termos
 const swing=[];
 {const s=new THREE.Group();s.position.set(.18,.9,-5.95);const str=new THREE.Mesh(new THREE.CylinderGeometry(.002,.002,.22,4).translate(0,-.11,0),bk);s.add(str);const dl=new THREE.Group();dl.position.y=-.22;
   const b=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),L(0xb07a40));b.scale.set(1,1.3,1);b.position.y=-.03;const h=new THREE.Mesh(new THREE.SphereGeometry(.022,10,8),L(0xc08a50));h.position.y=.015;
   const e1=new THREE.Mesh(new THREE.SphereGeometry(.01,6,5),L(0xb07a40));e1.position.set(-.018,.035,0);const e2=e1.clone();e2.position.x=.018;dl.add(b,h,e1,e2);s.add(dl);ckpt.add(s);swing.push({g:s,a:0,v:0,len:.25});}
 {const s=new THREE.Group();s.position.set(-.4,.29,-6.15);s.add(new THREE.Mesh(new THREE.CylinderGeometry(.0015,.0015,.09,4).translate(0,-.045,0),mt));const m=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.004,14).rotateX(Math.PI/2),L(0xc8b060));m.position.y=-.1;s.add(m);ckpt.add(s);swing.push({g:s,a:0,v:0,len:.1});}
 {const h=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10,0,6.283,0,Math.PI/2),L(0x4a5038));h.scale.set(1,.75,1.1);h.position.set(.62,.15,-3.4);h.rotation.z=1.3;ckpt.add(h);
  const v=new THREE.Mesh(new THREE.BoxGeometry(.4,.06,.5),L(0x55583e));v.position.set(-.25,-.62,-4.35);v.rotation.y=.4;ckpt.add(v);for(let k=0;k<5;k++){const r=new THREE.Mesh(new THREE.BoxGeometry(.4,.065,.012),bk);r.position.set(-.25,-.62,-4.55+k*.1);r.rotation.y=.4;ckpt.add(r);}
  const th=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.28,12),L(0x2a4a3a));th.position.set(.6,-.5,-4.6);ckpt.add(th);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.05,12),L(0x777a70));cap.position.set(.6,-.34,-4.6);ckpt.add(cap);}
 {ckpt.remove(pers.chk.q?pers.chk.q:new THREE.Object3D());}
 ckpt.userData.pers=pers;ckpt.userData.pf=pf;ckpt.userData.swing=swing;
 ckpt.userData.pf=pf;ckpt.userData.thr=thr;ckpt.userData.yk=yk;ckpt.userData.gsw=gsw;ckpt.userData.oxy=oxy;ckpt.userData.ped=ped;ckpt.userData.lv=[turbo,mix,prp];
 {const seen=new Set();const mk=(v,d)=>{if(!v||d>8||seen.has(v))return;if(typeof v==='object')seen.add(v);if(v.isObject3D){v.userData.keep=1;}if(Array.isArray(v))v.forEach(x=>mk(x,d+1));else if(typeof v==='object'&&!v.isObject3D&&!v.isTexture&&!v.isMaterial)Object.values(v).forEach(x=>mk(x,d+1));};mk(ckpt.userData,0);
  ckpt.traverse(o=>{if(o.isGroup||o===ckpt)mergeByMat(o);});}}
/* animasi kokpit: tangan ikut tuas/yoke, kepala menoleh, tuas throttle ikut kuasa, dail hidup */
const _ik=[new V3(),new V3(),new V3(),new V3(),new V3()],_UPV=new V3(0,1,0);
function seg(m,a,b,L0){_ik[3].subVectors(b,a);const L=_ik[3].length();m.position.copy(a).addScaledVector(_ik[3],.5);m.quaternion.setFromUnitVectors(_UPV,_ik[3].normalize());m.scale.set(1,L/L0,1);}
function armIK(A,dt){A.C.lerp(A.T,Math.min(1,dt*6));const S=A.S,H=_ik[0].copy(A.C);const d=_ik[1].subVectors(H,S);let D=d.length();const mx=.58;if(D>mx){d.multiplyScalar(mx/D);H.copy(S).add(d);D=mx;}
  const h=Math.sqrt(Math.max(0,.09-D*D/4)),dn=_ik[2].set(A.s*.5,-1,.25);dn.addScaledVector(d,-dn.dot(d)/(D*D||1)).normalize();const E=_ik[4].copy(S).addScaledVector(d,.5).addScaledVector(dn,h);
  seg(A.u,S,E,.3);seg(A.f,E,H,.3);A.h.position.copy(H);}
const ckS={pw:0,pitch:0,roll:0,reach:0,rT:0,last:''};
function ckToFig(P,p){return p.sub(P.g.position).divideScalar(P.g.scale.x);}
function ckAnim(dt,time){
  const fl=state==='play'&&fighters.some(f=>f.state==='fly'&&f.m.position.length()<2500);
  const PB=P,U=ckpt.userData,pf=U.pf,thr=U.thr,yk=U.yk;if(!pf)return;if(!pf[0].cg)pf.forEach(cgPilot);
  let pw=.6,pitch=0,spd=0,vsi=0;
  if(state==='takeoff'){spd=tkV;if(tkPh==='park')pw=.2;else if(tkPh==='taxi')pw=.4;else if(tkPh==='runup')pw=.55;else if(tkPh==='roll'){pw=1;pitch=tkV>TK_ROT-7?.05+.17*Math.min(1,(tkV-(TK_ROT-7))/7):-.05;}else{pw=tkT<6?1:.88;pitch=.1;vsi=6;}
    if(tkPh==='climb'&&tkMsg>=1&&ckS.last!=='gu'){ckS.last='gu';ckS.rT=1.8;}}
  else if(state==='landing'){spd=landV;if(landPh==='approach'){const left=TA-landT;pw=left<9?.22:.42;pitch=left<3.5?.06+.2*(1-left/3.5):.04+Math.sin(time*.9)*.02;vsi=-3;
      if(landMsg>=1&&ckS.last!=='gd'){ckS.last='gd';ckS.rT=1.8;}if(landMsg>=2&&ckS.last==='gd'&&landT>14){ckS.last='fl';ckS.rT=1.6;}}
    else{pw=0;pitch=Math.max(0,.15-landT*.05);}}
  else if(state==='play'){spd=P.v||90;const dead=P.e.filter(v=>v<=0).length;pw=.74+.08*Math.sin(time*.37)+(fl?.06:0);pitch=.03+Math.sin(time*.53)*.025+(P.sink||0)*-.01;vsi=-(P.sink||0)*4;
    ckS.pe=ckS.pe||P.e.map(v=>v>0);P.e.forEach((v,i)=>{const al=v>0;if(ckS.pe[i]&&!al){ckS.fe={i,t:2.4};}ckS.pe[i]=al;});
    if(shake>.3&&!(ckS.fl>0))ckS.fl=.7;}
  ckS.pw+=(pw-ckS.pw)*Math.min(1,dt*2.2);ckS.pitch+=(pitch-ckS.pitch)*Math.min(1,dt*2.5);
  ckS.roll=Math.sin(time*.7)*.07+Math.sin(time*2.3)*.03+(shake*.6)*Math.sin(time*17);
  thr.forEach((t,i)=>{t.rotation.x=-(.2+.75*ckS.pw)+(P.e[i]<=0?.6:0)+(state==='play'&&ckS.tj>0?Math.sin(time*3+i)*.03:0);});
  if(U.lv){U.lv[0].forEach(t=>{t.rotation.x=-(.1+.6*ckS.pw);});U.lv[1].forEach((t,i)=>{t.rotation.x=P.e[i]<=0?.4:-.55;});U.lv[2].forEach(t=>{t.rotation.x=-.5;});}
  if(U.oxy){const hi=AL>3000;U.oxy.forEach((b,i)=>{const on=hi&&Math.sin(time*1.9+i*1.3)>.2;b.material.color.setHex(on?0xf2d23a:0x222218);});}
  if(U.ped)U.ped.forEach(q=>{q.p.position.z=q.z+q.s2*ckS.roll*.12;});
  if(U.swing){const acc=(state==='takeoff'&&tkPh==='roll'?2.6:0)+(state==='landing'&&landPh==='rollout'?-3:0);U.swing.forEach(s=>{const g=9.8/s.len;s.v+=(-g*Math.sin(s.a)-acc*Math.cos(s.a)*1.2+(Math.random()-.5)*shake*60)*dt;s.v*=Math.exp(-dt*.6);s.a=clamp(s.a+s.v*dt,-1,1);s.g.rotation.x=s.a;s.g.rotation.z=ckS.roll*.8+Math.sin(time*1.1)*.05;});}
  yk.forEach(y=>{y.p.rotation.x=ckS.pitch;y.wh.rotation.z=ckS.roll-clamp(EV.rate*6,-.6,.6)-EV.b*.35;});
  U.gsw.rotation.x=state==='takeoff'&&tkPh==='climb'&&tkMsg>=1?.7:-.7;
  ckS.rT=Math.max(0,ckS.rT-dt);if(ckS.fe)ckS.fe.t-=dt;if(ckS.fe&&ckS.fe.t<=0)ckS.fe=null;ckS.fl=Math.max(0,(ckS.fl||0)-dt);
  ckS.tj=(ckS.tj||0)-dt;if(ckS.tj<-rnd(2,5))ckS.tj=rnd(1.5,4);
  // perisai: topi crush + headset di bawah 10,000 ft; helmet kulit + topeng di atas; helmet flak + vest bila bertempur
  {const hi=AL>3000,cbt=state==='play'&&(fl||flakRate>.3);pf.forEach(P2=>{if(!P2.lth)return;P2.lth.forEach(c=>c.visible=hi);P2.msk.forEach(c=>c.visible=hi);P2.cap.visible=!hi&&!cbt;if(P2.hair)P2.hair.visible=!hi;P2.hs.visible=!hi||!cbt;P2.fh.visible=cbt;P2.fv.visible=cbt||(state==='play'&&rstate!=='form'&&AL>4500);});}
  // kepala ikut pejuang musuh di depan
  let tgt=null;if(state==='play'){let bd=1600;for(const f of fighters){if(f.state!=='fly')continue;const p=f.m.position;if(p.z<120){const d=p.length();if(d<bd){bd=d;tgt=p;}}}}
  const yokeGrip=(k,s)=>{const y=yk[k],p=y.p.position,a=ckS.pitch;return _ik[0].set(p.x+s*.11*Math.cos(ckS.roll),p.y+.62*Math.cos(a)+s*.11*Math.sin(ckS.roll),p.z+.62*Math.sin(a));};
  const knob=()=>{const a=-(.2+.75*ckS.pw);return _ik[0].set(-.03,-.18+.2*Math.cos(a),-5.6+.2*Math.sin(a));};
  pf.forEach((P,k)=>{const L=P.arms[0],Rg=P.arms[1];
    ckToFig(P,L.T.copy(yokeGrip(k,-1)));
    const onThr=k===0&&(state==='takeoff'||(state==='landing'&&landPh==='approach')||(state==='play'&&ckS.tj>0));
    if(onThr)ckToFig(P,Rg.T.copy(knob()));
    else if(k===1&&ckS.fe)ckToFig(P,Rg.T.set(-.15+.1*ckS.fe.i,.38,-6.12).sub(P.g.position).divideScalar(P.g.scale.x));
    else if(k===0&&state==='play'&&PB.fire&&PB.fire.some(Boolean))ckToFig(P,Rg.T.set(-.62,-.05,-5.7));
    else if(k===1&&ckS.rT>0)ckToFig(P,Rg.T.copy(U.gsw.position).add(_ik[1].set(0,.05,0)));
    else ckToFig(P,Rg.T.copy(yokeGrip(k,1)));
    P.arms.forEach(A=>armIK(A,dt));
    P.lt-=dt;if(P.lt<=0){P.lt=rnd(1.5,4.5);const r=Math.random();
      if(k===1&&state==='takeoff'&&tkPh==='roll'){P.ty=0;P.tp=-.3;}
      else if(r<.25){P.ty=k===0?-.5:.5;P.tp=0;}else if(r<.4){P.ty=k===0?.6:-.6;P.tp=.05;}else if(r<.65){P.ty=0;P.tp=-.3;}else{P.ty=rnd(-.1,.1);P.tp=rnd(-.05,.05);}}
    if(k===1&&ckS.rT>0){P.ty=-.4;P.tp=-.45;}
    if(tgt&&(P.lt>1||k===0)){const yw=Math.atan2(-tgt.x,-tgt.z),pt=Math.atan2(tgt.y,Math.hypot(tgt.x,tgt.z));if(Math.abs(yw)<1.9){P.ty=clamp(yw,-1.3,1.3);P.tp=clamp(pt,-.5,.6);}}
    if(k===1&&ckS.fe){P.ty=.1;P.tp=-.25;}
    if(ckS.fl>0){P.tp=-.55;P.ty*=.5;}
    P.ly+=(P.ty-P.ly)*Math.min(1,dt*3);P.lp+=(P.tp-P.lp)*Math.min(1,dt*3);P.hd.rotation.set(P.lp,P.ly,0,'YXZ');sprHose(P,dt);});
  ckS.pt=(ckS.pt||0)-dt;if(ckS.pt<=0){ckS.pt=.12;const A=U.PNA,ft=AL*3.2808,mph=spd*2.237;
    A.ALT=(ft%1000)/1000*6.283-1.571;A.SPD=-2.2+Math.min(300,mph)/300*4.4;A.RPM=-2.2+ckS.pw*3.9+rnd(-.02,.02);A.MAN=-2.2+(.25+.75*ckS.pw)*3.6;A.VSI=-1.571+clamp(vsi/10,-1,1)*1.4;
    A.TURN=ckS.roll*1.6+EV.b*2.2;A.bank=ckS.roll+EV.b;A.pitch=ckS.pitch*.35;A.DIR+=dt*.02;A.FUEL=-2.2+fuel*4.4;A.CLK=time*.01;A.OIL=2.2+rnd(-.02,.02);U.panel();}
}
let ckOn=false,ckView=false;
function ckWant(){return !RUT.on&&((state==='play'&&ckView)||SET.tlv!=='turret'&&(state==='takeoff'||(state==='landing'&&landPh&&landPh!=='fadeout'&&landPh!=='done'&&landPh!=='turun')));}
const pilotsF=[-.6,.6].map(x=>{const g=mkFig('sit',0x6a5a40,0);g.scale.setScalar(.92);g.position.set(x*.62,-.46,-4.9);interior.add(g);return g;});
{const bb=new THREE.Box3(),v=new THREE.Vector3();
  interior.children.slice().forEach(m=>{if(!m.isMesh||!m.geometry||m.userData.shell)return;const gt=m.geometry.type;if(gt==='LatheGeometry'||gt==='PlaneGeometry'||gt==='CircleGeometry'||(gt==='TorusGeometry'&&m.material.color&&m.material.color.getHexString()==='56603e'))return;
    bb.setFromObject(m);let w=0;
    for(let a=0;a<8;a++){v.set(a&1?bb.max.x:bb.min.x,a&2?bb.max.y:bb.min.y,a&4?bb.max.z:bb.min.z);const z=v.z;if(z<-7.4||z>12.9)continue;const t=Math.max(0,Math.min(1,(z-3)/9.9)),r=iR(z),rx=r*.95*FSX,ry=r*FSY*(1+.28*t),cy=.5*t*t*FSY;w=Math.max(w,Math.hypot(v.x/rx,(v.y-cy)/ry));}
    if(w>.96){const z=m.position.z,t=Math.max(0,Math.min(1,(z-3)/9.9)),cy=.5*t*t*FSY,k=.94/w;m.position.x*=k;m.position.y=cy+(m.position.y-cy)*k;}});}
let walk=null;
const angD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d;};
/* ---- tukar stesen: bergerak melalui dalaman pesawat sebenar (1-2 saat, ketik untuk langkau) ---- */
/* laluan mata (m, bingkai pesawat); WST = nod laluan bagi setiap stesen */
const WPT=DE?[[.17,.32,-7.15],[.17,.50,-6.2],[.08,.46,-4.92],[0,.44,-4.2],[0,.46,-3.50],[.40,.36,-2.75],[.02,.44,-1.55],[0,.46,-.2],[0,.44,.7]]
 :[[0,.02,-9.75],[.05,-.26,-8.9],[0,-.42,-8.15],[0,-.42,-7.1],[0,-.30,-6.72],[0,.12,-6.60],[.27,.26,-6.15],[.24,.34,-5.5],[0,.44,-4.75],[0,.42,-4.16],[0,.42,-3.0],[0,.44,-1.93],[LB4?0:.24,LB4?.42:.50,-1.2],[0,.42,-.58],[.40,.42,-.05],[.10,.50,.75],[0,.55,1.7],[0,.54,2.6],[0,.50,4.4],[0,.32,6.6],[0,.18,7.3],[0,.24,8.8],[0,.32,9.55]];
const WST=DE?{5:0,0:5,2:6,3:6,1:8}:{5:0,6:0,0:6,7:12,1:14,2:16,3:16,4:22};
const _wA=new THREE.Vector3(),_wB=new THREE.Vector3(),_wQ=new THREE.Quaternion(),_wE=new THREE.Euler(0,0,0,'YXZ');
function walkOk(i){if(SET.walk===false||!INT.ok||state!=='play'||walk||ext||ckOn||i===cur||WST[i]===undefined||WST[cur]===WST[i]||(SG&&SG.jump))return false;
  for(const f of fighters)if(f.state==='fly'&&f.m.position.lengthSq()<1300*1300)return false;return true;}
function endWalk(){if(!walk)return;const w=walk;walk=null;userYaw=w.uy;userPitch=w.up;document.body.classList.remove('walk');const f=$('tfade');if(f){f.style.transition='opacity .22s ease-out';f.style.opacity='0';}if(camera.near!==.3){camera.near=.3;camera.updateProjectionMatrix();}}
/* keluar dari pandangan kru: bangun dari tempat dia berada dan berjalan ke turret itu */
function walkFrom(p,i,auto){if(SET.walk===false||!INT.ok||state!=='play'||WST[i]===undefined||(SG&&SG.jump)||fighters.some(f=>f.state==='fly'&&f.kind!=='escort'&&f.m.position.lengthSq()<1300*1300))return false;
  let a=0,bd=9e9;WPT.forEach((q,k)=>{const d=Math.hypot(q[0]-p.x,q[2]-p.z);if(d<bd){bd=d;a=k;}});const b=WST[i];if(Math.hypot(WPT[b][0]-p.x,WPT[b][2]-p.z)<.45)return false;
  if(a!==b){const n=a+(b>a?1:-1);if((WPT[a][2]-p.z)*(WPT[n][2]-p.z)<0)a=n;}   /* jangan berundur ke nod yang sudah dilepasi */
  startWalk(i,auto,p.clone(),a);return true;}
function startWalk(i,auto,p0,a0){
  const a=p0?a0:WST[cur],b=WST[i],raw=p0?[p0]:[];for(let k=a;;k+=b>a?1:-1){const q=WPT[k];raw.push(new V3(q[0],q[1],q[2]));if(k===b)break;}
  setTurret(i,auto);if(raw.length===2)raw.splice(1,0,raw[0].clone().lerp(raw[1],.5));
  const cv=new THREE.CatmullRomCurve3(raw,false,'centripetal'),tot=cv.getLength(),d0=cv.getTangentAt(0);
  const e=_wA.set(TV[i].x,TV[i].y,TV[i].z).sub(raw[raw.length-1]),B=TURRETS[i];
  walk={t:0,dur:SET.walk==='fast'?clamp(.55+tot/11,.75,1.9):clamp(.7+tot/3.7,1.5,6.4),cv,tot,yaw:Math.atan2(-d0.x,-d0.z),pit:0,ey:B.b,ep:i===1&&!DE?-.9:i===1?-.6:clamp(Math.atan2(e.y,.8),-.7,.8),uy:userYaw,up:userPitch,ph:0};
  firing=false;$('fire').classList.remove('on');document.body.classList.add('walk');camera.near=.05;camera.updateProjectionMatrix();
}
function walkStep(dt){
  const w=walk;w.t+=dt;const u=clamp(w.t/w.dur,0,1),fs=SET.walk==='fast',ac=fs?.45:Math.min(.4,.55/w.dur),vm=1/(1-ac),e=u<ac?vm*u*u/(2*ac):u>1-ac?1-vm*(1-u)*(1-u)/(2*ac):vm*(u-ac/2);   /* mula dan berhenti macam orang, laju tetap di tengah */
  w.cv.getPointAt(e,_wA);w.cv.getTangentAt(e,_wB);const en=Math.min(1,w.t*2.5)*Math.min(1,(w.dur-w.t)*2.5),sf=fs?6.5:2.15*Math.PI,bob=fs?Math.sin(w.t*13)*.014*en:(Math.abs(Math.sin(w.t*sf))-.6)*.034*en,sway=fs?0:Math.sin(w.t*sf)*.018*en;
  let ty=Math.hypot(_wB.x,_wB.z)>.25?Math.atan2(-_wB.x,-_wB.z):w.yaw,tp=clamp(Math.atan2(_wB.y,Math.max(.4,Math.hypot(_wB.x,_wB.z))),-.7,.7)*.45;
  const tn=Math.min(.28,1.15/w.dur);if(u>1-tn){const q=(u-1+tn)/tn,k=q*q*(3-2*q);ty+=angD(w.ey,ty)*k;tp+=(w.ep-tp)*k;}
  w.yaw+=angD(ty,w.yaw)*Math.min(1,dt*(fs?11:6.5));w.pit+=(tp-w.pit)*Math.min(1,dt*10);
  P.m.updateMatrixWorld(true);_wA.y+=bob;_wA.x+=sway;_wA.z/=BZ;camera.position.copy(P.m.localToWorld(_wA));
  camera.quaternion.setFromEuler(_wE.set(w.pit,w.yaw,Math.sin(w.t*(fs?6.5:sf))*(fs?.014:.011)*en)).premultiply(P.m.getWorldQuaternion(_wQ));
  const f=$('tfade');if(f){f.style.transition='none';const o=Math.max(1-w.t/.14,1-(w.dur-w.t)/.18,0);f.style.opacity=o.toFixed(2);}
  const ph=Math.floor(w.t*(fs?5.2:2.15)+.5);if(ph!==w.ph){w.ph=ph;if(AC&&!muted)noiseBurst(.06,'lowpass',420,180,.1);}
  if(u>=1||(w.t>.25&&fighters.some(q=>q.state==='fly'&&q.m.position.lengthSq()<900*900)))endWalk();
}
$('view').addEventListener('pointerdown',()=>{if(walk&&walk.t>.12)endWalk();});
function goTurret(i,auto){
  if(GOFF.has(i))return;
  if(ckView&&state==='play'){ckView=false;}
  if(NET.role==='host'&&i!==cur&&netTakenBy(i)){show('Turret taken by '+netTakenBy(i));return;}
  if(NET.role==='client'&&NET.started&&i!==cur){NET.want=i;NET.wantT=performance.now();}
  if(RUT.on){rutEnd(i,auto);return;}
  if(walk)endWalk();
  if(walkOk(i)){startWalk(i,auto);return;}
  if(!walk){if(i!==cur&&state==='play'){const f=$('tfade');if(f){f.style.transition='none';f.style.opacity='.75';void f.offsetWidth;f.style.transition='opacity .22s ease-out';f.style.opacity='0';}}setTurret(i,auto);}
}
function applyView(dt,time,wash){
  if(RM.on)return;if(WD.on&&wdCam())return;if(SG.jump&&sgCam(time))return;
  const T=TURRETS[cur];
  if(RUT.on){if(ext||!rutOk()){rutEnd();}}
  if(RUT.on){}else if(T.yl<Math.PI)userYaw=clamp(userYaw,-T.yl,T.yl);else{while(userYaw>Math.PI)userYaw-=2*Math.PI;while(userYaw<-Math.PI)userYaw+=2*Math.PI;}
  if(state==='play'&&!RUT.on&&(hyp>0||suitOff>0)){const k=hyp*.006+(suitOff>0?.0018:0);userYaw+=Math.sin(time*1.7)*k+Math.sin(time*4.3)*k*.4;userPitch+=Math.cos(time*1.3)*k*.8;}
  if(!RUT.on&&!ckOn)userPitch=clamp(userPitch,Math.max(T.pl[0]*D,cur===6&&T.side>0?-9:gPmin(cur,T.b+userYaw)),gPmax(cur,T.b+userYaw)<GLIM[cur][3]?gPmax(cur,T.b+userYaw):T.pl[1]*D);
  camera.position.set(T.p[0],T.p[1],T.p[2]);
  if(AC&&wGain){const t=AC.currentTime,nh=holeS.length+(P.leak&&(P.leak[0]||P.leak[1])?6:0);sndWh=Math.max(0,sndWh-dt*.25);
    {const sp=state==='play'?1:state==='takeoff'||state==='landing'?Math.min(1.1,(P.v||0)/75):state==='menu'?(PB.on?.12:.5):0;
     wGain.gain.setTargetAtTime(sp*(RUT.on?.07+.12*bayOpen:ckOn?.06:(cur===2||cur===3||cur===7)?.16:(cur===4||cur===6)?.11:.08),t,.25);}
    {const lv=muted?0:Math.min(.07,nh*.0016+sndWh*.03),gust=0.62+0.2*Math.sin(time*2.3)+0.12*Math.sin(time*5.9+2)+0.06*Math.sin(time*13.1),fb=(1500+Math.min(1400,nh*25)+sndWh*400)*(1+.05*Math.sin(time*3.1)+.035*Math.sin(time*8.3+1));
      whGain.gain.setTargetAtTime(lv*gust,t,.15);whF.frequency.setTargetAtTime(fb,t,.2);
      if(wh3Gain){wh3Gain.gain.setTargetAtTime(lv*.55*(0.6+0.4*Math.sin(time*3.7+1.3)),t,.18);wh3F.frequency.setTargetAtTime(fb*1.6*(1+.04*Math.sin(time*6.1)),t,.2);}}}
  if(wash)shake=Math.max(shake,wash*0.14);
  shake*=Math.exp(-6*dt);
  const bf=0.0022*(1+4*(wash||0))*(Math.sin(time*9.1)+Math.sin(time*13.7+1.3)*.6);
  camera.rotation.set(userPitch+bf+rnd(-1,1)*shake*0.02,T.b+userYaw+bf*.7+rnd(-1,1)*shake*0.02,rnd(-1,1)*shake*0.01+downRoll);
  crEl.style.visibility=cur<2?'visible':'hidden';rig.position.copy(camera.position);rig.rotation.set(PCEN(cur)*D,T.b+bf*.7,0);
  {const ckr=ckOn&&ckR();let hv=!(ext||kcT>0||state==='menu'||garageOn||walk||RUT.on||ckr||TR.on&&!!TR.trk);const real=realStep(hv,dt);if(real)hv=false;if(bomber.userData.gunPiv)bomber.userData.gunPiv.forEach((pv,k)=>{pv.visible=!pv.userData.off&&!(hv&&(k===cur||(k===6&&(cur===6||cur===7))));if(pv.userData.hs)pv.userData.hs.visible=GLB.on?!(hv&&k===cur&&(k===1||k===0)):!(hv&&k===cur);});FPV=hv;GLIN.value=(RUT.on||walk||real||ckr)&&!DE?1:0;GLFP.value=hv&&(!ckOn||DE)?1:0;portals.forEach((g,j)=>{if(g)g.visible=hv&&j===cur&&SET.frame!=='tiada';});barrels.visible=hv;NEARB.value=hv&&DE&&cur===0?1:0;NEARU.value=hv?(DE?([.35,.5,.5,.5,.22,.45,.22,.22][cur]):GLB.on&&(INT.ok||cur!==4&&cur!==7)?(cur===5?(INT.ok?.3:1.0):cur===4?.02:.12):cur===4||cur===5||cur===7?400:cur===1?(GLB.on?.3:.95):cur!==0?2.2:(GLB.on?.3:1.2)):0;{const cp=camera.getWorldPosition(tmp3),pw=new V3();bomber.userData.props.forEach(pg=>{pg.getWorldPosition(pw);pg.visible=!pg.userData.gone&&(GLB.on||!(hv&&pw.distanceTo(cp)<(cur===4||cur===5||cur===7?16:5)));});}if(bomber.userData.gunGrp)bomber.userData.gunGrp.visible=GLB.on||!hv;
  if(GLB.on&&hv&&!ckOn){const pv=bomber.userData.gunPiv&&bomber.userData.gunPiv[cur],hs=pv&&pv.userData.hs;if(hs){const d=tmp3.set(0,0,-1).applyQuaternion(camera.quaternion);const yw=Math.atan2(-d.x,-d.z),pt=Math.asin(clamp(d.y,-1,1));if(pv.userData.hsY)hs.rotation.set(0,yw,0);else hs.rotation.set(pt,yw,0,'YXZ');}}frames.forEach((g,j)=>g.visible=!DE&&hv&&j===cur&&(j>1&&j!==4&&j!==5&&j!==7));refl.visible=hv&&REFL.includes(cur);sightH.visible=false;ringS.visible=hv&&RINGS.includes(cur);}
  {const tv=$('tlview'),sv=state==='takeoff'||state==='landing'||state==='play'?'':'none';const tx='COCKPIT';if(tv.style.display!==sv)tv.style.display=sv;if(tv.textContent!==tx)tv.textContent=tx;
   {const tn=$('tname'),tt=RUT.on?RUT.a.nm+' · '+RUT.a.job:ckOn?'COCKPIT':TURRETS[cur].n;if(tn.textContent!==tt)tn.textContent=tt;}
   const fb2=$('fire');if(state==='play'){const fd=ckOn||RUT.on&&!RUT.tk?'none':'';if(fb2.style.display!==fd)fb2.style.display=fd;}}
  {const want=ckWant()&&!ext;if(ckOn)ckpt.visible=!DE&&!ckR();if(want!==ckOn){ckOn=want;ckpt.visible=want&&!DE&&!ckR();if(!want&&!RUT.on){camera.near=.3;camera.fov=FOVV[SET.fov]||68;camera.updateProjectionMatrix();}if(DE)deCkShow(want);if(want){userYaw=0;userPitch=-9*D;const ps=ckpt.userData.pers;if(ps){ps.tally.redraw();ps.mem.redraw();}(ckpt.userData.pf||[]).forEach(q=>q.bk&&q.bk.redraw());}else{$('frame').style.visibility='';if(state==='takeoff'||state==='landing')$('sight').style.display='none';}}
   if(ckOn){userYaw=clamp(userYaw,-100*D,100*D);userPitch=clamp(userPitch,-35*D,25*D);const sh=shake*.012;
     if(DE)camera.position.set(.16+Math.sin(time*1.3)*.004+rnd(-1,1)*sh,.66+Math.sin(time*2.1)*.003+rnd(-1,1)*sh,-5.2);
     else if(ckR())ckCam(sh,time);
     else camera.position.set(Math.sin(time*1.3)*.004+rnd(-1,1)*sh,1.49+CKY+Math.sin(time*2.1)*.003+rnd(-1,1)*sh,-3.85*BZ+CKZ);$('sight').style.display='none';if(DE||!ckR())camera.rotation.set(userPitch,userYaw,Math.sin(time*.8)*.004+rnd(-1,1)*sh*.4);
     barrels.visible=false;ringS.visible=false;portals.forEach(g=>{if(g)g.visible=false;});NEARU.value=DE?.05:ckR()?0:3.6;$('frame').style.visibility='hidden';$('glare').style.opacity=0;crEl.style.visibility='hidden';
     if(DE)deCkAnim(dt,time);else if(!ckR())ckAnim(dt,time);}}
  if(walk){if(ext||state!=='play')endWalk();else walkStep(dt);}
  rutBtn();if(RUT.on)rutStep(dt);
  if(ext){const L=extList(),it=L[Math.min(extI,L.length-1)];const o=it.o.parent&&it.o.parent!==scene?it.o.getWorldPosition(_extV):it.o.position,R=it.k*extZ;
    camera.position.set(R*Math.sin(extYaw)*Math.cos(extPitch),R*Math.sin(extPitch),extOz+R*Math.cos(extYaw)*Math.cos(extPitch));
    if(state==='takeoff'||state==='landing'){const q=gndQ();camera.up.copy(_gN);camera.position.applyQuaternion(q);}   /* ufuk rata: dunia dicondongkan ikut sikap pesawat, jadi kamera mesti ikut satah tanah, bukan paksi skrin */
    camera.position.add(o);if(state==='takeoff'||state==='landing')gndLift(camera.position,2.5);else if(RD.on)rdLift(camera.position);_extL.set(o.x,o.y,o.z+extOz);camera.lookAt(_extL);camera.up.set(0,1,0);}
  if(kcT>0&&kcF&&!ext&&state==='play'){kcT-=dt;kcA+=dt*.5;if(!kcF.kc2&&kcT<1.3){kcF.kc2=1;kcA+=2.3;}const o=kcF.m.position,R2=kcF.kc2?14:26;camera.position.set(o.x+R2*Math.sin(kcA),o.y+(kcF.kc2?-3:7),o.z+R2*Math.cos(kcA));camera.lookAt(o);}
  document.body.classList.toggle('ext',ext||(kcT>0&&state==='play'));
  if(state==='menu')menuCamera(dt);else if(camera.view&&camera.view.enabled)camera.clearViewOffset();if(TR.on&&TR.trk)trCam();
  camera.updateMatrixWorld(true);
}

