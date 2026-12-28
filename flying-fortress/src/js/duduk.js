/* ---------- DUDUK DAN REHAT: penembak sisi (k 2 dan 3) di darat, semasa roll, dan selepas serangan reda ----------
   DK.T[k] tugas duduk yang sedang berjalan (bersambung walaupun pemain bertukar mata), DK.who orang yang sedang berehat di kawasan bahaya (seorang lagi berjaga),
   DK.K permainan kad, DK.C cawan dan termos. Bukan skrip: pilihan ikut tahap, keadaan tangan (sh), nerve, dan kawan sebelah. */
const DK={ct:{},T:[],who:0,q:0,qn:35,t:0,sw:0,K:null,ok:false,C:{},R:{},n:0,ls:{},wt:0,wa:0};
const dkS=k=>k===2?-1:1,dkNv=k=>{const c=crw(k);return c.sk?c.sk.nerve||0:.2;};
/* laluan disambung: US ke bilik radio dan ke tempat duduk bertentangan; DE ke lantai kayu belakang bukaan gondola */
(()=>{for(const k of[2,3]){const a=RUTA.find(q=>q.k===k),s=dkS(k);let A,B=[],F,G=[];
  if(DE){A=[[s*.14,.40,1.66],[s*.22,.40,1.34],[s*.10,.42,.86],[s*.10,.45,.30],[s*.30,.48,-.12]];F=[-.67,-.70,-.72,-.73,-.73];a.s={duduk:1,lantai:1,teman:0};}
  else if(k===2){A=[[.16,.40,4.14],[-.02,.42,3.46],[-.24,.44,2.80]];F=[-.71,-.74,-.76];B=[[-.14,.40,1.16],[.18,.42,.68],[.62,.42,.34],[.64,.42,-.04],[.36,.42,-.32],[.0,.40,-.60],[.30,.42,-1.05],[.30,.42,-1.50]];G=[-.80,-.81,-.82,-.82,-.82,-.82,-.88,-.88];a.s={teman:0,lantai:2,bangku:13};}
  else{A=[[.24,.42,-1.12],[.0,.40,-.60],[.36,.42,-.32],[.64,.42,-.04],[.62,.42,.34],[.18,.42,.68],[-.14,.40,1.14],[.12,.44,1.70]];F=[-.88,-.82,-.82,-.82,-.82,-.81,-.80,-.80];a.s={bangku:0,teman:6,lantai:9};}
  const n=A.length;a.p=[...A,...a.p,...B];a.f=[...F,...a.f,...G];Object.assign(a.s,{gun:n,stand:n},DE?{sandar:n,box:n+2}:{box:n+2,peti:n+2});}})();
/* pose: ab = paha dibuka ke sisi, ro = paha dipusing (betis bersilang) */
Object.assign(KRP,{sila:{y:.188,ln:.10,hl:1.72,hr:1.72,kl:-2.42,kr:-2.42,sl:.55,sr:.55,sz:-.12,el:.80,er:.80,pr:0,ab:.72,ro:1.25},
  bangku:{y:.775,ln:.25,hl:.87,hr:.82,kl:-.92,kr:-.80,sl:.45,sr:.45,sz:-.16,el:.85,er:.85,pr:0,ab:.06,ro:0},
  duduk:{y:.145,ln:-.10,hl:2.28,hr:2.12,kl:-1.50,kr:-1.17,sl:.42,sr:.48,sz:-.12,el:.90,er:.85,pr:0,ab:.12,ro:0}});
function dkStations(){for(const k of[2,3]){const s=dkS(k),K=KRST[k],S=KRSC[k];if(!K)continue;
  if(DE){K.duduk={p:[s*.37,-.70,1.34],ry:-s*-Math.PI/2*1,po:'duduk',s:S,dk:1};K.lantai={p:[s*.40,-.70,1.34],ry:s*Math.PI/2,po:'sila',s:S,dk:1};K.teman={p:[-s*.33,-.67,1.68],ry:-s*Math.PI/2,po:'duduk',s:S,dk:1};}
  else{K.lantai={p:[s*.48,-.76,2.80],ry:s*Math.PI/2,po:'sila',s:S,dk:1};K.teman={p:[-s*.555,k===2?-.77:-.83,k===2?4.18:1.12],ry:-s*Math.PI/2,po:'sit',s:S,dk:1};K.bangku={p:[.50,-.88,k===2?-1.55:-1.15],ry:Math.PI/2,po:'bangku',s:S,dk:1};K.peti.dk=1;if(k===3)K.peti.p[1]=-.77;   /* lantai naik ke belakang: kaki Eddie dulu tenggelam 8 cm */
}}}
/* siapa duduk di mana sekarang: tempat rehat biasa */
const dkSt=()=>DE?'duduk':'peti';
const dkGnd=()=>state==='takeoff'||state==='landing';
const dkOk=k=>{const c=crw(k);return!!(CREW[k]&&!c.dead&&!c.hurt&&!(c.ox>0)&&!(HELP&&(HELP.k===k||HELP.v===k))&&!(SH&&(SH.k===k||SH.v===k))&&!(SUB&&(SUB.k===k||SUB.v===k))&&!(BT.run&&(BT.run.k===k||BT.run.v===k))&&!(RUT.tk&&RUT.k===k)&&!(CAB&&CAB.k===k));};
/* pemain memegang senapang itu dari pandangan GUNNER */
const dkCur=k=>cur===k&&!RUT.on&&state==='play';
const dkAt=k=>{const R=hdBrain(k),A=krAct(k),T=DK.T[k];return!!(R&&A&&T&&R.cur===T.T&&Math.abs(R.to-R.s)<.05&&(A.w>.93||!(KRST[k]&&KRST[k][T.T[0]])));};
const dkBusy=k=>!!DK.T[k];
const dkSip=k=>{const R=hdBrain(k),T=DK.T[k];return!!(T&&T.sip&&R&&R.cur===T.T);};
/* ---- barang ---- */
const DKM={};const dkMat=c=>DKM[c]||(DKM[c]=new THREE.MeshLambertMaterial({color:c}));
function dkCyl(r1,r2,h,n,c,y){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),dkMat(c));m.position.y=y||0;return m;}
const _dA=new THREE.Vector3(),_dB=new THREE.Vector3(),_dC=new THREE.Vector3(),_dQ=new THREE.Quaternion(),_dY=new THREE.Vector3(0,1,0);
function dkInit(){if(DK.ok||!ACT[0]||!krG)return;DK.ok=true;const W=DK.W=ACT[0].W;
  for(const k of[2,3]){const s=dkS(k),b=new THREE.Group(),c=new THREE.Group();
    /* termos berdiri di lantai, penutupnya ialah cawan */
    b.add(dkCyl(.036,.036,.185,18,DE?0x3f4a4a:0x3d4a33,.0925),dkCyl(.0372,.0372,.012,18,0x8a8d88,.012),dkCyl(.0372,.0372,.010,18,0x8a8d88,.176),dkCyl(.022,.030,.020,16,0x9a9c96,.194),dkCyl(.016,.016,.022,12,0x6b4a2c,.212));
    const wall=new THREE.Mesh(new THREE.CylinderGeometry(.034,.028,.058,16,1,true),new THREE.MeshLambertMaterial({color:0xb4b3a6,side:THREE.DoubleSide}));wall.position.y=.029;const bot=dkCyl(.028,.028,.003,16,0xb4b3a6,.0015),cof=dkCyl(.0305,.0305,.002,16,0x24140a,.036);cof.visible=false;c.add(wall,bot,cof);
    W.add(b,c);const h=DE?[s*.37,-.72,.94]:[s*(k===2?.385:.415),-.80,k===2?1.35:3.41];if(!DE)h[1]=k===2?-.80:-.735;DK.C[k]={k,b,c,cof,h,st:'home',v:new THREE.Vector3(),wv:0};
    /* roti / gula getah */
    const r=new THREE.Group(),bun=[[.052,.020,.045,0xc79a5a,.010],[.050,.008,.043,0x7a4a34,.024],[.052,.018,.045,0xc99d5e,.037]];for(const [x,y,z,cl,yy] of bun){const m=new THREE.Mesh(new THREE.BoxGeometry(x*2,y,z*2),dkMat(cl));m.position.y=yy;r.add(m);}
    const pap=new THREE.Mesh(new THREE.BoxGeometry(.050,.054,.096),new THREE.MeshLambertMaterial({color:0xa89d82}));pap.position.set(.034,.023,0);r.add(pap);r.visible=false;r.pap=pap;r.scale.setScalar(.68);const g=new THREE.Group(),gm=new THREE.Mesh(new THREE.BoxGeometry(.074,.0028,.019),dkMat(0xd9cfc0)),gw=new THREE.Mesh(new THREE.BoxGeometry(.050,.0045,.022),dkMat(DE?0x9c2f26:0x2f6a43));gw.position.x=.012;g.add(gm,gw);g.gw=gw;g.visible=false;
    const cl=new THREE.Mesh(new THREE.PlaneGeometry(.10,.09,3,3),new THREE.MeshLambertMaterial({color:0xd8d2c0,side:THREE.DoubleSide}));{const p=cl.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.012*Math.sin(p.getX(i)*60+p.getY(i)*40));cl.geometry.computeVertexNormals();}cl.visible=false;W.add(r,g,cl);DK.R[k]={r,g,cl};}
  for(const A of ACT){const k=A.k;if(DK.R[k])continue;const q=DK.R[2],r=q.r.clone(),g=q.g.clone(),cl=q.cl.clone();r.pap=r.children[3];g.gw=g.children[1];r.visible=g.visible=cl.visible=false;W.add(r,g,cl);DK.R[k]={r,g,cl};}
  if(!DE&&krAct(7)){const q=DK.C[2],b=q.b.clone(),c=q.c.clone();W.add(b,c);DK.C[7]={k:7,b,c,cof:c.children[2],h:SA7,st:'home',v:new THREE.Vector3(),wv:0};}
  dkCards(W);}
const SA7=d7v(-.66,-.232,-1.67);
/* kotak kecil dan kad */
function dkCards(W){const w=DE?.14:.20,h=DE?.17:.21,d=.27,b=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),dkMat(DE?0x5d4c33:0x8a6a40));m.position.y=h/2;b.add(m);for(const y of[.03,h-.03]){const q=new THREE.Mesh(new THREE.BoxGeometry(w+.008,.022,d+.008),dkMat(DE?0x463923:0x6d5230));q.position.y=y;b.add(q);}
  const top=new THREE.Mesh(new THREE.BoxGeometry(w+.012,.010,d+.012),dkMat(DE?0x67553a:0x977548));top.position.y=h+.003;b.add(top);b.H=h+.009;W.add(b);
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d'),S=DE?['♣','♠','♥','♦']:['♠','♥','♣','♦'],N=DE?['7','D','A','10','K','B','9']:['A','K','7','Q','10','J','4'];for(let i=0;i<7;i++){g.fillStyle='#efe9d8';g.fillRect(i*64,0,64,128);g.strokeStyle='#8d8672';g.strokeRect(i*64+1.5,1.5,61,125);const r=/[♥♦]/.test(S[i%4]);g.fillStyle=r?'#a32820':'#1d1c1a';g.font='bold 26px serif';g.textAlign='left';g.fillText(N[i],i*64+6,28);g.font='44px serif';g.textAlign='center';g.fillText(S[i%4],i*64+32,82);}
  g.fillStyle=DE?'#7a2a22':'#26406a';g.fillRect(448,0,64,128);g.strokeStyle='#e6dfc9';g.lineWidth=3;g.strokeRect(454,6,52,116);g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(456,10+i*13);g.lineTo(504,22+i*13);g.moveTo(504,10+i*13);g.lineTo(456,22+i*13);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;const M=new THREE.MeshLambertMaterial({map:t});
  /* geometri senarai kad: setiap kad 4 segi tiga (muka dan belakang) */
  const mk=L=>{const P=[],U=[],I=[];L.forEach(([m4,f],i)=>{const n=P.length/3,q=[[-.029,-.044],[.029,-.044],[.029,.044],[-.029,.044]];for(const back of[0,1]){for(const [x,y] of q){_dA.set(x,y,back?-.0004:.0004).applyMatrix4(m4);P.push(_dA.x,_dA.y,_dA.z);const u=(x+.029)/.058,v=(y+.044)/.088;U.push(((back?7:f)+(back?1-u:u)*.98+.01)/8,v);}const o=n+back*4;if(back)I.push(o,o+2,o+1,o,o+3,o+2);else I.push(o,o+1,o+2,o,o+2,o+3);}});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeVertexNormals();return new THREE.Mesh(G,M);};
  const m4=(x,y,z,rx,ry,rz)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)).setPosition(x,y,z),fan=o=>[0,1,2,3,4].map(i=>[m4((i-2)*.013,.044-Math.abs(i-2)*.002,i*.0012,0,0,-(i-2)*.17),(i*2+o)%7]);
  const K={b,home:DE?[-.25,-.648,2.06]:[-.28,-.746,3.43],play:DE?[0,-.70,1.34]:[0,-.76,2.80],t:0,ph:'home',s:0,n:0};b.position.set(...K.home);
  K.f={2:mk(fan(0)),3:mk(fan(3))};K.one=[mk([[m4(0,0,0,0,0,0),2]]),mk([[m4(0,0,0,0,0,0),5]])];
  const pl=[];for(let i=0;i<12;i++)pl.push([m4(.030+Math.sin(i*2.3)*.012,.0014+i*.0011,.040+Math.cos(i*3.1)*.012,-Math.PI/2,0,Math.sin(i*1.7)*.5),(i*3+1)%7]);K.pile=mk(pl);
  const dk=[];for(let i=0;i<14;i++)dk.push([m4(-.030,.0014+(13-i)*.0009,-.050,Math.PI/2,0,0),7]);K.deck=mk(dk);
  const sc=[];for(let i=0;i<12;i++)sc.push([m4(Math.sin(i*2.4)*.20,.002+i*.0006,Math.cos(i*4.1)*.24,i%3?-Math.PI/2:Math.PI/2,0,i*1.9),(i*3+2)%7]);K.sc=mk(sc);
  K.pile.position.y=K.deck.position.y=b.H;b.add(K.pile,K.deck);W.add(K.f[2],K.f[3],K.one[0],K.one[1],K.sc);for(const o of[K.pile,K.deck,K.f[2],K.f[3],...K.one,K.sc])o.visible=false;DK.K=K;}
const dkVis=k=>{const A=krAct(k);return!!A&&(A.G.visible||RUT.on&&RUT.k===k);};
/* ---- tugas ---- */
const DKN={2:DE?'Heinz':'Eddie',3:DE?'Hans':'Zeke'};
const dkMk=(st,nm,secs,ac,look,x)=>Object.assign({T:[st,nm,[[look,secs,ac,[0,0,0]]],'',undefined,'dk'],lt:0},x);
/* titik pandang di hadapan orang yang duduk (m): f ke depan, y dari lantai kapal */
function dkFt(k,st,f,y,z){const p=KRST[k][st].p,r=KRST[k][st].ry;return[p[0]-Math.sin(r)*f,y,p[2]-Math.cos(r)*f+(z||0)];}
function dkRest(k,o){const s=dkS(k),st=dkSt(),h=thS(k).sh,nv=dkNv(k),c=DK.C[k],F=(f,y,z)=>dkFt(k,st,f,y,z),lo=DE?-.45:-.30;
  const L=[];if(h>.42)L.push('pening','pening','pening');else if(h>.2&&nv>.4)L.push('pening');
  const lo2=saLow();if(lo2){if(c&&c.st==='home'&&h<.5)L.push('kopi','kopi',nv<.4?'kopi':'rehat');if(h<.3)L.push('roti');}else L.push('gosok','urut','oksi');L.push('rehat');if(DK.ls[k]&&L.some(q=>q!==DK.ls[k]))for(let i=L.length-1;i>=0;i--)if(L[i]===DK.ls[k])L.splice(i,1);const ct=DK.ct[k]=DK.ct[k]||{},V=L.filter(q=>(ct[q]||0)<({kopi:2,roti:1}[q]||9)),g=o||pickQ(V.length?V:['rehat']);DK.ls[k]=g;ct[g]=(ct[g]||0)+1;
  if(g==='pening')return dkMk(st,'Holding his head in his hands',rnd(15,22),'pening',F(.42,DE?-.66:-.62),{g});
  if(g==='kopi')return dkMk(st,'Pouring himself a coffee',21,'kopi',F(.40,lo),{g});
  if(g==='roti')return dkMk(st,DE?'Eating his bread and sausage':'Eating a sandwich',19,'roti',F(.45,lo),{g});
  if(g==='gula')return dkMk(st,'Chewing a stick of gum',9,'gula',F(.45,lo),{g});
  if(g==='but')return dkMk(st,'Tying his boot laces',10,'but',F(.40,DE?-.66:-.80),{g});
  if(g==='goggle')return dkMk(st,'Wiping his goggles',8,'goggle',F(1.2,DE?-.1:.1),{g});
  if(SAN[g]&&g!=='rehat')return dkMk(st,SAN[g][0],SAN[g][1],SAN[g][2],g==='gosok'?F(.45,lo):F(1.4,DE?.05:.15),{g});
  const q=dkMk(st,'Sitting down for a minute',0,'riba',[0,0,0],{g});q.T[2]=[[F(1.6,.10),rnd(4,6),'riba',[0,0,0]],[F(1.4,.05,s*1.3),rnd(4,6),'riba',[0,0,0]],[F(.6,-.62),rnd(3,5),'riba',[0,0,0]]];return q;}
function dkLihat(k){const s=dkS(k),z=DE?-.75:2.5;const q=dkMk('gun','Watching the others through the window',0,null,[0,0,0],{g:'lihat'});q.T[2]=[[[s*9,-.7,z-3],3.4],[[s*9,-.5,z+2.5],3.2],[[s*9,-.6,z-6],2.6]];return q;}
const dkLst=()=>'lantai';
/* tempat duduk semasa takeoff dan landing: berbeza setiap kali, dan kedua-duanya sentiasa berasingan (>= .9 m). Bangku bilik radio hanya muat seorang */
function dkBrace(k){if(!DK.ok||!KRST[2]||!KRST[2].lantai)return null;if(DK.bk!==state||!DK.bs){DK.bk=state;const N=DE?['duduk','lantai']:LB4?['lantai','peti','teman']:['bangku','lantai','peti','teman'],L=[],J=!DE&&KRST[1].rest.p;for(const a of N)for(const b of N){const p=KRST[2][a]&&KRST[2][a].p,q=KRST[3][b]&&KRST[3][b].p;if(!p||!q||a==='bangku'&&b==='bangku'||DE&&a==='teman'&&b==='teman')continue;const d=(u,v)=>Math.hypot(u[0]-v[0],u[2]-v[2]);if(d(p,q)<(DE?.62:.9)||J&&(d(p,J)<.7||d(q,J)<.7))continue;L.push([a,b]);}const V=L.filter(q=>!DK.bl||q[0]!==DK.bl[0]&&q[1]!==DK.bl[1]);DK.bs=DK.bl=pickQ(V.length?V:L);}
  const st=DK.bs[k-2],F=(f,y,z)=>dkFt(k,st,f,y,z);return[st,state==='takeoff'?'Braced for takeoff':'Braced for landing',[[F(1.5,.10),3.5,'riba',[0,0,0]],[F(1.1,-.25,.5),3,'riba',[0,0,0]],[F(1.2,.05,-.6),2.6,'riba',[0,0,0]]],''];}
function dkKad(){const K=DK.K;DK.gk=state;for(const k of[2,3]){const st=dkLst(),p=K.play;DK.T[k]=dkMk(st,'Playing cards with '+DKN[k],54,'kad',[p[0],p[1]+.20,p[2]],{g:'kad'});}K.ph='tunggu';K.t=0;K.s=0;K.n=0;K.L=rnd(34,46);}
/* kawan datang duduk di sebelah: menenangkan (tangan di bahu) atau tidur bersandar */
function dkPair(kind){const a=kind==='tidur'?(dkNv(2)>dkNv(3)?2:3):(thS(2).sh>thS(3).sh?2:3),b=5-a,st=dkSt();   /* a = yang duduk di tempat sendiri, b = kawan */
  const F=(k,s2,f,y,z)=>dkFt(k,s2,f,y,z);if(kind==='tidur'){DK.T[a]=dkMk(st,'Asleep on his friend\'s shoulder',34,'riba',F(a,st,.5,-.60),{g:'lentok'});DK.T[a].T[5]='doze';DK.T[b]=dkMk('teman','Letting his friend sleep',34,'riba',F(b,'teman',1.5,.15),{g:'bahu'});}
  else{DK.T[a]=dkMk(st,'Trying to calm down',22,'pening',F(a,st,.42,-.62),{g:'pening'});DK.T[b]=dkMk('teman','Sitting with his friend',22,'pujuk',F(b,'teman',.5,-.1,(KRST[a][st].p[2]-KRST[b].teman.p[2])*1.6),{g:'pujuk',a});}
  if(kind==='pujuk'&&DK.n<2)dkSay(4.5,b,CREW[b].name+': It is over. You did fine.');
  const Ra=hdBrain(a),Rb=hdBrain(b);DK.pr={a,b,kind,t:0};for(const R of[Ra,Rb])if(R)rutNext(R);}
/* dipanggil dari rutNext sebelum tugas biasa. true = tugas sudah ditetapkan */
function dkTask(a,R,pov){const k=a.k;if(k!==2&&k!==3||!DK.ok||!KRST[k])return false;const D=DK.T[k];
  if(R.gun||rutBrace()||!dkOk(k)||NET.role==='client'&&state!=='play'){if(D)dkDrop(k);return false;}
  const set=q=>{DK.T[k]=q;rutTask(q.T,R);R.lt=q.lt||0;R.lk=q.lk||0;R.last='';return true;};
  if(D){const A=krAct(k),dn=D.dn||R.cur===D.T&&R.lk>=D.T[2].length;if(!dn&&dkMay(k,D))return set(D);dkEnd(k);if(!dkMay(k))return false;if(D.g!=='lihat'&&DK.who!==k&&Math.random()<.30)return false;}
  if(dkWatch(k)&&state==='play'&&thL(k)>=2){const s=dkS(k),z=DE?-.75:2.5;rutTask(['stand','Watching both sides',[[[-s*8,.2,z-2.5],3.2],[[-s*8,.5,z+2],3.2],[[s*8,.3,z],2.4]],''],R);R.last='';return true;}
  if(!dkMay(k))return false;
  const f=k===2?3:2,both=dkOk(f)&&!dkCur(f)&&!(hdBrain(f)||{}).gun,L=thL(k);
  if(DK.pr&&(DK.pr.a===k||DK.pr.b===k))return false;
  if(DK.who===k)return set(dkRest(k));
  if(dkGnd()){const r=Math.random();if(both&&state==='takeoff'&&tkPh==='park'&&DK.gk!==state&&(!DK.T[f]||DK.T[f].g!=='kad')&&DK.K.ph==='home'&&tkT<4&&(DK.kr===undefined?(DK.kr=Math.random()):DK.kr)<.62){dkKad();const F=hdBrain(f);if(F&&F.cur)rutNext(F);return set(DK.T[k]);}
    return set(r<.56?dkLihat(k):dkRest(k,pickQ(['gula','but','goggle','rehat','kopi','gula','but'].filter(q=>q!==DK.ls[k]&&(q!=='kopi'||DK.C[k].st==='home')))));}
  if(L===0||L===1){const r=Math.random();
    if(rstate==='out'){const sk=Math.max(thS(k).sh,thS(f).sh)>.32;if(both&&thL(f)<=1&&(sk||saLow()&&L===0&&thL(f)===0)&&!DK.pr&&DK.n<2&&[2,3].every(q=>DK.C[q].st!=='cawan'&&DK.C[q].st!=='dua'&&DK.C[q].st!=='botol')&&r<(sk?.75:.38)){DK.n++;setTimeout0(()=>dkPair(sk?'pujuk':'tidur'));}
      if(r<.85)return set(dkRest(k));return false;}
    if(r<.45)return set(dkRest(k,pickQ((saLow()?['gula','but','goggle','kopi','rehat']:['gosok','urut','goggle','but','rehat','oksi']).filter(q=>q!=='kopi'||DK.C[k].st==='home'))));}
  return false;}
const DKQ=[];const setTimeout0=f=>DKQ.push(f);   /* dijalankan pada langkah berikutnya, dalam masa simulasi */
/* masih boleh duduk? */
function dkMay(k,D){if(!dkOk(k)||dkCur(k)||rutBrace())return false;if(dkGnd())return true;if(state!=='play'||thKn(k)||rutBomb())return false;const L=thL(k);if(DK.who===k)return true;if(D&&['kopi','roti','gula','lentok','bahu'].includes(D.g)&&!saLow())return false;if(L===0)return true;return L===1&&rstate==='out';}
function dkEnd(k){const D=DK.T[k];if(!D)return;DK.T[k]=null;const c=DK.C[k];if(c&&c.st!=='home'&&c.st!=='jatuh')c.bk=1;const r=DK.R[k];if(r)r.r.visible=r.g.visible=r.cl.visible=false;if(D.g==='kad'&&DK.K.ph!=='home')DK.K.ph='kemas',DK.K.t=0;if(DK.pr&&(DK.pr.a===k||DK.pr.b===k)){const o=DK.pr.a===k?DK.pr.b:DK.pr.a;DK.pr=null;const R=hdBrain(o);if(DK.T[o]){DK.T[o].dn=1;if(R&&R.cur===DK.T[o].T&&!R.gun)DKQ.push(()=>rutNext(R));}}}
/* terpaksa bangun mengejut: cawan jatuh, kad bertaburan */
function dkDrop(k){const D=DK.T[k];if(!D)return;const c=DK.C[k],hot=thKn(k)||state==='play'&&TH.near;
  if(c&&(c.st==='cawan'||c.st==='dua')&&hot){c.st='jatuh';c.v.set((k===2?1:-1)*rnd(.15,.5),rnd(.3,.8),rnd(-.4,.4));c.wv=rnd(6,11);c.fl=DE?-.695:k===2?-.80:-.72;c.sp=c.cof.visible;if(Math.random()<.4)dkSay(1.6,k,CREW[k].name+': There goes my coffee!');}
  if(D.g==='kad'&&DK.K.ph==='main'&&hot){const K=DK.K;K.ph='sepah';K.t=0;K.sc.visible=true;K.sc.position.set(K.play[0],K.play[1]+.002,K.play[2]);K.pile.visible=K.deck.visible=K.f[2].visible=K.f[3].visible=K.one[0].visible=K.one[1].visible=false;}
  dkEnd(k);const R=hdBrain(k);if(hot){DK.wa=1;if(R)R.lewat=1;}}
/* ---- tangan ---- */
const DKH={};for(const q of['pening','kopi','roti','gula','but','goggle','riba','kad','pujuk'])KJH[q]=DKH[q]=1;
for(const q of['kopi','roti','gula','but','kad'])KJF[q]=1;
const _dE=new THREE.Vector3(),_dF=new THREE.Vector3(),_dR=new THREE.Vector3();
/* titik relatif kepada mata: x kanan, y, f depan (m, skala badan) */
const dkP=(R,x,y,f,o)=>{const a=R.st&&R.w>.5?R.st.ry:R.by,s=Math.sin(a),c=Math.cos(a),S=KRSC[R.k],e=R.eye;return o.set(e.x+(c*x-s*f)*S,e.y+y*S,e.z+(-s*x-c*f)*S);};
/* titik pada pusat pinggul */
const dkH=(R,x,y,f,o)=>{const a=R.st&&R.w>.5?R.st.ry:R.by,s=Math.sin(a),c=Math.cos(a),S=KRSC[R.k],p=R.G.position,h=p.y+.93*S;return o.set(p.x+(c*x-s*f)*S,h+y*S,p.z+(-s*x-c*f)*S);};
const dkB=(R,i,x,y,z,o)=>{o.set(x,y,z);R.B[i].localToWorld(o);return R.W.worldToLocal(o);};
function dkHands(R,ac,q){const g=R.lt,k=R.k,M=_kjM,O=_kjO,D=DK.T[k],e=(a,b)=>kjS(a,b,g);R.kl=ac!=='but'&&!(ac==='kad'&&k===2&&DK.K&&(DK.K.ph==='tarik'||DK.K.ph==='tolak'));R.nt=R.nt||new THREE.Vector3();const T=q[1];
  const w23=k===2||k===3,kneeR=()=>w23?dkB(R,10,.005,.045,-.085,M):dkB(R,9,.03,k===4?-.10:-.22,-.095,M),kneeL=()=>w23?dkB(R,8,-.005,.045,-.085,O):dkB(R,7,-.03,k===4?-.10:-.22,-.095,O);
  if(SAN[ac]&&!['roti','gula','but','goggle','kopi','riba'].includes(ac))return saHands(R,ac,q,M,O,e,T,kneeR,kneeL);
  if(ac==='riba'){kneeR();kneeL();if(R.st&&R.st.po==='bangku'){dkB(R,9,.03,k===4?-.10:-.22,-.095,M);dkB(R,7,-.03,k===4?-.10:-.22,-.095,O);}return true;}
  if(ac==='pening'){const w=.012*Math.sin(KRON.t*1.1);dkP(R,.098,.030+w,.020,M);dkP(R,-.098,.030-w,.020,O);return true;}
  if(ac==='pujuk'){kneeR();kneeL();const B=D&&krAct(D.a);if(B&&B.eyeOk){const s=dkP(R,1,0,0,_dA).x;const h=B.eye;_dB.set(h.x+(R.G.position.x-h.x)*.0,h.y-.215*KRSC[B.k]+.012*Math.max(0,Math.sin(g*5)),h.z+Math.sign(R.G.position.z-h.z)*.10);_dB.x+=Math.sign(h.x)*.05;
      /* tangan yang sebelah kawan */const a=R.st?R.st.ry:R.by,sd=(Math.cos(a)*(h.x-R.eye.x)-Math.sin(a)*(h.z-R.eye.z))>0?1:0;const w=e(1.2,2.4)*(1-e(T-2,T-1));if(sd)M.lerp(_dB,w);else O.lerp(_dB,w);}return true;}
  if(ac==='but'){const c=Math.sin(g*3.2),b=12;dkB(R,b,.030+.030*Math.abs(c),.045+.012*c,-.120,M);dkB(R,b,-.030-.030*Math.abs(c),.045-.012*c,-.120,O);R.nt.copy(M).add(O).multiplyScalar(.5);return true;}
  if(ac==='goggle'){const w=e(.6,1.4)*(1-e(T-1.4,T-.6)),c=g*7;kneeR();kneeL();dkP(R,.035+.022*Math.sin(c),.085+.010*Math.cos(c),.105,_dA);M.lerp(_dA,w);return true;}
  if(ac==='roti'||ac==='gula'){const gu=ac==='gula',a=gu?1.0:1.2,b=gu?2.0:2.4;kneeR();kneeL();dkH(R,.07,.40,.17,_dA);   /* poket dada */M.lerp(_dA,e(.2,.9));dkP(R,.022,-.26,.26,_dA);M.lerp(_dA,e(a,b));dkP(R,-.030,-.26,.26,_dB);O.lerp(_dB,e(a,b));
    const bt=dkBite(g,T,gu);if(bt>0){dkP(R,.022,-.110,.140,_dA);M.lerp(_dA,bt);dkP(R,-.045,-.125,.150,_dB);O.lerp(_dB,gu?0:bt);}const fn=e(T-1.8,T-.8);if(fn>0){dkB(R,10,.005,.045,-.085,_dA);M.lerp(_dA,fn);dkB(R,8,-.005,.045,-.085,_dB);O.lerp(_dB,fn);}R.nt.copy(M);if(bt>.3)dkP(R,0,-.4,.8,R.nt);return true;}
  if(ac==='kopi'){const c=DK.C[k];kneeR();kneeL();if(!c)return true;const sd=dkSd(R,c),A=sd?M:O,B=sd?O:M;   /* A = tangan sebelah termos */
    _dC.set(c.h[0],c.h[1]+.155,c.h[2]);A.lerp(_dC,e(.2,1.2));dkP(R,sd?.10:-.10,-.43,.27,_dA);A.lerp(_dA,e(1.7,2.7));   /* angkat ke riba */
    dkP(R,sd?-.02:.02,-.30,.27,_dB);B.lerp(_dB,e(2.0,2.8));/* buka cawan */
    dkP(R,sd?-.085:.085,-.36,.27,_dB);B.lerp(_dB,e(3.4,4.0));const pr=e(4.1,4.5)*(1-e(6.1,6.5));if(pr>0){dkP(R,sd?.075:-.075,-.27,.27,_dA);A.lerp(_dA,pr);}
    _dC.set(c.h[0],c.h[1]+.155,c.h[2]);A.lerp(_dC,e(6.8,7.9));{const p=dkB(R,sd?10:8,sd?.005:-.005,.045,-.085,_dA);A.lerp(p,e(8.4,9.4));}
    const sp=dkSp(g,T);dkP(R,sd?-.055:.055,-.33,.24,_dB);B.lerp(_dB,e(6.9,7.6));if(sp>0){dkP(R,sd?-.035:.035,-.140,.155,_dB);B.lerp(_dB,sp);}
    /* pulangkan cawan ke atas termos */const bk=e(T-3.4,T-2.2);if(bk>0){_dC.set(c.h[0],c.h[1]+.245,c.h[2]);B.lerp(_dC,bk);dkB(R,sd?8:10,sd?-.005:.005,.045,-.085,_dA);B.lerp(_dA,e(T-1.5,T-.5));}
    if(D)D.sip=sp>.05;R.nt.copy(g<3||g>6.6&&g<8.2?A:B);if(sp>.3)dkP(R,0,-.25,.8,R.nt);return true;}
  if(ac==='kad'){const K=DK.K;kneeR();kneeL();if(!K)return true;const p=K.b.position,s=dkS(k);
    if(k===2&&(K.ph==='tarik'||K.ph==='tolak')){M.set(p.x-.02,p.y+K.b.H+.012,p.z-.125);R.nt.copy(M);return true;}
    if(K.ph==='main'){const w=kjS(.2,1.2,K.t);dkP(R,-.075,-.265,.265,_dB);O.lerp(_dB,w);dkP(R,.060,-.33,.24,_dA);M.lerp(_dA,w);const u=dkTurn(K,k);if(u>=0){dkP(R,-.030,-.225,.255,_dA);M.lerp(_dA,kjS(0,.22,u));_dA.set(p.x+.030,p.y+K.b.H+.035,p.z+.040);M.lerp(_dA,kjS(.34,.62,u));dkP(R,.060,-.33,.24,_dA);M.lerp(_dA,kjS(.74,1,u));}
      const me=u>=0,look=(Math.sin(KRON.t*.5+k*2)>.75);if(me&&u>.3)R.nt.set(p.x+.03,p.y+K.b.H,p.z+.04);else if(look){const F=krAct(5-k);if(F&&F.eyeOk)R.nt.copy(F.eye);}else R.nt.copy(O).add(_dB.set(0,.05,0));}
    else R.nt.set(p.x,p.y+K.b.H,p.z);return true;}
  return true;}
const dkSd=(R,c)=>{const a=R.st?R.st.ry:R.by;return(Math.cos(a)*(c.h[0]-R.G.position.x)-Math.sin(a)*(c.h[2]-R.G.position.z))>0?1:0;};
const dkPl=(g,L)=>{let m=0;for(const [a,b] of L)m=Math.max(m,kjS(a,a+.7,g)*(1-kjS(b-.7,b,g)));return m;};
const dkBite=(g,T,gu)=>gu?dkPl(g,[[4.2,5.6]]):dkPl(g,[[3.4,5.2],[7.0,8.8],[10.6,12.4],[14.2,16.0]]);
const dkSp=(g,T)=>dkPl(g,[[8.4,10.4],[12.0,14.0],[15.0,17.0]]);
/* giliran kad: setiap 3.6 s, seorang letak satu */
function dkTurn(K,k){const n=Math.floor((K.t-1.6)/3.6);if(K.t<1.6||n>=9)return-1;return(n%2?3:2)===k?((K.t-1.6)/3.6-n)*1.35>1?-1:((K.t-1.6)/3.6-n)*1.35:-1;}
/* ---- kedudukan barang selepas tangan siap ---- */
function dkAfter(dt){const v=RUT.on||!!walk||!!photo||REAL.on;for(const A of ACT){const k=A.k,R=hdBrain(k),D=DK.T[k],c=DK.C[k],r=DK.R[k];if(!r)continue;if(k!==2&&k!==3&&!D&&!c){r.r.visible=r.g.visible=r.cl.visible=false;continue;}const on=dkAt(k),ac=on&&R.cur[2][Math.min(R.lk,R.cur[2].length-1)][2],g=R?R.lt:0,T=on?R.cur[2][0][1]:0;A.G.updateMatrixWorld(true);
    if(c)c.b.visible=c.c.visible=v;
    /* kopi */
    if(!c){}else if(c.st!=='jatuh'){const sd=dkSd(A,c),home=()=>{c.b.position.set(...c.h);c.b.rotation.set(0,0,0);c.c.position.set(c.h[0],c.h[1]+.252,c.h[2]);c.c.rotation.set(Math.PI,0,0);c.cof.visible=false;};
      if(ac==='kopi'&&g>1.35&&g<T-1.9){const inB=g<7.95,h=g>2.95;c.st=inB?(h?'dua':'botol'):'cawan';
        if(inB){dkB(A,sd?6:4,(sd?1:-1)*.078,-.285,-.062,_dA);const w=kjS(1.35,1.6,g)*(1-kjS(7.7,7.95,g));_dB.set(...c.h);_dA.y-=.140;c.b.position.copy(_dB).lerp(_dA,w);const pr=kjS(4.1,4.6,g)*(1-kjS(6.0,6.5,g));dkTilt(A,c.b,(sd?1:-1)*pr*1.42,.16);}else{c.b.position.set(...c.h);c.b.rotation.set(0,0,0);}
        if(!h){dkUp(c.b,.252,_dA);c.c.position.copy(_dA);c.c.quaternion.copy(c.b.quaternion).multiply(_dQ.set(1,0,0,0));c.cof.visible=false;}
        else{dkB(A,sd?4:6,(sd?-1:1)*.074,-.300,-.112,_dA);_dA.y-=.026;const f=kjS(2.95,3.3,g),bk=kjS(T-2.35,T-1.9,g);dkUp(c.b,.194,_dB);_dC.copy(_dB).lerp(_dA,f);_dB.set(c.h[0],c.h[1]+.252,c.h[2]);c.c.position.copy(_dC).lerp(_dB,bk);const tp=dkSp(g,T),a=A.st.ry;_dQ.setFromAxisAngle(_dB.set(Math.cos(a),0,-Math.sin(a)),tp*.62);const fl=(1-kjS(3.0,3.5,g))+bk;c.c.quaternion.setFromAxisAngle(_dC.set(1,0,0),Math.PI*clamp(fl,0,1)).premultiply(_dQ);c.cof.visible=g>4.9&&g<16.4;c.cof.position.y=.036*Math.min(1,.35+(g-4.9)*.5)*(g>12?.72:1);
          const st=DK.st;if(g>4.75&&g<6.05&&v){dkUp(c.b,.224,_dA);dkSt2(_dA,_dB.copy(c.c.position).add(_dC.set(0,.036,0)));}else if(DK.sk===k&&st){st.visible=false;DK.sk=0;}
          if(DK.sk===undefined)DK.sk=0;if(g>4.75&&g<6.05)DK.sk=k;}
        dkSnd(R,A,g,[[1.35,.04],[2.95,.05],[4.8,.09],[7.9,.05],[T-2,.04]]);}
      else if(c.st!=='home'){/* tugas terputus dengan tenang: letak semula dengan cepat */c.rt=(c.rt||0)+dt;const u=kjS(0,.6,c.rt);_dA.set(...c.h);c.b.position.lerp(_dA,u);_dB.set(c.h[0],c.h[1]+.252,c.h[2]);c.c.position.lerp(_dB,u);if(DK.sk===k&&DK.st){DK.st.visible=false;DK.sk=0;}if(c.rt>.6||!v){c.st='home';c.rt=0;home();}}
      else home();}
    else{/* cawan jatuh, berguling, berhenti di lantai; kopi tertumpah */if(!c.set){c.b.position.set(...c.h);c.b.rotation.set(0,0,0);c.v.y-=9.8*dt;c.c.position.addScaledVector(c.v,dt);const p=c.c.position,lx=DE?.30:.41;if(Math.abs(p.x)>lx){p.x=Math.sign(p.x)*lx;c.v.x*=-.4;}if(p.y<c.fl+.034){p.y=c.fl+.034;if(c.v.y<-.5&&v&&!muted&&AC)noiseBurst(.05,'bandpass',2600,1900,Math.min(.16,-c.v.y*.05));c.v.y=Math.abs(c.v.y)>.4?-c.v.y*.32:0;c.v.x*=.86;c.v.z*=.93;if(c.sp){c.sp=0;dkSpill(p,c.fl);}c.cof.visible=false;}
        c.wv*=1-.7*dt;c.rl=(c.rl||0)+(c.v.z/.034+(p.y>c.fl+.04?c.wv:0))*dt;c.c.quaternion.setFromEuler(new THREE.Euler(c.rl,0,Math.PI/2,'ZXY'));if(p.y<=c.fl+.035&&Math.abs(c.v.z)<.02&&Math.abs(c.v.x)<.02&&!c.v.y)c.set=1;}}
    /* roti dan gula getah */
    {const f=ac==='roti'?r.r:ac==='gula'?r.g:null;r.r.visible=ac==='roti'&&g>.95&&g<T-1.4&&v;r.g.visible=ac==='gula'&&g>.8&&g<5.05&&v;if(f&&f.visible){dkB(A,6,.078,-.300,-.070,_dA);dkB(A,4,-.078,-.300,-.070,_dB);const a=A.st&&A.w>.5?A.st.ry:A.by,b=kjS(ac==='gula'?1.0:1.2,ac==='gula'?2:2.4,g);f.position.copy(_dA).lerp(_dB,.5*b*(ac==='gula'?.4:1));f.position.y+=.006;f.position.x-=Math.sin(a)*.030;f.position.z-=Math.cos(a)*.030;f.rotation.set(0,a,0);
        if(ac==='roti'){const n=(g>4.3)+(g>7.9)+(g>11.5)+(g>15.1),w=1-n*.24;f.scale.set(1,1,w);f.pap.visible=n<3;}else{f.gw.visible=g<3.4;f.gw.position.x=.012+Math.max(0,g-2.6)*.05;}}
      r.cl.visible=(ac==='goggle'||ac==='kaca')&&g>.5&&g<T-.5&&v;if(r.cl.visible){dkB(A,6,.078,-.325,-.075,_dA);r.cl.position.copy(_dA);r.cl.quaternion.copy(A.B[2].getWorldQuaternion(_dQ));A.W.getWorldQuaternion(_dQ);r.cl.quaternion.premultiply(_dQ.invert());}
      if(ac==='roti')dkSnd(R,A,g,[[1.2,.02],[2.2,.03]]);if(ac==='gula')dkSnd(R,A,g,[[2.7,.03]]);if(D)D.sipE=0;if(D&&ac!=='kopi')D.sip=ac==='roti'&&dkBite(g,T)>.05||ac==='gula'&&dkBite(g,T,1)>.05||ac==='roti'&&g>3;}}
  dkKadStep(dt,v);}
/* badan condong ikut kerja */
function dkLn(R,dt){let w=0;if(dkAt(R.k)){const q=R.cur&&R.cur[2][0][2];w=q==='pening'?.40:q==='but'?(DE?.30:.55):0;}R.dln=(R.dln||0)+(w-(R.dln||0))*Math.min(1,dt*1.6);return R.dln;}
function dkUp(g,h,o){return o.set(0,h,0).applyQuaternion(g.quaternion).add(g.position);}
/* senget ke arah sisi badan (untuk menuang), berpaksikan ketinggian h */
function dkTilt(A,g,an,h){const a=A.st?A.st.ry:A.by;_dC.set(-Math.sin(a),0,-Math.cos(a));_dB.copy(g.position);_dB.y+=h;g.quaternion.setFromAxisAngle(_dC,-an);_dC.set(0,-h,0).applyQuaternion(g.quaternion);g.position.copy(_dB).add(_dC);}
/* kopi mengalir */
function dkSt2(a,b){if(!DK.st){DK.st=new THREE.Mesh(new THREE.CylinderGeometry(.0028,.0022,1,6),dkMat(0x2a170b));DK.W.add(DK.st);}const m=DK.st;m.visible=true;_dC.subVectors(a,b);const l=_dC.length()||.01;m.position.copy(b).addScaledVector(_dC,.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(_dY,_dC.normalize());}
function dkSpill(p,y){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='rgba(34,18,8,.8)';for(let i=0;i<9;i++){g.beginPath();g.ellipse(32+Math.sin(i*2.1)*13,32+Math.cos(i*3.3)*11,6+i%4*2,5+i%3*2,i,0,7);g.fill();}const m=new THREE.Mesh(new THREE.PlaneGeometry(.20,.20).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.position.set(clamp(p.x,-.3,.3),y+.004,p.z);DK.W.add(m);(DK.sl=DK.sl||[]).push(m);}
function dkSnd(R,A,g,L){if(!(RUT.on&&RUT.k===A.k)||muted||!AC)return;for(let i=0;i<L.length;i++){const [t,v]=L[i];if(g>=t&&g<t+.3&&A.dks!==t){A.dks=t;if(v>.08)noiseBurst(1.2,'bandpass',900,1500,.035);else noiseBurst(.04,'bandpass',2100,1300,v);}}}
/* ---- permainan kad ---- */
function dkKadStep(dt,v){const K=DK.K;if(!K)return;const a=dkAt(2)&&DK.T[2].g==='kad',b=dkAt(3)&&DK.T[3].g==='kad',A=krAct(2);K.b.visible=v;K.t+=dt;const lerp=(p,q,u)=>{const a=clamp(u*2,0,1),b=clamp(u*2-1,0,1),out=Math.abs(p[0])>Math.abs(q[0]);K.b.position.set(p[0]+(q[0]-p[0])*(out?a:b),p[1]+(q[1]-p[1])*u,p[2]+(q[2]-p[2])*(out?b:a));};   /* bentuk L: ke tengah dahulu, kemudian ke tempat main, supaya tidak menembusi lutut */
  const hide=()=>{for(const o of[K.f[2],K.f[3],K.one[0],K.one[1]])o.visible=false;};
  if(K.ph==='tunggu'){if(a&&b){K.ph='tarik';K.t=0;}else if(!DK.T[2]&&!DK.T[3]){K.ph='home';}else if(K.t>26){for(const k of[2,3])if(DK.T[k]&&DK.T[k].g==='kad'){const R=hdBrain(k);DK.T[k].dn=1;if(R&&!R.gun)DKQ.push(()=>rutNext(R));}K.t=0;}}
  else if(K.ph==='tarik'){lerp(K.home,K.play,kjS(.9,2.4,K.t));if(K.t>1&&K.t-dt<=1&&RUT.on&&!muted&&AC)noiseBurst(.9,'lowpass',300,220,.10);if(K.t>2.8){K.ph='main';K.t=0;}}
  else if(K.ph==='main'){K.deck.visible=v&&K.t>.6;const n=clamp(Math.floor((K.t-1.6)/3.6+.50),0,9);K.pile.visible=v&&n>0;K.pile.geometry.setDrawRange(0,n*12);
    for(const k of[2,3]){const B=krAct(k),f=K.f[k],u=dkTurn(K,k),nh=5-Math.max(0,Math.floor((n+(k===2?1:0))/2));f.visible=v&&K.t>.9&&dkVis(k);if(f.visible){dkB(B,4,-.078,-.300,-.085,_dA);f.position.copy(_dA);f.up.set(0,1,0);_dB.copy(B.eye);f.geometry.setDrawRange(0,Math.max(1,nh)*12);DK.W.updateWorldMatrix(true,false);f.lookAt(DK.W.localToWorld(_dB));f.rotateX(-.10);}
      const o=K.one[k-2];o.visible=v&&u>.24&&u<.62;if(o.visible){dkB(B,6,.078,-.330,-.080,_dA);_dB.set(K.b.position.x+.03,K.b.position.y+K.b.H+.004,K.b.position.z+.04);const w=kjS(.50,.62,u);o.position.copy(_dA).lerp(_dB,w);o.rotation.set(-Math.PI/2,0,(k===2?-1:1)*Math.PI/2*(1-w)+w*.3,'YXZ');}
      if(u>.6&&K.lu!==Math.floor((K.t-1.6)/3.6)){K.lu=Math.floor((K.t-1.6)/3.6);if(RUT.on&&!muted&&AC)noiseBurst(.03,'bandpass',1800,1200,.05);}}
    if(K.t>1.6+9*3.6+1.4||state!=='takeoff'||tkPh!=='park'){hide();K.ph='tolak';K.t=0;K.w=1;if(!K.sd){K.sd=1;dkSay(.6,2,DE?'Hans: You cheat, Heinz. I just cannot prove it.':'Zeke: You cheat, kid. I just cannot prove it.');}}}
  else if(K.ph==='tolak'){K.deck.visible=K.pile.visible=v&&K.t<.6;lerp(K.play,K.home,kjS(.8,2.3,K.t));if(K.t>2.9){K.ph='home';K.lu=-1;for(const k of[2,3])if(DK.T[k]&&DK.T[k].g==='kad'){DK.T[k].dn=1;const R=hdBrain(k);if(R&&!R.gun)DKQ.push(()=>rutNext(R));}}}
  else if(K.ph==='kemas'){/* seorang terpaksa pergi dengan tenang: kad dikutip, kotak ditolak kaki */hide();K.deck.visible=K.pile.visible=v&&K.t<.4;if(!K.kp)K.kp=K.b.position.toArray();lerp(K.kp,K.home,kjS(.3,1.3,K.t));for(const k of[2,3])if(DK.T[k]&&DK.T[k].g==='kad'){const R=hdBrain(k);DK.T[k].dn=1;if(R&&!R.gun)DKQ.push(()=>rutNext(R));}if(K.t>1.4){K.kp=null;K.ph='home';K.lu=-1;}}
  else if(K.ph==='sepah'){hide();K.b.position.set(K.play[0]+(K.home[0]-K.play[0])*kjS(.1,.5,K.t),K.play[1]+(K.home[1]-K.play[1])*kjS(.1,.5,K.t),K.play[2]+(K.home[2]-K.play[2])*kjS(.1,.5,K.t));K.sc.visible=v;}
  else if(K.ph==='home'){hide();K.deck.visible=K.pile.visible=false;}
  if(K.ph==='sepah')K.sc.visible=v;}
/* ---- giliran rehat ---- */
function dkSay(d,k,m){TH.cq.push({t:d,k,m});}
function dkReset(){for(const k of[0,1,2,3,4,5,6,7,8,9]){DK.T[k]=null;const c=DK.C[k];if(c){c.st='home';c.set=0;c.rt=0;c.rl=0;}}DK.who=0;DK.q=0;DK.qn=rnd(26,36);DK.t=0;DK.sw=0;DK.pr=null;DK.n=0;DK.gk='';DK.ct={};DK.kr=undefined;DK.said={};DK.wa=0;DKQ.length=0;if(DK.K){DK.K.ph='home';DK.K.sd=0;DK.K.b.position.set(...DK.K.home);for(const o of[DK.K.pile,DK.K.deck,DK.K.f[2],DK.K.f[3],...DK.K.one,DK.K.sc])o.visible=false;}for(const m of DK.sl||[])DK.W.remove(m);DK.sl=[];if(DK.st)DK.st.visible=false;}
function dkStep(dt){if(!KRON.v)return;dkInit();if(!DK.ok)return;
  const ph=state==='takeoff'?'t':state==='play'?'p':state==='landing'?'l':'x';if(ph!==DK.ps){if(ph==='t'||ph==='x'||ph==='p'&&DK.ps!=='t')dkReset();if(ph==='p'){DK.q=0;DK.who=0;}DK.ps=ph;}
  while(DKQ.length)DKQ.shift()();
  /* permainan sudah lama berjalan semasa kita sampai: terus duduk, bukan baru hendak mula */
  if(state==='takeoff'&&tkPh==='park'&&tkT<1.2&&DK.K&&DK.K.ph==='tunggu'&&DK.T[2]&&DK.T[3]){for(const k of[2,3]){const R=hdBrain(k),A=krAct(k);if(R.cur!==DK.T[k].T)continue;R.s=A.s=R.to;R.v=0;A.st=KRST[k].lantai;R.w=A.w=1;A.by=A.st.ry;}DK.K.ph='main';DK.K.t=5.4;DK.K.b.position.set(...DK.K.play);}
  for(const k of[2,3]){const D=DK.T[k],R=hdBrain(k);if(D&&R&&R.cur===D.T){D.lt=R.lt;D.lk=R.lk;}if(D&&R&&(R.gun||rutBrace()||!dkOk(k)))dkDrop(k);}
  if(state==='play'&&NET.role!=='client'){const fk=flakRate>.5,hot=TH.near||TH.wr||fk||rutBomb()||P.fire.some(f=>f);if(hot){DK.q=fk&&!TH.near&&!TH.wr?Math.min(DK.q,Math.max(0,DK.qn-7)):0;if(TH.near)DK.qn=rnd(9,14);if(DK.who){const w=DK.who;DK.who=0;if(!TH.near&&!thKn(w)&&DK.T[w]){DK.T[w].dn=1;const R=hdBrain(w);if(R&&!R.gun)rutNext(R);}}DK.sw=0;}else DK.q+=dt;
    const dg=(rstate==='in'||rstate==='out')&&thBase0()>=2;if(!dg)DK.q=0;const ok=k=>dkOk(k)&&!dkCur(k),al=k=>{const c=crw(k);return CREW[k]&&!c.dead&&!c.hurt&&!(c.ox>0);};
    if(DK.who&&(!dg||!al(5-DK.who)||!ok(DK.who))){DK.who=0;}
    if(!DK.who&&!DK.sw&&dg&&!hot&&DK.q>DK.qn&&al(2)&&al(3)&&!DK.pr){const v=k=>thS(k).sh+dkNv(k)*.3+rnd(0,.25)-(DK.lw===k?.6:0),L=[2,3].filter(k=>ok(k)&&!thNeed(k)).sort((a,b)=>v(b)-v(a));if(L.length){const w=L[0];DK.who=w;DK.lw=w;DK.t=rnd(15,21);const s=thS(w);s.L=1;s.up=s.dn=0;const f=5-w,bad=s.sh>.4;if(!DK.said[w]){DK.said[w]=1;dkSay(.5,f,CREW[f].name+': '+(bad?'Sit down a minute. I have both windows.':'Take five. I will watch both sides.'));}const S=WS.k[w];if(S){S.on=false;}const R=hdBrain(w);if(R){R.gun=false;R.last='';rutNext(R);}}}
    else if(DK.who){DK.t-=dt;if(DK.t<0&&(DK.C[DK.who].st==='home'||DK.C[DK.who].st==='jatuh')){const w=DK.who,D=DK.T[w];DK.who=0;DK.sw=w;DK.swT=0;if(D){D.dn=1;}const R=hdBrain(w);if(R&&!R.gun)rutNext(R);}}
    else if(DK.sw){DK.swT+=dt;const A=krAct(DK.sw),R=hdBrain(DK.sw),g=rutCv(R.a).d[R.a.s.gun];if(!DK.tp&&Math.abs(R.s-g)<.05&&Math.abs(R.v)<.1&&A.w>.4){DK.tp=1;if(!A.ge&&!(RUT.tk&&RUT.k===DK.sw))A.ge={k:'tepuk',t:0,T:1.5};DK.swT=0;}if(DK.tp&&DK.swT>1.6||DK.swT>14){DK.tp=0;DK.sw=0;DK.q=DK.qn+.1;}}}
  else{DK.who=0;}
  if(DK.pr){DK.pr.t+=dt;if(DK.pr.t>60)DK.pr=null;}
  /* kepala condong ke bahu kawan */
  for(const k of[2,3]){const A=krAct(k),D=DK.T[k];if(!A)continue;let w=0;if(D&&dkAt(k)&&DK.pr&&D.g==='lentok'&&dkAt(5-k)){const a=A.st.ry,F=krAct(5-k);w=(Math.cos(a)*(F.G.position.x-A.G.position.x)-Math.sin(a)*(F.G.position.z-A.G.position.z))>0?-1:1;}if(k===2&&D&&D.g==='kad'&&(DK.K.ph==='tarik'&&DK.K.t<2.2||DK.K.ph==='tolak'&&DK.K.t>1))w=-1.6;A.ti=(A.ti||0)+(w-(A.ti||0))*Math.min(1,dt*1.1);}
  dkAfter(dt);}
/* tahap asas tanpa kesan rehat */
function thBase0(){return DKB(2);}
const DKB=k=>{const w=DK.who;DK.who=0;const L=thBase(k,0);DK.who=w;return L;};
/* yang berjaga menoleh ke tingkap sebelah juga */
function dkWatch(k){return DK.who&&DK.who===5-k&&!(RUT.tk&&RUT.k===k)&&!dkCur(k);}
/* pemain sedang menengok melalui mata penembak sisi: perjalanan tenang tidak dipercepat sangat, supaya sempat duduk */
const dkFf=()=>saF()>saC()-.02?saSlow():RUT.on&&(RUT.k===2||RUT.k===3)?1.3:2.2;
