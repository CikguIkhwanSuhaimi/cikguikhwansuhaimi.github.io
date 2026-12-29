/* ---------- SELEPAS MENDARAT: krew turun, periksa lubang, anjing menyambut, naik trak ke taklimat ----------
   Guna bingkai tanah, orang dan barang yang sama dengan pangkalan menu (PB). Tiga syot, boleh dilangkau. */
const TR={on:false,t:0,sh:0,st:0,A:[],S:null,trk:null,v:0,hole:null,cut:0};
const trOk=()=>pbReady()&&!NET.role&&landGear&&!LC.over&&P.ok!==false&&!(SG.res&&SG.res.kind==='neut');
function trStart(){if(!trOk()||TR.on)return false;landPh='turun';landT=0;TR.on=true;TR.cut=1;$('fade').style.opacity=1;firing=false;setTimeout(()=>{if(state!=='landing'||!TR.on)return;try{trStage();}catch(e){console.warn('turun',e);trStop();landPh='done';endMission();return;}$('fade').style.opacity=0;TR.cut=0;},520);return true;}
function trStop(){if(!TR.on)return;TR.on=false;document.body.classList.remove('turun');KE.st=null;pbClear();if(PB.r)PB.r.visible=false;TR.A.length=0;TR.trk=null;if(P.m.userData.crew)P.m.userData.crew.visible=true;camera.up.set(0,1,0);}
function trStage(){extOff();if(RUT.on)rutEnd(undefined,false,true);if(walk)endWalk();ckView=false;document.body.classList.add('turun');
  const T=LC.txMe,q=taxiPose(T,LCK-LC.tsMe);if(!PB.g)pbPlace(LC.slotMe||0);PB.r.position.set(q.x,.10,q.z+WPIV.z);PB.r.rotation.y=q.psi;PB.g.position.z=-WPIV.z;PB.r.visible=true;airfield.position.set(-q.x,-AGH(),-q.z);ground.position.y=-AGH();setTilt(TAIL0,0,q.psi);TILT.updateMatrixWorld(true);
  pbClear();PB.wet=weather==='fog'||weather==='over';PB.sad=false;PB.md='norm';PB.wrt=null;pbPad();pbNear({x:q.x,z:q.z+WPIV.z},70);
  const W=PB.g,ob=PB.ob=[],add=(L,x,z,ry,r,sx,sz)=>{const m=obAdd(W,L,x,z,ry,sx,sz);if(r)ob.push([x,z,r]);return m;};for(const [x,z,r] of(DE?[[-2.6,-5,.7],[2.6,-5,.7]]:[[-3.2,-5.45,.8],[3.2,-5.45,.8]]))ob.push([x,z,r]);
  /* siapa pulang dan siapa cedera */
  const K=DE?[0,1,2,3,5,8]:[0,1,2,3,4,5,6,7,8,9],ok=[],hurt=[];for(const k of K){const c=crw(k);if(k<8&&GOFF.has(k))continue;(c.dead||c.hurt===2?hurt:ok).push(k);}TR.ok=ok;TR.hurt=hurt;TR.A=[];const mk=(k,o,w)=>{const a=orMk(w||W,k,o);TR.A.push(a);return a;};
  /* lubang peluru sebenar di sebelah kiri yang boleh dicapai */
  TR.hole=null;let bd=9;for(const s of holeS){const p=PB.g.worldToLocal(P.m.localToWorld(s.position.clone()));if(p.x>-.35||p.y<1.0||p.y>2.35||p.z<(DE?-3:-2.5)||p.z>(DE?5.5:8))continue;const d=Math.abs(p.y-1.55);if(d<bd){bd=d;TR.hole=p;}}
  if(!TR.hole){const z=DE?1.2:2.4,h=pbHit([-4,1.75,z],[1,0,0],5);TR.hole=h?h.p:new THREE.Vector3(-1.1,1.75,z);TR.nh=1;}else TR.nh=0;
  const H=TR.hole,g0=[H.x-4.6,H.z-3.4];TR.g0=g0;let i=0;const nx=()=>ok[i++];
  TR.eg=null;{const i=EGI.find(i=>P.e[i]<=0);if(i!==undefined&&P.m.userData.eng[i])TR.eg=PB.g.worldToLocal(P.m.localToWorld(P.m.userData.eng[i].clone()));}
  /* syot 1: berjalan keluar dari bawah badan ke kumpulan */
  const st=DE?[[-1.9,4.6],[-1.7,3.2],[-2.2,5.8],[-2.6,4.0]]:[[-2.2,5.4],[-1.9,3.8],[-2.7,6.8],[-3.0,4.6]];
  const kn=nx();if(kn!==undefined){const a=mk(kn);a.role='anjing';a.p.set(g0[0]-.6,0,g0[1]-1.2);a.tr=a.ry=2.6;}
  const pt=nx();if(pt!==undefined){const a=mk(pt);if(TR.nh){a.role=TR.eg?'enjin':'jalan';a.p.set(g0[0]+2.4,0,g0[1]+.1);a.tr=a.ry=orFace(a,g0[0],g0[1]);}else{a.role='tunjuk';a.p.set(H.x-.72,0,H.z+.30);a.tr=a.ry=-Math.PI/2;}}
  const p2=nx();if(p2!==undefined){const a=mk(p2);if(TR.nh){a.role='jalan';a.p.set(g0[0]-1.5,0,g0[1]+.4);a.tr=a.ry=orFace(a,g0[0],g0[1]);}else{a.role='lihat';a.p.set(H.x-1.15,0,H.z-.75);a.tr=a.ry=orFace(a,H.x,H.z);}}
  st.forEach((s,j)=>{const k=nx();if(k===undefined)return;const a=mk(k);a.role=j===1?'regang':'jalan';a.p.set(s[0],0,s[1]);a.ry=1.9;const e=[[g0[0]+1.3,g0[1]-.5],[g0[0]+.4,g0[1]+.6],[g0[0]-.7,g0[1]+1.1],[g0[0]+1.9,g0[1]+.9]][j];orGo(a,[[Math.min(s[0]-1.2,H.x-1.9),s[1]-.6],e],1.25+j*.06);a.dly=j*.7;});
  /* anjing berlari menyambut */
  const D=PB.dog=dogMk(W);D.ob=ob;D.p.set(g0[0]-7,0,g0[1]-9);D.sp=5.0;const ka=TR.A.find(a=>a.role==='anjing');TR.ka=ka;if(ka){const t=orLoc(ka,.0,0,.74);D.to=[t.x,t.z];D.r=.20;}else D.st='sit';
  /* ambulans bila ada yang cedera parah */
  TR.am=null;if(hurt.length){const x=DE?-10.5:-12.5,z=3.4,ry=.7;if(VEH.on){const dz=DE?-1.95:-.42;vehAt(W,DE?'opamb':'amb',x,z,ry,DE?1.8:1.5,DE?4.8:3.1,dz);for(const u of DE?[0,-2.2,-4.4]:[0])ob.push([x+Math.sin(ry)*u,z+Math.cos(ry)*u,1.6]);}else add(obAmb(),x,z,ry,1.6,1.4,2.8);const b=new THREE.Vector3(0,0,2.34).applyAxisAngle(UP0,ry);const a=mk(hurt[0]);a.role='cedera';TR.am=[x+b.x,z+b.z];a.p.set(x+b.x,0,z+b.z);a.lift=.02;a.ry=a.tr=ry+Math.PI;if(FC.b&&a.fh){a.bn=new THREE.Mesh(FC.b,CREWM);a.fh.add(a.bn);}const m=mk((hurt[0]+4)%8===hurt[0]||!FC.g[(hurt[0]+4)%8]?(FC.g[1]?1:0):(hurt[0]+4)%8,{tint:DE?[.72,.72,.70]:[.80,.80,.72]});m.role='medik';const c=orLoc(a,.62,0,.42);m.p.copy(c);m.ry=m.tr=orFace(m,a.p.x,a.p.z);}
  for(const a of TR.A){trAct(a,.03,0);a.q={...(ORP[a.po]||ORP.stand)};a.dy=a.dly||0;}
  /* trak menunggu */
  const G=TR.trk=new THREE.Group();G.add(new THREE.Mesh(mergeGeos(obTruck()),obM()));G.wh=obTruckW().map(([R,w,x,z])=>{const m=new THREE.Mesh(mergeGeos(obWheel(R,w,0,0,0)),obM());m.position.set(x,R,z);G.add(m);return m;});W.add(G);const s=orShade(G,1.5,3.6,.5);s.position.set(0,.02,0);TR.tx=DE?-9.2:-10.6;TR.tz=DE?-11:-13.5;G.position.set(TR.tx,0,TR.tz);G.rotation.y=.10;TR.v=0;
  TR.t=0;TR.k=[];TR.L=[...keList(),...(TR.nh?[]:[1]),2];const kL=keSay();trShot(0);LC.said=0;
  {const L=stats.lost>0&&Math.random()<.6?['Pilot: Count the trucks. Count the men. Then we talk.']:holeS.length>5?['Pilot: Look at those holes. She brought us home anyway.']:PLN.n?['Pilot: Somebody is going to tell me about that engine.']:TR.eg&&!holeS.length?['Hank: No holes. That engine just quit on us.']:holeS.length===0&&!mis.abortAlone?['Hank: Not a scratch on her. I do not believe it.']:['Zeke: I am going to kiss the ground.'];const x0=7.4,x1=kL.length?(TR.L.includes(4)?10.6:0)+(TR.L.includes(5)?6.4:0):0;TR.k=[...kL.map(q=>[q[0]+x0,q[1]]),...(hurt.length?[]:[[.8,pickQ(L.filter(lineOk).length?L.filter(lineOk):L)],[5.2,'Eddie: Hey boy! Did you miss us?']]),[12.2+x1,'Dan: The truck is here. Debrief, then food.']].filter(x=>lineOk(x[1])).sort((a,b)=>a[0]-b[0]);}}
/* syot 3: semua duduk di bangku trak; tempat yang cedera kosong */
function trBoard(){const W=PB.g,G=TR.trk;for(const a of TR.A.filter(a=>a.role!=='cedera'&&a.role!=='medik'&&a.role!=='tunggu')){W.remove(a.G);if(a.sh)W.remove(a.sh);}TR.A=TR.A.filter(a=>a.role==='cedera'||a.role==='medik'||a.role==='tunggu');const kos=TR.hurt.slice();let L=TR.ok.map(k=>[k,1]);if(kos.length)L.splice(Math.min(3,L.length),0,[kos[0],0]);
  L.slice(0,10).forEach(([k,on],i)=>{if(!on)return;const s=i%2?1:-1,z=2.78-(i>>1)*.66,a=orMk(G,k);a.role='duduk';a.p.set(s*.74,0,z);a.lift=TRK.fl;a.ry=a.tr=s*Math.PI/2;a.po='sit';a.q={...ORP.sit};if(a.sh)a.sh.visible=false,a.sh=null;a.sd=i;TR.A.push(a);});
  const d=orMk(G,DE?1:4,{tint:DE?[.42,.44,.46]:[.62,.66,.52]});d.role='pandu';d.p.set(-.42,0,-1.12);d.lift=.93;d.po='sit';d.q={...ORP.sit};d.ry=d.tr=0;if(d.sh){d.sh.visible=false;d.sh=null;}TR.A.push(d);
  const D=PB.dog;D.p.set(TR.tx+2.4,0,TR.tz+3.2);D.ry=.1;D.to=null;D.v=0;D.st='stand';D.wag=.8;}
function trAct(a,dt,t){a._a=a._a||new THREE.Vector3();a._b=a._b||new THREE.Vector3();const D=PB.dog,H=TR.hole,r=a.role;
  if(r==='anjing'){const near=D&&Math.hypot(D.p.x-a.p.x,D.p.z-a.p.z)<1.15&&!D.to;a.po='heel';if(D){pbLk(a,D.p.x,.50,D.p.z);a.tr=orFace(a,D.p.x,D.p.z);}if(near){const u=orLoc(a,.07,.60+.02*Math.sin(t*6),.62+.09*Math.sin(t*5),a._a);a.hR=u;a.hL=orLoc(a,-.13,.50,.60,a._b);}else{a.hR=orLoc(a,.20,.62,.44,a._a);a.hL=orLoc(a,-.20,.62,.44,a._b);}}
  else if(r==='tunjuk'){a.hR=a._a.copy(H);a.hR.x-=.012;a.hR.y+=.03*Math.sin(t*1.7);const w=(t*.17)%1;if(w<.6)pbLk(a,H.x,H.y,H.z);else pbLk(a,H.x-1.15,1.6,H.z-.75);if(w>.75)a.hR=orLoc(a,.10,1.28,.30,a._a);const dy=H.y-1.35*a.S;a.po=dy<-.25?'bend':'stand';}
  else if(r==='enjin'){const E=TR.eg,w=(t*.15)%1;a.tr=orFace(a,E.x,E.z);a.hL=orLoc(a,-.215,1.02,0,a._b);if(w<.7){pbLk(a,E.x,E.y,E.z);a.hR=orLoc(a,.16,1.52,.52,a._a);}else{pbLk(a,TR.g0[0],1.5,TR.g0[1]);a.hR=orLoc(a,.215,1.02,0,a._a);}}
  else if(r==='lihat'){pbLk(a,H.x,H.y,H.z);orHip(a);a.le=.10;a.nod=.03*Math.sin(t*2);}
  else if(r==='regang'&&!a.path.length){const w=clamp((t-5.5)/3,0,1),k=Math.sin(w*Math.PI);if(k>.02){a.hR=orLoc(a,.26,1.10+.92*k,.10-.05*k,a._a);a.hL=orLoc(a,-.26,1.10+.92*k,.10-.05*k,a._b);a.le=-.12*k;}else{a.le=0;orHip(a);pbLk(a,TR.g0[0],1.0,TR.g0[1]);}}
  else if(r==='jalan'){if(a.path.length)a.lk=null;else{const b=TR.ka;if(b)pbLk(a,b.p.x,1.0,b.p.z);a.tr=orFace(a,TR.g0[0]+.2,TR.g0[1]);orFold(a);}}
  else if(r==='cedera'){a.po='slump';a.hR=orLoc(a,.10,.72,.36,a._a);a.hL=orLoc(a,-.02,.98,.20,a._b);a.nod=.06;}
  else if(r==='medik'){a.po='heel';const c=TR.A.find(x=>x.role==='cedera');if(c){orLoc(c,.10,.76,.38,a._a);a.hR=a._a;a.hL=orLoc(c,.16,.62,.34,a._b);pbLk(a,a._a.x,a._a.y+.1,a._a.z);}}
  else if(r==='duduk'){const s=a.p.x<0?1:-1,w=(t*.09+a.id)%1;if(w<.5)pbLk(a,s*.8,2.15,a.p.z+Math.sin(a.id*7)*.9);else if(w<.75)pbLk(a,Math.sin(a.id)*3,1.9,9);else pbLk(a,s*.4,1.35,a.p.z);const h=x=>orLoc(a,x,.64,.36,x>0?a._a:a._b);a.hR=h(.15);a.hL=h(-.15);if(a.sd%4===2&&w<.35)orTalk(a,1.0);a.le=.03*Math.sin(t*2.3+a.id)*Math.min(1,TR.v);a.tilt=.05*Math.sin(t*2.9+a.id);}
  else if(r==='tunggu')keWaitAct(a,dt,t);
  else if(r==='pikul'||r==='usung'||r==='teman'){}
  else if(r==='pandu'){a.hR=orLoc(a,.13,1.02,.60,a._a);a.hL=orLoc(a,-.13,1.02,.60,a._b);pbLk(a,-.5,2.0,-20);}}
function trShot(i){keCarryEnd();TR.sh=i;TR.st=0;if(i===4){TR.S=keCarry();return;}if(i===5){TR.S=keWait();return;}const H=TR.hole,g=TR.g0;if(i===2)trBoard();
  TR.S=[{a:[g[0]-3.0,1.45,g[1]-5.0],b:[g[0]-2.2,1.60,g[1]-5.4],l:[g[0]+.7,1.35,g[1]+1.2],f:50,T:7.4},{a:[H.x-3.25,1.58,H.z-.35],b:[H.x-2.85,1.62,H.z-.20],l:[H.x,Math.min(1.55,H.y+.05),H.z-.05],f:50,T:4.8},{a:[TR.tx+1.9,2.25,TR.tz+8.2],b:[TR.tx+1.5,2.45,TR.tz+7.6],l:[TR.tx-.2,1.5,TR.tz],f:46,T:8.2},TR.am&&{a:[TR.am[0]+2.6,1.35,TR.am[1]+4.4],b:[TR.am[0]+2.1,1.45,TR.am[1]+4.0],l:[TR.am[0]+.3,1.15,TR.am[1]+.2],f:48,T:4.4}][i];}
function trCam(){if(!TR.S||!PB.g)return;const S=TR.S,k=sstep(0,S.T,TR.st)*.6+.4*Math.min(1,TR.st/S.T);_pc.set(S.a[0]+(S.b[0]-S.a[0])*k,S.a[1]+(S.b[1]-S.a[1])*k,S.a[2]+(S.b[2]-S.a[2])*k);(PB.cp=PB.cp||new THREE.Vector3()).copy(_pc);_pd.set(...S.l);if(TR.sh===2&&TR.trk){_pd.x+=(TR.trk.position.x-TR.tx)*.8;_pd.z+=(TR.trk.position.z-TR.tz)*.8;}
  PB.g.updateWorldMatrix(true,false);camera.up.set(0,1,0).transformDirection(PB.g.matrixWorld);camera.position.copy(PB.g.localToWorld(_pc));camera.lookAt(PB.g.localToWorld(_pd));if(Math.abs(camera.fov-S.f)>.01||camera.near!==.15){camera.fov=S.f;camera.near=.15;camera.updateProjectionMatrix();}}
/* dipanggil setiap bingkai semasa landPh === 'turun' */
function trStep(dt){if(!TR.on)return;if(state!=='landing'){trStop();return;}if(!TR.S||TR.cut===1&&!TR.trk)return;dt=Math.min(dt,.05);TR.t+=dt;TR.st+=dt;ORG.T+=dt;P.m.rotation.set(0,0,0);P.m.position.set(0,0,0);for(const c of['crew','crewT','crewB'])if(P.m.userData[c])P.m.userData[c].visible=false;
  while(TR.k.length&&TR.t>TR.k[0][0])radio(TR.k.shift()[1]);
  keAct(dt,TR.t);
  for(const a of TR.A){if(a.dy>0){a.dy-=dt;const p=a.path;a.path=[];trAct(a,dt,TR.t);orStep(a,dt);a.path=p;continue;}trAct(a,dt,TR.t+(a.role==='duduk'?a.id*3:0));orStep(a,dt);}
  const D=PB.dog,G=TR.trk;if(D){D.ob=PB.ob.concat(TR.A.filter(a=>a.role!=='anjing'&&a.role!=='duduk'&&a.role!=='pandu').map(a=>[a.p.x,a.p.z,.26]));if(TR.sh===2){if(TR.st>1.1){D.to=[G.position.x+.9,G.position.z+5.2];D.r=.2;D.sp=Math.min(5.4,TR.v+1.2);D.wag=.6;if(!D.b2&&TR.st>1.6){D.b2=1;dogBark(D,.8);}}}else if(TR.ka){D.lk=pbHead(TR.ka,_pbC);if(!D.to){D.st='sit';D.wag=1;D.fc=Math.atan2(-(TR.ka.p.x-D.p.x),-(TR.ka.p.z-D.p.z));if(!D.b1){D.b1=1;dogBark(D,.8);}}}dogStep(D,dt);}
  if(TR.sh===2&&G){TR.v+=((TR.st>.9?5.2:0)-TR.v)*Math.min(1,dt*.55);const y=G.rotation.y;G.position.x-=Math.sin(y)*TR.v*dt;G.position.z-=Math.cos(y)*TR.v*dt;G.position.y=Math.abs(Math.sin(TR.t*7))*.012*Math.min(1,TR.v);G.rotation.x=-.012*Math.max(0,5.2-TR.v)*Math.min(1,TR.v);G.wh.forEach(w=>{w.rotation.x-=TR.v*dt/.46;});
    if(AC&&!muted&&(TR.es=(TR.es||0)-dt)<0){TR.es=.11;noiseBurst(.16,'lowpass',170+TR.v*26,90,.085);tone(48+TR.v*9,44+TR.v*8,.14,.030,'sawtooth');}}
  if(!TR.cut&&TR.st>TR.S.T-.45){TR.cut=2;$('fade').style.opacity=1;setTimeout(()=>{if(!TR.on||state!=='landing')return;if(TR.sh===2||!TR.L.length){trStop();landPh='done';$('tkskip').style.display='none';endMission();return;}trShot(TR.L.shift());TR.cut=0;$('fade').style.opacity=0;},470);}}
