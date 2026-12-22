/* ---------- sasaran di tanah: kompleks ikut jenis, bandar keliling, kerosakan kekal, asap, smoke screen, flak darat, bom kumpulan ---------- */
let tgtG=null;
const TGS=1200,TPX=1024;   /* kompleks 1200 m = 1024 px */
function tgtType(n){n=n||'';if(/U-boat|Coastal/i.test(n))return'pens';if(/Harbour|Shipyard/i.test(n))return'harbor';if(/oil/i.test(n))return'oil';if(/Rail/i.test(n))return'rail';if(/Berlin|Industrial Centre/i.test(n))return'city';return'factory';}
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
    for(let i=0;i<4;i++){const sx=-500+i*270;L.rects.push({x:sx,z:110,w:40,d:150,h:2,c:'#5c5a55',k:'slip'});L.ships.push({x:sx,z:150,l:110+R()*40,b:14});}
    for(let i=0;i<7;i++)L.ships.push({x:-520+R()*1000,z:260+R()*240,l:60+R()*90,b:9+R()*8,ry:R()*.6-.3});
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
  else{ /* city */
    for(let bx=-560;bx<560;bx+=80)for(let bz=-560;bz<560;bz+=70){if(R()<.15)continue;rect(bx+8,bz+8,60+R()*10,50+R()*10,12+R()*14,['#857a6b','#8e8676','#7a6f62'][(R()*3)|0],'block');}
    for(let i=0;i<14;i++)L.rails.push({x0:-600,z0:300+i*10,x1:600,z1:320+i*10});}
  return L;
}
function tgtDraw(g,L,type,dmg,R){
  const P=v=>(v+TGS/2)/TGS*TPX,S=v=>v/TGS*TPX;
  g.fillStyle=type==='city'?'#57524a':'#4f4b41';g.fillRect(0,0,TPX,TPX);
  for(let k=0;k<90;k++){g.fillStyle=`rgba(${90+R()*30|0},${86+R()*30|0},${70+R()*20|0},.5)`;g.fillRect(R()*TPX,R()*TPX,20+R()*60,12+R()*40);}
  g.strokeStyle='#33312c';g.lineWidth=5;for(let k=0;k<5;k++){g.beginPath();g.moveTo(0,90+k*200);g.lineTo(TPX,90+k*200+(R()-.5)*40);g.stroke();}
  for(const w of L.water){g.fillStyle='#2f3d47';g.fillRect(P(w.x),P(w.z),S(w.w),S(w.d));g.strokeStyle='#8f8d86';g.lineWidth=3;g.strokeRect(P(w.x),P(w.z),S(w.w),S(w.d));}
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
  g.globalCompositeOperation='destination-out';const B=TPX*.09;[[0,0,TPX,B,0,0,0,B],[0,TPX-B,TPX,B,0,TPX,0,TPX-B],[0,0,B,TPX,0,0,B,0],[TPX-B,0,B,TPX,TPX,0,TPX-B,0]].forEach(([x,y,w,h,a,b2,c2,d2])=>{const gr=g.createLinearGradient(a,b2,c2,d2);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x,y,w,h);});
  g.globalCompositeOperation='source-over';
}
function tgtCrater(g,x,y,r,burn){const gr=g.createRadialGradient(x,y,0,x,y,r*(burn?3.2:1.8));gr.addColorStop(0,'rgba(18,15,12,.95)');gr.addColorStop(.4,burn?'rgba(25,20,16,.7)':'rgba(70,60,48,.6)');gr.addColorStop(1,'rgba(30,25,20,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y,r*(burn?3.2:1.8),0,6.283);g.fill();g.fillStyle='rgba(120,110,95,.5)';g.beginPath();g.arc(x,y,r*.5,0,6.283);g.fill();}
function cityTex(type,R){
  const N=1024,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
  // 7.2 km (7 m/px): kawasan bandar padat di tengah, pinggir jarang, ladang di luar (pudar)
  const cx=N/2,cy=N/2,rad=N*.36;
  const base=g.createRadialGradient(cx,cy,0,cx,cy,rad*1.25);base.addColorStop(0,'rgba(104,98,88,1)');base.addColorStop(.6,'rgba(98,94,82,.95)');base.addColorStop(1,'rgba(90,92,74,0)');g.fillStyle=base;g.fillRect(0,0,N,N);
  // daerah dengan grid jalan bersudut berbeza
  for(let d=0;d<16;d++){const a=R()*6.283,r=Math.sqrt(R())*rad,x0=cx+Math.cos(a)*r,y0=cy+Math.sin(a)*r,ang=R()*1.6,sz=60+R()*70,den=1-r/rad;
    g.save();g.translate(x0,y0);g.rotate(ang);
    for(let bx=-sz;bx<sz;bx+=9+R()*4)for(let by=-sz;by<sz;by+=8+R()*4){if(R()>.25+.65*den||bx*bx+by*by>sz*sz)continue;const v=78+R()*40|0;g.fillStyle=`rgba(${v+14},${v+6},${v-4},.9)`;g.fillRect(bx,by,6+R()*2,5+R()*2);
      if(R()<.5){g.fillStyle='rgba(40,36,32,.5)';g.fillRect(bx+1.5,by+1.5,3,2);}}
    g.restore();}
  // taman dan padang
  for(let k=0;k<14;k++){g.fillStyle='rgba(70,88,56,.85)';g.beginPath();g.ellipse(cx+(R()-.5)*rad*1.6,cy+(R()-.5)*rad*1.6,6+R()*16,5+R()*12,R()*3,0,6.283);g.fill();}
  // jalan utama dan rel
  g.strokeStyle='rgba(72,70,64,.55)';g.lineWidth=2;for(let k=0;k<4;k++){const a=R()*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*30,cy+Math.sin(a)*30);g.quadraticCurveTo(cx+Math.cos(a+.3)*rad*.7,cy+Math.sin(a+.3)*rad*.7,cx+Math.cos(a+.15)*N*.55,cy+Math.sin(a+.15)*N*.55);g.stroke();}
  g.strokeStyle='rgba(40,38,36,.6)';g.lineWidth=1.3;for(let k=0;k<2;k++){const a=R()*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*N*.08,cy+Math.sin(a)*N*.08);g.lineTo(cx+Math.cos(a)*N*.55,cy+Math.sin(a)*N*.55);g.stroke();}
  if(type==='harbor'||type==='pens'){g.fillStyle='rgba(42,56,66,.97)';g.beginPath();g.moveTo(0,cy+N*.09);for(let x=0;x<=N;x+=32)g.lineTo(x,cy+N*.085+Math.sin(x*.02)*14+(x>cx-80&&x<cx+80?0:R()*10));g.lineTo(N,N);g.lineTo(0,N);g.fill();}
  else{g.strokeStyle='rgba(44,58,68,.95)';g.lineWidth=11;g.beginPath();g.moveTo(0,N*.28);g.bezierCurveTo(N*.3,N*.42,N*.62,N*.6,N,N*.57);g.stroke();
    g.strokeStyle='rgba(130,126,116,.9)';g.lineWidth=2.5;[[.3,.39],[.5,.5],[.7,.57]].forEach(([x,y])=>{g.beginPath();g.moveTo(N*x-4,N*y-10);g.lineTo(N*x+4,N*y+10);g.stroke();});}
  // pinggir pudar
  g.globalCompositeOperation='destination-out';const e=g.createRadialGradient(cx,cy,N*.34,cx,cy,N*.5);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=e;g.fillRect(0,0,N,N);g.globalCompositeOperation='source-over';
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;
}
const TSMK=softTex('rgba(255,255,255,1)','rgba(255,255,255,0)');
function placeTarget(){
  if(tgtG){tgtG.parent&&tgtG.parent.remove(tgtG);tgtG=null;}
  const ti=mis?mis.t:0,T=TGT[ti]||{n:''},type=tgtType(T.n),dmg=(camp&&camp.tg&&mis&&camp.tg[ti])||0;
  const R=srand(900+ti*37),c=document.createElement('canvas');c.width=c.height=TPX;const g=c.getContext('2d');
  const L=tgtLayout(type,R);tgtDraw(g,L,type,dmg,R);
  const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;
  const pm={transparent:true,opacity:0,depthWrite:false,polygonOffset:true};
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(TGS,TGS).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(Object.assign({map:tx,polygonOffsetFactor:-3,polygonOffsetUnits:-3},pm)));
  const cp=new THREE.Mesh(new THREE.PlaneGeometry(7200,7200).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(Object.assign({map:cityTex(type,srand(77+ti)),polygonOffsetFactor:-2,polygonOffsetUnits:-2},pm)));
  airFog(pl.material);airFog(cp.material);cp.renderOrder=-9;pl.renderOrder=-8;
  tgtG=new THREE.Group();tgtG.add(cp,pl);tgtG.userData={pl,cp,ctx:g,tx,type,cols:[],fx:[],fl:[],smk:null,imp:[],o:0,said:0};
  // binaan 3D (instanced): bangunan, tangki, menara penyejuk, cerobong, kapal; yang musnah tak dibina
  const dead=Math.min(.6,dmg/120),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Sv=new THREE.Vector3(),V=new THREE.Vector3();
  const live=L.rects.filter(r=>r.h>3&&R()>dead);
  const bm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(.5,.5,.5),new THREE.MeshLambertMaterial({color:0xffffff}),Math.max(1,live.length));
  const C3=new THREE.Color();live.forEach((r,i)=>{M4.compose(V.set(r.x,0,r.z),Q.set(0,0,0,1),Sv.set(r.w,r.h,r.d));bm.setMatrixAt(i,M4);C3.set(r.c).multiplyScalar(.5);bm.setColorAt(i,C3);});bm.count=live.length;
  const tk=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,16).translate(0,.5,0),new THREE.MeshLambertMaterial({color:0x8a8b84}),Math.max(1,L.tanks.length));
  L.tanks.forEach((t,i)=>{M4.compose(V.set(t.x,0,t.z),Q.set(0,0,0,1),Sv.set(t.r,R()>dead?t.h:1,t.r));tk.setMatrixAt(i,M4);});tk.count=L.tanks.length;
  const ctG=new THREE.LatheGeometry([[1,0],[.8,.5],[.62,1],[.66,1.35]].map(p=>new THREE.Vector2(p[0],p[1])),16);
  const ct=new THREE.InstancedMesh(ctG,new THREE.MeshLambertMaterial({color:0x85837a,side:THREE.DoubleSide}),Math.max(1,L.towers.length));
  L.towers.forEach((t,i)=>{M4.compose(V.set(t.x,0,t.z),Q.set(0,0,0,1),Sv.set(t.r,t.r*2.2,t.r));ct.setMatrixAt(i,M4);});ct.count=L.towers.length;
  const ch=new THREE.InstancedMesh(new THREE.CylinderGeometry(.6,1,1,8).translate(0,.5,0),new THREE.MeshLambertMaterial({color:0x2a2724}),Math.max(1,L.chim.length));
  L.chim.forEach((t,i)=>{M4.compose(V.set(t.x,0,t.z),Q.set(0,0,0,1),Sv.set(4,t.h,4));ch.setMatrixAt(i,M4);});ch.count=L.chim.length;
  const sh=L.ships.filter(s=>!s.wag),sp=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(0,.5,0),new THREE.MeshLambertMaterial({color:0x585b58}),Math.max(1,sh.length));
  sh.forEach((s,i)=>{Q.setFromAxisAngle(new THREE.Vector3(0,1,0),-(s.ry||0));M4.compose(V.set(s.x,0,s.z),Q,Sv.set(s.l,6,s.b));sp.setMatrixAt(i,M4);});sp.count=sh.length;
  [bm,tk,ct,ch,sp].forEach(m=>{m.frustumCulled=false;airFog(m.material);m.material.transparent=true;m.material.opacity=0;tgtG.add(m);});tgtG.userData.solid=[bm,tk,ct,ch,sp];
  // asap dari serangan lebih awal (kumpulan lain mendahului kita) dan dari kerosakan kempen
  const before=!(mis&&mis.slot==='lead'&&mis.pos==='lead')&&Math.random()<.75;
  const nPre=(before?2+((Math.random()*4)|0):0)+(dmg>30?1:0);for(let k=0;k<nPre;k++){const x=rnd(-450,450),z=rnd(-450,450);tgtCol(x,z,rnd(.6,1.1));tgtCrater(g,(x+TGS/2)/TGS*TPX,(z+TGS/2)/TGS*TPX,9,true);}
  tgtG.userData.before=before;
  // smoke screen Jerman (statistik, ikut jenis dan masa kempen); kurangkan ketepatan
  const sc={oil:.5,harbor:.45,pens:.35,city:.25,rail:.25,factory:.3}[type]||.3;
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
/* satu hentaman bom: kilat, debu, kawah di tekstur, kadang lajur asap baru */
function tgtImpact(x,z,big){if(!tgtG)return;const U=tgtG.userData;
  const f=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xffe0a0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));f.position.set(x,20,z);f.scale.set(80,80,1);tgtG.add(f);
  const d=new THREE.Sprite(new THREE.SpriteMaterial({map:TSMK,color:0x8a7a62,transparent:true,opacity:.9,depthWrite:false}));d.position.set(x,30,z);d.scale.set(60,40,1);tgtG.add(d);
  U.fx.push({f,d,t:0});
  const px=(x+TGS/2)/TGS*TPX,pz=(z+TGS/2)/TGS*TPX;if(px>0&&px<TPX&&pz>0&&pz<TPX){tgtCrater(U.ctx,px,pz,5+Math.random()*3,Math.random()<.3);U.dirty=true;}
  U.nImp=(U.nImp||0)+1;if(big||U.nImp%6===0)tgtCol(x,z,rnd(.7,1.2));}
/* bom kumpulan: dipanggil bila bom pertama kita mendarat */
function tgtGroupBombs(cx,cz){if(!tgtG)return;const U=tgtG.userData;if(U.grp)return;U.grp=true;
  const ships=[{x:0}].concat(wingmen.filter(w=>w.ok).map(w=>({x:w.base.x})));const spr=(100-bombPct)*5+40;
  const near=sqLive().filter(f=>f.fd<300);
  const aimX=cx+rnd(-1,1)*(100-bombPct)*4,aimZ=cz+rnd(-1,1)*(100-bombPct)*4;
  ships.forEach((s,si)=>{for(let k=0;k<8;k++){const tt=si*.25+k*.14+Math.random()*.1;U.imp.push({t:tt,x:aimX+s.x*.9+rnd(-spr,spr)*.3,z:aimZ-k*22+rnd(-spr,spr)*.4,big:k===3&&si===0});}});
  near.forEach((f,si)=>{for(let k=0;k<4;k++)U.imp.push({t:.6+si*.22+k*.28+Math.random()*.1,x:aimX+f.bx*.8+rnd(-spr,spr)*.35,z:aimZ+f.bz*.5-k*44+rnd(-spr,spr)*.4,big:false});});}
function targetStep(dt){
  if(!tgtG)return;const U=tgtG.userData;
  tgtG.position.z+=SPEED*dt;tgtG.position.y=ground.position.y+3;
  U.o=Math.min(1,U.o+dt*.4);const vis=U.o*(weather==='fog'?.5:weather==='over'?.85:1);
  U.pl.material.opacity=vis;U.cp.material.opacity=vis*.92;U.solid.forEach(m=>{m.material.opacity=vis;});
  const time=performance.now()/1000;let wx=(windV&&windV.x||0),wz=(windV&&windV.y||0);{const l=Math.hypot(wx,wz)||1;wx=wx/l*(l<.01?1:1);wz=wz/l;if(l<.01){wx=1;wz=0;}}
  // hentaman berjadual
  for(let i=U.imp.length-1;i>=0;i--){const m=U.imp[i];m.t-=dt;if(m.t<=0){tgtImpact(m.x,m.z,m.big);U.imp.splice(i,1);}}
  if(U.dirty){U.tx.needsUpdate=true;U.dirty=false;}
  for(let i=U.fx.length-1;i>=0;i--){const e=U.fx[i];e.t+=dt;e.f.material.opacity=Math.max(0,1-e.t*3);const s=40+e.t*45;e.d.scale.set(s,s*.7,1);e.d.position.y=30+e.t*12;e.d.material.opacity=Math.max(0,.7-e.t*.14);
    if(e.t>5){tgtG.remove(e.f,e.d);U.fx.splice(i,1);}}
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
