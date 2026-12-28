/* ---------- pangkalan USAAF Class A (gaya Thurleigh): landasan A, perimeter, hardstand, T2, menara, Nissen, kampung ---------- */
const AFX={crew:[],arms:[],veh:[],flares:[],sock:null,park:null,gear:null,slots:[],puddles:[],rwMat:null,emerg:false};
/* rumah bata lumpur: dinding kapur luntur, pintu kayu, tingkap kecil */
function dsWall(cv){const w=k=>new THREE.MeshLambertMaterial({map:cv(256,128,(g,W,H)=>{g.fillStyle='#d8c5a0';g.fillRect(0,0,W,H);for(let i=0;i<420;i++){g.fillStyle=i%2?'rgba(150,122,80,.10)':'rgba(240,226,196,.14)';g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,2+Math.random()*12,1+Math.random()*7,0,0,6.3);g.fill();}const q=g.createLinearGradient(0,H*.7,0,H);q.addColorStop(0,'rgba(140,108,66,0)');q.addColorStop(1,'rgba(140,108,66,.55)');g.fillStyle=q;g.fillRect(0,0,W,H);
    const wn=x=>{g.fillStyle='#b89e72';g.fillRect(x-2,H*.34-2,26,28);g.fillStyle='#2c2419';g.fillRect(x,H*.34,22,24);g.fillStyle='#4f6f74';g.fillRect(x,H*.34,6,24);g.fillRect(x+16,H*.34,6,24);};if(k){g.fillStyle='#a88e62';g.fillRect(W*.44-3,H*.42-3,34,H);g.fillStyle='#4a3420';g.fillRect(W*.44,H*.42,28,H);g.fillStyle='rgba(0,0,0,.3)';for(let x=6;x<28;x+=7)g.fillRect(W*.44+x,H*.42,1,H);wn(W*.14);wn(W*.76);}else wn(W*.6);})}),a=w(1),b=w(0),p=new THREE.MeshLambertMaterial({color:0xb79d72});return[a,b,p,p,b,b];}
/* khemah piramid Angkatan Darat AS M-1934, 4.9 m sepetak, tepi digulung supaya angin masuk */
function dsTent(){const T=[],c=[.60,.53,.37],d=[.50,.44,.30],w=2.45,h=1.55,P=[[-w,-w],[w,-w],[w,w],[-w,w]],pos=[],col=[],tr=(a,b,e,k)=>{for(const v of[a,b,e]){pos.push(...v);col.push(...k);}};
  for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],k=c.map(v=>v*(.9+.1*(i%2))),A=[a[0],h,a[1]],B=[b[0],h,b[1]],C=[b[0]*.07,3.4,b[1]*.07],E=[a[0]*.07,3.4,a[1]*.07];tr(A,C,B,k);tr(A,E,C,k);
    if(i!==2){tr([a[0],0,a[1]],A,B,d);tr([a[0],0,a[1]],B,[b[0],0,b[1]],d);}else{const m=.32,x=a[0]*m,y=b[0]*m;for(const[p,q]of[[a[0],x],[y,b[0]]]){tr([p,0,w],[p,h,w],[q,h,w],d);tr([p,0,w],[q,h,w],[q,0,w],d);}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g;}
(function(){
  // buang binaan lama yang ringkas (hangar kotak, menara kotak, apron, 3 B-17 parkir) — kekalkan landasan, lampu, bar ambang
  airfield.children.slice().forEach(c=>{if(c.isSprite)return;const p=c.geometry&&c.geometry.parameters||{};if(c.geometry&&c.geometry.type==='PlaneGeometry'&&p.height===1800){AFX.rwMat=c.material;return;}
    if(c.geometry&&c.geometry.type==='PlaneGeometry'&&p.width===1.6)return;airfield.remove(c);});
  const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;};
  const pm=o=>Object.assign(o,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const VC=new THREE.MeshLambertMaterial({vertexColors:true});
  const hx=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];
  // konkrit landasan: papak, sambungan, kesan tayar, tompok minyak
  setTimeout(()=>{const lv=[.08,.09,.1,.12,.14,.16];airfield.traverse(o=>{if(o.isInstancedMesh)o.frustumCulled=false;
    if(o.isMesh&&o.material&&o.material.polygonOffset){let y=o.position.y;if(o.parent&&o.parent!==airfield)y=.12;let r=lv.findIndex(v=>Math.abs(v-y)<.006);if(r<0)r=o.geometry.type==='ShapeGeometry'?-1:o.material===concM?2:y<.02?4:3;   /* rumput dalaman sentiasa di bawah semua jalan */
      o.renderOrder=o.userData.ro!==undefined?o.userData.ro:1+r;o.material.depthWrite=false;o.material.polygonOffsetFactor=0;o.material.polygonOffsetUnits=-24;/* ofset ikut cerun (factor) menutup 10-20 cm bawah but, roda dan peti dari jauh: guna unit sahaja */o.material.needsUpdate=true;}});},0);
  if(AFX.rwMat){const t=cv(128,1024,(g,W,H)=>{if(TDW){g.fillStyle='#a48c62';g.fillRect(0,0,W,H);for(let i=0;i<2400;i++){g.fillStyle=i%2?'rgba(120,98,64,.16)':'rgba(206,182,138,.18)';g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,1+Math.random()*4,2+Math.random()*14,0,0,6.283);g.fill();}g.strokeStyle='rgba(74,60,40,.30)';g.lineWidth=5;[46,82].forEach(x=>{g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+4,H*.3,x-4,H*.6,x,H);g.stroke();});return;}g.fillStyle='#55575a';g.fillRect(0,0,W,H);
      for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){const v=80+(Math.random()*16|0);g.fillStyle=`rgb(${v},${v+1},${v+3})`;g.fillRect(x+1,y+1,30,30);}
      for(let i=0;i<70;i++){g.fillStyle=`rgba(20,20,20,${Math.random()*.2})`;g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,Math.random()*9+2,Math.random()*20+4,0,0,6.283);g.fill();}
      g.strokeStyle='rgba(15,15,15,.35)';g.lineWidth=5;[46,82].forEach(x=>{g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+4,H*.3,x-4,H*.6,x+2,H);g.stroke();});
      g.fillStyle='rgba(235,235,230,.85)';for(let y=10;y<H;y+=110)g.fillRect(62,y,4,55);g.fillRect(2,0,3,H);g.fillRect(W-5,0,3,H);});
    t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,14);AFX.rwMat.map=t;AFX.rwMat.needsUpdate=true;}
  const concM=new THREE.MeshBasicMaterial(pm({color:TDW?0xa08860:0x5d5f60})),tarM=new THREE.MeshBasicMaterial(pm({color:TDW?0x9c8660:0x505254}));
  const strip=(a,b,w,m,y)=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);const q=new THREE.Mesh(new THREE.PlaneGeometry(w,L).rotateX(-Math.PI/2),m);q.position.set((a[0]+b[0])/2,y,(a[1]+b[1])/2);q.rotation.y=Math.atan2(dx,dz);airfield.add(q);return q;};
  // dua landasan silang (A): 1280 m x 46 m
  const R2=[[-520,-450],[480,-1250]],R3=[[520,-300],[-380,-1210]];
  const usTag=a=>{for(let i=a;i<airfield.children.length;i++)airfield.children[i].userData.us=1;};let _u=airfield.children.length;
  [R2,R3].forEach(r=>{strip(r[0],r[1],46,concM,.1);});
  // perimeter track (gelang tertutup) + hardstand "frying pan"
  const PP=[[-60,70],[-420,-120],[-640,-520],[-560,-1160],[-160,-1900],[380,-1700],[650,-1150],[640,-360],[70,70]];
  const crv=new THREE.CatmullRomCurve3(PP.map(p=>new THREE.Vector3(p[0],0,p[1])),true,'catmullrom',.3);
  {const N=320,w=15,pos=[],idx=[];for(let i=0;i<=N;i++){const t=i/N,p=crv.getPointAt(t%1),d=crv.getTangentAt(t%1);const nx=-d.z,nz=d.x;pos.push(p.x+nx*w/2,0,p.z+nz*w/2,p.x-nx*w/2,0,p.z-nz*w/2);if(i<N){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial(pm({color:TDW?0x9a835c:0x535557,side:THREE.DoubleSide})));m.position.y=.08;airfield.add(m);}
  const padG=new THREE.CircleGeometry(21,96).rotateX(-Math.PI/2),padM=new THREE.MeshBasicMaterial(pm({map:cv(512,512,(g,W,H)=>{const c=TDW?[164,140,100]:JV?[122,116,98]:[88,90,91];for(let y=0;y<7;y++)for(let x=0;x<7;x++){const v=(Math.random()*12-6)|0;g.fillStyle=`rgb(${c[0]+v},${c[1]+v},${c[2]+v})`;g.fillRect(x*W/7,y*H/7,W/7+1,H/7+1);}for(let i=0;i<900;i++){g.fillStyle=i%2?'rgba(30,30,28,.07)':'rgba(200,196,180,.07)';g.beginPath();g.arc(Math.random()*W,Math.random()*H,1+Math.random()*5,0,6.283);g.fill();}g.strokeStyle='rgba(28,28,26,.42)';g.lineWidth=1.6;for(let i=1;i<(TDW?0:7);i++){g.beginPath();g.moveTo(i*W/7,0);g.lineTo(i*W/7,H);g.moveTo(0,i*H/7);g.lineTo(W,i*H/7);g.stroke();}/* minyak menitik di tengah tapak */for(let i=0;i<34;i++){g.fillStyle=`rgba(22,20,17,${.10+Math.random()*.16})`;g.beginPath();g.ellipse(W/2+(Math.random()-.5)*W*.42,H/2+(Math.random()-.5)*H*.42,3+Math.random()*13,2+Math.random()*9,Math.random()*3,0,6.283);g.fill();}})})),pads=new THREE.InstancedMesh(padG,padM,40),stubs=new THREE.InstancedMesh(new THREE.PlaneGeometry(10,1).rotateX(-Math.PI/2),tarM,40);
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),Vp=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
  let np=0;for(let i=0;i<46&&np<40;i++){const t=(i+.5)/46,p=crv.getPointAt(t),d=crv.getTangentAt(t);let nx=-d.z,nz=d.x;if(nx*p.x+nz*(p.z+800)<0){nx=-nx;nz=-nz;}
    if(p.x<-180&&p.z>-470&&p.z<0)continue;   /* kawasan teknikal */
    if(Math.abs(p.x)<70&&p.z>-40)continue;   /* ambang landasan */
    const off=44,cx=p.x+nx*off,cz=p.z+nz*off;M4.makeTranslation(cx,.09,cz);pads.setMatrixAt(np,M4);
    Q.setFromAxisAngle(UP,Math.atan2(nx,nz));S.set(1,1,off-14);M4.compose(Vp.set(p.x+nx*off*.5,.09,p.z+nz*off*.5),Q,S);stubs.setMatrixAt(np,M4);
    AFX.slots.push({x:cx,z:cz,ry:Math.atan2(-nx,-nz),u:t});np++;}
  /* hujung landasan bersambung dengan perimeter (tempat pusing dan garisan tunggu) */
  strip([0,84],[0,-4],46,concM,.1);
  // taxiway penghubung landasan - perimeter (tempat keluar landasan ~ z -686)
  [-1,1].forEach(S=>{let bx=S*640,bd=1e9;for(let i=0;i<480;i++){const p=crv.getPointAt(i/480);if(p.x*S>0){const d=Math.abs(p.z+686)+Math.abs(p.x*S-640)*.01;if(d<bd){bd=d;bx=p.x;}}}
    strip([S*22,-686],[bx,-686],16,concM,.095);});
  /* padang rumput di dalam perimeter: ladang tidak ditanam sampai ke tepi landasan */
  {const sh=new THREE.Shape(crv.getSpacedPoints(120).map(p=>new THREE.Vector2(p.x,-p.z))),gg=new THREE.ShapeGeometry(sh).rotateX(-Math.PI/2),pa=gg.attributes.position,uv=gg.attributes.uv;for(let i=0;i<pa.count;i++)uv.setXY(i,pa.getX(i)/90,pa.getZ(i)/90);
    const t=cv(TDW?512:256,TDW?512:256,(g,W,H)=>{if(TDW){dsPaint(g,W,57);return;}g.fillStyle='#5b7543';g.fillRect(0,0,W,H);for(let i=0;i<2600;i++){g.fillStyle=['rgba(70,92,50,.35)','rgba(112,128,72,.28)','rgba(84,100,58,.3)'][i%3];const x=Math.random()*W,y=Math.random()*H,r=1+Math.random()*4;for(const ox of[0,-W])for(const oy of[0,-H]){g.beginPath();g.arc(x+ox+4,y+oy+4,r,0,6.283);g.fill();}}});
    t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;AFX.grT=t;const m=new THREE.Mesh(gg,grSeason(new THREE.MeshBasicMaterial(pm({map:t}))));m.position.y=.04;airfield.add(m);}
  pads.count=np;stubs.count=np;airfield.add(pads,stubs);usTag(_u);AFX.crv=crv;
  // B-17 parkir (instanced) + gear digabung
  AFX.park=new THREE.InstancedMesh(B17GEO,B17MAT,48);AFX.park.count=0;airfield.add(AFX.park);
  {const gm=[];[-3.4,3.4].forEach(x=>{gm.push({g:new THREE.CylinderGeometry(.13,.13,1.9,8).translate(x,-1.45,-1),c:[.2,.2,.2]});gm.push({g:new THREE.CylinderGeometry(.9,.9,.55,14).rotateZ(Math.PI/2).translate(x,-2.5,-1),c:[.08,.08,.08]});});
    gm.push({g:new THREE.CylinderGeometry(.08,.08,2.6,6).translate(0,-1.9,11.3),c:[.2,.2,.2]},{g:new THREE.CylinderGeometry(.35,.35,.25,10).rotateZ(Math.PI/2).translate(0,-3.05,11.3),c:[.08,.08,.08]});
    AFX.gear=new THREE.InstancedMesh(mergeGeos(gm),VC,48);AFX.gear.count=0;airfield.add(AFX.gear);}
  // hangar T2 (73x36 m, bumbung gable rendah, pintu besar)
  const doorT=cv(256,128,(g,W,H)=>{g.fillStyle='#5f6352';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=32){g.fillStyle='#545847';g.fillRect(x,0,2,H);}for(let y=0;y<H;y+=6){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y,W,1);}g.fillStyle='#24261f';g.fillRect(W*.22,H*.18,W*.56,H*.82);});
  const wallM=new THREE.MeshLambertMaterial({color:0x666a58}),roofM=new THREE.MeshLambertMaterial({color:0x4f5345}),doorM=new THREE.MeshLambertMaterial({map:doorT});
  const T2=(x,z)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(36,12,73),wallM);b.position.y=6;g.add(b);
    const sh=new THREE.Shape();sh.moveTo(-18.6,0);sh.lineTo(0,3.6);sh.lineTo(18.6,0);sh.lineTo(-18.6,0);const rf=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:74,bevelEnabled:false}).translate(0,0,-37),roofM);rf.position.y=12;g.add(rf);
    [-1,1].forEach(s=>{const d=new THREE.Mesh(new THREE.PlaneGeometry(35,12),doorM);d.position.set(0,6,s*36.6);if(s<0)d.rotation.y=Math.PI;g.add(d);});
    for(let k=-3;k<=3;k++){const r=new THREE.Mesh(new THREE.BoxGeometry(.5,12.2,.5),roofM);r.position.set(18.1,6,k*10);g.add(r);const r2=r.clone();r2.position.x=-18.1;g.add(r2);}
    g.position.set(x,0,z);g.rotation.y=Math.PI/2;airfield.add(g);};
  _u=airfield.children.length;if(!TDW){T2(-300,-230);T2(-300,-400);}
  {const ap=new THREE.Mesh(new THREE.PlaneGeometry(90,300).rotateX(-Math.PI/2),concM);ap.position.set(-245,.09,-315);airfield.add(ap);strip([-200,-315],[-60,-330],18,concM,.09);}
  // menara kawalan dua tingkat (12779/41): render putih kelabu, balkoni, kaca, bilik atas, tiang meteo
  {const g=new THREE.Group(),rend=new THREE.MeshLambertMaterial({color:0xc9c6b8}),win=cv(256,64,(c,W,H)=>{c.fillStyle='#c9c6b8';c.fillRect(0,0,W,H);for(let i=0;i<8;i++){c.fillStyle='#2b3138';c.fillRect(8+i*31,12,24,40);c.fillStyle='#c9c6b8';c.fillRect(19+i*31,12,2,40);c.fillRect(8+i*31,30,24,2);}});
    const wm=new THREE.MeshLambertMaterial({map:win});
    const body=new THREE.Mesh(new THREE.BoxGeometry(14,7.4,10),[wm,wm,rend,rend,wm,wm]);body.position.y=3.7;g.add(body);
    const up=new THREE.Mesh(new THREE.BoxGeometry(14,3.4,10),[wm,wm,rend,rend,wm,wm]);up.position.y=9.1;g.add(up);
    const slab=new THREE.Mesh(new THREE.BoxGeometry(16,.3,12.4),rend);slab.position.y=7.45;g.add(slab);
    const rl=new THREE.MeshLambertMaterial({color:0x3a3a34});for(let k=0;k<=16;k++){const p=new THREE.Mesh(new THREE.BoxGeometry(.06,1,.06),rl);p.position.set(-8+k,8.1,6.2);g.add(p);}
    const rail=new THREE.Mesh(new THREE.BoxGeometry(16,.08,.08),rl);rail.position.set(0,8.6,6.2);g.add(rail);
    const vcr=new THREE.Mesh(new THREE.BoxGeometry(4,2.4,4),new THREE.MeshPhongMaterial({color:0x2c3a44,shininess:80}));vcr.position.set(2,12,0);g.add(vcr);
    const vr=new THREE.Mesh(new THREE.BoxGeometry(4.4,.3,4.4),rend);vr.position.set(2,13.3,0);g.add(vr);
    const mast=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,9,5),rl);mast.position.set(-5,15,-2);g.add(mast);
    [-1,1].forEach(s=>{const a=new THREE.Mesh(new THREE.BoxGeometry(1.6,.05,.05),rl);a.position.set(-5+s*.6,18.5-(s+1),-2);g.add(a);});
    // signals square hitam dengan tanda putih
    const sq=new THREE.Mesh(new THREE.PlaneGeometry(12,12).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial(pm({map:cv(64,64,(c,W,H)=>{c.fillStyle='#161616';c.fillRect(0,0,W,H);c.strokeStyle='#eee';c.lineWidth=3;c.strokeRect(3,3,W-6,H-6);c.fillStyle='#eee';c.fillRect(20,14,8,36);c.fillRect(20,42,26,8);})})));sq.position.set(0,.12,14);g.add(sq);
    g.position.set(-130,0,-480);g.rotation.y=Math.PI/2;airfield.add(g);}
  // karavan kawalan berkotak hitam-putih di ambang
  {const ck=cv(64,32,(c,W,H)=>{for(let y=0;y<4;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#111':'#eee';c.fillRect(x*8,y*8,8,8);}});
    const cm=new THREE.MeshLambertMaterial({map:ck});const c=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.4,5),cm);c.position.set(-34,1.6,-12);airfield.add(c);
    const dm=new THREE.Mesh(new THREE.BoxGeometry(1.4,1,1.4),new THREE.MeshPhongMaterial({color:0x334048,shininess:70}));dm.position.set(-34,3.3,-12);airfield.add(dm);
    [-1,1].forEach(s=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.2,10).rotateZ(Math.PI/2),new THREE.MeshLambertMaterial({color:0x111111}));w.position.set(-34+s*1.25,.35,-12);airfield.add(w);});}
  usTag(_u);
  // windsock
  {const g=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,7,6),new THREE.MeshLambertMaterial({color:0x444444}));pole.position.y=3.5;g.add(pole);
    const sk=new THREE.Group();sk.position.y=6.9;const st=cv(64,16,(c,W,H)=>{for(let i=0;i<5;i++){c.fillStyle=i%2?'#eee':'#e07a24';c.fillRect(i*13,0,13,H);}});
    const sm=new THREE.Mesh(new THREE.CylinderGeometry(.45,.22,3.2,10,1,true).rotateZ(Math.PI/2).translate(1.6,0,0),new THREE.MeshLambertMaterial({map:st,side:THREE.DoubleSide}));sk.add(sm);g.add(sk);
    g.position.set(-60,0,-330);airfield.add(g);AFX.sock=sk;}
  _u=airfield.children.length;
  // pondok Nissen (separuh silinder 11x5 m) berkelompok
  {const hut=new THREE.InstancedMesh(TDW?dsTent():new THREE.CylinderGeometry(2.8,2.8,11,10,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),new THREE.MeshLambertMaterial(TDW?{vertexColors:true,side:THREE.DoubleSide}:{color:0x4e5446}),70);let n=0;
    const site=(cx,cz,cols,rows,ry)=>{for(let r=0;r<rows;r++)for(let c2=0;c2<cols;c2++){if(n>=70)return;Q.setFromAxisAngle(UP,ry);S.set(1,1,1);M4.compose(Vp.set(cx+c2*9*Math.cos(ry)+r*18*Math.sin(ry),0,cz-c2*9*Math.sin(ry)+r*18*Math.cos(ry)),Q,S);hut.setMatrixAt(n++,M4);}};
    site(-470,-40,5,2,0);site(-440,-330,4,2,0);site(-240,-560,4,1,.4);site(820,-560,6,3,.2);site(860,-820,5,2,-.1);site(-800,-900,4,3,.3);site(300,120,4,2,1.2);
    hut.count=n;airfield.add(hut);}usTag(_u);
  // stor bom: tambak tanah + kotak bom
  {const m=new THREE.InstancedMesh(new THREE.SphereGeometry(6,10,6,0,6.283,0,Math.PI/2),new THREE.MeshLambertMaterial({color:TDW?0xa78c60:0x5a6a3a}),12);for(let i=0;i<12;i++){S.set(1.6,.5,1);Q.set(0,0,0,1);M4.compose(Vp.set(560+(i%4)*24,0,-1580-((i/4)|0)*22),Q,S);m.setMatrixAt(i,M4);}airfield.add(m);}
  // bangunan kampung (rumah bata + bumbung) dan gereja dengan menara
  {const hm=new THREE.InstancedMesh(new THREE.BoxGeometry(8,5,10).translate(0,2.5,0),TDW?dsWall(cv):new THREE.MeshLambertMaterial({color:JV?0x9a8560:0x8a6a52}),70),rm=new THREE.InstancedMesh((()=>{if(TDW)return mergeGeos([[0,-5,8.3,.3],[0,5,8.3,.3],[-4,0,.3,10.3],[4,0,.3,10.3]].map(q=>({g:new THREE.BoxGeometry(q[2],.9,q[3]).translate(q[0],5.2,q[1]),c:[1,1,1]})));const s=new THREE.Shape();s.moveTo(-4.6,0);s.lineTo(0,3.4);s.lineTo(4.6,0);s.lineTo(-4.6,0);return new THREE.ExtrudeGeometry(s,{depth:10.6,bevelEnabled:false}).translate(0,5,-5.3);})(),new THREE.MeshLambertMaterial({color:TDW?0xbfa67c:JV?0x7d6a42:0x4a3a34}),70);
    let n=0;const vil=(cx,cz,k)=>{for(let i=0;i<k&&n<70;i++){const a=i*2.4,r=18+i*4.2;Q.setFromAxisAngle(UP,a+Math.PI/2+rnd(-.2,.2));S.set(1,1,1);M4.compose(Vp.set(cx+Math.cos(a)*r,0,cz+Math.sin(a)*r),Q,S);hm.setMatrixAt(n,M4);rm.setMatrixAt(n,M4);n++;}
      if(JV||TDW)return;   /* kampung Jawa: rumah papan bumbung atap, tiada gereja batu */
      const cg=new THREE.Group(),st=new THREE.MeshLambertMaterial({color:0x8d8676});const tw=new THREE.Mesh(new THREE.BoxGeometry(6,18,6),st);tw.position.y=9;cg.add(tw);const sp=new THREE.Mesh(new THREE.ConeGeometry(3.4,13,4),new THREE.MeshLambertMaterial({color:0x5a5650}));sp.position.y=24.5;sp.rotation.y=Math.PI/4;cg.add(sp);
      const nave=new THREE.Mesh(new THREE.BoxGeometry(9,8,22),st);nave.position.set(0,4,14);cg.add(nave);cg.position.set(cx,0,cz);airfield.add(cg);};
    vil(1250,-2300,26);vil(-1500,-350,20);vil(-700,1400,16);hm.count=rm.count=n;AFX.vil={hm,rm};airfield.add(hm,rm);}
  // semak pagar dan pokok (ladang Inggeris)
  {const hd=new THREE.InstancedMesh(new THREE.BoxGeometry(1,3,1).translate(0,1.5,0),new THREE.MeshLambertMaterial({color:0x334a24}),900);let n=0;
    const inA=(x,z)=>x>-760&&x<760&&z>-2000&&z<200;
    for(let gx=-3000;gx<=3000;gx+=330)for(let gz=-4600;gz<=2200;gz+=300){const jx=gx+rnd(-30,30),jz=gz+rnd(-30,30);
      if(n<899&&Math.random()<.8&&!inA(jx+130,jz)){Q.set(0,0,0,1);S.set(rnd(180,260),rnd(.8,1.3),2.5);M4.compose(Vp.set(jx+130,0,jz),Q,S);hd.setMatrixAt(n++,M4);}
      if(n<899&&Math.random()<.8&&!inA(jx,jz+115)){Q.set(0,0,0,1);S.set(2.5,rnd(.8,1.3),rnd(160,230));M4.compose(Vp.set(jx,0,jz+115),Q,S);hd.setMatrixAt(n++,M4);}}
    hd.count=JV||TDW?0:n;if(!JV&&!TDW)airfield.add(hd);
    const tr=new THREE.InstancedMesh(treeGeo(),treeMat(),700),tk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.4,.5,4,5).translate(0,2,0),new THREE.MeshLambertMaterial({color:0x3a2c20}),700);let m=0,pn=0;const pd=pdMk(7.5),pm=JV||TDW?new THREE.InstancedMesh(jvPalm(),jvPalmMat(),700):null;if(JV)drHills(airfield);
    for(let i=0;i<700;i++){let x,z;if(i<220){const p=crv.getPointAt(Math.random()),a=Math.random()*6.283,r=rnd(120,260);x=p.x+Math.cos(a)*r;z=p.z+Math.sin(a)*r;if(inA(x,z))continue;}
      else{const c=(i/12)|0;const cx=Math.sin(c*12.9)*2600,cz=Math.cos(c*7.3)*3000-1200;x=cx+rnd(-60,60);z=cz+rnd(-60,60);if(inA(x,z))continue;}
      if(TDW&&(i<220?i%22:((i/12)|0)%5))continue;const s=rnd(.7,1.5);{let ok=pd(x,z,s);for(let q=0;q<10&&!ok;q++){x+=rnd(-11,11);z+=rnd(-11,11);ok=!inA(x,z)&&pd(x,z,s);}if(!ok)continue;}   /* tajuk pokok tidak bertindih */Q.setFromAxisAngle(UP,rnd(0,6.283));S.set(s,s*rnd(.8,1.2),s);M4.compose(Vp.set(x,0,z),Q,S);if(JV&&(i<220?i%4===1:i%24===5)){(AFX.rimba=AFX.rimba||[]).push(M4.clone().compose(Vp,Q,S.setScalar(.62+s*.18)));continue;}if(pm&&(TDW||i%5<3)){pm.setMatrixAt(pn++,M4);continue;}tr.setMatrixAt(m,M4);tk.setMatrixAt(m,M4);m++;}
    tr.count=tk.count=m;airfield.add(tr,tk);if(pm){pm.count=pn;airfield.add(pm);}}
  // kenderaan: trak minyak, jeep, traktor+treler bom (instanced, warna di vertex)
  {const om=DE?[.27,.285,.29]:[.29,.31,.22],dk=[.12,.12,.11],wt=[.85,.85,.8];
    const bowser=mergeGeos([{g:new THREE.BoxGeometry(2.4,2.2,2.2).translate(0,1.5,-3),c:om},{g:new THREE.CylinderGeometry(1.15,1.15,5.4,12).rotateX(Math.PI/2).translate(0,1.7,.8),c:om},
      ...[-1,1].flatMap(s=>[-3,1,2.6].map(z=>({g:new THREE.CylinderGeometry(.5,.5,.4,10).rotateZ(Math.PI/2).translate(s*1.15,.5,z),c:dk})))]);
    const jeep=mergeGeos([{g:new THREE.BoxGeometry(1.6,.8,3.3).translate(0,.8,0),c:om},{g:new THREE.BoxGeometry(1.5,.5,.06).translate(0,1.45,-.4),c:dk},
      ...[-1,1].flatMap(s=>[-1.1,1.1].map(z=>({g:new THREE.CylinderGeometry(.36,.36,.3,10).rotateZ(Math.PI/2).translate(s*.75,.36,z),c:dk})))]);
    const trailer=mergeGeos([{g:new THREE.BoxGeometry(1.4,1,2).translate(0,.9,-3),c:om},{g:new THREE.BoxGeometry(1.8,.2,4).translate(0,.6,1),c:dk},
      ...[0,1,2].map(k=>({g:new THREE.CylinderGeometry(.24,.24,1.6,10).rotateX(Math.PI/2).translate(-.5+k*.5,.95,1),c:[.42,.44,.34]}))]);
    const amb=mergeGeos([{g:new THREE.BoxGeometry(2.1,2.4,4.8).translate(0,1.6,0),c:om},{g:new THREE.BoxGeometry(1.2,1.2,.05).translate(0,2,2.43),c:wt},{g:new THREE.BoxGeometry(.05,1.2,1.2).translate(1.06,2,0),c:wt},{g:new THREE.BoxGeometry(.05,1.2,1.2).translate(-1.06,2,0),c:wt},
      ...[-1,1].flatMap(s=>[-1.6,1.6].map(z=>({g:new THREE.CylinderGeometry(.45,.45,.35,10).rotateZ(Math.PI/2).translate(s*1.05,.45,z),c:dk})))]);
    const crash=mergeGeos([{g:new THREE.BoxGeometry(2.5,2.6,7).translate(0,1.7,0),c:om},{g:new THREE.BoxGeometry(.3,.3,6).translate(.6,3.2,0),c:[.6,.6,.55]},{g:new THREE.CylinderGeometry(.9,.9,2.4,10).rotateZ(Math.PI/2).translate(0,2.2,2.2),c:[.5,.12,.1]},
      ...[-1,1].flatMap(s=>[-2.4,0,2.4].map(z=>({g:new THREE.CylinderGeometry(.55,.55,.45,10).rotateZ(Math.PI/2).translate(s*1.25,.55,z),c:dk})))]);
    const mk=(geo,n)=>{const m=new THREE.InstancedMesh(geo,VC,n);m.count=0;airfield.add(m);return m;};
    AFX.vb=mk(bowser,12);AFX.vj=mk(jeep,14);AFX.vt=mk(trailer,12);AFX.geo={jeep,bowser,trailer};bowser.rotateY(Math.PI);trailer.rotateY(Math.PI);   /* hadapan = +z, arah gerak rondaan */
    // ambulans dan trak bomba: objek bergerak (kejar kapal selepas mendarat bila rosak)
    AFX.amb=new THREE.Mesh(amb,VC);AFX.crash=new THREE.Mesh(crash,VC);AFX.amb.visible=AFX.crash.visible=false;airfield.add(AFX.amb,AFX.crash);
    // lampu suar merah atas ambulans
    AFX.beac=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xff3020,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));AFX.beac.scale.set(2.2,2.2,1);AFX.beac.position.set(0,3.1,0);AFX.amb.add(AFX.beac);}
  // groundcrew (badan+kepala digabung) + lengan melambai
  {const oc=DE?[.11,.11,.12]:[.32,.31,.24],lc=DE?[.09,.09,.1]:[.25,.24,.2];   /* DE: "schwarze Männer" berpakaian overall hitam */
    const fig=mergeGeos([{g:new THREE.CylinderGeometry(.24,.2,1.1,8).translate(0,1.2,0),c:oc},{g:new THREE.CylinderGeometry(.1,.1,.8,6).translate(-.1,.4,0),c:lc},{g:new THREE.CylinderGeometry(.1,.1,.8,6).translate(.1,.4,0),c:lc},
      {g:new THREE.SphereGeometry(.16,10,8).translate(0,1.95,0),c:[.72,.56,.42]},{g:new THREE.CylinderGeometry(.18,.18,.08,10).translate(0,2.08,0),c:DE?[.22,.24,.28]:[.3,.3,.22]}]);
    AFX.figG=fig;AFX.figs=new THREE.InstancedMesh(fig,VC,60);AFX.figs.count=0;airfield.add(AFX.figs);
    AFX.armM=new THREE.InstancedMesh(new THREE.CylinderGeometry(.07,.06,.7,6).translate(0,.35,0),new THREE.MeshLambertMaterial({color:0x524f3e}),20);AFX.armM.count=0;airfield.add(AFX.armM);}
  // lopak air (landasan basah)
  {const m=new THREE.MeshBasicMaterial(pm({color:0xb6c2ca,transparent:true,opacity:.28,depthWrite:false}));for(let i=0;i<22;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(1,14).rotateX(-Math.PI/2),m);p.scale.set(rnd(1.5,5),1,rnd(2,7));p.position.set(rnd(-19,19),.16,-rnd(60,1500));p.visible=false;p.userData.keep=1;airfield.add(p);AFX.puddles.push(p);}}
  AFX.amb.userData.keep=AFX.crash.userData.keep=1;
  if(DE)deAirfield(airfield,cv,pm,VC,mergeGeos);
  /* aktiviti: kenderaan beronda trek perimeter (jeep/Kübelwagen, trak minyak, traktor + treler bom), kru berjalan antara pesawat */
  {const mk=(g,n)=>{const m=new THREE.InstancedMesh(g,VC,n);m.count=0;m.frustumCulled=false;airfield.add(m);return m;};
   AFX.mvJ=mk(AFX.geo.jeep,4);AFX.mvB=mk(AFX.geo.bowser,2);AFX.mvT=mk(AFX.geo.trailer,4);AFX.mvF=mk(AFX.figG,18);AFX.mv=[];AFX.wk=[];}
  airfield.children.forEach(c=>{if(c.isGroup&&c!==AFX.sock.parent)mergeByMat(c);});mergeByMat(airfield);
})();
/* susun pangkalan setiap kali takeoff/landing (isi dinamik dari keadaan misi) */
function afSetup(mode){
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(1,1,1),V=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
  const sl=AFX.slots,seed=((camp&&camp.m)||0)*7+(mode==='land'?3:1);let r=seed;const R=()=>(r=(r*9301+49297)%233280)/233280;
  const lost=wingmen.filter(w=>!w.ok&&!w.abt).length;
  let nPark=mode==='take'?5:Math.max(4,15-lost-SQ.lost-SQ.strag-SQ.sea);
  const used=new Set(AFX.rsv?[...AFX.rsv]:[]);AFX.used=used;const pick=()=>{if(DE&&AFX.netSlots)for(const i of AFX.netSlots)if(!used.has(i)){used.add(i);return i;}for(let k=0;k<60;k++){const i=(R()*sl.length)|0;if(!used.has(i)){used.add(i);return i;}}return -1;};
  let n=0,nf=0,nb=0,nj=0,nt=0;AFX.fp=[];AFX.pk=[];AFX.crew.length=0;AFX.arms.length=0;
  const put=(x,z,ry)=>{Q.setFromAxisAngle(UP,ry);S.set(1,1,BZ);V.set(x,AGH(),z);
    if(GLB.on||HE.on){const qx=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),TAIL0),c=WPIV.clone(),c2=c.clone().applyQuaternion(qx);V.add(c.sub(c2).applyQuaternion(Q));Q.multiply(qx);}
    M4.compose(V,Q,S);AFX.park.setMatrixAt(n,M4);AFX.gear.setMatrixAt(n,M4);n++;};
  for(let k=0;k<nPark;k++){const i=pick();if(i<0)break;const s=sl[i];put(s.x,s.z,s.ry);
    // groundcrew dan kenderaan di sesetengah hardstand
    /* kedudukan dalam bingkai kapal: x kanan, -z ke hidung. setiap orang ada kerja: roda, enjin, papan catatan, peti */
    const ca=Math.cos(s.ry),sa=Math.sin(s.ry),at=(x,z)=>V.set(s.x+x*ca+z*sa,0,s.z-x*sa+z*ca),gx=DE?2.7:LB4?3.9:3.2,gz=WPIV.z,pr=dvProp(),ex=pr.x,wo=dvWheelX(gx),sd=k%2?1:-1,c=1+((R()*4)|0),pk={s,sd,ex,gx,gz,n:c};AFX.pk.push(pk);
    [[sd*(wo+.56),gz,-sd,0,'kneel'],[sd*ex,pr.z-.37,0,1,'reach'],[-sd*2.7,-13.2,sd*.5,1,'hip'],[sd*3.0,4.6,-sd,-.3,'stand']].slice(0,c).forEach(([x,z,fx,fz,p])=>{if(nf>=44)return;Q.setFromAxisAngle(UP,Math.atan2(fx,fz)+s.ry);M4.compose(at(x,z),Q,S.set(1,1,1));AFX.fp[nf]=p;AFX.figs.setMatrixAt(nf++,M4);});
    if(R()<.35&&nb<12){Q.setFromAxisAngle(UP,s.ry+Math.PI/2);M4.compose(at(-5.5,-17.2),Q,S.set(1,1,1));AFX.vb.setMatrixAt(nb++,M4);}
    if(R()<.4&&nj<14){Q.setFromAxisAngle(UP,s.ry+2.6);M4.compose(at(11.8,-13.2),Q,S.set(1,1,1));AFX.vj.setMatrixAt(nj++,M4);}
    if(mode==='take'&&R()<.3&&nt<12){Q.setFromAxisAngle(UP,s.ry);M4.compose(at(-9.5,8.5),Q,S.set(1,1,1));AFX.vt.setMatrixAt(nt++,M4);}}
  // kapal beratur di perimeter menunggu giliran (takeoff) atau baru mendarat taxi (landing)
  if(mode==='take'){if(R()<.5)put(-150,105,-.65);}   /* kawan kumpulan sendiri kini pelakon bergerak (cast.js); satu kapal skuadron lain kadang menunggu */
  else{put(-40,-1320,Math.PI*.8);put(130,-1780,Math.PI*.6);}
  AFX.park.count=n;AFX.gear.count=n;AFX.park.instanceMatrix.needsUpdate=AFX.gear.instanceMatrix.needsUpdate=true;
  // kenderaan di apron teknikal
  for(let k=0;k<4&&nj<14;k++){Q.setFromAxisAngle(UP,1.57);M4.compose(V.set(-250+k*7,0,-300-k*12),Q,S.set(1,1,1));AFX.vj.setMatrixAt(nj++,M4);}
  for(let k=0;k<3&&nt<12;k++){Q.setFromAxisAngle(UP,0);M4.compose(V.set(-230,0,-460-k*9),Q,S.set(1,1,1));AFX.vt.setMatrixAt(nt++,M4);}
  [AFX.vb,AFX.vj,AFX.vt].forEach((m,i)=>{m.count=[nb,nj,nt][i];m.instanceMatrix.needsUpdate=true;});
  // penonton tepi landasan berhampiran menara (melambai bila kapal lalu)
  const sx=mode==='take'?-48:-50,z0=mode==='take'?-300:-520;
  for(let k=0;k<12&&nf<60;k++){const x=sx-(k%4)*1.6-R()*1.5,z=z0-((k/4)|0)*2.2-R()*3;Q.setFromAxisAngle(UP,Math.PI/2+(R()-.5)*.6);M4.compose(V.set(x,0,z),Q,S.set(1,1,1));AFX.fp[nf]=k%2===0?'wave':['hip','point','fold'][(k>>1)%3];AFX.figs.setMatrixAt(nf++,M4);
    if(k%2===0)AFX.arms.push({x:x+.0,z,ph:R()*6,sp:3+R()*2});}
  AFX.figs.count=nf;AFX.figs.instanceMatrix.needsUpdate=true;AFX.armM.count=AFX.arms.length;
  // windsock ikut angin (hujung menghala ikut arah angin bertiup)
  {const w=windV||{x:0,y:0},a=Math.atan2(w.y||0,-(w.x||0)||-.001);AFX.sock.rotation.y=a;AFX.sockK=Math.min(1,Math.hypot(w.x||0,w.y||0)/.18);}
  // landasan basah
  const wet=weather==='fog'||weather==='over'||weather==='night';AFX.puddles.forEach(p=>p.visible=wet);if(AFX.rwMat)AFX.rwMat.color.setScalar(wet?.82:1);if(DE){if(AFX.rwMat)AFX.rwMat.color.setRGB(wet?.7:1,wet?.64:1,wet?.52:1);if(AFX.dirtMats)AFX.dirtMats.forEach(m=>m.color.setScalar(wet?.62:1));}
  /* aktiviti bergerak */
  AFX.mv=[{m:AFX.mvJ,i:0,u:R(),v:9},{m:AFX.mvJ,i:1,u:R(),v:-8},{m:AFX.mvJ,i:2,u:R(),v:7.5},{m:AFX.mvB,i:0,u:R(),v:5},
    ...(mode==='take'?[0,1,2,3].map(k=>({m:AFX.mvT,i:k,u:.31-k*.0035,v:4.2})):[])];AFX.mvJ.count=3;AFX.mvB.count=1;AFX.mvT.count=mode==='take'?4:0;
  AFX.wk=[];for(let k=0;k<18;k++){const a=sl[(R()*sl.length)|0],b=sl[(R()*sl.length)|0];if(!a||!b)continue;const o=k<9?{x:-260+R()*60,z:-300-R()*200}:a;const o2=DE?a:o;AFX.wk.push({x:o2.x+(R()-.5)*20,z:o2.z+(R()-.5)*20,tx:o2.x+(R()-.5)*18,tz:o2.z+(R()-.5)*18,sp:1.1+R()*.5,ph:R()*6,wait:R()*8});}
  AFX.mvF.count=AFX.wk.length;afBaseLook(mode);drDress(mode);
  AFX.emerg=false;AFX.amb.visible=AFX.crash.visible=false;AFX.flares.forEach(f=>f.s.parent&&f.s.parent.remove(f.s));AFX.flares.length=0;AFX.fired=false;
}
/* flare merah bila kapal rosak teruk semasa approach; ambulans + bomba kejar selepas touchdown */
function afDamaged(){return P.hull<55||P.e.some(v=>v<=0)||(P.fire&&P.fire.some(Boolean))||P.wl<45||P.wr<45||P.tail<45;}
function afFlare(){for(let k=0;k<2;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,color:0xff2a1a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));s.scale.set(5,5,1);s.position.set(-1.2,1.6,-6.5);scene.add(s);
  AFX.flares.push({s,v:new THREE.Vector3(rnd(-3,-1)-k*2,rnd(20,26),rnd(2,6)),t:0});}noiseBurst(.25,'bandpass',800,300,.35);}
const UP0=new THREE.Vector3(0,1,0);
/* semua kapal yang sedang bergerak di darat (kita dan kawan), untuk kenderaan dan kru beri laluan */
function afShips(){const L=[],put=(x,z,fx,fz,c)=>L.push({x,z,fx,fz,c});
  if(state==='takeoff')TQ.L.forEach(q=>{if((q.st==='taxi'&&q.s<q.T.L)||(!q.w&&tkPh==='taxi')){const p=tkPose(q);put(p.x,p.z,-Math.sin(p.psi),-Math.cos(p.psi),q.T);}});
  else if(state==='landing'){if(landPh==='taxi'&&LC.txMe){const p=taxiPose(LC.txMe,LCK-LC.tsMe);put(-airfield.position.x,-airfield.position.z,-Math.sin(p.psi),-Math.cos(p.psi),LC.txMe);}
    CAST.L.forEach(w=>{const c=w.cst;if(!c||!c.tx||!c.Ttd)return;const t=LCK-c.Ttd-67/6;if(t<0||t>c.tx.Ttot)return;const p=taxiPose(c.tx,t);put(p.x,p.z,-Math.sin(p.psi),-Math.cos(p.psi),c.tx);});}
  return L;}
/* tempat menepi yang paling jauh dari laluan taxi kapal itu (kiri/kanan jalan) */
function afYield(p,nx,nz,T){const c=T&&T.curve;if(!c)return DE?27:32;const P=T.pp||(T.pp=c.getSpacedPoints(120));
  let b=4,bd=-1;for(const l of[24,-24,32,-32,42,-42]){const x=p.x+nx*l,z=p.z+nz*l;let d=1e9;for(const q of P)d=Math.min(d,Math.hypot(q.x-x,q.z-z));for(const s of AFX.slots)if(Math.hypot(s.x-x,s.z-z)<26)d-=9;d=Math.min(d,DE?19:24)-Math.abs(l)*.03;if(d>bd){bd=d;b=l;}}return b;}
function afStep(dt,time){brdStep(dt);
  if(bomber.userData.wup)bomber.userData.wup.visible=!gearGroup.visible;
  if(!airfield.visible){if(AFX.tint&&AFX.tint!==0xffffff){AFX.tint=0xffffff;ground.material.color.setHex(0xffffff);}return;}
  // lambaian groundcrew
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),S=new THREE.Vector3(1,1,1);
  AFX.arms.forEach((a,i)=>{E.set(0,0,Math.PI*.82+Math.sin(time*a.sp+a.ph)*.45);Q.setFromEuler(E);M4.compose(V.set(a.x,1.65,a.z),Q,S);AFX.armM.setMatrixAt(i,M4);});AFX.armM.instanceMatrix.needsUpdate=true;
  /* kenderaan beronda: ikut lengkung perimeter, menghadap arah gerak */
  const SH=afShips();
  if(AFX.mv&&AFX.crv){const C=AFX.crv,L=C.getLength();for(const o of AFX.mv){if(o.ys){}else if(o.tu!==undefined){const du=(((o.tu-o.u)%1)+1)%1;if(o.hold>0){o.hold-=dt;if(o.hold<=0){o.tu=undefined;o.v=o.v0;if(o.q&&o.q.length)afServeGo(o,o.q.shift());}}else if(du<.0035||du>.995){o.hold=24;o.v0=o.v;}else o.u=(o.u+Math.max(Math.abs(o.v),20)*dt/L)%1;}else o.u=((o.u+o.v*dt/L)%1+1)%1;const p=C.getPointAt(o.u),d=C.getTangentAt(o.u);const sd=o.v<0?-1:1;
      /* beri laluan: bila kapal kita taxi dekat, kenderaan keluar ke rumput sehingga hujung sayap lepas */
      const nx=d.z*sd,nz=-d.x*sd;let tl=4;for(const s of SH)if(Math.hypot(p.x-s.x,p.z-s.z)<95){if(!o.ys)o.ys=afYield(p,nx,nz,s.c);tl=o.ys;break;}
      if(tl===4&&Math.abs((o.lat===undefined?4:o.lat)-4)<.1)o.ys=0;
      const l0=o.lat===undefined?4:o.lat,l1=o.lat=l0+clamp(tl-l0,-9*dt,9*dt),tn=clamp((l1-l0)/Math.max(dt,.001)/9,-1,1)*.9;
      Q.setFromAxisAngle(UP0,Math.atan2(d.x*sd+nx*tn,d.z*sd+nz*tn));M4.compose(V.set(p.x+nx*l1,0,p.z+nz*l1),Q,S);o.m.setMatrixAt(o.i,M4);}
    [AFX.mvJ,AFX.mvB,AFX.mvT].forEach(m=>m.instanceMatrix.needsUpdate=true);}
  /* kru berjalan: ke sasaran, berhenti sekejap (kerja), pilih tempat baru */
  if(AFX.wk){AFX.wk.forEach((w,i)=>{if(w.wait>0){w.wait-=dt;}else{const q=!w.cr&&w.wp&&w.wp.length?w.wp[0]:null,gx=q?q[0]:w.tx,gz=q?q[1]:w.tz,dx=gx-w.x,dz=gz-w.z,L=Math.hypot(dx,dz);w.tt=(w.tt||0)+dt;
      if(L<(q?2.2:1.2)||(!q&&w.tt>240)){if(q)w.wp.shift();else{w.wait=rnd(4,14);w.tt=0;wkNext(w);}}
      else{w.x+=dx/L*w.sp*dt;w.z+=dz/L*w.sp*dt;w.ry=Math.atan2(dx,dz);wkClear(w);}}
      /* kru menepi dari laluan kapal yang datang (roda dan kipas) */
      for(const s of SH){const dx=w.x-s.x,dz=w.z-s.z,al=dx*s.fx+dz*s.fz,la=dx*-s.fz+dz*s.fx;if(al>-14&&al<75&&Math.abs(la)<21){const g=(la<0?-1:1)*Math.min(21-Math.abs(la),3.6*dt);w.x+=-s.fz*g;w.z+=s.fx*g;}}
      const bob=w.wait>0?0:Math.abs(Math.sin(time*w.sp*5.5+w.ph))*.05;Q.setFromAxisAngle(UP0,w.ry||0);M4.compose(V.set(w.x,bob,w.z),Q,S);AFX.mvF.setMatrixAt(i,M4);});AFX.mvF.instanceMatrix.needsUpdate=true;}
  // windsock berkibar
  if(AFX.sock){const k=AFX.sockK||.4;AFX.sock.rotation.z=-(1-k)*1.2+Math.sin(time*2.3)*.06;AFX.sock.rotation.x=Math.sin(time*3.7)*.05*k;}
  drStep(dt,time);
  // flare
  for(let i=AFX.flares.length-1;i>=0;i--){const f=AFX.flares[i];f.t+=dt;f.v.y-=9.8*dt;f.s.position.addScaledVector(f.v,dt);if(!f.loc)f.s.position.z+=(state==='landing'?landV:0)*dt;f.s.material.opacity=Math.max(0,1-f.t/7);if(f.t>7){f.s.parent.remove(f.s);AFX.flares.splice(i,1);}}
  // ambulans dan bomba: dari menara ke tepi landasan, ikut kedudukan kapal (z tempatan = -airfield.z)
  if(AFX.emerg){const pz=-airfield.position.z,px=state==='landing'&&landPh==='taxi'?-airfield.position.x:0;[[AFX.crash,-26,8],[AFX.amb,-32,-4]].forEach(([m,lx,off])=>{const T=new THREE.Vector3(px+lx,0,pz+off+(state==='landing'&&landPh==='rollout'?25:0));const d=T.sub(m.position);d.y=0;const L=d.length();
    if(L>.5){const sp=Math.min(22,L*1.5)*dt;m.position.addScaledVector(d.normalize(),Math.min(L,sp));m.rotation.y=Math.atan2(d.x,d.z);}});
    if(AFX.beac)AFX.beac.material.opacity=.4+.6*Math.max(0,Math.sin(time*9));}
}
function afTouchdown(){if(!afDamaged())return;AFX.emerg=true;AFX.amb.visible=AFX.crash.visible=true;AFX.amb.position.set(-110,0,-470);AFX.crash.position.set(-100,0,-490);
  setTimeout(()=>{if(state==='landing')radio(pick(['Control: Meat wagon and crash truck on their way, Fortress 1.','Control: Fortress 1, emergency vehicles rolling. Stay with it.']));},1800);}

/* rupa pangkalan ikut lokasi: Thurleigh (konkrit), Poltava / Foggia (landasan plat keluli PSP), lapangan rumput Perancis (DE) */
function afBaseName(mode){if(!endless)return'home';const L=typeof endLeg==='number'?endLeg:0;if(mode==='land')return SHB[L%3];return L===0?'home':SHB[(L-1)%3];}
function afBaseLook(mode){if(DE||JV||TDW||!AFX.rwMat)return;const nm=afBaseName(mode),psp=/Poltava|Foggia/.test(nm);
  if(!AFX.rwC){AFX.rwC=AFX.rwMat.map;const c=document.createElement('canvas');c.width=128;c.height=1024;const g=c.getContext('2d');g.fillStyle='#4a4e4c';g.fillRect(0,0,128,1024);
    for(let y=0;y<1024;y+=12)for(let x=(y/12)%2?0:16;x<128;x+=32){g.fillStyle='#3a3d3b';g.fillRect(x,y,28,10);g.fillStyle='#262826';for(let k=0;k<3;k++){g.beginPath();g.ellipse(x+5+k*9,y+5,2.6,2.6,0,0,6.283);g.fill();}}
    for(let i=0;i<60;i++){g.fillStyle=`rgba(120,96,60,${Math.random()*.25})`;g.fillRect(Math.random()*128,Math.random()*1024,Math.random()*30,Math.random()*60);}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,14);AFX.rwP=t;}
  const want=psp?AFX.rwP:AFX.rwC;if(AFX.rwMat.map!==want){AFX.rwMat.map=want;AFX.rwMat.needsUpdate=true;}
  /* Foggia: debu tanah Itali, Poltava: rumput stepa, Thurleigh: hijau */
  if(AFX.tint===undefined)AFX.tint=0;const tc=/Foggia/.test(nm)?0xd9c79a:/Poltava/.test(nm)?0xc8c99a:0xffffff;if(AFX.tint!==tc){AFX.tint=tc;try{ground.material.color.setHex(tc);}catch(e){}}}

function afServeGo(o,tu){o.tu=tu;o.hold=0;}
function afServe(si){if(!AFX.mv||!AFX.crv||!AFX.slots[si])return;const s=AFX.slots[si],tu=(typeof txRing==='function')?txRing(s.x,s.z):0;const o=AFX.mv.find(q=>q.m===AFX.mvB);if(!o)return;if(o.tu!==undefined){(o.q=o.q||[]).push(tu);}else afServeGo(o,tu);}

/* kru darat berjalan: keluar dari hardstand, ikut tepi jalan, masuk ke hardstand jiran. Tak redah padang atau khemah. */
function wkRing(x,z){const R=AFX.rg&&AFX.rgC===AFX.crv?AFX.rg:(AFX.rgC=AFX.crv,AFX.rg=Array.from({length:480},(_,i)=>{const p=AFX.crv.getPointAt(i/480);return[p.x,p.z];}));let bi=0,bd=1e12;for(let i=0;i<480;i++){const d=(R[i][0]-x)**2+(R[i][1]-z)**2;if(d<bd){bd=d;bi=i;}}return bi;}
function wkNext(w){const near=AFX.slots.filter(s=>{const d=Math.hypot(s.x-w.x,s.z-w.z);return d<(DE?240:320);}),s=(near.length?near:AFX.slots)[(Math.random()*(near.length||AFX.slots.length))|0];
  for(let k=0;k<8;k++){w.tx=s.x+rnd(-13,13);w.tz=s.z+rnd(-13,13);if(!(AFX.obs||[]).some(o=>Math.hypot(o[0]-w.tx,o[1]-w.tz)<5))break;}
  w.wp=null;if(!AFX.crv||Math.hypot(w.tx-w.x,w.tz-w.z)<34)return;
  const a=wkRing(w.x,w.z),b=wkRing(w.tx,w.tz);let d=b-a;if(d>240)d-=480;if(d<-240)d+=480;const n=Math.abs(d),sg=d<0?-1:1,W=[];
  for(let k=0;k<=n;k+=2){const i=((a+sg*Math.min(k,n))%480+480)%480,p=AFX.rg[i],q=AFX.rg[(i+1)%480],h=Math.hypot(q[0]-p[0],q[1]-p[1])||1,sd=(((p[0]-w.x)*(q[1]-p[1])-(p[1]-w.z)*(q[0]-p[0]))>0?-1:1)*3.2;W.push([p[0]+(q[1]-p[1])/h*sd,p[1]-(q[0]-p[0])/h*sd]);}
  w.wp=W;}
function wkClear(w){for(const o of AFX.obs||[]){const dx=w.x-o[0],dz=w.z-o[1],d=Math.hypot(dx,dz);if(d<3.6&&d>.01){w.x=o[0]+dx/d*3.6;w.z=o[1]+dz/d*3.6;w.x-=dz/d*.03;w.z+=dx/d*.03;}}}
function afRescue(){if(!AFX.wk||!AFX.wk.length)return;const px=0,pz=-airfield.position.z;let n=0;const o=AFX.wk.map((w,i)=>[Math.hypot(w.x-px,w.z-pz),i]).sort((a,b)=>a[0]-b[0]);for(const [,i] of o){if(n>=6)break;const w=AFX.wk[i];w.cr=1;w.wait=0;const a=n*1.05+.4;w.tx=px+Math.cos(a)*16;w.tz=pz+Math.sin(a)*16;n++;}}
function afFoam(dt){if(!AFX.emerg||!AFX.crash||!(P.fire&&P.fire.some(Boolean)||LC.hyd))return;LC.fmT=(LC.fmT||0)+dt;if(LC.fmT>16)return;const c=AFX.crash.position,apz=airfield.position.z,wy=airfield.position.y+3.2,wz=c.z+apz;if(Math.random()<dt*45){const dx=-c.x,dz=-wz,L=Math.hypot(dx,dz)||1;spawnPart('smoke',c.x,wy,wz,dx/L*9+rnd(-1,1),rnd(1,4),dz/L*9+rnd(-1,1),1.4,4,1.2,0);}}
