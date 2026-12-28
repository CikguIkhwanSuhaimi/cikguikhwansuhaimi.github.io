/* ---------- TEROPONG BOM ----------
   US: Norden siri M (stabilizer kotak di bawah, badan sight bulat di atas, dilihat dari kerusi bombardier). Jerman: Lotfe 7 (tiub menegak, kotak pengira di atas).
   Dibina di sini dan bukan dalam mesh dalaman supaya tepi bulat kekal halus dari dekat; versi ringkas lama dipotong keluar. */
const NRD={ok:false,g:null,k:{}};
/* pusat tapak stabilizer (m, bingkai kru), titik tangan kanan dan kiri */
const NRP=DE?[-.19,-.55,-7.50]:[-.01,-.505,-10.215],NRH=DE?[[-.110,-.235,-7.600],[-.230,-.210,-7.405]]:[[.235,-.352,-10.120],[-.120,-.232,-10.080]];
function nrText(L){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');L(g);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
const nrC=(r1,r2,h,X,Y,Z,c,ax,n)=>oC(r1,h,X,Y,Z,c,ax,r2,n||28);
/* batang antara dua titik */
function nrR(a,b,r,c,n){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),g=new THREE.CylinderGeometry(r,r,A.distanceTo(B),n||10);g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize())));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);return{g,c};}
/* tombol bergerigi */
function nrK(L,r,w,X,Y,Z,c,ax){L.push(nrC(r,r,w,X,Y,Z,c,ax,24));const n=18;for(let i=0;i<n;i++){const a=i/n*6.2832,u=Math.cos(a)*r,v=Math.sin(a)*r;L.push(ax==='x'?oB(w*.96,.0035,.0035,X,Y+u,Z+v,[c[0]*.72,c[1]*.72,c[2]*.72]):ax==='z'?oB(.0035,.0035,w*.96,X+u,Y+v,Z,[c[0]*.72,c[1]*.72,c[2]*.72]):oB(.0035,w*.96,.0035,X+u,Y,Z+v,[c[0]*.72,c[1]*.72,c[2]*.72]));}}
function nrTube(P,r,c){const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),26,r,8);return{g,c};}
function nrMerge(L){return byCol(mergeGeos(L.map(q=>q.g.index?{g:q.g.toNonIndexed(),c:q.c}:q)),.36);}
function nrUS(){const G=new THREE.Group(),B=[.335,.315,.268],D=[.225,.212,.182],K=[.045,.045,.042],A=[.60,.60,.57],W=[.66,.63,.52],Y=[.56,.40,.13],L=[],S=[];
  const sc=(x,y,z,ax)=>S.push(nrC(.0062,.0062,.005,x,y,z,[.33,.32,.29],ax||'z',10));
  /* tiang dan tapak */
  if(!NCH)L.push(nrC(.050,.050,.022,0,-.204,0,D,0),nrC(.036,.036,.20,0,-.104,0,B,0),nrC(.050,.040,.018,0,-.014,0,D,0));L.push(oB(.40,.010,.27,0,-.004,0,[.38,.36,.32]));
  /* stabilizer: kotak utama + kotak suis di kanan */
  L.push(oB(.268,.140,.235,-.052,.071,0,B),oB(.276,.010,.243,-.052,.144,0,D),oB(.112,.128,.205,.138,.065,-.006,B),oB(.118,.009,.212,.138,.133,-.006,D),oB(.196,.098,.006,-.050,.072,.1195,D),oB(.098,.062,.005,.137,.088,.0985,D));
  for(const x of[-.134,-.078,-.022,.034])sc(x,.112,.1235);for(const x of[-.134,.034])sc(x,.032,.1235);for(const x of[.095,.179])for(const y of[.064,.112])sc(x,y,.102);
  /* suis STAB dan P.D.I., soket kabel */
  for(const x of[.116,.158])S.push(nrC(.0085,.0085,.006,x,.086,.103,A,'z',16),nrR([x,.086,.104],[x,.093,.122],.0032,A),nrC(.0042,.0042,.004,x,.0935,.1235,A,'z',10));
  nrK(L,.021,.026,.140,.030,.110,K,'z');L.push(nrC(.015,.015,.018,.140,.030,.130,[.30,.30,.28],'z'));
  L.push(oB(.022,.085,.040,-.197,.078,.050,K),nrC(.013,.013,.014,-.197,.127,.050,A,0));
  /* plat bulat directional gyro, cakera loyang, spring dan lengan clutch */
  L.push(nrC(.114,.114,.016,-.076,.157,.004,B,0,44),nrC(.106,.106,.004,-.076,.167,.004,D,0,44));for(let i=0;i<8;i++){const a=i*.785+.3;S.push(nrC(.0048,.0048,.005,-.076+Math.cos(a)*.098,.1695,.004+Math.sin(a)*.098,[.33,.32,.29],0,8));}
  L.push(nrC(.046,.046,.007,-.052,.1735,.014,Y,0,36),nrC(.013,.013,.012,-.052,.182,.014,[.70,.54,.20],0,16),nrC(.006,.006,.010,-.052,.192,.014,A,0,10));
  L.push(oB(.090,.006,.024,-.128,.174,.052,D,-.5),nrC(.011,.011,.018,-.120,.184,.052,A,0,16),nrC(.032,.032,.020,.044,.153,.074,K,0,26),oB(.060,.007,.010,.044,.166,.074,[.09,.09,.085],.35));
  L.push(nrR([-.215,.194,.066],[-.118,.188,.066],.0042,A),nrC(.0075,.0075,.012,-.215,.194,.066,A,0,12),nrR([-.108,.192,.034],[.030,.200,.006],.0042,A));{const P=[];for(let i=0;i<=54;i++){const u=i/54,a=u*6.2832*9;P.push([-.002+u*.046,.186+Math.cos(a)*.0095,.044+Math.sin(a)*.0095]);}const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),180,.0017,5);L.push({g,c:A});}
  /* skala azimut dan leher sight */
  L.push(nrC(.070,.070,.008,.098,.142,-.006,D,0,40),nrC(.052,.058,.012,.098,.152,-.006,B,0,36),nrC(.052,.052,.007,.098,.163,-.006,K,0,36),nrC(.044,.044,.012,.098,.172,-.006,B,0,32));for(let i=0;i<30;i++){const a=.2+i*.093;S.push(oB(i%5?.007:.012,.001,.0016,.098+Math.cos(a)*(i%5?.0625:.060),.1465,-.006+Math.sin(a)*(i%5?.0625:.060),W,-a));}
  L.push(oB(.070,.050,.066,.074,.202,.010,B),oB(.058,.040,.004,.074,.202,.045,D),oB(.052,.062,.048,.134,.205,.012,B));for(const x of[.052,.096])for(const y of[.188,.216])sc(x,y,.048);nrK(L,.0155,.016,.134,.203,.044,A,'z');
  /* badan sight: gyro menegak (bulat besar, tingkap kaca) di kiri, teleskop di kanan */
  const R=.079,CY=.300;L.push({g:new THREE.SphereGeometry(R,34,22).scale(.62,1,1).translate(-.066,CY,-.004),c:B},nrC(R,R,.120,-.006,CY,-.004,B,'x',40),nrC(R+.003,R+.003,.010,.056,CY,-.004,D,'x',40),nrC(.066,.072,.036,.078,CY,-.004,B,'x',38),nrC(.079,.079,.007,.100,CY,-.004,D,'x',40),nrC(.076,.076,.006,.108,CY,-.004,[.27,.26,.23],'x',40),nrC(.079,.079,.006,.116,CY,-.004,D,'x',40));for(let i=0;i<8;i++){const a=i*.785;S.push(nrC(.005,.005,.006,.121,CY+Math.cos(a)*.070,-.004+Math.sin(a)*.070,[.33,.32,.29],'x',8));}
  L.push(nrC(.061,.061,.026,-.040,CY+.012,.074,B,'z',40),oT(.055,.0075,-.040,CY+.012,.088,D,'z'));for(let i=0;i<6;i++){const a=i*1.047+.3;S.push(nrC(.004,.004,.005,-.040+Math.cos(a)*.0555,CY+.012+Math.sin(a)*.0555,.0955,[.36,.35,.32],'z',8));}
  /* bahagian dalam gyro di belakang kaca: gelang gimbal dan dua buih aras */
  L.push(nrC(.047,.047,.002,-.040,CY+.012,.0885,[.075,.080,.072],'z',36),oT(.034,.0035,-.040,CY+.012,.0905,[.46,.40,.25],'z'),nrR([-.062,CY+.024,.0915],[-.018,CY+.024,.0915],.0034,[.62,.72,.30],10),nrR([-.040,CY-.018,.0915],[-.040,CY+.014,.0915],.0034,[.62,.72,.30],10));
  /* tombol aras (perak) di kiri */
  L.push(nrR([-.108,CY+.020,.010],[-.135,CY+.020,.012],.009,D));nrK(L,.0165,.024,-.146,CY+.020,.012,A,'x');L.push(nrR([-.074,CY-.050,.050],[-.080,CY-.054,.074],.010,D));nrK(L,.0165,.022,-.081,CY-.055,.084,A,'z');
  /* kepala teleskop: kotak pemacu cermin di kanan, kanta mata getah di atas */
  L.push(oB(.066,.118,.092,.156,CY-.008,-.004,B),oB(.072,.010,.098,.156,CY+.054,-.004,D),oB(.052,.074,.004,.156,CY-.016,.043,D));for(const x of[.135,.177])for(const y of[CY-.048,CY+.016])sc(x,y,.0465);L.push(nrC(.014,.014,.010,.156,CY-.030,.050,K,'z',6));
  L.push(nrC(.030,.034,.030,.044,CY+.084,.006,B,0,30),nrC(.031,.031,.008,.044,CY+.102,.008,K,0,30),nrC(.036,.026,.030,.044,CY+.120,.012,[.030,.030,.030],0,30),nrC(.019,.019,.002,.044,CY+.1355,.013,[.10,.13,.17],0,24));L.push(nrC(.036,.036,.008,.150,CY+.063,-.004,K,0,30),nrC(.024,.024,.010,.150,CY+.072,-.004,[.26,.25,.22],0,24));for(let i=0;i<16;i++){const a=i*.3927;S.push(oB(.007,.001,.0015,.150+Math.cos(a)*.0305,CY+.0675,-.004+Math.sin(a)*.0305,W,-a));}
  /* dram sudut (gading) dan tombol kadar */
  L.push(nrC(.041,.041,.030,.206,CY-.006,-.004,W,'x',34),nrC(.043,.043,.004,.190,CY-.006,-.004,D,'x',34),nrC(.012,.012,.012,.226,CY-.006,-.004,A,'x',18));for(let i=0;i<24;i++){const a=i*.2618;S.push(oB(i%4?.010:.020,.0012,.0012,.206-(i%4?.008:.003),CY-.006+Math.cos(a)*.0413,-.004+Math.sin(a)*.0413,[.10,.10,.09],0,a));}
  /* tombol berkembar turn/drift pada aci panjang, rangka U dan kabel */
  L.push(nrR([.100,.158,.090],[.228,.158,.090],.0052,A),oB(.070,.006,.026,.166,.176,.084,A),oB(.006,.034,.026,.134,.160,.084,A),oB(.006,.034,.026,.198,.160,.084,A),oB(.030,.040,.020,.166,.190,.062,D));nrK(L,.0265,.013,.232,.158,.090,A,'x');nrK(L,.0200,.013,.250,.158,.090,[.68,.68,.65],'x');
  L.push(nrTube([[.166,.140,.086],[.170,.100,.104],[.205,.040,.120],[.200,-.002,.140],[.160,.012,.146],[.140,.030,.138]],.0052,K));
  const m=new THREE.Mesh(nrMerge(L.concat(S)),new THREE.MeshPhongMaterial({vertexColors:true,specular:0x3a3832,shininess:26,side:THREE.DoubleSide}));G.add(m);
  /* kaca gyro */
  const gl=new THREE.Mesh(new THREE.CircleGeometry(.048,34),new THREE.MeshPhongMaterial({color:0x9fb0b4,transparent:true,opacity:.24,specular:0xffffff,shininess:120,depthWrite:false}));gl.position.set(-.040,CY+.012,.0945);G.add(gl);
  /* plat nama dan tulisan suis */
  const t=nrText(g=>{const P=(x,y,w,h,T)=>{g.fillStyle='#14130f';g.fillRect(x,y,w,h);g.strokeStyle='#b9b29a';g.lineWidth=3;g.strokeRect(x+4,y+4,w-8,h-8);g.fillStyle='#cfc8b0';g.textAlign='center';T.forEach(([s,z],i)=>{g.font='bold '+z+'px Arial';g.fillText(s,x+w/2,y+h*(i+1)/(T.length+.55)+z*.18);});};P(4,4,250,92,[['CAUTION',22],['CAGE GYRO BEFORE',15],['TURNING OFF STAB.',15]]);P(4,104,250,148,[['STABILIZER',25],['TYPE M-9',20],['24 VOLTS D.C.',16],['U.S. ARMY AIR FORCES',15]]);g.fillStyle='#d8d2bd';g.font='bold 34px Arial';g.fillText('ON',322,60);g.fillText('ON',446,60);g.fillText('STAB',322,200);g.fillText('P.D.I.',446,200);}),tm=new THREE.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const pl=(w,h,x,y,z,u0,v0,u1,v1)=>{const g=new THREE.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)?u1:u0,u.getY(i)?v1:v0);const q=new THREE.Mesh(g,tm);q.position.set(x,y,z);G.add(q);};
  pl(.068,.026,-.050,.093,.1238,0,.62,.505,1);pl(.068,.040,-.050,.052,.1238,0,0,.505,.605);pl(.084,.056,.137,.0885,.1014,.505,.12,1,.95);
  return G;}
function nrDE(){const G=new THREE.Group(),B=[.27,.275,.265],D=[.17,.175,.17],K=[.028,.028,.028],A=[.52,.53,.52],W=[.66,.66,.60],L=[],S=[];const sc=(x,y,z,ax)=>S.push(nrC(.0055,.0055,.005,x,y,z,A,ax||'z',8));
  /* tiub optik menegak menembusi lantai, bebibir pelekap */
  L.push(nrC(.074,.074,.012,0,.086,0,D,0,40),nrC(.056,.056,.235,0,.130,0,B,0,36),nrC(.062,.062,.014,0,.060,0,D,0,36),nrC(.062,.062,.014,0,.225,0,D,0,36));for(let i=0;i<8;i++){const a=i*.785;S.push(nrC(.0065,.0065,.008,Math.cos(a)*.066,.094,Math.sin(a)*.066,A,0,6));}
  /* kotak pengira dan gyro */
  L.push(oB(.150,.118,.170,0,.300,-.004,B),oB(.158,.009,.178,0,.362,-.004,D),oB(.158,.009,.178,0,.240,-.004,D),nrC(.046,.046,.130,-.004,.400,-.040,B,'x',34),nrC(.049,.049,.008,-.066,.400,-.040,D,'x',34),nrC(.049,.049,.008,.058,.400,-.040,D,'x',34));for(const x of[-.062,.062])for(const y of[.256,.346])sc(x,y,.083);
  /* kanta mata condong ke belakang */
  L.push(nrR([.0,.360,.034],[.0,.440,.076],.024,B,26),nrR([.0,.436,.074],[.0,.456,.0845],.031,K,28),nrR([.0,.455,.084],[.0,.4575,.0852],.021,[.10,.12,.17],22));
  /* dail ketinggian dan laju di muka */
  for(const[x,y,r]of[[-.036,.300,.026],[.030,.312,.021]]){L.push(nrC(r,r,.006,x,y,.084,W,'z',28),oT(r,.0034,x,y,.088,K,'z'));for(let i=0;i<12;i++){const a=i*.5236;S.push(oB(.0014,.0055,.001,x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78,.0876,K,0,0,a-1.5708));}S.push(oB(.0022,r*.72,.0014,x+r*.15,y+r*.26,.0886,[.55,.08,.05],0,0,-.5));}
  /* tombol: kanan (sudut), kiri (hanyut) */
  L.push(nrR([.075,.300,0],[.104,.300,0],.010,D));nrK(L,.028,.018,.112,.300,0,K,'x');nrK(L,.017,.014,.128,.300,0,A,'x');L.push(nrR([-.075,.325,.012],[-.092,.325,.012],.009,D));nrK(L,.023,.018,-.100,.325,.012,K,'x');nrK(L,.011,.012,.030,.268,.090,K,'z');nrK(L,.011,.012,-.036,.258,.090,K,'z');
  L.push(nrTube([[-.060,.262,-.060],[-.082,.235,-.050],[-.080,.190,-.020],[-.052,.160,-.010]],.0060,K));
  G.add(new THREE.Mesh(nrMerge(L.concat(S)),new THREE.MeshPhongMaterial({vertexColors:true,specular:0x303234,shininess:22,side:THREE.DoubleSide})));
  const t=nrText(g=>{g.fillStyle='#14140f';g.fillRect(0,0,512,256);g.strokeStyle='#c9c6b4';g.lineWidth=6;g.strokeRect(8,8,496,240);g.fillStyle='#d6d3c2';g.textAlign='center';g.font='bold 62px Arial';g.fillText('Lotfe 7 C',256,92);g.font='bold 34px Arial';g.fillText('Carl Zeiss Jena',256,150);g.fillText('24 V',256,208);}),q=new THREE.Mesh(new THREE.PlaneGeometry(.050,.025),new THREE.MeshLambertMaterial({map:t}));q.position.set(0,.246+.012,.0822);G.add(q);
  return G;}
function nrStep(dt){if(!INT.g||!KRON.v||!ACT.length)return;if(!NRD.ok){NRD.ok=true;const o=[0,0,0];potong(DE?[[[-.235,-.03,-.76,-.12,-7.73,-7.42],o]]:[[[-.17,.17,-.73,-.10,-10.40,-9.95],o]],DE?[-7.78,-7.40]:[-10.45,-9.90]);
    const g=NRD.g=DE?nrDE():nrUS();g.position.set(...NRP);if(DE)g.rotation.y=.9;   /* Karl meniarap di sebelah kanan: muka dail dan kanta mata menghadap dia */NRD.root=new THREE.Group();NRD.root.add(g);if(NCH){/* hidung dengan senapang tangan: teropong meluncur ke depan di atas lengan teleskop supaya kaki penembak ada tempat */const c=[.225,.212,.182],q=new THREE.Mesh(nrMerge([nrC(.055,.055,.022,0,-.709,-10.42,c,0),nrC(.034,.034,.19,0,-.61,-10.42,[.335,.315,.268],0),oB(.075,.018,.075,0,-.522,-10.42,c)]),new THREE.MeshPhongMaterial({vertexColors:true,specular:0x3a3832,shininess:26}));NRD.root.add(q);NRD.arm=new THREE.Mesh(new THREE.BoxGeometry(.044,.016,1).translate(0,-.519,.5),new THREE.MeshPhongMaterial({color:0x55524a,shininess:40}));NRD.arm.position.z=-10.42;NRD.root.add(NRD.arm);NRD.sl=0;}NRD.ms=[];g.traverse(m=>{if(m.isMesh){m.userData.c0=m.material.color.clone();NRD.ms.push(m);}});ACT[0].W.add(NRD.root);}
  const im=P.m.userData.intM;NRD.root.visible=!!(im&&im.visible);if(NRD.root.visible){const c=INT.m[0].color;for(const m of NRD.ms)m.material.color.copy(m.userData.c0).multiply(c);}
  if(NCH){const R=hdBrain(5),on=REAL.on&&cur===5||R&&(R.gun||R.st&&R.st.po==='kneel'&&R.w>.02)?1:0;NRD.sl+=clamp(on-NRD.sl,-dt*1.3,dt*1.9);const u=NRD.sl*NRD.sl*(3-2*NRD.sl),z=NRP[2]-.285*u;NRD.g.position.z=z;NRD.arm.scale.z=z+.06+10.42;}
  for(const m of B17S){if(m===bomber)continue;const o=m.userData.intM;if(o&&o.visible&&!m.userData.nrd){const c=m.userData.nrd=NRD.root.clone();c.visible=true;c.scale.z=1/BZ;o.add(c);}}}
