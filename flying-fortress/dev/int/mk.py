import json
L=json.load(open('/home/claude/jawa/land.json'))
S=r'''/* ---------- MALAYA & BORNEO 1942: B-17E 19th / 7th Bomb Group dari Jawa ----------
   Kempen USAAF kedua dengan simpanan sendiri (JV, ditetapkan semasa boot seperti fraksi). Sejarah: pangkalan Singosari (Malang), persinggahan Palembang dan Samarinda.
   Serangan yang direkodkan: Tarakan 11 Jan, Sungei Patani 15 Jan, Jolo 19 Jan, Balikpapan 25 Jan, Kuala Lumpur 28 Jan, Kuantan 29 Jan, Kendari 8 Feb. Tiada escort. Sasaran lain ditanda "not a recorded raid".
   Model: Zero FlightGear A6M2 (Syd Adams, Tatsuhiro Nishioka, GPL v2+); Ki-43-I oleh 42manako (Sketchfab, CC BY 4.0), penjana dev/int/ki43geo.py. */
const JVN=[97,-10.5,37.1];   /* asal peta (bujur, lintang) dan unit setiap darjah: 3 km seunit */
const JVLAND=__LAND__;
const JVB={sing:['SINGOSARI',112.65,-7.90],pal:['PALEMBANG',104.70,-2.90],sam:['SAMARINDA',116.60,-.60]};
const jvT=(n,b,lon,lat,fl,d,date,note,a,z)=>Object.assign(GLT(n,lon,lat,fl,d,date,note),{b,from:a,to:z});
const JVTGT=[
 jvT('Miri-Lutong Oil Refinery','sam',113.99,4.47,.5,1.0,'Dec 1941 - 1942','The Japanese landed at Miri on 16 December 1941. Only one B-17 managed to bomb them then. Today we go back. (Not a recorded raid.)',D43(1941,12,20)),
 jvT('Labuan Harbour','sam',115.24,5.28,.45,1.0,'Jan 1942','The Japanese came ashore here on 3 January. Transports are unloading in the bay. (Not a recorded raid.)',D43(1941,12,20)),
 jvT('Kuching Airfield','pal',110.34,1.49,.5,1.05,'Jan 1942','The capital of Sarawak, lost on 24 December. Navy fighters use the field. (Not a recorded raid.)',D43(1941,12,20)),
 jvT('Tarakan Invasion Convoy','sing',117.75,3.25,.7,1.2,'11 Jan 1942','The landing force off the oil island of Tarakan. Seven B-17s went out. Weather turned most of them back.',D43(1942,1,9),D43(1942,1,25)),
 jvT('Sungei Patani Airfield','pal',100.48,5.65,.7,1.35,'15 Jan 1942','Kedah, northern Malaya. The Japanese army flies from here against Singapore. We refuel at Palembang first.',D43(1942,1,10),D43(1942,2,13)),
 jvT('Jolo Harbour','sam',121.0,6.06,.7,1.3,'19 Jan 1942','Ships at anchor in the Sulu Sea, on a fighter base of the Tainan air group.',D43(1942,1,14),D43(1942,1,26)),
 jvT('Balikpapan Invasion Convoy','sing',117.0,-1.40,.9,1.55,'25 Jan 1942','Transports off the burning oil port. The Zeros of the Tainan air group are waiting above them.',D43(1942,1,22),D43(1942,2,6)),
 jvT('Kuala Lumpur Airfield','pal',101.70,3.11,.8,1.5,'28 Jan 1942','The city fell on 11 January. Its airfield now sends bombers to Singapore. Five B-17s went by way of Palembang.',D43(1942,1,20),D43(1942,2,13)),
 jvT('Kuantan Airfield','pal',103.21,3.78,.6,1.35,'29 Jan 1942','East coast of Malaya. Hits were claimed on the runways and the hangars.',D43(1942,1,20),D43(1942,2,13)),
 jvT('Kendari Airfield','sing',122.42,-4.08,.9,1.9,'8 Feb 1942','The best airfield in the Indies, and the home of the Zeros that hunt us. Nine B-17s set out for it on 8 February. Two were lost.',D43(1942,1,27)),
 jvT('Makassar Invasion Convoy','sing',119.30,-5.20,.8,1.45,'9 Feb 1942','The landing force off southern Celebes, on the last step before Java.',D43(1942,2,6),D43(1942,2,24)),
 jvT('Muntok Invasion Convoy','sing',105.05,-2.0,.7,1.45,'14 Feb 1942','Transports in the Bangka Strait, on their way up the river to Palembang.',D43(1942,2,12),D43(1942,2,25)),
 jvT('Bali Invasion Convoy','sing',115.40,-8.75,.8,1.5,'19 Feb 1942','Ships off Sanur beach. If they take the airfield on Bali, Java is within reach of every Zero they have.',D43(1942,2,17)),
 jvT('Java Sea Invasion Convoy','sing',111.6,-5.9,1.0,1.75,'28 Feb 1942','The invasion fleet for Java itself. There is nowhere left to fall back to.',D43(1942,2,24))];
/* lapangan Jepun: dibuka ikut tarikh sebenar jatuhnya tempat itu; ar=1 Tentera Darat (Ki-43), lain Tentera Laut (Zero) */
const jvA=(nm,lon,lat,s,from,ar)=>Object.assign(GLA(nm,lon,lat,s),{from,ar});
const JVAF=[jvA('Kota Bharu',102.29,6.17,2,0,1),jvA('Sungei Patani',100.50,5.60,2,0,1),jvA('Kuantan',103.20,3.77,1,D43(1942,1,4),1),jvA('Kuala Lumpur',101.70,3.11,2,D43(1942,1,14),1),
 jvA('Kuching',110.34,1.49,2,0),jvA('Miri',113.98,4.32,2,0),jvA('Ledo',109.6,1.05,2,D43(1942,1,29)),jvA('Jolo',121.0,6.05,2,0),jvA('Tarakan',117.6,3.33,2,D43(1942,1,16)),jvA('Balikpapan',116.9,-1.27,2,D43(1942,1,28)),
 jvA('Kendari',122.42,-4.08,3,D43(1942,1,26)),jvA('Makassar',119.55,-5.06,2,D43(1942,2,12)),jvA('Banjarmasin',114.76,-3.44,2,D43(1942,2,12)),jvA('Palembang',104.70,-2.90,3,D43(1942,2,17),1),jvA('Den Pasar',115.17,-8.75,3,D43(1942,2,20))];
const THJ={BASE:{x:GLX(JVB.sing[1]),y:GLY(JVB.sing[2])},LAND:JV?JVLAND.map(p=>p.map(a=>[GLX(a[0]),GLY(a[1])])):[],TGT:JVTGT,AFS:JVAF,COAST:[{nm:'WEST TRACK',x:0,y:0},{nm:'DIRECT',x:0,y:0},{nm:'EAST TRACK',x:0,y:0}],MW:983,MH:742,KMU:3,ESCB:0,ESCK:0,COR:20,ARA:50,ARB:9,nm:'Malaya and Borneo 1942'};
const jvDate=()=>camp&&camp.date&&camp.th==='mal'&&!endless?camp.date:D43(1942,1,28);
/* pangkalan berlepas dan tiga laluan bergantung pada sasaran: dipanggil dari buildRoute */
function jvRoute(t){const T=TGT[t],b=JVB[T.b]||JVB.sing,B=BASE={x:GLX(b[1]),y:GLY(b[2])},dx=T.x-B.x,dy=T.y-B.y,l=Math.hypot(dx,dy)||1,o=Math.min(62,l*.24),w=dy/l>=0?-1:1;
  /* sisi barat = x lebih kecil bagi laluan utara-selatan; bagi laluan timur-barat, utara dahulu */
  const px=-dy/l,py=dx/l,s=Math.abs(dy)>Math.abs(dx)*.6?(px<0?1:-1):(py>0?1:-1),ns=Math.abs(dy)>Math.abs(dx)*.6;
  [1,0,-1].forEach((k,i)=>{const C=COAST[i];C.x=B.x+dx*.52+px*s*o*k;C.y=B.y+dy*.52+py*s*o*k;C.nm=['WEST TRACK','DIRECT','EAST TRACK'][i];if(!ns)C.nm=['NORTH TRACK','DIRECT','SOUTH TRACK'][i];});}
const jvBase=()=>{let n='SINGOSARI',d=1e9;for(const k in JVB){const q=Math.hypot(GLX(JVB[k][1])-BASE.x,GLY(JVB[k][2])-BASE.y);if(q<d){d=q;n=JVB[k][0];}}return n;};
function jvPool(){const d=jvDate();return TGT.map((t,i)=>i).filter(i=>d>=TGT[i].from-3*864e5&&(!TGT[i].to||d<=TGT[i].to)&&!(TGT[i].b==='pal'&&d>=D43(1942,2,14)));}
const JVEV=[{nm:'Tarakan',d:D43(1942,1,11),tg:['Tarakan'],k:1.1},{nm:'Balikpapan',d:D43(1942,1,25),tg:['Balikpapan'],k:1.25},{nm:'Kendari',d:D43(1942,2,8),tg:['Kendari'],k:1.35},{nm:'Bali',d:D43(1942,2,19),tg:['Bali I'],k:1.2},{nm:'Last Stand on Java',d:D43(1942,2,27),tg:['Java Sea'],k:1.35}];
/* di mana kapal berada: Jawa dan Sumatra (sebelum Palembang jatuh) dan selatan Borneo masih milik kita pada awalnya */
function jvWhere(q){const lon=q.x/JVN[2]+JVN[0],lat=q.y/JVN[2]+JVN[1],d=jvDate();if(lat<-5.7&&lon<116.5)return lon>114.3&&d>=D43(1942,2,19)?'occ':'eng';
  if(lon<106.9&&lat<1.2&&(lon-101)*1.0+lat*1.0<6)return d>=D43(1942,2,15)?'occ':'eng';if(lon>108.5&&lon<119.2)return lat<.6&&d<D43(1942,1,24)?'eng':'occ';return'occ';}
const jvBorneo=()=>{if(!rpts.length)return false;const q=nvAt(),lon=q.x/JVN[2]+JVN[0],lat=q.y/JVN[2]+JVN[1];return lon>108.5&&lon<119.2&&lat>-4.5;};
/* Ki-43 di Semenanjung dan Sumatra, Zero di tempat lain */
const jvArmy=()=>!!(JV&&mis&&TGT[mis.t]&&TGT[mis.t].x<GLX(106.5)&&TGT[mis.t].y>GLY(-3.2)&&!/Muntok/.test(TGT[mis.t].n));
FMOD.a6m=A6M;FMOD.ki43=KI43;
/* prestasi: A6M2 535 km/j pada 4,550 m, Ki-43-I 495 km/j pada 4,000 m; sayap ringan, belok sangat rapat, guling berat pada laju tinggi; tiada perisai dan tangki tidak menutup sendiri (vt) */
const JVPF={a6m:{v:[121,4550,148],c:[15,9.5],ws:107,ar:6.4,cl:1.5,r:1.30,vr:82,rh:2.0,dv:182,hp:6.6,vc:.87},ki43:{v:[112,4000,137.5],c:[14,8.2],ws:92,ar:6.1,cl:1.48,r:1.35,vr:84,rh:1.9,dv:167,hp:6.2,vc:.88}};
/* ================= KRU DAN DIALOG ================= */
const JVS={   /* baris penuh yang tidak sesuai dengan Jawa 1942: diganti dengan baris bersuara sendiri */
__SUBS__
};
const JVW=[[/\bOne-oh-nines\b/g,'Zeros'],[/\bOne-oh-nine\b/g,'Zero'],[/\bMe 109s\b/g,'Zeros'],[/\bMe 109\b/g,'Zero'],[/\b(Focke-Wulfs|Messerschmitts|Jerries|Krauts|Huns)\b/g,'Zeros'],[/\b(Focke-Wulf|Messerschmitt|Jerry|Kraut)\b/g,'Zero'],[/\b(?:FW|Fw) ?190s\b/g,'Zeros'],[/\b(?:FW|Fw) ?190\b/g,'Zero'],[/\bBf 109s?\b/g,'Zero'],
 [/\bLuftwaffe\b/g,'Japanese Navy'],[/\bGermany\b/g,'Japan'],[/\bGermans\b/g,'Japanese'],[/\bGerman\b/g,'Japanese'],[/\bEngland\b/g,'Java'],[/\bThurleigh\b/g,'Malang'],[/\bthe Eighth\b/g,'the Nineteenth'],[/\bchin turret\b/g,'nose gun'],[/\bChin turret\b/g,'Nose gun'],[/\bChin\b/g,'Nose'],[/\bchin\b/g,'nose'],[/\bCHIN\b/g,'NOSE']];
function jvTx(s){if(typeof s!=='string')return s;const m=s.match(/^([A-Za-z .]{2,22}): ([\s\S]+)$/),k=m?m[2]:s;if(JVS[k]!==undefined){const v=JVS[k];return v?(m?m[1]+': '+v:v):'';}for(const[r,t]of JVW)s=s.replace(r,t);if(CHK[k]){const q=m?s.slice(m[1].length+2):s;if(q!==k)CHK[q]=CHK[k].map(x=>{for(const[r,t]of JVW)x=x.replace(r,t);return x;});}return s;}
/* ================= TANAH: hutan, sungai perang, sawah, kampung ================= */
function jvLand(){if(!JV)return;const R=srand(1942),N=GT,g=landTexD.image.getContext('2d'),W=(x,y,r,f)=>{for(const ox of[0,-N,N])for(const oy of[0,-N,N])if(x+ox>-r*2&&x+ox<N+r*2&&y+oy>-r*2&&y+oy<N+r*2)f(x+ox,y+oy);};
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#24421f';g.fillRect(0,0,N,N);
  /* bayang bukit dan jenis hutan: tompok besar lembut */
  for(let k=0;k<150;k++){const x=R()*N,y=R()*N,r=90+R()*230,c=['30,62,30','44,78,36','22,46,26','58,86,40','26,58,40'][(R()*5)|0];W(x,y,r,(a,b)=>{const q=g.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,`rgba(${c},.55)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(a-r,b-r,r*2,r*2);});}
  /* silara pokok */
  for(let k=0;k<52000;k++){const x=R()*N,y=R()*N,r=1.1+R()*2.3,t=R();g.fillStyle=t<.42?'rgba(16,34,16,.55)':t<.8?'rgba(66,102,46,.42)':'rgba(104,132,62,.34)';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();}
  /* sungai berkelok, air coklat; anak sungai */
  const riv=(y0,am,ph,w)=>{const P=[];for(let x=-20;x<=N+20;x+=5){const u=x/N*6.2832;P.push([x,y0+Math.sin(u*2+ph)*am+Math.sin(u*9+ph*3)*am*.16+Math.sin(u*17+ph)*am*.07]);}const ln=(c,l,o)=>{g.strokeStyle=c;g.lineWidth=l;g.lineJoin='round';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]+(o||0)):g.moveTo(p[0],p[1]));g.stroke();};ln('#1b3317',w+7);ln('#8c7a52',w+1.6);ln('#7d6b47',w);ln('rgba(172,152,110,.45)',w*.3,-w*.16);};
  riv(560,170,.7,8);riv(1540,130,2.4,5.5);
  /* sawah dan kebun getah dekat sungai */
  const pad=(x,y,n)=>{for(let k=0;k<n;k++){const a=x+(R()-.5)*150,b=y+(R()-.5)*90,w=9+R()*20,h=7+R()*13,c=['#6f8a48','#87a05a','#5f7f5a','#9aa066','#6c8f73'][(R()*5)|0];W(a,b,30,(p,q)=>{g.fillStyle=c;g.fillRect(p,q,w,h);g.strokeStyle='rgba(40,60,28,.7)';g.lineWidth=1;g.strokeRect(p,q,w,h);if(R()<.35){g.fillStyle='rgba(176,200,206,.35)';g.fillRect(p+1,q+1,w-2,h-2);}});}};
  const est=(x,y)=>{const w=90+R()*70,h=70+R()*60;g.save();g.translate(x,y);g.rotate(R()*.8-.4);g.fillStyle='#35592f';g.fillRect(-w/2,-h/2,w,h);for(let a=-w/2+2;a<w/2;a+=4)for(let b=-h/2+2;b<h/2;b+=4){g.fillStyle=R()<.5?'rgba(20,40,18,.6)':'rgba(92,124,64,.5)';g.fillRect(a,b,2.4,2.4);}g.strokeStyle='#8a5a3a';g.lineWidth=1.2;g.strokeRect(-w/2,-h/2,w,h);g.restore();};
  const vil=[[300,430],[1180,700],[1660,1470],[560,1640],[1720,470],[800,1470]];vil.forEach(([x,y])=>pad(x,y+30,26));est(430,330);est(1360,560);est(1500,1300);est(980,1640);est(1830,620);
  /* jalan tanah merah antara kampung */
  g.lineJoin='round';for(const[a,b]of[[0,1],[1,4],[3,5],[5,2]]){const p=vil[a],q=vil[b];g.strokeStyle='#7c4a30';g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],p[1]);const n=9;for(let i=1;i<=n;i++)g.lineTo(p[0]+(q[0]-p[0])*i/n+(i<n?(R()-.5)*46:0),p[1]+(q[1]-p[1])*i/n+(i<n?(R()-.5)*46:0));g.stroke();}
  /* kampung: bumbung atap dan zink, kelapa */
  townList.length=0;const kp=(x,y,r,n)=>{g.fillStyle='rgba(120,112,70,.55)';g.beginPath();g.ellipse(x,y,r*1.2,r*.8,0,0,6.283);g.fill();for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*r;g.fillStyle=['#a08a5c','#8d7748','#b8a47a','#9c5b41','#b9bcb6'][(R()*5)|0];g.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*.7,2+R()*2,1.6+R()*1.8);}for(let k=0;k<n*2;k++){const a=R()*6.283,d=Math.sqrt(R())*r*1.35;g.fillStyle='rgba(38,66,28,.85)';g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d*.75,1.5+R()*1.3,0,6.283);g.fill();}townList.push([x,y,r*.62]);};
  vil.forEach(([x,y],i)=>kp(x,y,i%2?26:36,i%2?70:130));for(let k=0;k<13;k++){const x=R()*N,y=R()*N;kp(x,y,9+R()*7,14);}
  landTexD.needsUpdate=true;
  {const c=landLightsTex.image,l=c.getContext('2d'),k=1024/GT;l.globalCompositeOperation='source-over';l.fillStyle='#000';l.fillRect(0,0,1024,1024);townList.forEach(([x,y,r])=>{const q=l.createRadialGradient(x*k,y*k,0,x*k,y*k,r*k);q.addColorStop(0,'rgba(255,170,80,.28)');q.addColorStop(1,'rgba(255,120,40,0)');l.fillStyle=q;l.fillRect(x*k-r*k,y*k-r*k,r*k*2,r*k*2);});landLightsTex.needsUpdate=true;}
  /* dari dekat, sekeliling pangkalan: padang lalang, sawah, belukar */
  {const M=groundTex.image.width,h=groundTex.image.getContext('2d'),F=[];(function cut(x,y,w,q,d){const m=Math.max(w,q);if(d>6||m<120||(m<230&&R()<.35)){F.push([x,y,w,q]);return;}const k=.36+R()*.28;if(w>q){const a=Math.round(w*k);cut(x,y,a,q,d+1);cut(x+a,y,w-a,q,d+1);}else{const a=Math.round(q*k);cut(x,y,w,a,d+1);cut(x,y+a,w,q-a,d+1);}})(0,0,M,M,0);
    for(const[x,y,w,q]of F){const t=R();h.fillStyle=t<.36?'#5d7c3a':t<.56?'#74924a':t<.70?'#6d8f66':t<.86?'#3c5c2c':'#8a8a4c';h.fillRect(x,y,w,q);const wet=t>=.56&&t<.70;if(wet){h.fillStyle='rgba(170,196,200,.35)';h.fillRect(x+3,y+3,w-6,q-6);h.fillStyle='rgba(66,112,48,.5)';for(let a=5;a<w-4;a+=6)for(let b=5;b<q-4;b+=6)h.fillRect(x+a,y+b,2.4,2.4);}
      else for(let k=0;k<w*q/(t<.86&&t>=.70?34:150);k++){h.fillStyle=R()<.5?'rgba(30,52,20,.28)':'rgba(160,176,96,.16)';h.beginPath();h.arc(x+R()*w,y+R()*q,1+R()*(t>=.70&&t<.86?5:3),0,6.283);h.fill();}
      h.strokeStyle='rgba(96,82,46,.55)';h.lineWidth=2.4;h.strokeRect(x,y,w,q);for(let k=0;k<(w+q)/60;k++){const e=R()<.5,a=x+(e?R()*w:0),b=y+(e?0:R()*q);h.fillStyle='rgba(34,60,24,.85)';for(let j=0;j<7;j++){const an=j*.9;h.beginPath();h.ellipse(a+Math.cos(an)*3,b+Math.sin(an)*3,3.6,1.1,an,0,6.283);h.fill();}}}
    groundTex.needsUpdate=true;}}
jvLand();
/* konvoi pencerobohan sentiasa ada rondaan Zero di atasnya, dihantar dari lapangan Jepun terdekat (jejari Zero ~900 km) */
function jvCover(o){const T=TGT[o.t];if(!/Convoy|Harbour/.test(T.n)||afs.some(a=>a.n>0&&Math.hypot(a.x-T.x,a.y-T.y)<a.rad+10))return;let b=null,m=310;for(const a of afs){if(a.n<=0)continue;const d=Math.hypot(a.x-T.x,a.y-T.y);if(d<m){m=d;b=a;}}if(!b)return;
  const n=Math.max(3,Math.min(b.n,Math.round(b.n*(.7+Math.random()*.3))));b.n-=n;afs.push({nm:b.nm,x:T.x,y:T.y,s:1,n,t:rnd(2,9),on:false,said:true,ret:[],rad:AR(0),sk:b.sk,S:0,L:0});}
/* ================= MODEL TAMBAHAN (jvxgeo.json, penjana dev/int/jvx.py): Kate, Val, pemusnah Kikuzuki, Catalina ================= */
const JVX={on:false,M:{}};
function jvxLoad(){return fetch('jvxgeo.json').then(r=>{if(!r.ok)throw new Error('jvxgeo '+r.status);return r.json();}).then(J=>{const F=[...new Set(Object.values(J.mats).map(m=>m.tex).filter(Boolean))];
  return Promise.all(F.map(f=>fetch(f).then(r=>r.blob()).then(b=>createImageBitmap(b)).then(im=>{const t=new THREE.Texture(im);t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.encoding=renderer.outputEncoding;t.needsUpdate=true;return[f,t];}))).then(L=>{const T=Object.fromEntries(L);
    for(const n in J.meshes)JVX.M[n]=J.meshes[n].prims.map(p=>{const g=new THREE.BufferGeometry(),d=J.mats[p.mat];g.setAttribute('position',new THREE.Float32BufferAttribute(ldArr(p.pos,Float32Array),3));g.setAttribute('normal',new THREE.Float32BufferAttribute(ldArr(p.nrm,Float32Array),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(ldArr(p.uv,Float32Array),2));g.setIndex(Array.from(ldArr(p.idx,Uint32Array)));return{g,map:d.tex?T[d.tex]:null,c:d.tex?0xffffff:new THREE.Color(d.col).getHex()};});
    JVX.on=true;});}).catch(e=>console.warn('jvx',e));}
const jvLam=(p,o)=>new THREE.MeshLambertMaterial(Object.assign({map:p.map,color:p.c,side:THREE.DoubleSide},o));
function jvInst(p,n){const m=new THREE.InstancedMesh(p.g,jvLam(p),Math.max(1,n));m.count=n;m.frustumCulled=false;m.renderOrder=-7;m.visible=n>0;return m;}
/* pemusnah pengiring: haluan ke +x, garis air pada y 0 */
function jvShips(G,S,K){const M=new THREE.Matrix4(),q=new THREE.Quaternion(),o=new THREE.Vector3(1,1,1),v=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);return JVX.M[K].map(p=>{const m=jvInst(p,S.length);S.forEach((s,i)=>{o.setScalar(K==='lib'?Math.max(.5,s.l/128):1);M.compose(v.set(s.x,.4,s.z),q.setFromAxisAngle(Y,-(s.ry||0)),o);m.setMatrixAt(i,M);});airFog(m.material);m.material.transparent=true;m.material.opacity=0;G.add(m);return m;});}
/* pesawat parkir di lapangan Jepun: laut = Zero, Kate, Val; darat = Ki-43 */
function jvParkGeo(F){if(F.pk)return F.pk;let b=null,n=0;F.lo.groups.forEach(g=>{const m=F.lmats[g.materialIndex];if(m.map&&!m.transparent&&g.count>n){n=g.count;b=g;}});if(!b)return null;const S=F.lo.index.array,A=F.lo.attributes,g=new THREE.BufferGeometry(),P=[],N=[],U=[];for(let i=b.start;i<b.start+b.count;i++){const k=S[i];P.push(A.position.getX(k),A.position.getY(k),A.position.getZ(k));N.push(A.normal.getX(k),A.normal.getY(k),A.normal.getZ(k));U.push(A.uv.getX(k),A.uv.getY(k));}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.rotateX(-.21);g.translate(0,1.75,0);g.rotateY(Math.PI/2);return F.pk={g,map:F.lmats[b.materialIndex].map,c:0xffffff};}
function jvPark(L){const army=jvArmy(),K=army?[jvParkGeo(KI43)]:[jvParkGeo(A6M),JVX.M.kate[0],JVX.M.val[0]],W=army?()=>0:i=>i%5<2?0:i%5<4?1:2,M=new THREE.Matrix4(),q=new THREE.Quaternion(),o=new THREE.Vector3(1,1,1),v=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),out=[],lg=[];
  K.forEach((p,k)=>{if(!p)return;const S=L.filter((h,i)=>W(i)===k),m=jvInst(p,S.length);S.forEach((h,i)=>{M.compose(v.set(h[0],0,h[1]),q.setFromAxisAngle(Y,-h[2]),o);m.setMatrixAt(i,M);if(k===0)for(const s of[-1,1]){v.set(1.35,.62,s*1.55).applyQuaternion(q);lg.push(M.clone().setPosition(h[0]+v.x,.62,h[1]+v.z));}});out.push(m);});
  if(lg.length){const m=new THREE.InstancedMesh(new THREE.BoxGeometry(.28,1.25,.12),new THREE.MeshLambertMaterial({color:0x23241f}),lg.length);lg.forEach((x,i)=>m.setMatrixAt(i,x));out.push(m);}return out;}
/* Catalina penyelamat: mencari sambil terbang rendah, nampak flare, membelok, mendarat di air dan taxi ke bot getah. Hidung -z, garis air y 0 */
function jvCatMk(){const G=new THREE.Group(),A=new THREE.Group();G.add(A);const add=(n,Q)=>JVX.M[n].forEach(p=>Q.add(new THREE.Mesh(p.g,jvLam(p))));add('pby',A);const pr=[];for(const s of[-1,1]){const d=new THREE.Mesh(propDisc,propDiscMat);d.position.set(s*2.077,2.69,-4.66);d.scale.setScalar(1.03);A.add(d);pr.push(d);}
  const fl=[];for(const[n,s]of[['pbyfL',-1],['pbyfR',1]]){const H=new THREE.Group();H.position.set(s*15.05,2.95,0);const I=new THREE.Group();I.position.set(-s*15.05,-2.95,0);H.add(I);add(n,I);const st=new THREE.Mesh(new THREE.BoxGeometry(1,.09,.5).translate(.5,0,0),new THREE.MeshLambertMaterial({color:0x8f8d90}));st.position.z=-1.1;st.scale.x=.01;H.add(st);{const cp=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshLambertMaterial({color:0x55657c}));cp.scale.set(.12,.17,1.45);cp.position.set(s*15.1,2.93,-1.15);A.add(cp);}A.add(H);fl.push([H,s,I,st]);}
  G.userData.fly={A,pr,fl,st:'',bk:0};return G;}
function jvCat0(){const F=WD.b.userData.fly,z=WD.d0*2.1+40;F.st='cari';F.z=z;F.v=52;F.y=72;F.f=0;F.bk=0;F.sp=0;WD.b.position.set(-WD.sd*1900,72,-z);WD.b.rotation.set(0,-WD.sd*Math.PI/2,0);WD.bd=700;userYaw=WD.sd*1.38;userPitch=.03;}
function jvCat(dt){const G=WD.b,F=G.userData.fly,b=G.position,r=G.rotation,d=Math.hypot(b.x,b.z),fw=(v)=>{b.x-=Math.sin(r.y)*v*dt;b.z-=Math.cos(r.y)*v*dt;};let w=0;
  if(F.st==='cari'){fw(F.v);b.y=F.y+Math.sin(WD.T*.5)*1.5;WD.bd=d/2.4;if(!WD.said&&WD.t>3){WD.said=1;radio('Pilot: Listen. Engines. Somebody is out there.');}if(WD.seen)F.st=b.x*WD.sd<-520?'turun':'jauh';else if(b.x*WD.sd>1900)wdMiss();}
  else if(F.st==='jauh'){fw(F.v);WD.bd=d/2.4;if(b.x*WD.sd>640)F.st='turun';}
  if(F.st==='turun'){const e=angD(Math.atan2(b.x,b.z),r.y);w=clamp(e*.9,-.165,.165);r.y+=w*dt;F.v+=(40-F.v)*dt*.25;fw(F.v);const y=clamp((d-215)*.105,0,72);b.y+=clamp(Math.min(y,b.y)-b.y,-5.5*dt,0);if(d<190&&b.y>1)b.y=Math.max(0,b.y-7*dt);WD.bd=d/1.7;F.f=Math.min(1,F.f+(d<900?dt/6:0));
    if(b.y<=.35){F.st='air';F.v*=.95;F.sp=2.4;b.y=0;if(!muted&&AC)noiseBurst(1.2,'lowpass',900,200,.18);}}
  else if(F.st==='air'){WD.bd=d;const e=angD(Math.atan2(b.x,b.z),r.y);w=clamp(e*.8,-.32,.32);r.y+=w*dt;const v=Math.max(.7,Math.sqrt(2*3.4*Math.max(0,d-25)))*(Math.abs(e)>1?.5:1);F.v+=clamp(v-F.v,-4.2*dt,1.2*dt);if(d<24.5)F.v=Math.max(0,F.v-2*dt);fw(F.v);b.y=wdH(b.x,b.z)*.5;F.f=1;
    if(d<27&&!WD.end){WD.end=1;radio('Pilot: They have us. We are going home, boys.');const id=WD.id;setTimeout(()=>WD.id===id&&wdEnd('rescued'),3400);}
    if(F.v>2&&Math.random()<dt*F.v*1.6){const s=Math.random()<.5?-1:1;_wb.set(s*1.2,.2,-3+rnd(0,6)).applyAxisAngle(UP0,r.y);const k=Math.min(1,F.v/30);spawnPart('wsp',b.x+_wb.x,b.y+.3,b.z+_wb.z,s*Math.cos(r.y)*3*k,rnd(.6,2)+3*k,-s*Math.sin(r.y)*3*k,1.2,2.2+3*k,rnd(.7,1.4),0);}}
  const A=F.A,air=F.st!=='air';F.bk+=((air?-Math.atan(w*F.v/9.8)*-1:0)-F.bk)*Math.min(1,dt*1.6);A.rotation.z=F.bk+(air?0:wdTilt(b.x,b.z,1)*.25);A.rotation.x=(F.st==='turun'?.03+.05*clamp(1-b.y/12,0,1):air?.02:.01+Math.min(.06,F.v*.0022)+wdTilt(b.x,b.z,0)*.25);
  for(const p of F.pr){p.rotation.z+=dt*(air?31:14);}for(const[H,s,I,st]of F.fl){const u=F.f*F.f*(3-2*F.f);H.rotation.z=-s*u*1.5708;I.position.x=-s*15.05+s*1.75*u;st.scale.x=s*(1.8*u+.01);st.visible=u>.02;}
  jvCatSnd(d,air?1:.45);}
let jvCN=null;function jvCatSnd(d,k){if(!AC)return;if(!jvCN){const g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;g.gain.value=0;for(const q of[58,61.5,116]){const o=AC.createOscillator(),h=AC.createGain();o.type='sawtooth';o.frequency.value=q;h.gain.value=q>100?.25:.5;o.connect(h);h.connect(f);o.start();}f.connect(g);g.connect(master);jvCN={g,f};}
  const t=AC.currentTime,on=WD.on&&WD.ph==='sea'&&!muted&&!paused&&d<1e8;jvCN.g.gain.setTargetAtTime(on?.16*k*Math.min(1,120/(d+60)):0,t,.25);jvCN.f.frequency.setTargetAtTime(260+900*Math.min(1,150/(d+80)),t,.3);}
/* satu petak tanah sekitar sasaran: hutan tebal, sawah, kebun getah, belukar */
function jvCell(a,b,c,d,mx,mz,R,both,tree,house,nz,low){const L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],at=(u,v)=>L(L(a,b,u),L(d,c,u),v),inM=Math.abs(mx)<1780&&Math.abs(mz)<1780,k=low?(R()<.62?1:R()<.5?2:3):nz>.55?(R()<.5?2:0):nz<-1?(R()<.35?3:0):R()<.12?1:R()<.2?3:0;
  const po=(g,P,f,s)=>{g.fillStyle=f;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();if(s){g.strokeStyle=s;g.lineWidth=2.6;g.stroke();}};
  if(k===0){both((g,h)=>{if(h&&!inM)return;const n=h?620:170;for(let i=0;i<n;i++){const p=at(R()*1.12-.06,R()*1.12-.06),r=h?3.5+R()*6.5:8+R()*9,t=R();if(h){g.fillStyle='rgba(8,20,8,.5)';g.beginPath();g.arc(p[0]+r*.45,p[1]+r*.45,r,0,6.283);g.fill();}g.fillStyle=t<.4?'#1f3d1b':t<.75?'#2f5428':t<.93?'#416a33':'#5d8040';g.beginPath();g.arc(p[0],p[1],r,0,6.283);g.fill();if(h&&t>.4){g.fillStyle='rgba(150,180,90,.20)';g.beginPath();g.arc(p[0]-r*.3,p[1]-r*.3,r*.5,0,6.283);g.fill();}}});if(inM)for(let i=0;i<7;i++){const p=at(R(),R());tree(p[0],p[1],6+R()*4.5);}return;}
  if(k===1){const nu=5+((R()*3)|0),nv=4+((R()*3)|0);for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const e=[at(i/nu,j/nv),at((i+1)/nu,j/nv),at((i+1)/nu,(j+1)/nv),at(i/nu,(j+1)/nv)],t=R(),f=t<.3?'#7f9d55':t<.55?'#94a85e':t<.8?'#6a8f62':'#7d9a94';both((g,h)=>{if(h&&!inM)return;po(g,e,f,'rgba(70,82,40,.8)');if(t>=.8)po(g,e,'rgba(190,212,220,.30)');else if(h){g.strokeStyle='rgba(40,70,30,.22)';g.lineWidth=2;for(let q=1;q<6;q++){const u=L(e[0],e[3],q/6),v=L(e[1],e[2],q/6);g.beginPath();g.moveTo(u[0],u[1]);g.lineTo(v[0],v[1]);g.stroke();}}});}
    if(inM&&R()<.4){const p=at(.5,.5),y=R()*3;for(let l=0;l<4;l++)house(p[0]+(R()-.5)*70,p[1]+(R()-.5)*50,13+R()*7,9,y+(R()<.5?0:1.57));for(let l=0;l<9;l++){const q=at(.3+R()*.4,.3+R()*.4);tree(q[0],q[1],4+R()*2.5);}}return;}
  if(k===2){both((g,h)=>{if(h&&!inM)return;po(g,[a,b,c,d],'#355a2b','rgba(150,92,60,.55)');const n=h?26:13;for(let i=1;i<n;i++)for(let j=1;j<n;j++){const p=at(i/n,j/n),r=h?4.4:7;if(h){g.fillStyle='rgba(12,26,10,.5)';g.beginPath();g.arc(p[0]+2,p[1]+2,r,0,6.283);g.fill();}g.fillStyle=(i*7+j*3)%5?'#4a7538':'#5b8843';g.beginPath();g.arc(p[0],p[1],r*.92,0,6.283);g.fill();}});return;}
  both((g,h)=>{if(h&&!inM)return;po(g,[a,b,c,d],R()<.5?'#5f7d3a':'#6f7d40');for(let i=0;i<(h?160:50);i++){const p=at(R(),R()),r=2+R()*(h?5:9);g.fillStyle=R()<.6?'rgba(40,72,28,.7)':'rgba(150,120,70,.35)';g.beginPath();g.arc(p[0],p[1],r,0,6.283);g.fill();}});}
/* lapangan terbang: satu landasan tanah keras di padang rumput, lorong tanah merah, kawah lama */
function jvAir(g,L,P,S,R){const c=TPX/2;g.fillStyle='#5f8038';g.beginPath();for(let a=0;a<=6.284;a+=.08){const r=TPX*.485*(.93+R()*.07);g.lineTo(c+Math.cos(a)*r*1.02,c+Math.sin(a)*r*.98);}g.fill();
  for(let k=0;k<150;k++){g.fillStyle=R()<.5?'rgba(150,110,66,.26)':R()<.6?'rgba(48,82,32,.45)':'rgba(130,150,74,.35)';g.beginPath();g.ellipse(c+(R()-.5)*TPX*.86,c+(R()-.5)*TPX*.86,5+R()*30,4+R()*16,R()*3,0,6.283);g.fill();}
  g.lineCap='round';g.strokeStyle='#9c6845';g.lineWidth=S(9);g.beginPath();g.ellipse(P(0),P(60),S(505),S(405),0,0,6.283);g.stroke();for(let i=0;i<20;i++){const a=i/20*6.283;g.beginPath();g.arc(P(Math.cos(a)*530),P(60+Math.sin(a)*430),S(15),0,6.283);g.fillStyle='#a87350';g.fill();}
  g.beginPath();g.moveTo(P(-520),P(-390));g.lineTo(P(420),P(-390));g.stroke();
  g.lineCap='butt';const x0=-500,z0=150,x1=500,z1=-40;for(const[k,w]of[['rgba(70,62,38,.8)',62],['#a08058',54],['#ab8d63',34]]){g.strokeStyle=k;g.lineWidth=S(w);g.beginPath();g.moveTo(P(x0),P(z0));g.lineTo(P(x1),P(z1));g.stroke();}
  for(const o of[-9,-3,4,10]){g.strokeStyle='rgba(70,48,30,.30)';g.lineWidth=S(1.8);g.beginPath();g.moveTo(P(x0),P(z0+o));g.lineTo(P(x1),P(z1+o));g.stroke();}
  for(let i=0;i<14;i++){const x=P((R()-.5)*900),z=P((R()-.5)*640+40),r=S(5+R()*7);g.fillStyle='#8a5f40';g.beginPath();g.arc(x,z,r*1.5,0,6.283);g.fill();g.fillStyle='#4c3526';g.beginPath();g.arc(x,z,r,0,6.283);g.fill();}
  g.fillStyle='#a6845c';g.fillRect(P(-345),P(-405),S(680),S(42));
  for(const[x,z,a]of L.planes||[]){for(const[o,k]of[[2.5,'rgba(14,16,8,.5)'],[0,(x+z|0)%3?'#4c5b48':'#3c5a34']]){g.save();g.translate(P(x)+o,P(z)+o);g.rotate(a);g.fillStyle=k;g.fillRect(-S(5),-S(.9),S(10),S(1.8));g.fillRect(-S(1),-S(6),S(2.6),S(12));g.fillRect(-S(5.2),-S(2),S(1.5),S(4));g.restore();}}}
/* ================= RUPA B-17E ================= */
/* LOD rendah: buang turret dagu yang bercantum dengan badan */
function jvLo(g){const p=g.attributes.position,I=g.index.array;for(let i=0;i<I.length;i+=3){let y=-9,z0=9e9,z1=-9e9;for(let k=0;k<3;k++){y=Math.max(y,p.getY(I[i+k]));const z=p.getZ(I[i+k])*BZ;z0=Math.min(z0,z);z1=Math.max(z1,z);}if(y<-1.10&&z1<-9.3)I[i+1]=I[i+2]=I[i];}g.index.needsUpdate=true;}
/* badan: buang selongsong turret dagu dan tampal perut hidung ikut keratan badan sebenar */
const JVR=[[-10.66,[[0,-1.09],[.13,-1.08],[.25,-1.05],[.36,-1.01],[.45,-.95],[.57,-.79],[.63,-.60]]],[-10.55,[[0,-1.12],[.13,-1.11],[.26,-1.08],[.38,-1.04],[.48,-.98],[.61,-.81],[.67,-.61]]],[-9.84,[[0,-1.26],[.18,-1.25],[.36,-1.22],[.52,-1.16],[.66,-1.04],[.78,-.88],[.87,-.68]]],[-8.48,[[0,-1.43],[.23,-1.41],[.45,-1.36],[.65,-1.27],[.85,-1.10],[.97,-.91],[1.08,-.72]]],[-7.91,[[0,-1.46],[.24,-1.44],[.47,-1.38],[.68,-1.29],[.87,-1.12],[1.02,-.94],[1.13,-.75]]]];   /* gelang badan sebenar, diukur dari model */
const jvBy=(x,z)=>{x=Math.abs(x);const at=L=>{for(let i=1;i<L.length;i++)if(x<=L[i][0]){const a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return 9;};z=clamp(z,-10.66,-7.91);for(let i=1;i<JVR.length;i++)if(z<=JVR[i][0]){const a=JVR[i-1],b=JVR[i];return at(a[1])+(at(b[1])-at(a[1]))*(z-a[0])/(b[0]-a[0]);}return 9;};
function jvBelly(H){const g=H.g,p=g.attributes.position,I=g.index.array;
  for(let i=0;i<I.length;i+=3){let o=-9,z0=9,z1=-99,xm=0;for(let k=0;k<3;k++){const a=p.getX(I[i+k]),b=p.getY(I[i+k]),c=p.getZ(I[i+k])*BZ;z0=Math.min(z0,c);z1=Math.max(z1,c);xm=Math.max(xm,Math.abs(a));const y=xm<.62?jvBy(a,c):9;if(y<5)o=Math.max(o,y-b);}
    if(z0>-10.7&&z1<-8.0&&xm<.62&&o>.03)I[i+1]=I[i+2]=I[i];}
  /* bingkai hidung kaca model E: empat rusuk dan satu gelang, diletak tepat pada kaca dengan sinar */
  const gi=H.src.findIndex(m=>m.transparent||m.opacity<1),T=[],A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),ry=new THREE.Ray(new THREE.Vector3(0,-.33,-10.62)),hit=new THREE.Vector3();
  for(const q of g.groups)if(q.materialIndex===gi)for(let i=q.start;i<q.start+q.count;i+=3){const v=[0,1,2].map(k=>new THREE.Vector3(p.getX(I[i+k]),p.getY(I[i+k]),p.getZ(I[i+k])*BZ));if(Math.min(v[0].z,v[1].z,v[2].z)<-10.5)T.push(v);}
  const at=(th,ph)=>{ry.direction.set(Math.cos(ph)*Math.cos(th),Math.cos(ph)*Math.sin(th),-Math.sin(ph)).normalize();let b=null,d=9;for(const v of T)if(ry.intersectTriangle(v[0],v[1],v[2],false,hit)){const l=hit.distanceTo(ry.origin);if(l<d){d=l;b=hit.clone();}}return b;},L=[];
  for(const th of[.70,2.44,-2.36,-.78]){const c=[];for(let k=0;k<=9;k++){const h=at(th,.06+.92*k/9);if(h)c.push(h);}if(c.length>3)L.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c),18,.0125,6));}
  {const c=[];for(let k=0;k<28;k++){const h=at(k/28*6.2832,.98);if(h)c.push(h);}if(c.length>12)L.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c,true),56,.0125,6,true));}
  const M=mergeGeos(L.map(q=>({g:q,c:[.30,.32,.24]})));M.scale(1,1,1/BZ);GLB.rib=M;}
const jvRibM=()=>GLB.ribM||(GLB.ribM=new THREE.MeshLambertMaterial({vertexColors:true}));
/* satu salvo 0.07 s: Zero 2 x 20 mm (60 butir setiap laras, laju peluru rendah) + 2 x 7.7 mm; Ki-43-I 2 mesingan sahaja */
function jvDmg(f){const h=f.type==='head'?TUN.hd:1;if(f.m.userData.fm==='ki43')return Math.random()<.007?rnd(8,18):(Math.random()<.45?TUN.mg*2.1*rnd(.7,1.3):TUN.mg*.9)*h;
  if(f.cn===undefined)f.cn=95;if(f.cn>0)f.cn--;if(f.cn>0&&Math.random()<TUN.cr)return rnd(10,26);return(f.cn>0&&Math.random()<TUN.cn*.9?TUN.dc*.92*rnd(.7,1.3):TUN.mg*.9)*h;}
/* ================= MENU DAN TAKLIMAT ================= */
/* jalur kempen di menu depan: dua medan USAAF, simpanan berasingan */
function jvStrip(){if(DE)return'';const b=(k,t,s,on)=>`<button class="jvb${on?' on':''}" data-j="${k}"><b>${t}</b><small>${s}</small></button>`;
  return `<style>#jvf{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0 0}#jvf .jvb{margin:0!important;width:auto!important;padding:8px 6px!important;min-height:0;text-align:center;line-height:1.15;border:1px solid rgba(255,255,255,.14);background:rgba(10,12,14,.5);border-radius:6px;opacity:.62}#jvf .jvb b{display:block;font-size:12px;letter-spacing:1px;white-space:nowrap}#jvf .jvb small{display:block;font-size:10px;opacity:.85;margin-top:3px;white-space:nowrap}#jvf .jvb.on{opacity:1;border-color:#e8c25a;background:rgba(60,48,14,.72);box-shadow:0 0 0 1px #e8c25a inset}#jvf .jvb.on b{color:#ffd27a}@media (orientation:landscape) and (max-height:480px){#jvf{margin:7px 0 0}#jvf .jvb{padding:6px!important}#jvf .jvb b,#jvf .jvb small{display:inline;margin:0 3px}#facs{margin-top:7px!important}#facu{display:none}}</style><div id="jvf">${b('eur','EUROPE','1943-44',!JV)}${b('mal','MALAYA & BORNEO','1942',JV)}</div>`;}
function jvWire(){document.querySelectorAll('#jvf .jvb').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.j;if(k===(JV?'mal':'eur'))return;try{localStorage.setItem(FRNK,k);}catch(e){}$('card').innerHTML='<div class="mtitle">LOADING...</div>';location.reload();}));}
function jvBoard(pos){const el=[[0,0],[-14,10],[14,10],[0,24],[-14,34],[14,34]],me={lead:0,second:3,tail:5}[pos]??0;return `<svg viewBox="0 0 220 78" style="width:100%;max-width:300px;display:block;margin:4px 0">${el.map(([x,y],i)=>`<path d="M${110+x} ${12+y} l3.4 6.6 h-6.8z" fill="${i===me?'#b0241c':'#3d3426'}"/>${i===me?`<circle cx="${110+x}" cy="${16+y}" r="7.5" fill="none" stroke="#b0241c" stroke-width="1.3"/>`:''}`).join('')}<text x="110" y="74" font-size="6.5" text-anchor="middle" fill="#2a2317">OUR FLIGHT (seen from above, flying up)</text></svg>`;}
function jvReact(o,T){const n=T.n.replace(/ (Airfield|Harbour|Invasion Convoy|Oil Refinery)$/,''),ty=o.ty||'std';
  if(o.ev)return pick([`Hank: Every ship that can fly. That is not many.`,`Walt: They will all be up for this one.`,`Zeke: ${n}. I have a bad feeling about ${n}.`]);
  if(/Convoy/.test(T.n))return pick(['Frank: Ships move. By the time the bombs land they are somewhere else.','Hank: Stay high and pray for clouds. Navy Zeros guard those ships.',`Zeke: ${n}. How many ships do these people have?`]);
  if(T.b==='pal')return pick([`Ray: Palembang, then ${n}. That is a long way over the jungle.`,'Dan: The Dutch at Palembang say it rains there every afternoon.',`Eddie: ${n}. Is that in Malaya? I had to look for it on the map.`]);
  return pick([`Jack: ${n}. Water, jungle, more water.`,`Walt: No escort. As usual.`,`Ray: The Dutch map of ${n} is from 1911. I will do my best.`,ty==='div'?'Hank: We are the bait today. Fly loud, look big.':'Zeke: Three thousand miles from anywhere. Of course they send us.']);}
/* ================= PANGKALAN: kelapa dan gunung berapi ================= */
function jvPalm(){const P=[],C=[],R=srand(88),tri=(a,b,c,k)=>{for(const v of[a,b,c]){P.push(...v);C.push(...k);}},T=[];for(let i=0;i<=7;i++){const u=i/7;T.push([Math.sin(u*1.3)*1.5,u*11.5,Math.sin(u*.9)*.5,.27-.12*u]);}
  for(let i=0;i<7;i++)for(let s=0;s<6;s++){const q=(t,a)=>[t[0]+Math.cos(a)*t[3],t[1],t[2]+Math.sin(a)*t[3]],a=s*1.0472,b=a+1.0472,k=[.30,.25,.18].map(v=>v*(.8+.3*((i+s)%2)));tri(q(T[i],a),q(T[i+1],a),q(T[i+1],b),k);tri(q(T[i],a),q(T[i+1],b),q(T[i],b),k);}
  const o=T[7];for(let f=0;f<15;f++){const a=f*2.39996+R()*.3,L=3.7+R()*1.0,up=f<5?1.15:f<10?.55:.05,dx=Math.cos(a),dz=Math.sin(a);let p=[o[0],o[1],o[2]],w=.10;for(let i=1;i<=6;i++){const u=i/6,q=[o[0]+dx*L*u,o[1]+up*u*2.0-3.6*u*u*(.55+.45*(1-up)),o[2]+dz*L*u],w2=.62*Math.sin(Math.PI*Math.min(1,.16+u*.86))+.03,l=.75+.35*u+R()*.12,k=[.20*l,.36*l,.12*l],k2=k.map(v=>v*.78);
      const A=[p[0]-dz*w,p[1]-w*.42,p[2]+dx*w],B=[p[0]+dz*w,p[1]-w*.42,p[2]-dx*w],D=[q[0]-dz*w2,q[1]-w2*.42,q[2]+dx*w2],E=[q[0]+dz*w2,q[1]-w2*.42,q[2]-dx*w2];tri(p,A,D,k);tri(p,D,q,k);tri(p,q,E,k2);tri(p,E,B,k2);p=q;w=w2;}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g;}
function jvPalmMat(){const m=treeMat();m.side=THREE.DoubleSide;return m;}   /* fungsi biasa: base.js memanggilnya sebelum fail ini dimuat */
/* Arjuno, Semeru dan Kawi di ufuk Malang */
function jvPeaks(G){for(const[x,z,h,r,sd]of[[-11500,-9500,3100,6800,5],[13500,-13000,3400,7600,9],[-15500,6500,2500,6200,14]]){const g=new THREE.CylinderGeometry(r*.05,r,h,56,16,true),p=g.attributes.position,C=[],R=srand(sd);const ph=[0,1,2,3,4].map(()=>R()*6.283);
    for(let i=0;i<p.count;i++){const y=p.getY(i)/h+.5,a=Math.atan2(p.getZ(i),p.getX(i)),q=Math.pow(1-y,1.7),rr=(.05+.95*q)*r*(1+.05*Math.sin(a*9+ph[0]+y*3)+.035*Math.sin(a*17+ph[1]-y*5)+.05*Math.sin(a*4+ph[2]));p.setXYZ(i,Math.cos(a)*rr,y*h*(1+.04*Math.sin(a*2+ph[3])*y)-40,Math.sin(a)*rr);const k=clamp((y-.66)/.2,0,1),n=.86+.14*Math.sin(a*17+ph[1]-y*5);C.push((.13+.17*k)*n,(.24+.07*k)*n,(.12+.14*k)*n);}
    g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));m.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','#ifdef USE_FOG\n float ff=1.0-exp(-fogDensity*fogDensity*fogDepth*fogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,min(ff,.58));\n#endif');};m.position.set(x,0,z);m.userData.jvp=1;G.add(m);}}
if(JV){const X={"home": "My mother thinks I am in Australia. I let her think so.", "fear": "No spare parts and no spare crews. We are all there is.", "tired": "It rains every afternoon here. You can set your watch by it.", "luck": "A fortune teller in Malang says I will get old. I paid her twice.", "ship": "There are ants in this ship. They came with the lunch.", "home2": "I keep thinking about the people down there. They did not ask for any of this."};for(const k in X)C2.body[k].push(X[k]);
  GINFO[0]='Boeing B-17E. The first Fortress with a tail gun, a power top turret and the big fin. The 7th and 19th Bomb Groups flew them from Java in early 1942, five or six at a time and without escort. (Model: a B-17G without its chin turret, repainted. The first E models had a remote belly turret; ours has the later ball.)';
  GINFO[5]='Mitsubishi A6M2 Zero. Two 20 mm cannon with 60 rounds each and two 7.7 mm guns. It turns inside anything we have, but it has no armour and its fuel tanks do not seal themselves.';
  GINFO[6]='Nakajima Ki-43-I Hayabusa, the fighter of the Japanese army over Malaya. Two machine guns only, but it is even lighter than the Zero. Our crews called every one of them a Zero. ';
  for(const f of fars)if(f.far)f.m.scale.setScalar(1e-5);   /* tiada formasi lain di langit Jawa */
  TURRETS[5].n='NOSE';const b=document.querySelector('#turrets button[data-i="5"]');if(b)b.innerHTML='<i>6</i>NOSE';
  GREST[5]=[0,-.05,-1];}
'''
S=S.replace('__LAND__',json.dumps(L,separators=(',',':')))
import subs
S=S.replace('__SUBS__',',\n'.join(' '+json.dumps(a)+':'+json.dumps(b) for a,b in subs.S.items()))
open('/home/claude/kubu/src/js/jawa.js','w').write(S);print(len(S))
