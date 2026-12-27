/* ---------- sasaran di tanah: kompleks ikut jenis, bandar keliling, kerosakan kekal, asap, smoke screen, flak darat, bom kumpulan ---------- */
let tgtG=null;
const TGS=1200,TPX=1024;   /* kompleks 1200 m = 1024 px */
function tgtType(n){n=n||'';if(/Convoy/i.test(n))return'convoy';if(/Airfield|Sector Station/i.test(n))return'air';if(/Naval Base|Docks/i.test(n))return'harbor';if(/U-boat|Coastal/i.test(n))return'pens';if(/Harbour|Shipyard/i.test(n))return'harbor';if(/oil/i.test(n))return'oil';if(/Rail/i.test(n))return'rail';if(/Berlin|Industrial Centre/i.test(n))return'city';return'factory';}
function tgtLayout(type,R){
  const L={rects:[],tanks:[],towers:[],chim:[],water:[],ships:[],rails:[],cranes:[]};
  const rect=(x,z,w,d,h,c,k)=>L.rects.push({x,z,w,d,h,c,k:k||'flat'});
  const waterSide=type==='harbor'||type==='pens';
  if(waterSide){L.water.push({x:-600,z:150,w:1200,d:450});
    for(let i=0;i<3;i++)L.water.push({x:-480+i*360,z:-60,w:180+R()*40,d:220});}       /* basin dok */
  if(type==='factory'){
    for(let i=0;i<14;i++){const w=90+R()*120,d=50+R()*70;rect(-470+(i%4)*240+R()*30,-430+((i/4)|0)*240+R()*30,w,d,12+R()*10,'#8b8a84','saw');}
    for(let i=0;i<16;i++)rect(-560+R()*1100,-560+R()*1100,20+R()*40,15+R()*30,6+R()*8,'#7a7468');
    for(let i=0;i<5;i++)L.chim.push({x:-400+R()*800,z:-400+R()*800,h:50+R()*40});
    for(let i=0;i<6;i++)L.rails.push({x0:-600,z0:-560+i*12,x1:600,z1:-540+i*12+R()*20});}
  else if(type==='oil'){
    for(let r=0;r<5;r++)for(let c=0;c<6;c++)if(R()<.85)L.tanks.push({x:-520+c*70,z:-480+r*70,r:22+R()*8,h:14+R()*6});
    for(let i=0;i<4;i++)L.towers.push({x:150+i*90,z:-430+R()*40,r:26});
    for(let i=0;i<10;i++)rect(80+R()*420,-260+R()*420,30+R()*50,20+R()*40,10+R()*25,'#6e6a62','plant');
    for(let i=0;i<8;i++)L.chim.push({x:60+R()*450,z:-300+R()*500,h:40+R()*50});
    for(let i=0;i<10;i++)rect(-560+R()*500,120+R()*420,30+R()*40,20+R()*30,6+R()*6,'#7d776a');
    for(let i=0;i<8;i++)L.rails.push({x0:-600,z0:40+i*10,x1:600,z1:50+i*10});}
  else if(type==='harbor'){
    for(let i=0;i<16;i++)rect(-560+i*72,-120-R()*30,55,40+R()*30,10+R()*8,'#7d7466');
    for(let i=0;i<10;i++)rect(-560+R()*1100,-560+R()*360,60+R()*90,40+R()*60,10+R()*12,'#8a857a','saw');
    for(let i=0;i<4;i++){const sx=-500+i*270;L.rects.push({x:sx,z:110,w:40,d:150,h:2,c:'#5c5a55',k:'slip'});const l=110+R()*40;L.ships.push({x:sx-13,z:152+l/2,l,b:14,ry:Math.PI/2,dk:1});}
    for(let i=0;i<7;i++)L.ships.push({x:-520+R()*1000,z:335+R()*180,l:60+R()*90,b:9+R()*8,ry:R()*.6-.3});
    for(let i=0;i<10;i++)L.cranes.push({x:-560+R()*1100,z:90+R()*20});
    for(let i=0;i<4;i++)L.chim.push({x:-400+R()*800,z:-400+R()*200,h:40+R()*30});}
  else if(type==='pens'){
    L.rects.push({x:-380,z:60,w:760,d:150,h:18,c:'#a29f96',k:'pen'});
    for(let i=0;i<14;i++)rect(-560+R()*1100,-560+R()*420,40+R()*60,30+R()*40,8+R()*10,'#7f786b');
    for(let i=0;i<5;i++)L.ships.push({x:-450+R()*900,z:300+R()*200,l:70,b:7});
    for(let i=0;i<6;i++)L.cranes.push({x:-500+R()*1000,z:40});}
  else if(type==='rail'){
    for(let i=0;i<34;i++)L.rails.push({x0:-600,z0:-180+i*10,x1:600,z1:-180+i*10+(i%7)*3});
    for(let i=0;i<40;i++)L.ships.push({x:-520+R()*1040,z:-170+((R()*33)|0)*10,l:12*(3+((R()*8)|0)),b:3,wag:1});
    rect(-120,-260,240,40,14,'#7a7268','saw');rect(380,-240,70,70,10,'#6a665e','round');
    for(let i=0;i<20;i++)rect(-560+R()*1100,(R()<.5?-560:220)+R()*320,30+R()*50,20+R()*40,8+R()*10,'#83796a');}
  else if(type==='air'){   /* lapangan terbang: hangar di satu sisi, pondok, kapal di tempat tersebar */
    for(let i=0;i<5;i++)rect(-330+i*132,-470+(i%2)*14,92,62,17,'#77795f','saw');for(let i=0;i<9;i++)rect(-520+R()*150,-420+i*42,42,12,5,'#7d6f58');for(let i=0;i<6;i++)rect(340+(i%3)*66,-520+((i/3)|0)*44,48,16,6,'#8a7360');rect(20,-350,34,22,12,'#a7a08c');
    L.planes=[];for(let i=0;i<20;i++){const a=i/20*6.283;if(R()<.8)L.planes.push([Math.cos(a)*530,60+Math.sin(a)*430,a+3.14+R()*.6-.3]);}for(let i=0;i<7;i++)L.planes.push([-290+i*70,-330+R()*12,1.5+R()*.3]);
    L.planes=L.planes.filter(p=>p[1]>-360);BM.pl=L.planes;}
  else if(type==='convoy'){for(let r=0;r<5;r++)for(let c=0;c<3;c++)L.ships.push({x:-420+r*200+R()*50,z:-240+c*230+R()*50+(r%2)*70,l:70+R()*55,b:11+R()*5,ry:.12+R()*.08,wk:1});
    if(JV)for(const[x,z]of[[-300,-440],[470,-400],[-290,455],[480,440]])L.ships.push({x,z,l:98,b:10,ry:.12,wk:1});else L.ships.push({x:-560,z:-420,l:98,b:10,ry:.12,wk:1},{x:520,z:430,l:98,b:10,ry:.12,wk:1});}
  else{ /* city */
    for(let bz=-560;bz<560;bz+=70)for(let bx=-560;bx<560;bx+=80){if(bz>270&&bz<450||R()<.1||Math.hypot(bx-20,bz+90)<95)continue;const w2=bx<460&&R()<.22;if(R()<.18)rect(bx+8+R()*20,bz+8+R()*14,26+R()*22,20+R()*20,10+R()*22,'#a19a8a','saw');else rect(bx+5+R()*5,bz+5+R()*5,(w2?138:60)+R()*9,49+R()*10,13+R()*12,['#a06a54','#978b78','#80685a','#a97f66','#77787a'][(R()*5)|0],'block');if(w2)bx+=80;}
    for(let i=0;i<14;i++)L.rails.push({x0:-600,z0:300+i*10,x1:600,z1:320+i*10});}
  return L;
}
function tgtDraw(g,L,type,dmg,R){
  const P=v=>(v+TGS/2)/TGS*TPX,S=v=>v/TGS*TPX;
  if(JV)L.ships.forEach((s,i)=>{if(!s.wag&&(s.l===98||type==='harbor'&&!s.dk&&(i%3===0||LBR&&mis&&TGT[mis.t]&&/Fleet/.test(TGT[mis.t].n)))){s.dd=1;s.l=102;s.b=9.2;}});
  if(type==='convoy'){for(const s of L.ships){g.save();g.translate(P(s.x),P(s.z));g.rotate(s.ry||0);const w=g.createLinearGradient(-S(s.l)*2.6,0,S(s.l)*.5,0);w.addColorStop(0,'rgba(225,238,240,0)');w.addColorStop(1,'rgba(235,245,246,.85)');g.fillStyle=w;g.beginPath();g.moveTo(S(s.l)*.52,0);g.lineTo(-S(s.l)*.5,-S(s.b)*.9);g.lineTo(-S(s.l)*2.6,-S(s.b)*2.6);g.lineTo(-S(s.l)*2.2,0);g.lineTo(-S(s.l)*2.6,S(s.b)*2.6);g.lineTo(-S(s.l)*.5,S(s.b)*.9);g.fill();g.restore();}return;}
  if(type==='air'){tgtAir(g,L,P,S,R);}else{
  /* tanah kompleks bertepi tidak sekata supaya tiada petak gelap di tengah landskap */
  g.fillStyle=type==='city'?'#6b6556':'#69634f';g.beginPath();for(let a=0;a<=6.284;a+=.09){const q=Math.min(1/Math.abs(Math.cos(a)||1e-6),1/Math.abs(Math.sin(a)||1e-6)),r=TPX*.5*Math.min(q,1.22)*(.93+R()*.055);g.lineTo(TPX/2+Math.cos(a)*r,TPX/2+Math.sin(a)*r);}g.fill();
  for(let k=0;k<150;k++){const v=R();g.fillStyle=v<.45?'rgba(88,98,58,.55)':v<.75?'rgba(124,114,90,.5)':'rgba(70,64,52,.5)';g.beginPath();g.ellipse(TPX*(.06+R()*.88),TPX*(.06+R()*.88),12+R()*42,8+R()*26,R()*3,0,6.283);g.fill();}
  for(const r of L.rects)if(r.k!=='slip'){g.fillStyle='rgba(138,132,114,.75)';g.fillRect(P(r.x)-S(11),P(r.z)-S(11),S(r.w+22),S(r.d+22));}
  for(const t of L.tanks){g.fillStyle='rgba(140,132,104,.7)';g.beginPath();g.arc(P(t.x),P(t.z),S(t.r*1.6),0,6.283);g.fill();}
  g.lineCap='round';for(const[c,w]of[['rgba(52,50,40,.7)',15],['#9a937e',10]]){g.strokeStyle=c;g.lineWidth=S(w);for(let k=0;k<5;k++){const z=-462+k*238,q=srand(k+3)()*26-13;g.beginPath();g.moveTo(P(-590),P(z));g.quadraticCurveTo(P(0),P(z+q),P(590),P(z+q*.4));g.stroke();}for(let k=0;k<4;k++){const x=-505+k*325;g.beginPath();g.moveTo(P(x),P(-590));g.lineTo(P(x+14),P(L.water.length?30:590));g.stroke();}}
  for(let k=0;k<46;k++){const x=P(-560+R()*1120),y=P(-560+R()*(L.water.length?560:1120));g.fillStyle='rgba(16,14,10,.5)';g.fillRect(x+1.5,y+1.5,5,2.6);g.fillStyle=['#4b4c3b','#6e5d44','#3e3a33'][(R()*3)|0];g.fillRect(x,y,5,2.6);}   /* trak dan kotak */
  for(let k=0;k<14;k++){const x=P(-540+R()*1040),y=P(-540+R()*(L.water.length?460:1040));for(let i=0;i<12;i++){g.fillStyle=['#77694f','#5c564a','#8a7d62'][i%3];g.fillRect(x+(i%4)*5,y+((i/4)|0)*4,4,3);}}   /* timbunan bahan */
  for(let k=0;k<70;k++){const x=P(-580+R()*1160),y=P(-580+R()*(L.water.length?620:1160)),r=S(4+R()*4);g.fillStyle='rgba(18,24,12,.5)';g.beginPath();g.arc(x+r*.8,y+r*.7,r,0,6.283);g.fill();g.fillStyle=R()<.5?'#35502a':'#456030';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();}}
  for(const w of L.water){g.fillStyle=JV?'#285f70':'#36525d';g.fillRect(P(w.x),P(w.z),S(w.w),S(w.d));g.strokeStyle='#8f8d86';g.lineWidth=3;w.w>1000?(g.beginPath(),g.moveTo(P(w.x),P(w.z)),g.lineTo(P(w.x+w.w),P(w.z)),g.stroke()):g.strokeRect(P(w.x),P(w.z),S(w.w),S(w.d));}
  g.strokeStyle='#2a2826';g.lineWidth=1.4;for(const r of L.rails){g.beginPath();g.moveTo(P(r.x0),P(r.z0));g.lineTo(P(r.x1),P(r.z1));g.stroke();}
  for(const r of L.rects){const x=P(r.x),y=P(r.z),w=S(r.w),h=S(r.d);
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+S(r.h*.5),y+S(r.h*.4),w,h);   /* bayang matahari */
    g.fillStyle=r.c;g.fillRect(x,y,w,h);
    if(r.k==='saw'){g.fillStyle='rgba(30,30,30,.45)';for(let k=0;k<w;k+=5)g.fillRect(x+k,y,2,h);}
    else if(r.k==='pen'){g.fillStyle='#6c6a64';for(let k=0;k<13;k++)g.fillRect(x+k*w/13,y,2,h);g.fillStyle='rgba(20,20,20,.5)';g.fillRect(x,y+h-6,w,6);}
    else if(r.k==='block'){g.fillStyle='rgba(40,35,30,.55)';g.fillRect(x+w*.25,y+h*.25,w*.5,h*.5);}
    else if(r.k==='slip'){g.fillStyle='#3d3b38';g.fillRect(x,y,w,h);}}
  for(const t of L.tanks){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(P(t.x)+S(5),P(t.z)+S(4),S(t.r),0,6.283);g.fill();g.fillStyle='#a3a49e';g.beginPath();g.arc(P(t.x),P(t.z),S(t.r),0,6.283);g.fill();g.strokeStyle='#5a5a56';g.lineWidth=2;g.stroke();
    g.strokeStyle='rgba(60,60,55,.5)';g.lineWidth=1;g.beginPath();g.arc(P(t.x),P(t.z),S(t.r*1.5),0,6.283);g.stroke();}
  for(const t of L.towers){g.fillStyle='#9c9a92';g.beginPath();g.arc(P(t.x),P(t.z),S(t.r),0,6.283);g.fill();g.fillStyle='#45443f';g.beginPath();g.arc(P(t.x),P(t.z),S(t.r*.7),0,6.283);g.fill();}
  for(const s of L.ships){g.save();g.translate(P(s.x),P(s.z));g.rotate(s.ry||0);g.fillStyle=s.wag?'#4a3a2e':'#5f625f';
    if(s.wag)g.fillRect(-S(s.l)/2,-1.4,S(s.l),2.8);else{g.beginPath();g.moveTo(-S(s.l)/2,-S(s.b)/2);g.lineTo(S(s.l)*.38,-S(s.b)/2);g.lineTo(S(s.l)/2,0);g.lineTo(S(s.l)*.38,S(s.b)/2);g.lineTo(-S(s.l)/2,S(s.b)/2);g.fill();g.fillStyle='#3e403e';g.fillRect(-S(s.l)*.15,-S(s.b)*.25,S(s.l)*.2,S(s.b)*.5);}g.restore();}
  for(const c of L.cranes){g.strokeStyle='#2c2c2a';g.lineWidth=1.5;g.beginPath();g.moveTo(P(c.x),P(c.z));g.lineTo(P(c.x)+S(30),P(c.z)+S(18));g.stroke();}
  // kerosakan kekal dari serangan lalu: kawah, bumbung runtuh, hangus
  const d=Math.min(1,dmg/70);for(let k=0;k<Math.round(d*70);k++)tgtCrater(g,R()*TPX,R()*TPX,4+R()*7,R()<.35);
  g.globalCompositeOperation='destination-out';const B=TPX*.05;[[0,0,TPX,B,0,0,0,B],[0,TPX-B,TPX,B,0,TPX,0,TPX-B],[0,0,B,TPX,0,0,B,0],[TPX-B,0,B,TPX,TPX,0,TPX-B,0]].forEach(([x,y,w,h,a,b2,c2,d2])=>{const gr=g.createLinearGradient(a,b2,c2,d2);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x,y,w,h);});
  g.globalCompositeOperation='source-over';
}
function tgtCrater(g,x,y,r,burn){const gr=g.createRadialGradient(x,y,0,x,y,r*(burn?3.2:1.8));gr.addColorStop(0,'rgba(18,15,12,.95)');gr.addColorStop(.4,burn?'rgba(25,20,16,.7)':'rgba(70,60,48,.6)');gr.addColorStop(1,'rgba(30,25,20,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y,r*(burn?3.2:1.8),0,6.283);g.fill();g.fillStyle='rgba(120,110,95,.5)';g.beginPath();g.arc(x,y,r*.5,0,6.283);g.fill();}
const TSMK=softTex('rgba(255,255,255,1)','rgba(255,255,255,0)');
function placeTarget(){
  if(tgtG){tgtG.parent&&tgtG.parent.remove(tgtG);tgtG=null;}
  const ti=mis?mis.t:0,T=TGT[ti]||{n:''},type=tgtType(T.n),dmg=(camp&&camp.tg&&mis&&camp.tg[ti])||0;
  const R=srand(900+ti*37),c=document.createElement('canvas');c.width=c.height=TPX;const g=c.getContext('2d');
  BM.pl=null;const L=tgtLayout(type,R);tgtDraw(g,L,type,dmg,R);
  const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;
  const pm={transparent:true,opacity:0,depthWrite:false,polygonOffset:true};
  bumiDone(ti);const cvy=type==='convoy';
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(TGS,TGS).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(Object.assign({map:tx,polygonOffsetFactor:-3,polygonOffsetUnits:-3},pm)));
  const cp=new THREE.Mesh(new THREE.PlaneGeometry(7200,7200).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(Object.assign({map:BM.tf,polygonOffsetFactor:-2,polygonOffsetUnits:-2},pm)));
  const md=new THREE.Mesh(new THREE.PlaneGeometry(3000,3000).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(Object.assign({map:BM.tm,polygonOffsetFactor:-2.5,polygonOffsetUnits:-2.5},pm)));md.renderOrder=-8.5;if(cvy)cp.visible=md.visible=false;
  airFog(pl.material,.35);airFog(cp.material,.62);airFog(md.material,.55);cp.renderOrder=-9;pl.renderOrder=-8;
  tgtG=new THREE.Group();tgtG.add(cp,md,pl);tgtG.userData={pl,cp,md,ctx:g,tx,type,cols:[],fx:[],fl:[],smk:null,imp:[],o:0,said:0};
  // binaan 3D (instanced): bangunan, tangki, menara penyejuk, cerobong, kapal; yang musnah tak dibina
  const dead=Math.min(.6,dmg/120),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Sv=new THREE.Vector3(),V=new THREE.Vector3();
  const live=L.rects.filter(r=>r.h>3&&R()>dead);
  const bm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(.5,.5,.5),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x1d1b17,map:bmRoof(type==='city'?'city':'saw')}),Math.max(1,live.length));
  const C3=new THREE.Color();live.forEach((r,i)=>{M4.compose(V.set(r.x,0,r.z),Q.set(0,0,0,1),Sv.set(r.w,r.h,r.d));bm.setMatrixAt(i,M4);C3.set(r.c).multiplyScalar(1.05);bm.setColorAt(i,C3);});bm.count=live.length;
  const tk=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,16).translate(0,.5,0),new THREE.MeshLambertMaterial({color:0x8a8b84}),Math.max(1,L.tanks.length));
  L.tanks.forEach((t,i)=>{M4.compose(V.set(t.x,0,t.z),Q.set(0,0,0,1),Sv.set(t.r,R()>dead?t.h:1,t.r));tk.setMatrixAt(i,M4);});tk.count=L.tanks.length;
  const ctG=new THREE.LatheGeometry([[1,0],[.8,.5],[.62,1],[.66,1.35]].map(p=>new THREE.Vector2(p[0],p[1])),16);
  const ct=new THREE.InstancedMesh(ctG,new THREE.MeshLambertMaterial({color:0x85837a,side:THREE.DoubleSide}),Math.max(1,L.towers.length));
  L.towers.forEach((t,i)=>{M4.compose(V.set(t.x,0,t.z),Q.set(0,0,0,1),Sv.set(t.r,t.r*2.2,t.r));ct.setMatrixAt(i,M4);});ct.count=L.towers.length;
  const ch=new THREE.InstancedMesh(new THREE.CylinderGeometry(.6,1,1,8).translate(0,.5,0),new THREE.MeshLambertMaterial({color:0x2a2724}),Math.max(1,L.chim.length));
  L.chim.forEach((t,i)=>{M4.compose(V.set(t.x,0,t.z),Q.set(0,0,0,1),Sv.set(4,t.h,4));ch.setMatrixAt(i,M4);});ch.count=L.chim.length;
  const jx=JV&&JVX.on,sh=L.ships.filter(s=>!s.wag&&!jx),sp=new THREE.InstancedMesh(tgtShip(),new THREE.MeshLambertMaterial({color:0x6a6e6b,vertexColors:true}),Math.max(1,sh.length));
  sh.forEach((s,i)=>{Q.setFromAxisAngle(new THREE.Vector3(0,1,0),-(s.ry||0));M4.compose(V.set(s.x,0,s.z),Q,Sv.set(s.l,8,s.b));sp.setMatrixAt(i,M4);});sp.count=sh.length;
  [bm,tk,ct,ch,sp].forEach(m=>{m.frustumCulled=false;m.renderOrder=-7;airFog(m.material);m.material.transparent=true;m.material.opacity=0;tgtG.add(m);});tgtG.userData.solid=[bm,tk,ct,ch,sp];if(jx)tgtG.userData.solid.push(...jvShips(tgtG,L.ships.filter(s=>s.dd),'dd'),...jvShips(tgtG,L.ships.filter(s=>!s.wag&&!s.dd),'lib'));tgtG.userData.near=cvy?[]:bumi3D(tgtG);
  // asap dari serangan lebih awal (kumpulan lain mendahului kita) dan dari kerosakan kempen
  const before=!(mis&&mis.slot==='lead'&&mis.pos==='lead')&&Math.random()<.75;
  const nPre=(before?2+((Math.random()*4)|0):0)+(dmg>30?1:0);for(let k=0;k<nPre;k++){const x=rnd(-450,450),z=rnd(-450,450);tgtCol(x,z,rnd(.6,1.1));tgtCrater(g,(x+TGS/2)/TGS*TPX,(z+TGS/2)/TGS*TPX,9,true);}
  tgtG.userData.before=before;
  // smoke screen Jerman (statistik, ikut jenis dan masa kempen); kurangkan ketepatan
  const sc={air:.06,convoy:0,oil:.5,harbor:.45,pens:.35,city:.25,rail:.25,factory:.3}[type]??.3;
  if((!camp||camp.m>=3||endless)&&Math.random()<sc&&weather!=='fog'){const s=[];for(let k=0;k<26;k++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:TSMK,color:0xe4e6e2,transparent:true,opacity:0,depthWrite:false,fog:false}));
      const a=Math.random()*6.283,r=Math.sqrt(Math.random())*800;m.position.set(Math.cos(a)*r,40+Math.random()*80,Math.sin(a)*r);const sc2=rnd(300,600);m.scale.set(sc2,sc2*.6,1);m.userData.o=rnd(.14,.3);tgtG.add(m);s.push(m);}tgtG.userData.smk=s;}
  // kilat bateri flak di tanah (pool)
  for(let k=0;k<12;k++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xffd090,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0}));m.scale.set(46,46,1);tgtG.add(m);tgtG.userData.fl.push({m,t:9});}
  tgtG.position.set(0,ground.position.y+3,450-SPEED*(BOMB_DROP+19));WORLD.add(tgtG);
}
/* lajur asap terbakar (sprite naik berulang) + api di pangkal */
function tgtCol(x,z,k){if(!tgtG)return;const U=tgtG.userData;if(U.cols.length>=16)return;const col={x,z,k,sp:[],fire:null,t:0};
  for(let i=0;i<7;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:TSMK,color:i<2?0x2a2622:0x4a4642,transparent:true,opacity:0,depthWrite:false}));m.userData.ph=i/7;tgtG.add(m);col.sp.push(m);}
  col.fire=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xff7a2a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));col.fire.position.set(x,15,z);col.fire.scale.set(70*k,50*k,1);tgtG.add(col.fire);U.cols.push(col);}
/* badan kapal runcing dengan anjung dan cerobong (unit: panjang 1, lebar 1, tinggi 1) */
function tgtShip(){const v=[],c=[],T=(a,b,d,k)=>{v.push(...a,...b,...d);for(let i=0;i<3;i++)c.push(k,k,k);},Qd=(a,b,d,e,k)=>{T(a,b,d,k);T(a,d,e,k);},O=[[-.5,-.4],[-.46,-.5],[.3,-.5],[.5,0],[.3,.5],[-.46,.5],[-.5,.4]],h=.6;
  for(let i=0;i<O.length;i++){const a=O[i],b=O[(i+1)%O.length];Qd([b[0],0,b[1]],[a[0],0,a[1]],[a[0],h,a[1]],[b[0],h,b[1]],.62);T([0,h,0],[b[0],h,b[1]],[a[0],h,a[1]],1.05);}
  const bx=(x0,x1,w,y0,y1,k)=>{const A=[[x0,-w],[x1,-w],[x1,w],[x0,w]];for(let i=0;i<4;i++){const a=A[i],b=A[(i+1)%4];Qd([b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],k*.8);}Qd([x0,y1,-w],[x0,y1,w],[x1,y1,w],[x1,y1,-w],k);};
  bx(-.16,.02,.34,h,1.7,1.5);bx(-.13,-.07,.14,1.7,2.6,.45);bx(.12,.22,.26,h,.75,.55);bx(-.38,-.26,.26,h,.75,.55);bx(.255,.265,.03,h,2.6,.5);bx(-.225,-.215,.03,h,2.5,.5);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;}
function tgtPlane(){const v=[],c=[],bx=(x0,x1,y0,y1,z0,z1,k)=>{const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2).toNonIndexed();v.push(...g.attributes.position.array);for(let i=0;i<36;i++)c.push(k,k,k);};bx(-5.5,4.5,1.3,2.8,-.6,.6,1);bx(-.6,1.8,1.5,1.8,-6,6,.9);bx(-5.5,-4.3,2,2.2,-2,2,.9);bx(-5.6,-4.4,2.4,4.2,-.12,.12,.8);bx(-.6,1,2.8,3.4,-.45,.45,.5);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;}
/* lapangan terbang dari atas: rumput, landasan, jalan keliling, tempat kapal, kapal diparkir */
function tgtAir(g,L,P,S,R){if(JV)return jvAir(g,L,P,S,R);const c=TPX/2;g.fillStyle='#647a3e';g.beginPath();for(let a=0;a<=6.284;a+=.08){const r=TPX*.485*(.95+R()*.05);g.lineTo(c+Math.cos(a)*r*1.02,c+Math.sin(a)*r*.98);}g.fill();
  for(let k=0;k<26;k++){g.fillStyle=k%2?'rgba(120,136,76,.28)':'rgba(70,92,46,.28)';g.fillRect(P(-520),P(-420+k*34),S(1040),S(17));}
  for(let k=0;k<60;k++){g.fillStyle=R()<.5?'rgba(140,128,84,.35)':'rgba(84,104,54,.4)';g.beginPath();g.ellipse(c+(R()-.5)*TPX*.8,c+(R()-.5)*TPX*.8,8+R()*34,6+R()*18,R()*3,0,6.283);g.fill();}
  g.lineCap='round';for(const[k,w]of[['rgba(50,58,34,.7)',17],['#9d9a8c',12]]){g.strokeStyle=k;g.lineWidth=S(w);g.beginPath();g.ellipse(P(0),P(60),S(505),S(405),0,0,6.283);g.stroke();for(let i=0;i<20;i++){const a=i/20*6.283;g.beginPath();g.arc(P(Math.cos(a)*530),P(60+Math.sin(a)*430),S(w*1.3),0,6.283);g.fillStyle=k;g.fill();}
    g.beginPath();g.moveTo(P(-520),P(-390));g.lineTo(P(420),P(-390));g.stroke();g.beginPath();g.moveTo(P(-60),P(-390));g.lineTo(P(-60),P(-590));g.stroke();}
  g.lineCap='butt';for(const[x0,z0,x1,z1]of[[-470,170,470,-60],[-240,400,250,-270]]){for(const[k,w]of[['rgba(56,60,44,.8)',50],['#8d8a80',44]]){g.strokeStyle=k;g.lineWidth=S(w);g.beginPath();g.moveTo(P(x0),P(z0));g.lineTo(P(x1),P(z1));g.stroke();}g.strokeStyle='rgba(40,38,34,.35)';g.lineWidth=S(11);g.beginPath();g.moveTo(P(x0),P(z0));g.lineTo(P(x0+(x1-x0)*.3),P(z0+(z1-z0)*.3));g.stroke();g.strokeStyle='rgba(235,232,220,.75)';g.lineWidth=S(2);g.setLineDash([S(24),S(18)]);g.beginPath();g.moveTo(P(x0),P(z0));g.lineTo(P(x1),P(z1));g.stroke();g.setLineDash([]);}
  g.fillStyle='#a09c8d';g.fillRect(P(-345),P(-405),S(680),S(42));
  for(const[x,z,a]of L.planes||[]){for(const[o,k]of[[2.5,'rgba(14,16,8,.5)'],[0,'#3d4229']]){g.save();g.translate(P(x)+o,P(z)+o);g.rotate(a);g.fillStyle=k;g.fillRect(-S(6),-S(.9),S(12),S(1.8));g.fillRect(-S(1),-S(6.4),S(3),S(12.8));g.fillRect(-S(6.2),-S(2.2),S(1.6),S(4.4));g.restore();}}
  g.strokeStyle='#e4dfcc';g.lineWidth=S(2.5);g.beginPath();g.arc(P(120),P(200),S(18),0,6.283);g.stroke();}
/* satu hentaman bom: kilat, debu, kawah di tekstur, kadang lajur asap baru */
function tgtImpact(x,z,big){if(!tgtG)return;const U=tgtG.userData;
  const f=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xffe0a0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));f.position.set(x,20,z);f.scale.set(80,80,1);tgtG.add(f);
  const d=new THREE.Sprite(new THREE.SpriteMaterial({map:TSMK,color:U.type==='convoy'?0xe6eef0:0x8a7a62,transparent:true,opacity:.9,depthWrite:false}));d.position.set(x,30,z);d.scale.set(60,40,1);tgtG.add(d);
  const e={f,d,t:0,x,z,s:null};if(BC.on){e.s=[];for(let i=0;i<5;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:i===4?texSoft:TSMK,color:i===4?0xff8a30:i<2?0x3a322a:0x5a5248,blending:i===4?THREE.AdditiveBlending:THREE.NormalBlending,transparent:true,depthWrite:false,opacity:0}));m.userData.a=rnd(-1,1);m.userData.b=rnd(.7,1.25);tgtG.add(m);e.s.push(m);}}
  U.fx.push(e);
  const px=(x+TGS/2)/TGS*TPX,pz=(z+TGS/2)/TGS*TPX;if(U.type!=='convoy'&&px>0&&px<TPX&&pz>0&&pz<TPX){tgtCrater(U.ctx,px,pz,5+Math.random()*3,Math.random()<.3);U.dirty=true;}
  U.nImp=(U.nImp||0)+1;if(big||U.nImp%6===0)tgtCol(x,z,rnd(.7,1.2));}
/* bom kumpulan: dipanggil bila bom pertama kita mendarat */
function tgtGroupBombs(cx,cz){if(!tgtG)return;const U=tgtG.userData;if(U.grp)return;U.grp=true;
  const ships=[{x:0}].concat(wingmen.filter(w=>w.ok).map(w=>({x:w.base.x})));const spr=(100-bombPct)*5+40;
  const near=sqLive().filter(f=>f.fd<300);
  const ur=BS.res,ld=ur&&ur.lead,off=ur&&!ur.lead?Math.sqrt(-Math.log(clamp(BS.G,5,97)/98))*330*(Math.random()<.5?-1:1):0,aimX=ur?(ld?cx:off*.5):cx+rnd(-1,1)*(100-bombPct)*4,aimZ=ur?(ld?cz-SPEED*BSI[BS.tr][2]*((BAY.tot||8)-1)/2:off*.85):cz+rnd(-1,1)*(100-bombPct)*4;
  ships.forEach((s,si)=>{if(ur&&si===0)return;for(let k=0;k<8;k++){const tt=si*.25+k*.14+Math.random()*.1;U.imp.push({t:tt,x:aimX+s.x*.9+rnd(-spr,spr)*.3,z:aimZ-k*22+rnd(-spr,spr)*.4,big:k===3&&si===0});}});
  near.forEach((f,si)=>{for(let k=0;k<4;k++)U.imp.push({t:.6+si*.22+k*.28+Math.random()*.1,x:aimX+f.bx*.8+rnd(-spr,spr)*.35,z:aimZ+f.bz*.5-k*44+rnd(-spr,spr)*.4,big:false});});}
function targetStep(dt){
  if(!tgtG)return;const U=tgtG.userData;
  tgtG.position.z+=SPEED*dt;tgtG.position.y=ground.position.y+3;
  U.o=Math.min(1,U.o+dt*.4);const vis=U.o*(weather==='fog'?.5:weather==='over'?.85:1);
  for(const m of[U.pl,U.cp,U.md])m.material.color.copy(ground.material.color);U.pl.material.opacity=vis;U.cp.material.opacity=vis*.96;U.md.material.opacity=vis;{const nr=BS.on||BC.on;for(const m of U.near){m.visible=nr;m.material.opacity=vis*(m.userData.o||1);}}U.solid.forEach(m=>{m.material.opacity=vis;});
  const time=performance.now()/1000;let wx=(windV&&windV.x||0),wz=(windV&&windV.y||0);{const l=Math.hypot(wx,wz)||1;wx=wx/l*(l<.01?1:1);wz=wz/l;if(l<.01){wx=1;wz=0;}}
  // hentaman berjadual
  for(let i=U.imp.length-1;i>=0;i--){const m=U.imp[i];m.t-=dt;if(m.t<=0){tgtImpact(m.x,m.z,m.big);U.imp.splice(i,1);}}
  if(U.dirty){U.tx.needsUpdate=true;U.dirty=false;}
  for(let i=U.fx.length-1;i>=0;i--){const e=U.fx[i];e.t+=dt;e.f.material.opacity=Math.max(0,1-e.t*3);const s=40+e.t*45;e.d.scale.set(s,s*.7,1);e.d.position.y=30+e.t*12;e.d.material.opacity=Math.max(0,.7-e.t*.14);
    if(e.s){const g=1-Math.exp(-e.t*2.6);e.f.scale.set(170,170,1);e.s.forEach((m,q)=>{const b=m.userData.b,a=m.userData.a;if(q===4){m.position.set(e.x,16+e.t*14,e.z);m.scale.set(70*b,60*b,1);m.material.opacity=Math.max(0,1-e.t*.9);return;}
      m.position.set(e.x+a*(8+q*9)*g+e.t*3,(18+q*30)*b*g+e.t*5,e.z-a*(6+q*5)*g);const w=(34+q*9)*b*(.5+.5*g)+e.t*9;m.scale.set(w,w*1.15,1);m.material.opacity=clamp(e.t*12,0,1)*.85*Math.max(0,1-e.t/5);});}
    if(e.t>5){if(e.s)tgtG.remove(...e.s);tgtG.remove(e.f,e.d);U.fx.splice(i,1);}}
  for(const c of U.cols){c.t+=dt;c.sp.forEach(m=>{const p=(m.userData.ph+c.t*.045)%1;m.position.set(c.x+wx*p*p*520,40+p*900*c.k,c.z+wz*p*p*520);const s=(70+p*420)*c.k;m.scale.set(s,s*.85,1);m.material.opacity=Math.min(1,p*6)*(1-p)*.8*vis;});
    c.fire.material.opacity=(.55+.35*Math.sin(time*7+c.x))*vis;}
  if(U.smk)U.smk.forEach(m=>{m.material.opacity+=(m.userData.o*vis-m.material.opacity)*Math.min(1,dt*.5);m.position.x+=wx*2.4*dt;m.position.z+=wz*2.4*dt;});
  // bateri flak di tanah berkelip semasa bomb run
  if(rstate==='bomb'||(rstate==='out'&&flakRate>.8)){U.flT=(U.flT||0)-dt;if(U.flT<=0){U.flT=rnd(.04,.22)/Math.max(.5,flakRate);const f=U.fl.find(q=>q.t>.25);if(f){const a=Math.random()*6.283,r=rnd(1300,3200);f.m.position.set(Math.cos(a)*r,8,Math.sin(a)*r);f.t=0;}}}
  U.fl.forEach(f=>{f.t+=dt;f.m.material.opacity=f.t<.18?(1-f.t/.18)*vis:0;});
  // kru bola sebut apa yang dia nampak (sekali)
  if(!U.said&&rstate==='bomb'&&tgtG.position.z>-2600){U.said=1;
    if(U.smk)radio(pick(['Bombardier: They have smoke pots going. The target is half covered.','Jack: Smoke screen down there. They are hiding the target.']));
    else if(U.before)radio(pick(['Jack: The groups ahead already hit it. I can see fires down there.','Bombardier: Target is burning already. Smoke from the lead groups.']));}
  if(U.grp&&!U.said2&&!U.imp.length&&U.nImp>8){U.said2=1;setTimeout(()=>{if(state==='play')radio(pick(['Jack: Bombs walking right across it! She is burning!','Jack: I see hits. Big fires down there.','Jack: Most of them went wide. Some hits on the edge.'].slice(bombPct>=70?0:2,bombPct>=70?2:3)));},2500);}
  if(tgtG.position.z>4200||state==='end'||state==='menu'){tgtG.parent&&tgtG.parent.remove(tgtG);tgtG=null;}
}
