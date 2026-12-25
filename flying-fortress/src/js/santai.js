/* ---------- SANTAI: krew lain (bukan penembak sisi) dan ketinggian ----------
   Tinggi (topeng oksigen): duduk, gosok tangan, urut bahu, periksa hos. Rendah (bawah ~2,950 m) atau di darat: makan, minum, tidur, muzik.
   Pilot dan co-pilot bergilir memegang kawalan; Jack keluar dari bola bila sudah rendah; Otto duduk bersama penembak sisi. */
const SA={fly:8,ft:30,said:{},n:{},ls:{},lo:0,hz:null,dv:0};
const saLow=()=>dkGnd()||state==='play'&&AL<2950;
const saOk=k=>k<8?dkOk(k):!(RUT.tk&&RUT.k===k)&&!(SH&&(SH.k===k||SH.v===k));
const saCalm=()=>state==='play'&&!TH.near&&!TH.wr&&!rutBomb()&&flakRate<.5;
/* pecahan perjalanan pulang; pantai sendiri dilepasi di fc */
const saF=()=>rstate==='finish'?1:rstate==='out'?(rs-sT)/Math.max(routeL-sT,1):-1,saC=()=>clamp((rcum[3]-sT)/Math.max(routeL-sT,1)||0,.42,.66);
/* seluruh kumpulan turun bersama selepas pantai: kedudukan relatif tidak berubah, hanya tanah yang mendekat */
function saSink(dt){if(NET.role==='client'||climbV>0||SG.on||!saCalm()&&AL>3400||saF()<0){SA.dv=0;return 0;}const a=saC()-.02,f=saF(),b=a+(1-a)*.40;if(f<a)return SA.dv=0;const lo=weather==='over'||weather==='fog'?3420:2620,to=5500+(lo-5500)*kjS(a,b,f),d=clamp((AL-to)*.6,0,140);SA.dv+=(d-SA.dv)*Math.min(1,dt*.8);return SA.dv*dt;}
/* laluan bola: keluar melalui pintu di belakang, bukan menembusi kubah */
if(!DE){const a=RUTA.find(q=>q.k===1);a.p=[[0,-1.50,-.10],[0,-.95,.30],[0,.12,.47],[.24,.22,.72],[.40,-.10,.98]];a.f=[-1.9,-1.75,-.66,-.80,-.80];a.s={gun:0,rest:4};}
else{const a=RUTA.find(q=>q.k===1);a.p.push([.08,.30,2.02]);a.f.push(-.655);a.s.lepak=a.p.length-1;}
function saStations(){if(DE&&KRST[1])KRST[1].lepak={p:[.10,-.655,2.10],ry:0,po:'duduk',s:KRSC[1],dk:1};}
const saHome=()=>rstate==='out'||rstate==='finish';
/* selepas pantai sendiri: peta bergerak lebih perlahan supaya ada masa untuk berehat, jauh atau dekat sasarannya */
function saSlow(){const w=[0,1,2,3,4,5,6,7].some(k=>crw(k).hurt)||P.sink>.4;if(w)return RUT.on?1:1.5;const n=(1-saC())*Math.max(routeL-sT,1)/(3.6*SPEED/90);return clamp(n/(RUT.on||REAL.on?66:46),.2,RUT.on?1:1.5);}
const saOut=()=>!DE&&state==='play'&&saHome()&&saLow()&&saCalm()&&thL(1)<=1&&!thKn(1);   /* Jack boleh berada di luar bola */
/* ---- senarai ---- */
const saMk=(k,st,g,nm,ac,secs,look,H)=>({g,T:[st,nm,[[look,secs,ac,H||[0,0,0]]],'',undefined,'dk'],lt:0});
const SAN={gosok:['Rubbing some warmth into his hands',7,'gosok'],urut:['Rubbing his stiff neck',8,'urut'],oksi:['Checking his oxygen hose',7,'oksi'],roti:[DE?'Eating his bread and sausage':'Eating a sandwich',19,'roti'],gula:['Chewing a stick of gum',9,'gula'],but:['Tying his boot laces',10,'but'],goggle:['Wiping his goggles',8,'goggle'],foto:['Looking at a picture of home',11,'foto'],kaca:['Wiping his window',8,'kaca'],kopi:['Pouring himself a coffee',21,'kopi'],regang:['Stretching his arms',7,'regang'],tunjuk:['Pointing out the other ships',6,'tunjuk'],lagu:['Listening to dance music on the radio',24,'lagu'],riba:['Taking a minute',11,'riba'],kad:['Watching the card game',9,'riba']};
/* [stesen, titik pandang biasa, titik pandang kerja tangan] */
const SAP=DE?{0:['seat',[0,.75,.5],[0,.05,-2.2]],1:['lepak',[0,.05,1.2],[.05,-.45,1.55]],5:['up',[.0,.40,-7.6],[.45,-.05,-6.25]],8:['seat',[-.2,.7,-14],[-.22,.25,-6.2]]}
 :{1:['rest',[-.5,.05,2.3],[0,-.45,.98]],4:['gun',[0,.60,14],[0,.42,10.75]],8:['seat',[-.3,.8,-16],[-.38,.35,-7.55]],9:['seat',[.3,.8,-16],[.38,.35,-7.55]],0:['ck',[0,.7,-12],[0,.25,-7.3]],5:['seat',[0,-.3,-13],[0,-.35,-10.0]],6:['table',[-.62,-.05,-8.74],[-.45,-.12,-8.74]],7:['desk',[-.75,.05,-1.3],[-.5,-.12,-1.3]]};
function saPick(k,o){const lo=saLow(),g0=dkGnd(),h=thS(k).sh,P=SAP[k],L=[];if(!P)return null;const n=SA.n[k]=SA.n[k]||{},add=(g,m,w)=>{if((n[g]||0)<(m||9)&&SA.ls[k]!==g)for(let i=0;i<(w||1);i++)L.push(g);};
  if(!lo){add('gosok');add('oksi',3);}add('urut',9,h>.3?3:1);
  if(k===8||k===9){if(!lo||!DE)add('tunjuk');if(!DE)add('regang');}
  else{if(k!==1||!DE)add('foto',1);if(lo){add('roti',1,g0?1:3);add('gula',2);}
    if(k===1){add('but',1);add('goggle',1);add('riba');if(!DE&&DK.K&&DK.K.ph==='main'){L.length=0;L.push('kad');}if(lo&&!DE&&!g0)add('regang',1,2);}if(k===4)add('kaca',2,2);if(k===5&&!DE)add('goggle',1);if(k===7&&lo&&DK.C[7]&&DK.C[7].st==='home')add('kopi',1,g0?1:4);if(DE&&k===0&&lo)add('lagu',2,4);}
  const g=o||(L.length?pickQ(L):null);if(!g)return null;n[g]=(n[g]||0)+1;SA.ls[k]=g;const N=SAN[g],hand=!['tunjuk','regang','urut','lagu','riba','kaca','oksi'].includes(g);let st=P[0],lk=hand?P[2]:P[1];
  if(g==='kad')lk=[...DK.K.play];
  if(DE&&k===0&&g==='lagu'){st='set';lk=[-.30,.10,-3.21];}
  if(DE&&k===1&&!g0&&thL(1)>1){st='aft';lk=hand?[0,-.1,.35]:[.3,.2,-.6];}
  if(g==='tunjuk')lk=!DE&&k===8?[-9,1.2,-14]:[9,1.2,-14];
  return saMk(k,st,g,N[0],N[2],N[1],lk,DE&&k===8?[-.12,.385,-6.105]:undefined);}
/* dipanggil dari rutNext. true = tugas sudah ditetapkan */
function saTask(a,R,pov){const k=a.k;if(k===2||k===3||!DK.ok||!SAP[k])return false;const D=DK.T[k];
  if(R.gun||rutBrace()||!saOk(k)||NET.role==='client'&&state!=='play'){if(D)dkEnd(k);return false;}
  const may=saMay(k),set=q=>{DK.T[k]=q;rutTask(q.T,R);R.lt=q.lt||0;R.lk=q.lk||0;R.last='';return true;};
  if(D){const dn=D.dn||R.cur===D.T&&R.lk>=D.T[2].length;if(!dn&&may)return set(D);dkEnd(k);}
  if(!DE&&(k===8||k===9)&&state==='play'){const fly=SA.fly===k;if(fly){const T=k===8?a.T[0]:a.T[2];if(Math.random()<.75){rutTask(T,R);return true;}return false;}
    if(may&&Math.random()<.8){const q=saPick(k);if(q)return set(q);}const L=a.T.filter(t=>t[2][0][2]!=='yoke');if(L.length){rutTask(pickQ(L),R);return true;}return false;}
  if(!DE&&k===1){if(state==='play'&&!saOut()){return false;}}
  if(!may)return false;const L=thL(k),lo=saLow(),p=(k===1?(DE?.55:1):dkGnd()?.38:L===0?.5:L===1?.42:.16)*(lo&&!dkGnd()?1.3:1);if(Math.random()>p)return false;
  if(DE&&k===5&&ckOn)return false;const q=saPick(k);if(!q||!pov&&q.T[0]!=='lepak'&&!krFree(R,q.T[0]))return false;return set(q);}
function saMay(k){if(dkCur(k)||rutBrace())return false;if(dkGnd())return true;if(!saCalm()||thKn(k))return false;const D=DK.T[k];if(D&&['roti','gula','kopi','lagu'].includes(D.g)&&!saLow())return false;if(k===1&&!DE)return saOut();return true;}
/* ---- tangan tambahan ---- */
for(const q of['gosok','urut','oksi','foto','kaca','regang','tunjuk','lagu'])KJH[q]=DKH[q]=1;
for(const q of['foto','kaca'])KJF[q]=1;
function saHands(R,ac,q,M,O,e,T,kR,kL){const g=R.lt,k=R.k;kR();kL();const w=e(.2,1.1)*(1-e(T-1.1,T-.2));
  if(ac==='gosok'){const s=Math.sin(g*13)*.024;dkP(R,.026,-.300,.215+s,_dA);dkP(R,-.026,-.300,.215-s,_dB);M.lerp(_dA,w);O.lerp(_dB,w);}
  else if(ac==='urut'){const c=Math.sin(g*4.2);dkP(R,k%2?-.085:.085,-.150-.012*c,-.030+.014*Math.cos(g*4.2),_dA);if(k%2)O.lerp(_dA,w);else M.lerp(_dA,w);}
  else if(ac==='oksi'){dkP(R,.030,-.190-.09*(.5+.5*Math.sin(g*1.3)),.165,_dA);M.lerp(_dA,w);dkP(R,-.045,-.310,.180,_dB);O.lerp(_dB,w);}
  else if(ac==='foto'){const wl=k===4&&!DE,py=wl?-.155:-.215,pz=wl?.225:.285;dkP(R,.062,py,pz,_dA);dkP(R,-.062,py,pz,_dB);const a=e(1.0,2.0)*(1-e(T-1.8,T-1.0));dkH(R,.07,.40,.17,_dC);M.lerp(_dC,e(.1,.9)*(1-e(T-.7,T)));M.lerp(_dA,a);O.lerp(_dB,a);R.nt.copy(M).add(O).multiplyScalar(.5);R.nt.y+=.05;if(g<1.2||g>T-1.2)R.nt.copy(M);}
  else if(ac==='kaca'){const c=g*4.4;_dA.set(.16+.085*Math.cos(c),.80+.055*Math.sin(c),SA.gz||10.74);M.lerp(_dA,w);R.nt.copy(_dA);dkP(R,-.13,-.40,.20,_dB);O.lerp(_dB,w);}
  else if(ac==='regang'){const u=e(.4,2.2)*(1-e(T-2.4,T-.8));dkP(R,.27,-.06,.24,_dA);dkP(R,-.27,-.06,.24,_dB);M.lerp(_dA,u);O.lerp(_dB,u);}
  else if(ac==='tunjuk'){const l=R.k===8&&!DE;dkP(R,l?-.20:.20,-.10,.42,_dA);if(l)O.lerp(_dA,w);else M.lerp(_dA,w);}
  else if(ac==='lagu'){const c=Math.sin(KRON.t*4.6);dkP(R,-.100,.012+.004*c,-.018,_dB);O.lerp(_dB,w);dkB(R,9,.03,-.22,-.105+.018*Math.max(0,c),_dA);M.copy(_dA);}
  if(DE&&k===8){const s=_dC;ykHand(R,'yoke',s,true);O.copy(s);}   /* juruterbang tunggal: tangan kiri kekal pada roda */
  return true;}
const saRadio=()=>DE&&RUT.on&&DK.T[0]&&DK.T[0].g==='lagu'&&dkAt(0)&&RUT.k===0?.42:0;
/* gambar rumah: satu keping, dalam tangan orang yang sedang melihat */
function saFoto(){let on=null;for(const A of ACT){const R=hdBrain(A.k),D=DK.T[A.k];if(D&&D.g==='foto'&&dkAt(A.k)&&R.lt>.85&&R.lt<11-.75&&(A.G.visible||RUT.on&&RUT.k===A.k)){on=A;if(RUT.on&&RUT.k===A.k)break;}}
  if(!SA.fo){if(!on)return;const c=document.createElement('canvas');c.width=160;c.height=120;const g=c.getContext('2d');g.fillStyle='#e8dfc8';g.fillRect(0,0,160,120);const s=g.createLinearGradient(0,8,0,112);s.addColorStop(0,'#c9b48c');s.addColorStop(.6,'#a98f66');s.addColorStop(1,'#6e5a3c');g.fillStyle=s;g.fillRect(8,8,144,104);g.fillStyle='#4b3a26';g.beginPath();g.moveTo(34,58);g.lineTo(70,34);g.lineTo(106,58);g.fill();g.fillStyle='#8f7750';g.fillRect(42,58,56,34);g.fillStyle='#3c2e1e';g.fillRect(64,70,12,22);g.fillRect(48,64,9,9);g.fillRect(83,64,9,9);g.fillStyle='#54422c';g.beginPath();g.arc(126,58,17,0,7);g.fill();g.fillRect(123,70,6,24);for(const [x,h] of[[22,18],[30,14],[112,17]]){g.fillStyle='#2e2317';g.fillRect(x-3,98-h,6,h);g.beginPath();g.arc(x,95-h,3.4,0,7);g.fill();}
    SA.fo=new THREE.Mesh(new THREE.PlaneGeometry(.115,.086),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));DK.W.add(SA.fo);}
  SA.fo.visible=!!on;if(!on)return;const R=hdBrain(on.k),b=kjS(1.0,1.8,R.lt)*(1-kjS(11-1.6,11-.9,R.lt));dkB(on,6,.074,-.330,-.075,_dA);dkB(on,4,-.074,-.330,-.075,_dB);SA.fo.position.copy(_dA).lerp(_dB,.5*b);SA.fo.position.y+=.030;SA.fo.up.set(0,1,0);_dC.copy(on.eye);DK.W.updateWorldMatrix(true,false);DK.W.localToWorld(_dC);SA.fo.lookAt(_dC);}
/* pintu bola: gelang dan daun pintu di cerun belakang kubah */
function saHatch(){if(DE||!ACT[0])return;const A=krAct(1);if(!A||!A.p)return;if(!SA.ht){const G=SA.ht=new THREE.Group(),h=new THREE.Mesh(new THREE.CircleGeometry(.235,28),new THREE.MeshBasicMaterial({color:0x07080a})),r=new THREE.Mesh(new THREE.TorusGeometry(.240,.013,8,32),new THREE.MeshLambertMaterial({color:0x6d7468}));G.add(h,r);G.position.set(0,-.485,.375);G.rotation.x=-1.02;
      const l=SA.hd=new THREE.Group(),d=new THREE.Mesh(new THREE.CylinderGeometry(.238,.238,.014,28).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({color:0x5d6a58}));d.position.x=.24;const kn=new THREE.Mesh(new THREE.TorusGeometry(.030,.006,6,14,Math.PI),new THREE.MeshLambertMaterial({color:0x2c2f2c}));kn.position.set(.40,0,.008);kn.rotation.x=Math.PI/2;l.add(d,kn);l.position.set(-.24,0,.012);G.add(l);ACT[0].W.add(G);}
  const L=rutCv(A.a),u=A.s/(L.tot||1),mid=u>.04&&u<.80||A.to<A.s-.2;SA.ho=(SA.ho||0)+clamp((mid?1:0)-(SA.ho||0),-1.3*dtS,2.2*dtS);SA.hd.rotation.y=-SA.ho*2.15;SA.ht.visible=RUT.on||!!walk||!!photo;}
let dtS=1/30;
/* ---- setiap bingkai ---- */
function saStep(dt){if(!KRON.v||!DK.ok)return;dtS=dt;const ph=state;if(ph!==SA.ph){if(ph==='takeoff'||ph==='menu'||ph==='play'&&SA.ph!=='takeoff'){SA.n={};SA.ls={};SA.said={};SA.fly=8;SA.ft=rnd(18,30);}SA.ph=ph;SA.lo=0;}
  for(const A of ACT){const k=A.k;if(k===2||k===3)continue;const D=DK.T[k],R=hdBrain(k);if(!D||!R)continue;if(R.cur===D.T){D.lt=R.lt;D.lk=R.lk;}if(R.gun||rutBrace()||!saOk(k)||!saMay(k)){dkEnd(k);if(R.cur===D.T&&!R.gun)rutNext(R);}}
  if(state==='takeoff'&&tkPh==='park'&&!DE&&DK.K&&DK.K.ph==='main'&&!SA.said.j0&&tkT>1){SA.said.j0=1;const R=hdBrain(1);if(R&&!R.gun&&!(DK.T[1]&&DK.T[1].g==='kad')){dkEnd(1);DKQ.push(()=>rutNext(R));}}
  if(state==='takeoff'&&tkPh==='park'&&!DE&&!SA.said.jc&&tkT>6&&DK.T[1]&&DK.T[1].g==='kad'&&NET.role!=='client'){SA.said.jc=1;TH.cq.push({t:.1,k:-1,m:'Jack: Watch his sleeves, Eddie. He did that to me last week.'});}
  if(state==='play'&&NET.role!=='client'){const say=(id,d,m)=>{if(!SA.said[id]){SA.said[id]=1;TH.cq.push({t:d,k:-1,m});}},q=saHome()&&saCalm();
    if(q&&!SA.lo&&AL<2950){SA.lo=1;KB.sg=Math.min(KB.sg,rnd(4,8));say('lo',.2,DE?'Pilot: Passing three thousand metres. Masks off, if you like.':'Pilot: Passing ten thousand feet. You can take your masks off.');for(const A of ACT){const R=hdBrain(A.k);if(R&&!R.gun&&!DK.T[A.k]&&!(RUT.tk&&RUT.k===A.k))DKQ.push(()=>rutNext(R));}}
    if(!DE&&saOut()&&!SA.said.jk&&SA.lo){say('jk',5,'Jack: Climbing out of the ball. My knees are screaming.');}
    /* bertukar pegang kawalan */
    if(!DE&&saCalm()&&rstate!=='form'&&(SA.ft-=dt*Math.max(1,ff*.8))<0&&!SH&&saOk(8)&&saOk(9)){SA.ft=rnd(24,38);SA.fly=17-SA.fly;if(SA.fly===9)say('f9',.1,'Pilot: Your airplane. My arms are dead.');else say('f8',.1,'Pilot: I have her again. Thanks.');for(const k of[8,9]){const R=hdBrain(k);dkEnd(k);if(R&&!R.gun)DKQ.push(()=>rutNext(R));}}
    if((TH.near||rutBomb())&&SA.fly===9){SA.fly=8;SA.ft=rnd(20,30);for(const k of[8,9]){const R=hdBrain(k);dkEnd(k);if(R)DKQ.push(()=>rutNext(R));}}
    if(DE){const D=DK.T[0],E=DK.T[1];if(D&&D.g==='lagu'&&dkAt(0)&&D.lt>4)say('lg',.1,'Willi: Found some music. Listen to that.');if(E&&E.T[0]==='lepak'&&dkAt(1)&&!dkGnd())say('ot',.1,'Otto: Move over, boys. I am sitting down.');}
    else{const D=DK.T[4];if(D&&D.g==='roti'&&dkAt(4)&&D.lt>3)say('wt',.1,'Walt: Low enough to breathe. First sandwich of the day.');}}
  saFoto();saHatch();}
/* pasangan yang berkongsi: pemberi, penerima, barang, stesen, titik serah */
const SAX=DE?[{k:5,v:8,kind:'choc',g:'up',r:'seat',M:[-.02,.42,-5.98]}]:[{k:0,v:8,kind:'cup',g:'ck',r:'seat',M:[-.115,.56,-6.97]},{k:0,v:9,kind:'cup',g:'ck',r:'seat',M:[.085,.56,-6.99]},{k:5,v:6,kind:'choc',g:'map',r:'table',M:[-.13,-.10,-8.90]}];
const SAL={'0':['Hank: Coffee for the front office. Careful, it is hot.','Pilot: Hank, you are a gentleman.'],'5':DE?['Karl: Chocolate. Open your hand.','Pilot: Thank you, Karl. Eyes front.']:['Frank: Here, Ray. Half of it is yours.','Ray: Bless you, Frank. I owe you one.']};
function saShare(){if(!saLow()||state!=='play'||!saHome()||DE&&ckOn)return null;SA.sx=(SA.sx||0)+1;const L=SAX.filter(q=>kbFree(q.k)&&kbFree(q.v)&&!(DK.T[q.k]&&DK.T[q.k].g==='roti'))
  .filter(q=>q.v<8||SA.fly!==q.v||DE);return L.length?pickQ(L):null;}
