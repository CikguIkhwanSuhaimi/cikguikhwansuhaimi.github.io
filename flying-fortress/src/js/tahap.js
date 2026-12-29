/* ---------- TAHAP: SAFE 0, AWARE 1, DANGER 2, COMBAT 3. Setiap orang ada tahapnya sendiri; naik cepat, turun lambat, dan merebak melalui interkom ---------- */
const TH={k:[],av:0,it:[],ok:false,ft:0,ck:0,cq:[],sd:{},fo:0,near:false,wr:false};
const thS=k=>TH.k[k]||(TH.k[k]={L:0,kn:0,ht:-1,up:0,dn:0,off:rnd(-.035,.035),sh:0,x:0,pt:0});
const thL=k=>TH.k[k]?TH.k[k].L:0;
/* dia tahu ada pejuang: nampak sendiri, atau diberitahu */
const thKn=k=>!!(TH.k[k]&&TH.k[k].kn>0);
function thReset(){for(const s of TH.k)if(s)Object.assign(s,{L:0,kn:0,ht:-1,up:0,dn:0,off:rnd(-.035,.035),sh:0,x:0,pt:0,st:0});TH.ft=TH.ck=TH.fo=0;TH.cq.length=0;TH.sd={};for(const q of TH.it)if(q){q.m=0;q.d=0;}for(const s of TH.tl||[])s.o=0;}
/* tahap asas ikut kawasan. off = beza orang: ada yang bersedia awal, ada yang lewat */
function thBase(k,o){if(state!=='play')return state==='takeoff'&&rutBrace()?1:0;if(rstate==='form')return 0;if(rstate==='bomb')return 2;let L=0;
  if(rstate==='in'){const f=rs/Math.max(sT,1)+o;L=f<(DE?.05:.14)?0:f<.27?1:2;}else if(rstate==='out'&&!plnDeep())L=0;else if(rstate==='out'){const f=(rs-sT)/Math.max(routeL-sT,1)+o;L=f<.52?2:f<.74?1:0;}
  if(flakRate>.6)L=Math.max(L,2);if(TH.wr)L=Math.max(L,2);if(P.hp<35)L=Math.max(L,1);if(plnEm())return 2;return DK.who===k?Math.min(L,1):L;}
function thSees(k){const o=TV[k];if(!o)return k>7;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const q=f.m.position;if(q.distanceTo(o)<1600&&(GLIM[k]?wArc(k,q.x-o.x,q.y-o.y,q.z-o.z):true))return true;}return false;}
function thStep(dt){if(!KRON.v||!ACT.length)return;if(state!=='play'){if(TH.ps==='play')thReset();TH.ps=state;thItems(dt);return;}if(TH.ps!=='play'){thReset();TH.ps='play';}
  TH.near=!!krFoe();TH.wr=RG.wn>0&&rstate!=='finish';if(!TH.near)for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.m.position.lengthSq()<2700*2700){TH.wr=true;break;}
  const deaf=NY.mute>0;let knew=0,n=0,sum=0;for(const A of ACT)if(thKn(A.k))knew++;
  for(const A of ACT){const k=A.k,s=thS(k),c=crw(k)||{},ld=c.sk?c.sk.lead:.8,nv=c.sk?c.sk.nerve||0:.2;if(c.dead)continue;
    if(TH.near){if(s.kn<=0){const v=thSees(k)&&Math.random()<dt*srbSee()*(.8+1.8*ld)*[.4,.8,2,3][s.L];if(v){s.kn=5;knew++;}
        else if(knew&&!deaf){if(s.ht<0)s.ht=rnd(.2,.7)*[2.4,1.5,.7,.4][s.L]*(1.4-.5*ld);else if((s.ht-=dt)<=0)s.kn=5;}
        else if(knew&&deaf&&(k===2||k===3)&&thKn(5-k)){if(s.ht<0)s.ht=rnd(1.8,3.2);else if((s.ht-=dt)<=0){s.kn=5;const B=krAct(5-k);if(B&&!B.ge&&!(RUT.tk&&RUT.k===B.k))B.ge={k:'tepuk',t:0,T:1.3};}}}   /* interkom mati: kawan di sebelah menepuk bahu */
      else{s.kn=5;s.ht=-1;}}
    else{s.kn=Math.max(0,s.kn-dt);s.ht=-1;}
    const b=s.kn>0?3:thBase(k,s.off);
    if(b>s.L){if(s.up<=0)s.up=b===3?.05:rnd(.3,4.5)*(1.3-.6*ld);else if((s.up-=dt)<=0){if(b===3&&s.L<2&&!TH.sd.x){TH.sd.x=1;thSay(rnd(.4,1),k,DE?{2:'They caught us napping!',3:'Where did they come from?',1:'Where did they come from?'}:{2:'They caught us napping!',3:'Where did they come from?',4:'Where did they come from?'});}s.L=b;s.up=0;s.dn=0;if(b<3){const R=thBr(k);if(R&&!R.gun&&!R.tk&&!(HELP&&HELP.k===k)&&!(SH&&(SH.k===k||SH.v===k))&&R.cur&&R.cur[5]!=='helm'&&(thNeed(k)||['peti','sandar'].includes(R.cur[0])||R.cur[5])){R.last='';rutNext(R);}}}}
    else if(b<s.L){s.up=0;if(s.dn<=0)s.dn=s.L===3?rnd(9,18)*(1.35-.55*ld)+nv*8:rnd(5,20);else if((s.dn-=dt)<=0){if(s.L===3)s.sh=Math.max(s.sh,clamp(.35+nv*.7+(1-ld)*.4-(k===8?.3:0),.15,1));s.L--;s.dn=0;}}
    else s.up=s.dn=0;
    if(s.L<3)s.sh=Math.max(0,s.sh-dt/(38+42*nv));   /* tangan menggeletar selepas bertempur, reda perlahan */
    s.x+=((s.L===3?1:s.L===2?.35:s.L===1?.15:0)+s.sh*.5-s.x)*Math.min(1,dt*.8);if(k<8){sum+=s.L;n++;}}
  TH.av=n?sum/n:0;
  /* juruterbang: helmet sebelum pantai; panggil semua selepas serangan reda */
  if(NET.role!=='client'){const f=rstate==='in'?rs/Math.max(sT,1):-1;if(!TH.sd.h&&(JV?f>.115&&f<.26:plnCo(55,.7))&&!TH.near&&performance.now()>exBusy){TH.sd.h=1;radio('Pilot: Enemy coast coming up. Helmets on, everybody.');}
    if(!TH.sd.e&&rstate==='out'&&plnDeep()&&(rs-sT)/Math.max(routeL-sT,1)>.60&&!TH.near&&!TH.wr&&P.hp>30&&performance.now()>exBusy){TH.sd.e=1;radio('Pilot: Friendly coast ahead. You can ease up a little.');}
    if(TH.near){TH.ft+=dt;TH.ck=rnd(7,11);TH.cq.length=0;}else if(TH.ft>9&&!TH.wr&&!rutBomb()){if((TH.ck-=dt)<=0){TH.ft=0;if(TH.fo<3&&performance.now()>exBusy-1500){TH.fo++;thCheck();}}}
    for(let i=TH.cq.length-1;i>=0;i--){const q=TH.cq[i];if((q.t-=dt)>0)continue;TH.cq.splice(i,1);const c=crw(q.k);if(q.k>=0&&(!c||c.dead||c.hurt||c.ox>0))continue;radio(q.m);}}
  thItems(dt);}
function thSay(d,k,M){const c=crw(k);if(M[k]&&c&&['Zeke','Eddie','Walt','Hans','Heinz','Otto'].includes(c.name))TH.cq.push({t:d,k,m:c.name+': '+M[k]});}
/* selepas serangan: Pilot tanya, yang menjawab ikut siapa yang paling terkesan dan siapa yang tenang */
const THQ=DE?{0:'Willi: Dorsal is fine. Just catching my breath.',1:'Otto: Ventral is fine. A little sweaty down here.',2:'Hans: Left beam, still in one piece.',3:'Heinz: I am fine. My hands will not stop shaking.',5:'Karl: Nose is fine. That was close.'}
 :{0:'Hank: Top is fine. Just catching my breath.',1:'Jack: Ball is fine. A little sweaty down here.',2:'Zeke: Left waist, still in one piece.',3:'Eddie: I am fine. My hands will not stop shaking.',4:'Walt: Tail is fine. My knees are complaining.',5:'Frank: Nose is fine. That was close.',6:'Ray: I am fine. I broke my pencil.',7:'Dan: Radio is fine. Everybody breathe.'};
function thCheck(){const L=Object.keys(THQ).map(Number).filter(k=>{const c=crw(k);return c&&!c.dead&&!c.hurt&&THQ[k].startsWith(c.name+':')&&!GOFF.has(k);}).sort((a,b)=>thS(b).sh-thS(a).sh);if(!L.length)return;exBusy=performance.now()+17000;radio('Pilot: That is the last of them. Check in, everybody.');
  const S=[L[0],...L.slice(1).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);let t=rnd(3.4,4.2);for(const k of S){TH.cq.push({t,k,m:THQ[k]});t+=rnd(2.8,3.6);}
  if(S.includes(3)&&crw(0)&&crw(0).name===(DE?'Willi':'Hank')&&!S.includes(0))TH.cq.push({t:t+.3,k:0,m:(DE?'Willi':'Hank')+': Breathe slow, kid. It passes.'});}
/* ---- barang: helmet dan vest tergantung pada dinding sebenar, tali pengikat senapang, surat ---- */
/* k: [stesen, titik asal sinar, arah] dalam meter */
const THH=DE?{2:['box',[-.40,.34,-1.20],[-1,0,0]],3:['box',[.40,.34,-1.20],[1,0,0]],5:['seat',[.05,-.05,-7.10],[1,0,0]]}
 :{2:['box',[-.35,.30,1.90],[-1,0,0]],3:['box',[.35,.34,3.40],[1,0,0]],4:['gun',[0,.22,10.05],[-1,0,0]],5:['seat',[0,.47,-9.62],[1,0,0]],7:['desk',d7v(-.30,.52,-1.76),[-D7Y,0,0]]};
function thHelm(){const de=DE,c=de?0x4b5049:0x4c5233,g=new THREE.Group(),m=new THREE.MeshPhongMaterial({color:c,shininess:14,specular:0x2a2a24,side:THREE.DoubleSide}),d=new THREE.SphereGeometry(1,26,14,0,Math.PI*2,0,Math.PI*.56);
  const P0=d.attributes.position;for(let i=0;i<P0.count;i++){let x=P0.getX(i),y=P0.getY(i),z=P0.getZ(i);const low=clamp((.35-y)/.5,0,1),bk=clamp(z*1.2+.2,0,1),sd=Math.abs(x);
    let X=x*.132,Y=.128+y*.128,Z=-.040+z*.152;Y-=low*(.052*sd+.046*bk);if(de){X*=1+low*(.10+.10*sd);Z+=low*(z<0?-.020:.026*bk);}else{X*=1+low*.03;Z+=low*(z<0?-.008:0);}P0.setXYZ(i,X,Y,Z);}d.computeVertexNormals();g.add(new THREE.Mesh(d,m));
  if(!de){const f=new THREE.MeshPhongMaterial({color:0x444a2e,shininess:10,specular:0x202018});for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),f);e.scale.set(.016,.052,.050);e.position.set(s*.130,.075,-.030);e.rotation.z=s*.12;g.add(e);}}
  const st=new THREE.MeshLambertMaterial({color:de?0x3a2a1c:0x6b6540});for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(.004,.120,.016),st);b.position.set(s*.112,.000,-.045);b.rotation.z=s*.22;g.add(b);}return g;}
/* vest anti serpihan: kulit torso badan sebenar, dikembangkan ikut normal supaya muat tepat */
function thVest(){const p=krG.attributes.position,n=krG.attributes.normal,sI=krG.attributes.skinIndex,sW=krG.attributes.skinWeight,I=krG.index.array,on=i=>{const b=sW.getY(i)>sW.getX(i)?sI.getY(i):sI.getX(i),x=p.getX(i),y=p.getY(i);return b===1&&y>1.10&&y<1.435&&Math.abs(x)<.172;},V=[],N=[],C=[],mp={},ix=[];
  for(let q=0;q<I.length;q+=3){const t=[I[q],I[q+1],I[q+2]];if(!t.every(on))continue;for(const i of t){if(mp[i]===undefined){mp[i]=V.length/3;const o=.024;V.push(p.getX(i)+n.getX(i)*o,p.getY(i)-1.06+n.getY(i)*o*.4,p.getZ(i)-.01+n.getZ(i)*o);N.push(n.getX(i),n.getY(i),n.getZ(i));const k=.86+.14*Math.sin(p.getY(i)*88);C.push(.31*k,.315*k,.20*k);}ix.push(mp[i]);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(ix);return new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));}
const _thA=new THREE.Vector3(),_thB=new THREE.Vector3(),_thQ=new THREE.Quaternion(),_thR=new THREE.Quaternion(),_thM=new THREE.Matrix4(),_thN=new THREE.Matrix4(),_thS=new THREE.Vector3();
function thRay(o,d,far){const m=P.m.userData.intM;if(!m)return null;P.m.updateMatrixWorld(true);const a=P.m.localToWorld(new THREE.Vector3(o[0],o[1],o[2]/BZ)),b=new THREE.Vector3(...d).transformDirection(P.m.matrixWorld),h=[];m.raycast(new THREE.Raycaster(a,b,.02,far),h);h.sort((x,y)=>x.distance-y.distance);return h.length?h[0].distance:null;}
function thInit(){if(TH.ok||!P.m.userData.intM||!krG)return;TH.ok=true;const W=ACT[0].W;
  for(const k0 in THH){const k=+k0,[st,o,d]=THH[k],r=thRay(o,d,.80);if(r===null||r<.12)continue;const sx=d[0],A=krAct(k);if(!A)continue;
    const peg=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.10,8).rotateZ(Math.PI/2),new THREE.MeshLambertMaterial({color:0x2a2c28}));peg.position.set(o[0]+sx*(r-.05),o[1]+.03,o[2]);W.add(peg);
    const mk=(g,bone,p,q,s)=>{g.scale.setScalar(s);W.add(g);return{k,st,g,bone,p,q,m:0,d:0,s};};
    /* helmet tergantung: bukaan menghadap dinding, tepi atas pada cangkuk */
    const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,sx*Math.PI/2)),S=KRSC[k];TH.it.push(mk(thHelm(),2,new THREE.Vector3(o[0]+sx*(r-.035),o[1]-.075,o[2]+.04*S),q,S));
    if(!DE&&(k===2||k===3))TH.it.push(mk(thVest(),1,new THREE.Vector3(o[0]+sx*(r-.16),o[1]-.44,o[2]-.02),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),sx>0?Math.PI/2:-Math.PI/2),S));}
  /* tali pengikat senapang sisi: dari badan senapang ke dinding */
  TH.tl=[];const web=new THREE.MeshLambertMaterial({color:DE?0x5a5a48:0x7d7650,side:THREE.DoubleSide});for(const k of[2,3]){const sx=k===2?-1:1,pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[k];if(!pv)continue;const z=pv.position.z*BZ+(DE?.30:.12),y=DE?.10:-.26,r=thRay([sx*.45,y,z],[sx,0,0],.7);if(r===null)continue;const b=new THREE.Mesh(new THREE.BoxGeometry(.020,1,.004),web);W.add(b);TH.tl.push({k,b,w:new THREE.Vector3(sx*(.45+r-.006),y,z),o:0,pv});}
  thPaper(W);}
/* surat dari rumah: kertas berlipat dengan tulisan tangan */
function thPaper(W){const c=document.createElement('canvas');c.width=128;c.height=176;const g=c.getContext('2d');g.fillStyle='#ded5bd';g.fillRect(0,0,128,176);g.strokeStyle='rgba(38,44,82,.72)';g.lineWidth=1.5;for(let i=0;i<13;i++){const y=22+i*11,x1=i===0?58:i===12?66:114-(i*37%22);g.beginPath();g.moveTo(12,y);for(let x=12;x<x1;x+=4)g.lineTo(x,y+Math.sin(x*1.7+i*3)*2.1);g.stroke();}g.strokeStyle='rgba(90,75,50,.35)';g.beginPath();g.moveTo(0,88);g.lineTo(128,88);g.stroke();
  const t=new THREE.CanvasTexture(c),q=new THREE.PlaneGeometry(.135,.185,1,4),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.abs(p.getY(i))*.10);q.computeVertexNormals();TH.pp=new THREE.Mesh(q,new THREE.MeshLambertMaterial({map:t,emissive:0x26241e,emissiveMap:t,side:THREE.DoubleSide}));TH.pp.visible=false;W.add(TH.pp);}
const thBr=k=>RUT.on&&RUT.k===k?RUT:krAct(k);
const thAt=R=>R&&R.cur&&Math.abs(R.to-R.s)<.05&&!R.mv;
function thItems(dt){thInit();if(!TH.ok)return;const W=ACT[0].W;
  for(const q of TH.it){const A=krAct(q.k),R=thBr(q.k),F=R&&R.cur&&R.cur[5],vest=q.bone===1,v=vest?3:1;if(!A)continue;
    if(thAt(R)&&F==='helm'&&R.lk>=v)q.d=1;else if(thAt(R)&&F==='helmoff'&&(vest?R.lk>=0:R.lk>=1))q.d=-1;q.m=clamp(q.m+q.d*dt/(vest?1.5:1.25),0,1);if(q.m===0||q.m===1)q.d=0;
    const e=q.m*q.m*(3-2*q.m),pov=RUT.on&&RUT.k===q.k;q.g.visible=(RUT.on||!!walk||!!photo||REAL.on)&&!(q.m>(vest?2:.72)&&pov)&&!(q.m>=1&&!pov&&!A.G.visible);if(!q.g.visible)continue;
    if(e>0){A.G.updateMatrixWorld(true);_thM.copy(W.matrixWorld).invert().multiply(A.B[q.bone].matrixWorld);_thM.decompose(_thA,_thQ,_thS);}
    if(e<=0){q.g.position.copy(q.p);q.g.quaternion.copy(q.q);}else if(e>=1){q.g.position.copy(_thA);q.g.quaternion.copy(_thQ);}
    else{q.g.position.lerpVectors(q.p,_thA,e);q.g.position.y+=Math.sin(e*3.1416)*(vest?.10:.09);q.g.quaternion.copy(q.q).slerp(_thQ,e);}}
  for(const s of TH.tl){const R=thBr(s.k),free=thL(s.k)>0||R&&R.gun||state!=='play'&&state!=='takeoff'&&state!=='landing'&&state!=='menu';if(thAt(R)&&R.cur[5]==='ikat'&&R.lk>=1||R&&R.gun)s.o=1;else if(thL(s.k)===0&&!(R&&R.gun)&&thAt(R)&&R.cur[5]==='ikat0')s.o=0;
    s.b.visible=RUT.on||!!walk||!!photo;if(!s.b.visible)continue;s.e=(s.e===undefined?s.o:s.e)+clamp(s.o-(s.e||0),-dt*3,dt*3);
    s.pv.updateWorldMatrix(true,false);_thA.set(0,-.02,.10);s.pv.localToWorld(_thA);W.worldToLocal(_thA);_thB.copy(s.w);_thB.y-=.17;_thA.lerp(_thB,s.e);_thB.subVectors(_thA,s.w);const l=_thB.length();s.b.position.copy(s.w).addScaledVector(_thB,.5);s.b.scale.y=l;s.b.quaternion.setFromUnitVectors(_thS.set(0,1,0),_thB.normalize());}
  /* kertas di antara dua tangan orang yang sedang membaca */
  {let on=null;for(const A of ACT){const R=thBr(A.k);if(thAt(R)&&R.cur[5]==='surat'&&(A.iR>.5&&A.iL>.5)&&(A.G.visible||RUT.on&&RUT.k===A.k)){on=A;if(RUT.on&&RUT.k===A.k)break;}}TH.pp.visible=!!on;if(on){TH.pp.position.addVectors(on.tR,on.tL).multiplyScalar(.5);TH.pp.position.y+=.055;TH.pp.up.set(0,1,0);_thA.copy(on.eye);W.localToWorld(_thA);TH.pp.lookAt(_thA);}}}
/* tangan membawa barang dari cangkuk ke badan */
function thHand(R,o){for(const q of TH.it)if(q.k===R.k&&q.m>0&&q.m<1){o.copy(q.g.position);const y=R.by;if(q.bone===2){_thA.set(-.10,.10,-.06).applyQuaternion(q.g.quaternion);o.add(_thA);}else{o.x-=Math.sin(y)*.10;o.z-=Math.cos(y)*.10;o.y+=.12;}return 1;}
  const g=R.ge;if(g&&g.k==='tepuk'&&g.t>0&&R.eyeOk){const B=krAct(5-R.k);if(B&&B.eyeOk){o.copy(B.eye);o.y-=.20+.03*Math.abs(Math.sin(g.t*8));o.x+=(R.eye.x-B.eye.x)*.30;o.z+=(R.eye.z-B.eye.z)*.30;return o.distanceTo(R.eye)<.75?1:0;}}return 0;}
const _thJ=new THREE.Vector3();
/* tangan menggeletar: getaran halus 7-9 Hz */
function thJ(R,v,i){const s=TH.k[R.k],a=s?s.sh*(R.gun?.004:.009):0;if(a<.0004)return v;const t=KRON.t;return _thJ.set(v.x+Math.sin(t*47+i*2+R.k)*a,v.y+Math.sin(t*53+i*3+R.k*2)*a,v.z+Math.sin(t*43+i+R.k)*a);}
/* ---- tugas ikut tahap ---- */
function thItem(k){return TH.it.filter(q=>q.k===k);}
const thHook=q=>[q.p.x-Math.sign(q.p.x-(krAct(q.k)?krAct(q.k).p.x:0))*.02,q.p.y+.05,q.p.z];
function thNeed(k){if(state!=='play'||!TH.ok)return false;const L=thL(k);return L>0&&L<3&&thItem(k).some(q=>q.m<1);}
function thTask(a,pov){const k=a.k;if(state!=='play'||!TH.ok||crw(k).hurt||crw(k).dead)return null;const L=thL(k),I=thItem(k),h=I[0],v=I[1],s=TH.tl.find(q=>q.k===k);
  if(L===0){if(h&&h.m>=1&&h.d===0&&rstate==='out'){const p=thHook(h);return[h.st,'Taking off his helmet',[[p,1.2],[p,2.2],[p,.8]],'',undefined,'helmoff'];}if(s&&s.o&&rstate==='out'&&thL(k)===0){const p=[s.w.x*.96,s.w.y,s.w.z];return['gun','Strapping his gun down',[[p,2.6,'knob',p,0]],'',undefined,'ikat0'];}
    const S=thSafe(k);if(S&&Math.random()<(pov?.62:.5)&&!(thS(k).ls===S[1]&&Math.random()<.7)){thS(k).ls=S[1];return S;}return null;}
  if(L<3){if(s&&!s.o){const p=[s.w.x*.96,s.w.y,s.w.z];return['gun','Freeing his gun',[[p,1.6,'knob',p,0],[p,.6,'knob',p,0]],'',undefined,'ikat'];}
    if(h&&h.m<1&&krFree(pov?RUT:krAct(k),h.st)){const p=thHook(h),b=krAct(k).p,f=[b.x-Math.sin(krAct(k).by)*2,b.y+.1,b.z-Math.cos(krAct(k).by)*2],V=[[p,1.3,'hold',p,1],[p,1.5]];if(v){const w=[v.p.x*.93,v.p.y+.30,v.p.z];V.push([w,1.2,'hold',w,1],[w,1.8]);}V.push([f,.7]);return[h.st,v?'Putting on helmet and flak vest':'Putting on his helmet',V,'',undefined,'helm'];}}
  return null;}
function thSafe(k){const s=k===2?-1:1;
  if(k===2||k===3){if(DE)return pickQ([['sandar','Leaning back for a minute',[[[-s*.30,.45,-.5],rnd(3,5)],[[-s*.8,.2,.9],rnd(3,5)],[[-s*.1,-.6,-.7],rnd(2,4)]],''],['sandar','Reading a letter from home',[[[s*.30,.16,-.26],rnd(9,14),'dua',[s*.285,.10,-.26+s*.085],0,0,[s*.285,.10,-.26-s*.085]]],'',undefined,'surat']]);
    const z=k===2?1.50:3.80;return pickQ([['peti','Sitting on the ammunition box',[[[-s*.30,.35,2.4],rnd(3,5)],[[-s*.7,.1,z],rnd(3,5)],[[0,-.7,z+.3],rnd(2,4)]],''],['peti','Reading a letter from home',[[[s*.26,.00,z],rnd(9,14),'dua',[s*.245,-.055,z+s*.085],0,0,[s*.245,-.055,z-s*.085]]],'',undefined,'surat']]);}
  if(!DE&&k===7)return['desk','Reading a letter from home',[[d7v(-.42,-.02,-1.30),rnd(9,14),'dua',d7v(-.405,-.075,-1.385),0,0,d7v(-.405,-.075,-1.215)]],'',undefined,'surat'];return null;}
/* pose tambahan: kaki terbuka dan rendah di DANGER/COMBAT, bersandar di SAFE */
function thPose(R,o,dt){const s=TH.k[R.k],L=s?s.L:0,st=R.st&&R.w>.5?R.st.po:'';const w=state==='play'&&R.gun&&!(R.mv)&&st==='gun'&&!(RUT.tk&&RUT.k===R.k)?(L===3?1:L===2?.5:0):0;R.wd=(R.wd||0)+(w-(R.wd||0))*Math.min(1,dt*2.4);let d=0;if(R.wd>.01){o.hl+=.20*R.wd;o.hr+=.16*R.wd;o.kl-=.38*R.wd;o.kr-=.32*R.wd;o.ln+=.03*R.wd;d=-.014*R.wd;}
  if(!DE&&R.k===4&&!R.gun){const e=state==='play'&&L===0&&!R.mv?1:0;R.hs0=(R.hs0||0)+(e-(R.hs0||0))*Math.min(1,dt*1.2);}else R.hs0=(R.hs0||0)*(1-Math.min(1,dt*4));
  return d;}
if(!DE){KRST_ADD();}else KRST_ADD();
function KRST_ADD(){KRP.sandar={y:.915,ln:-.13,hl:.34,hr:.14,kl:-.18,kr:-.30,sl:.30,sr:.30,sz:-.12,el:.55,er:.55,pr:0};for(const k of[2,3]){const s=k===2?-1:1,a=RUTA.find(q=>q.k===k);if(DE){a.s.sandar=0;}else a.s.peti=2;}}
/* selepas krInit: stesen duduk/bersandar */
function thStations(){for(const k of[2,3]){const s=k===2?-1:1;if(!KRST[k])continue;if(DE)KRST[k].sandar={p:[s*.555,-.73,-.26],ry:s*Math.PI/2,po:'sandar',s:KRSC[k]};else KRST[k].peti={p:[s*.555,-.85,k===2?1.50:3.80],ry:s*Math.PI/2,po:'sit',s:KRSC[k]};}dkStations();saStations();}

/* masa tidak dipercepat semasa ada yang sedang memakai helmet sebelum pantai */
function thBusy(){return rstate==='in'&&(TH.it||[]).some(q=>q&&q.m<1&&(thL(q.k)>0||q.d)&&thNeed(q.k)&&!(crw(q.k)||{dead:1}).dead);}
