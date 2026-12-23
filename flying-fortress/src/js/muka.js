/* ---------- MUKA, SENAPANG HIDUP, DAN KRU CEDERA ----------
   Muka: face{us,de}.json (penjana dev/int/gen_face.py), setiap kru satu kepala; topeng oksigen mesh sendiri, tergantung di bawah dagu bila rendah. */
const FC={ok:false,g:{},b:null,ix:null};
fetch('face'+DALF+'.json').then(r=>{if(!r.ok)throw new Error('face '+r.status);return r.json();}).then(J=>{for(const n in J){const o=J[n],A=(b,T,k)=>new THREE.BufferAttribute(k?Float32Array.from(dalDec(b,T),v=>v/k):dalDec(b,T),3,!k),P=A(o.p,Int16Array,20000),N=A(o.n,Int8Array),C=A(o.c,Uint8Array),I=dalDec(o.i,Uint16Array),
    mk=(a,b)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',P);g.setAttribute('normal',N);g.setAttribute('color',C);g.setIndex(new THREE.BufferAttribute(I.slice(a,b),1));g.computeBoundingSphere();return g;};
    if(n==='b')FC.b=mk(0,I.length);else FC.g[n]={h:mk(0,o.k),m:mk(o.k,I.length)};}FC.ok=true;}).catch(e=>console.warn('face',e));
function fcMask(h,k){const m=new THREE.Mesh(FC.g[k].m,CREWM);h.add(m);return m;}
/* badan bertulang tanpa kepala lama (segi tiga yang melekat penuh pada tulang kepala) */
function fcBody(){if(FC.ix)return;const g=krG,I=g.index.array,S=g.attributes.skinIndex.array,W=g.attributes.skinWeight.array,P=g.attributes.position.array,o=[];const hd=v=>S[v*4]===2&&W[v*4]>.97&&P[v*3+1]>1.36;for(let q=0;q<I.length;q+=3)if(!(hd(I[q])&&hd(I[q+1])&&hd(I[q+2])))o.push(I[q],I[q+1],I[q+2]);FC.ix=o;g.setIndex(o);}
function fcRig(A,k){if(!FC.g[k])return;fcBody();const m=new THREE.Mesh(FC.g[k].h,CREWM);m.position.set(0,.005,-.035);A.B[2].add(m);A.fh=m;A.fm=fcMask(m,k);A.fk=k;}
const fcOn=k=>state==='play'&&AL>2960+(k*37%5)*55;
function fcSet(m,v){m.position.set(0,-.112*(1-v),.004*(1-v));m.rotation.x=.42*(1-v);}
function fcStep(dt){if(!FC.ok||!KRON.v)return;
  for(const h of CGHD){const k=h.n;if(k===undefined||!FC.g[k])continue;if(!h.fm){h.m.geometry=FC.g[k].h;h.fm=fcMask(h.m,k);h.mv=fcOn(k)?1:0;}h.mv+=clamp((fcOn(k)?1:0)-h.mv,-dt*1.3,dt*1.3);fcSet(h.fm,h.mv*h.mv*(3-2*h.mv));fcBand(h,h.m,k);}
  for(const A of ACT){if(!A.fh){fcRig(A,A.k);A.mkv=fcOn(A.k)?1:0;}if(!A.fh)continue;A.fh.visible=!A.m2.visible;A.mkv+=clamp((fcOn(A.k)&&!(SH&&SH.sip===A.k)?1:0)-A.mkv,-dt*1.3,dt*1.3);fcSet(A.fm,A.mkv*A.mkv*(3-2*A.mkv));fcBand(A,A.fh,A.k);}}
function fcBand(o,m,k){const c=CREW[k],w=!!(c&&c.hurt&&c.bd);if(w&&!o.bn&&FC.b){o.bn=new THREE.Mesh(FC.b,CREWM);m.add(o.bn);}if(o.bn)o.bn.visible=w;}

/* ---- senapang hidup: hentakan, kelongsong, kilat muncung dan asap di senapang sebenar ---- */
const GN={s:[],c:null,n:0,p:[],m4:null,dr:null,bt:null};
const gnS=k=>GN.s[k]||(GN.s[k]={r:0,h:0,t:0,cy:0});
const gnIn=k=>REAL.on&&k===cur||RUT.on&&(RUT.k===k||(SUB&&SUB.k===RUT.k&&SUB.v===k));
function gnFire(k){const s=gnS(k);s.r=1;s.h=Math.min(1,s.h+(DE?.010:.018));if(!KRON.v||!(RUT.on||photo||REAL.on&&k===cur))return;const pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[k];if(!pv||pv.userData.off)return;
  if(pv.userData.mz===undefined){const b=new THREE.Box3();pv.traverse(o=>{if(o.geometry&&!o.userData.dr){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox);}});pv.userData.mz=b.min.z;pv.userData.mx=b.max.x>.12?b.max.x-.03:0;}
  const tw=pv.userData.mx,x=tw?(GN.n%2?tw:-tw):0;pv.updateWorldMatrix(true,false);_gnA.set(x,0,pv.userData.mz-.10);pv.localToWorld(_gnA);if(gnIn(k)||photo){gnFlash(pv,x);if(gnIn(k)){RUT.kk=Math.min(1.4,(RUT.kk||0)+.75);if(!RUT.tk&&!REAL.on)gnSnd();}}
  /* kelongsong */
  if(!GN.c){const g=new THREE.CylinderGeometry(DE?.0052:.0085,DE?.0060:.0100,DE?.056:.098,7);GN.c=new THREE.InstancedMesh(g,new THREE.MeshPhongMaterial({color:0xc08a34,specular:0xffe0a0,shininess:60}),64);GN.c.frustumCulled=false;GN.m4=new THREE.Matrix4();GN.m4.makeScale(0,0,0);for(let i=0;i<64;i++){GN.c.setMatrixAt(i,GN.m4);GN.p.push({on:false,p:new THREE.Vector3(),v:new THREE.Vector3(),r:new THREE.Euler(),w:new THREE.Vector3(),f:0,b:0});}ACT[0].W.add(GN.c);}
  const q=GN.p[GN.n++%64],A=krAct(k);_gnA.set(x+.03,-.05,.0);pv.localToWorld(_gnA);ACT[0].W.worldToLocal(_gnA);q.p.copy(_gnA);_gnB.set(rnd(.25,.6),rnd(-.9,-.3),rnd(.1,.5)).applyQuaternion(pv.quaternion);q.v.copy(_gnB);q.w.set(rnd(-14,14),rnd(-14,14),rnd(-14,14));q.on=true;q.b=0;q.r.set(rnd(0,6),rnd(0,6),rnd(0,6));q.f=(DE&&k===1?-1.29:A&&A.f!==undefined&&!(A.st&&A.st.po[0]==='l')?A.f:A&&A.st?A.st.p[1]:DE?-.72:-.78)+rnd(.008,.03);if(q.p.y<q.f+.1)q.f=q.p.y-.25;}
/* kilat muncung: bintang api tekstur, satu bingkai sahaja, saiz dan putaran berubah setiap butir */
let gnFl=null;function gnFlash(pv,x){if(!gnFl){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.translate(64,64);g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){g.save();g.rotate(i*.898+(i%2)*.2);const L=34+((i*37)%27),q=g.createLinearGradient(0,0,L,0);q.addColorStop(0,'rgba(255,214,140,.85)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,-7);g.lineTo(L,0);g.lineTo(0,7);g.fill();g.restore();}const r=g.createRadialGradient(0,0,0,0,0,46);r.addColorStop(0,'rgba(255,248,225,.95)');r.addColorStop(.25,'rgba(255,205,120,.55)');r.addColorStop(1,'rgba(255,130,40,0)');g.fillStyle=r;g.fillRect(-64,-64,128,128);
    gnFl=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));gnFl.userData.dr=1;gnFl.t=0;}
  if(gnFl.parent!==pv)pv.add(gnFl);gnFl.position.set(x,0,pv.userData.mz-.07);gnFl.userData.z0=gnFl.position.z;const w=rnd(.20,.34);gnFl.scale.set(w,w,1);gnFl.material.rotation=rnd(0,6.28);gnFl.material.opacity=rnd(.75,1);gnFl.visible=true;gnFl.t=.042;}
const _gnA=new THREE.Vector3(),_gnB=new THREE.Vector3(),_gnQ=new THREE.Quaternion(),_gnS=new THREE.Vector3(1,1,1);
function gnSnd(){if(!AC||muted)return;noiseBurst(.07,'lowpass',DE?2600:1700,DE?500:260,DE?.16:.24);noiseBurst(.12,'lowpass',DE?300:190,60,DE?.16:.30);}
function gnTing(v){if(!AC||muted)return;noiseBurst(.05,'bandpass',rnd(3800,5600),3000,.035*v);}
/* apa yang sedang dibuat di senapang: jam / dram / tali peluru */
function gnAct(k){const S=STN[k];if(!S||state!=='play')return null;return S.jam>0?'jam':S.rl>0?(DE?'drum':'belt'):null;}
const GNL={jam:'Clearing a jam',drum:'Changing the drum',belt:'Loading a fresh belt'};
function gnDrum(){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x1d1f1e});for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.042,.042,.085,16).rotateX(Math.PI/2),m);c.position.x=s*.054;g.add(c);const e=new THREE.Mesh(new THREE.CylinderGeometry(.030,.030,.092,12).rotateX(Math.PI/2),m);e.position.x=s*.054;g.add(e);}const b=new THREE.Mesh(new THREE.BoxGeometry(.075,.018,.070),m);b.position.y=.036;g.add(b);g.traverse(o=>{o.userData.dr=1;});return g;}
function gnBelt(){const g=new THREE.Group(),b=new THREE.MeshPhongMaterial({color:0xb8822e,specular:0xffe0a0,shininess:50}),t=new THREE.MeshLambertMaterial({color:0x6a3a22});for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0095,.095,7).rotateX(Math.PI/2),b),p=new THREE.Mesh(new THREE.CylinderGeometry(.002,.0062,.030,7).rotateX(-Math.PI/2),t);const y=-.021*i,z=.010*Math.sin(i*.5);c.position.set(0,y,z);p.position.set(0,y,z-.062);g.add(c,p);}return g;}
/* pemegang sebenar yang tiada pada model: .50 = dua pemegang sekop di plat belakang, MG 15 = pemegang pistol + pelindung picu */
function gnGrip(){const g=new THREE.Group(),k=new THREE.MeshLambertMaterial({color:0x232524}),w=new THREE.MeshLambertMaterial({color:DE?0x17140f:0x3a2416}),M=(G,m,x,y,z,rx)=>{const q=new THREE.Mesh(G,m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;q.userData.dr=1;g.add(q);};
  if(DE){M(new THREE.BoxGeometry(.026,.105,.040),w,0,-.082,.348,-.28);M(new THREE.BoxGeometry(.016,.006,.075),k,0,-.066,.292);M(new THREE.BoxGeometry(.014,.036,.006),k,0,-.049,.256);M(new THREE.BoxGeometry(.007,.028,.007),k,0,-.047,.300,.3);}
  else{M(new THREE.BoxGeometry(.074,.078,.014),k,0,-.004,.074);for(const s of[-1,1]){for(const y of[-.050,.044])M(new THREE.BoxGeometry(.012,.012,.062),k,s*.046,y,.100);M(new THREE.CylinderGeometry(.0145,.0145,.090,12),w,s*.052,-.003,.126);}for(const y of[-.050,.044])M(new THREE.BoxGeometry(.112,.012,.012),k,0,y,.072);M(new THREE.BoxGeometry(.030,.022,.010),k,0,.012,.086);}
  g.traverse(o=>{o.userData.dr=1;});return g;}
const gnU=S=>{if(S.r0===undefined||S.r0<S.rl)S.r0=S.rl;return clamp(1-S.rl/S.r0,0,1);};
/* sasaran tangan semasa kerja senapang; pv = senapang, R = kru. Pulangkan true bila tangan sedang bekerja */
function gnHands(R,pv,k,gR,gL){const S=STN[k],a=gnAct(k),s=gnS(k);R.ga=a;if(!a){S.r0=undefined;R.gc=0;if(R.hd2)R.hd2.visible=false;return;}
  const W=R.W,t=KRON.t,set=(o,x,y,z)=>{o.set(x,y,z);pv.localToWorld(o);W.worldToLocal(o);};
  if(a==='jam'){const c=(t*.95)%1,p=c<.35?c/.35:c<.5?1:c<.58?1-(c-.5)/.08:0,ly=R.st&&R.st.po[0]==='l',z0=DE?(ly?.25:.15):-.07,z1=DE?(ly?.37:.27):.07,tw=pv.userData.mx||0;if(!pv.userData.gn5)set(gR,(tw||.0)+(DE?.045:tw?-.05:.060),.005,z0+(z1-z0)*p);else gR.z+=.10*p;
    if(c>.5&&s.jc!==1){s.jc=1;s.r=Math.max(s.r,.7);if(gnIn(k))sfxClunk(.5);}else if(c<.4)s.jc=0;return;}
  const u=gnU(S),L=(a0,b0)=>clamp((u-a0)/(b0-a0),0,1),e=x=>x*x*(3-2*x);
  const top=DE?[0,.075,.02]:[-.065,.0,-.14];set(gL,...top);_gnB.copy(gL);const lap=_gnA.set(R.p.x-Math.cos(R.by)*.20,R.p.y-(R.st&&R.st.po[0]==='l'?.16:.50),R.p.z+Math.sin(R.by)*.20);lap.x-=Math.sin(R.by)*.16;lap.z-=Math.cos(R.by)*.16;
  const m=u<.15?0:u<.35?e(L(.15,.35)):u<.58?1:u<.80?1-e(L(.58,.80)):0;gL.copy(_gnB).lerp(lap,m);if(m>0&&m<1)gL.y+=Math.sin(m*Math.PI)*.05;
  if(!R.hd2){R.hd2=DE?gnDrum():gnBelt();R.hd2.position.set(-.075,-.315,-.075);R.B[4].add(R.hd2);}
  R.hd2.visible=DE?(u>.13&&u<.44)||(u>.48&&u<.84):u>.48&&u<.86;
  const ck=u<.14?0:u<.45?1:u<.83?2:3;if(s.dc!==ck&&ck!==0){if(gnIn(k))sfxClunk(ck===3?.55:.3);}s.dc=ck;if(u>.9){const c=e(L(.90,.96))-e(L(.96,1));set(gR,DE?.045:.060,.005,(DE?.15:-.07)+(DE?.12:.14)*c);}}
function gnStep(dt){if(!KRON.v)return;const G=P.m.userData.gunPiv;if(!G)return;
  if(gnFl&&gnFl.visible&&(gnFl.t-=dt)<0)gnFl.visible=false;if(!DE&&state==='play'&&!ckOn&&!RUT.on)STN[cur].rl=0;   /* pemain ambil senapang: tali peluru sudah dipasang */
  for(let k=0;k<G.length;k++){const pv=G[k];if(!pv||pv.userData.off)continue;const s=gnS(k);s.h=Math.max(0,s.h-dt*.10);s.r=s.r>.01?s.r*Math.exp(-dt*26):0;const z=s.r*(DE?.012:.020);if(z!==s.z){s.z=z;for(const c of pv.children)c.position.z=(c.userData.z0||0)+z;}
    if(!pv.userData.gp){const g=pv.userData.gp=gnGrip();if(DE||k===2||k===3||k===6||k===7)pv.add(g);gnSight(pv,k);}
    if(DE&&!pv.userData.dr){const d=gnDrum();d.position.set(0,.028,.02);d.userData.z0=.02;pv.add(d);pv.userData.dr=d;}
    if(pv.userData.dr){const S=STN[k],u=S.rl>0?gnU(S):0;pv.userData.dr.visible=!(S.rl>0&&u>.13&&u<.84);}
    /* asap halus dari penerima bila panas */
    if(s.h>.35&&(RUT.on||photo||REAL.on&&k===cur)&&(s.t-=dt)<0){s.t=rnd(.10,.28)/s.h;_gnA.set(rnd(-.02,.02),.05,rnd(-.25,-.02));pv.localToWorld(_gnA);if(_gnA.distanceToSquared(camera.position)<9){P.m.worldToLocal(_gnA);_gnB.set(rnd(-.12,.12),rnd(.35,.7),rnd(-.05,.25));hdPuff(_gnA,_gnB,.10+.16*s.h);}}}
  if(GN.c){let mv=false;for(let i=0;i<64;i++){const q=GN.p[i];if(!q.on)continue;mv=true;q.v.y-=9.8*dt;q.p.addScaledVector(q.v,dt);q.r.x+=q.w.x*dt;q.r.y+=q.w.y*dt;q.r.z+=q.w.z*dt;if(q.p.y<q.f&&q.v.y<0){q.p.y=q.f;if(q.b++<3&&q.v.y<-.5){q.v.y*=-rnd(.22,.40);q.v.x*=.55;q.v.z*=.55;q.w.multiplyScalar(.6);if(RUT.on&&Math.random()<.5)gnTing(1-q.b*.25);}else{q.on=false;q.r.x=Math.PI/2;q.r.z=0;}}
      GN.m4.compose(q.p,_gnQ.setFromEuler(q.r),_gnS);GN.c.setMatrixAt(i,GN.m4);}if(mv)GN.c.instanceMatrix.needsUpdate=true;}
  if(RUT.on){RUT.kk=(RUT.kk||0)*Math.exp(-dt*17);const a=RUT.gun&&gnAct(SUB&&SUB.k===RUT.k?SUB.v:RUT.k),t=a?GNL[a]:null;const x=t||(RUT.cur?RUT.cur[1]:''),el=$('ruttask');if(el.textContent!==x)el.textContent=x;}}
/* hentakan dirasai di kepala */
function gnKick(){const k=RUT.on&&RUT.gun?RUT.kk||0:0;if(k<.02)return;camera.position.addScaledVector(_gnB.set(0,0,1).applyQuaternion(camera.quaternion),k*.007);camera.rotateX(k*.0042+rnd(-1,1)*k*.0022);camera.rotateY(rnd(-1,1)*k*.0026);}

/* ---- kru cedera: kawan pergi membalut; penembak sisi yang parah dialih ke dinding dan kawan ambil senapangnya ---- */
let SUB=null;   /* {v mangsa, k pengganti, T tugas} */
const LK={R:null,t:0,v:-1};
const LKS=DE?{2:[-.44,-.74,.62],3:[.44,-.74,.62]}:{2:[-.57,-.79,3.55],3:[.57,-.79,3.55]};
const krGt=k=>SUB&&SUB.k===k?SUB.T:KRG[k];
function lkCan(v){const w=HDW[v];return !!w&&KRON.v&&NET.role!=='client'&&!HELP&&state==='play'&&!CREW[w[0]].ox&&!CREW[w[0]].hurt&&!(cur===w[0]&&!RUT.on)&&!(RUT.on&&RUT.k===v)&&!rutBomb();}
function lkDone(H){const c=CREW[H.v];c.bd=1;const s=HDSP[H.k];if(state!=='play')return;
  if(c.hurt===2){radio(s+': He is in bad shape. I bandaged him. Let us get him home.');if(LKS[H.v]&&!SUB){const k=H.k,sd=H.v===2?-1:1,h=CGHD.find(q=>q.n===H.v);SUB={v:H.v,k,T:['sub','At '+c.name+"'s gun",[[[sd*6,.3,DE?-.9:2.3],4],[[sd*6,.5,DE?-3:0],3],[[sd*6,.5,DE?2:5],3]]]};const gp=P.m.userData.gunPiv[H.v].position,y=DE?-.73:-.79;KRST[k].sub={p:[gp.x-sd*WGR,y,gp.z*BZ],ry:-sd*Math.PI/2,po:'gun',s:.83,gk:H.v,mx:.9};
      setTimeout(()=>{if(state==='play'&&SUB)radio(s+': I have his gun now. Covering his side.');},4200);const R=hdBrain(k);if(R)rutNext(R);}}
  else{radio(s+': Bleeding has stopped. He is going to be all right.');const n=c.name;setTimeout(()=>{if(state==='play'&&!c.dead)radio(n+': Thanks. I am patched up. Still in the fight.');},3600);}}
function lkRig(v){if(!LK.R){const g=krMk({k:v,s:{},p:[[0,0,0]],f:[0]});LK.R=g;}const A=LK.R;A.k=v;if(FC.ok&&FC.g[v]){if(!A.fh)fcRig(A,v);else if(A.fk!==v){A.fh.geometry=FC.g[v].h;A.fm.geometry=FC.g[v].m;A.fk=v;}}return A;}
const _lk={};
function lukaStep(dt){if(!KRON.v)return;
  for(let k=0;k<CREW.length;k++){const c=CREW[k];if(!c.hurt){c.bd=0;c.wt=0;continue;}if(c.bd||GOFF.has(k))continue;c.wt=(c.wt||0)+dt;
    if(c.wt>2.2&&lkCan(k)){const w=HDW[k],L=[0,0,0],H=[0,0,0];HELP={v:k,k:w[0],w:1,t:0,age:0,L,H,T:[w[1],'Patching up '+c.name,[[L,99,'help',H]],'']};}
    else if(c.wt>(c.hurt===2?45:26)&&!(HELP&&HELP.v===k))c.bd=1;}
  if(SUB&&(!CREW[SUB.v].dead||CREW[SUB.k].dead||!P.ok&&P.ok!==undefined)){const k=SUB.k;SUB=null;const R=hdBrain(k);if(R)rutNext(R);}
  if(RUT.on&&crw(RUT.k).dead)rutEnd();
  /* mangsa sisi: rebah lalu bersandar di dinding */
  let v=-1;for(const q of[2,3])if(LKS[q]&&CREW[q].dead&&CREW[q].hurt===2&&(LK.v===q||v<0))v=q;
  for(const h of CGHD)if(h.n===2||h.n===3)h.gone=h.n===v;
  if(v<0){if(LK.R)LK.R.G.visible=false;LK.v=-1;return;}
  if(LK.v!==v){LK.v=v;LK.t=0;LK.d=0;const h=CGHD.find(q=>q.n===v);LK.p0=new THREE.Vector3();if(h){h.G.getWorldPosition(LK.p0);P.m.worldToLocal(LK.p0);LK.p0.z*=BZ;}}
  const A=lkRig(v),S=.83,to=LKS[v],sd=v===2?-1:1;LK.t+=dt;const dn=clamp(LK.t/1.5,0,1),e=dn*dn*(3-2*dn);if(CREW[v].bd)LK.d=Math.min(1,LK.d+dt/2.6);const m=LK.d*LK.d*(3-2*LK.d);
  A.G.visible=!(RUT.on&&hdBrain(RUT.k).p.distanceToSquared(_gnA.set(to[0],hdBrain(RUT.k).p.y,to[2]))<.04);A.G.scale.setScalar(S);const ry0=-sd*Math.PI/2,ry1=sd*Math.PI/2;
  A.G.position.set(LK.p0.x+(to[0]-LK.p0.x)*m,LK.p0.y-(.80*S)*e,LK.p0.z+(to[2]-LK.p0.z)*m);A.G.rotation.set(0,ry0+(ry1-ry0)*m,0);
  const B=A.B,l=(a,b)=>a+(b-a)*e,br=Math.sin(KRON.t*1.1)*.02;B[0].rotation.set(l(0,.10),0,l(0,.05));B[1].rotation.set(l(-.05,.16*m-.12*(1-m))+br,0,l(0,.10));B[2].rotation.set(l(0,-.52+.12*Math.sin(KRON.t*.3)),l(0,.22),0);
  B[7].rotation.set(l(.1,2.22),0,l(0,-.10));B[9].rotation.set(l(-.1,1.60),0,l(0,.14));B[8].rotation.set(l(-.1,-1.52),0,0);B[10].rotation.set(l(0,-.12),0,0);B[11].rotation.x=l(0,-.55);B[12].rotation.x=l(0,-.35);
  B[3].rotation.set(l(1.05,.30),0,l(.2,.10));B[4].rotation.set(l(.72,1.25),0,0);B[5].rotation.set(l(1.05,.10),0,l(-.2,-.08));B[6].rotation.set(l(.72,.55),0,0);
  if(A.fh)fcBand(A,A.fh,v);if(A.fm){A.mkv=fcOn(v)?1:0;fcSet(A.fm,A.mkv);}}

/* ---- menulis dalam buku log: mata pensel di atas kertas, tulisan muncul baris demi baris ---- */
const PEN={g:null,pl:null,cv:null,tx:null,row:0,u:0,tip:new THREE.Vector3(),key:'',ct:0};
const PENP=DE?{c:[-.62,-.2795,-3.18*BZ],w:.186,h:.139,s:-1}:{c:[-.50,-.1948,-1.62*BZ],w:.196,h:.250,s:-1};   /* muka kertas (m); penulis menghadap -x */
function penInit(){const c=PEN.cv=document.createElement('canvas');c.width=384;c.height=Math.round(384*PENP.w/PENP.h);const g=c.getContext('2d');g.fillStyle='#d9d2ba';g.fillRect(0,0,c.width,c.height);g.strokeStyle='rgba(70,90,120,.35)';g.lineWidth=1;PEN.lh=c.height/11;for(let i=2;i<11;i++){g.beginPath();g.moveTo(14,i*PEN.lh);g.lineTo(c.width-14,i*PEN.lh);g.stroke();}
  g.strokeStyle='rgba(150,50,40,.4)';g.beginPath();g.moveTo(74,PEN.lh*1.2);g.lineTo(74,c.height-8);g.stroke();g.fillStyle='#2b2a26';g.font='bold 22px "Courier New",monospace';g.textAlign='center';g.fillText(DE?'FUNKKLADDE':'RADIO LOG',c.width/2,PEN.lh*.95);PEN.tx=new THREE.CanvasTexture(c);PEN.tx.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(PENP.h,PENP.w).rotateX(-Math.PI/2).rotateY(Math.PI/2),new THREE.MeshLambertMaterial({map:PEN.tx}));m.position.set(...PENP.c);ACT[0].W.add(m);PEN.pl=m;
  const p=PEN.g=new THREE.Group(),y=new THREE.MeshLambertMaterial({color:DE?0x274a34:0xc8982a}),w=new THREE.MeshLambertMaterial({color:0xd8b88a}),k=new THREE.MeshLambertMaterial({color:0x222222});const b=new THREE.Mesh(new THREE.CylinderGeometry(.0040,.0040,.135,6),y);b.position.y=.0865;const cn=new THREE.Mesh(new THREE.CylinderGeometry(.0040,.0012,.015,6),w);cn.position.y=.0115;const tp=new THREE.Mesh(new THREE.CylinderGeometry(.0012,.0002,.004,5),k);tp.position.y=.002;p.add(b,cn,tp);p.visible=false;ACT[0].W.add(p);PEN.row=2;PEN.u=0;PEN.tm=1;}
/* baris bergerak dari kiri ke kanan penulis: -z ialah kanan bila menghadap -x... kertas dibaca dari sebelah +x */
function krPen(R,H,g,t,L_){if(!PEN.g)penInit();const x0=PENP.c[0]-PENP.w/2,LH=PENP.w/11,u=PEN.u,zz=PENP.c[2]+PENP.h/2-PENP.h*(.05+.88*u);PEN.on=R.iR>.85||R.iL>.85;
  const wig=PEN.on?1:0;PEN.tip.set(x0+LH*PEN.row-LH*.28+Math.sin(t*23)*.0016*wig,PENP.c[1]+.001+(PEN.lift>0?.012:0),zz+Math.sin(t*17)*.0010*wig);
  /* jari memegang pensel 3.5 cm di atas mata pensel, di sebelah penulis */
  penHold(R,L_,_hP.copy(PEN.tip));}
/* cara orang menulis: tiga jari (ibu jari, telunjuk, tengah) mencengkam pensel 3 cm di atas mata, batangnya rebah ke belakang di atas celah ibu jari */
const WH={h:{},bk:.040,rt:.030,uy:.026},_whA=new THREE.Vector3(),_whB=new THREE.Vector3(),_whC=new THREE.Vector3(),_whD=new THREE.Vector3(),_whG=new THREE.Vector3(),_whW=new THREE.Vector3(),_whR=new THREE.Vector3(),_whU=new THREE.Vector3(),_whY=new THREE.Vector3(0,1,0);
function penAx(R,sd){const a=R.pa||(R.pa=new THREE.Vector3(.5,.8,0).normalize());R.pb=R.pb||new THREE.Vector3(1,0,0);R.ps=R.ps||new THREE.Vector3(0,0,-1);
  if(R.hb){_gnA.copy(R.hb);_gnA.y=0;R.pb.lerp(_gnA.normalize(),.15).normalize();R.ps.set(R.pb.z,0,-R.pb.x).multiplyScalar(sd?1:-1);}a.copy(R.pb).multiplyScalar(.58).addScaledVector(R.ps,.10);a.y=.80;return a.normalize();}
function penHold(R,L,o){const a=penAx(R,!L);o.addScaledVector(a,.030).addScaledVector(R.pb,WH.bk).addScaledVector(R.ps,WH.rt);o.y+=WH.uy;}
function whInit(R){const H=WH.h[R.k]={},g=H.g=new THREE.Group(),P=krG.attributes.position,C=krG.attributes.color,S=krG.attributes.skinIndex,c=[0,0,0];let n=0;for(let i=0;i<P.count;i++){if(S.getX(i)!==6)continue;const x=P.getX(i)-.305,y=P.getY(i)-1.09,z=P.getZ(i);if((x*.07-y*.25-z*.05)/.0699<1.12)continue;c[0]+=C.getX(i);c[1]+=C.getY(i);c[2]+=C.getZ(i);n++;}
  const m=new THREE.MeshLambertMaterial({color:n?new THREE.Color(c[0]/n,c[1]/n,c[2]/n).multiply(R.m.material.color):0x2a211c}),cy=new THREE.CylinderGeometry(1,1,1,16,1,true),sp=new THREE.SphereGeometry(1,16,12);H.p=[0,1,2].map(()=>{const q=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),m);g.add(q);return q;});H.f=[0,1,2,3,4].map(()=>{const q={c:[0,1].map(()=>new THREE.Mesh(cy,m)),s:[0,1,2].map(()=>new THREE.Mesh(sp,m))};g.add(...q.c,...q.s);return q;});}
function whFing(f,a,b,c,r){[[a,b],[b,c]].forEach(([p,q],i)=>{const m=f.c[i];m.position.copy(p).add(q).multiplyScalar(.5);_whY.set(0,1,0);_whD.subVectors(q,p);const l=_whD.length();m.quaternion.setFromUnitVectors(_whY,_whD.normalize());const w=r*(i?.93:1);m.scale.set(w,l,w);});[a,b,c].forEach((p,i)=>{f.s[i].position.copy(p);f.s[i].scale.setScalar(r*(i===2?.95:1));});}
/* tangan penuh ketika menulis: sarung tangan mesh (mitten) dilipat ke pergelangan, diganti tapak tangan + lima jari yang betul-betul mencengkam */
function whGeo(g,sd){const q=g.clone(),P=q.attributes.position,S=g.attributes.skinIndex,bn=sd?6:4,s=sd?1:-1;for(let i=0;i<P.count;i++){if(S.getX(i)!==bn)continue;const x=P.getX(i)-s*.305,y=P.getY(i)-1.09,z=P.getZ(i),t=(x*s*.07-y*.25-z*.05)/.0699;if(t<.62)continue;if(t<1.02){const u=(t-.62)/.40,f=1-.42*u*u*(3-2*u),cx=s*.07*t,cy=-.25*t,cz=-.05*t;P.setXYZ(i,s*.305+cx+(x-cx)*f,1.09+cy+(y-cy)*f,cz+(z-cz)*f);continue;}const k=1.02;P.setXYZ(i,s*(.305+.07*k),1.09-.25*k,-.05*k);}return q;}
function whSwap(R,on,sd){const k=on?1:0;if((R.whs||0)===k)return;R.whs=k;for(const m of[R.m,R.m2]){if(on){m.userData.g0=m.geometry;m.geometry=m.userData.gw||(m.userData.gw=whGeo(m.geometry,sd));}else m.geometry=m.userData.g0;}}
function whShow(R,on,tip,sd){on=on&&(RUT.on||!!walk||photo);whSwap(R,on,sd);let H=WH.h[R.k];if(!on){if(H)H.g.visible=false;return;}if(!H){whInit(R);H=WH.h[R.k];R.W.add(H.g);}const b=sd?6:4;H.g.visible=R.G.visible;
  R.G.updateMatrixWorld(true);_whW.copy(HF[sd]).multiplyScalar(.2646).applyMatrix4(R.B[b].matrixWorld);R.W.worldToLocal(_whW);_whA.setFromMatrixPosition(R.B[b].matrixWorld);R.W.worldToLocal(_whA);
  /* paksi tangan: dari pergelangan ke arah pensel, bukan lurus dengan lengan */
  _whG.copy(tip).addScaledVector(R.pa,.032);const d=_whB.copy(_whG).addScaledVector(R.ps,.022).sub(_whW).normalize().clone();_whR.crossVectors(d,_whY.set(0,1,0)).normalize();if(!sd)_whR.negate();_whU.crossVectors(_whR,d);if(!sd)_whU.negate();
  const at=(o,fw,rt,up)=>o.copy(_whW).addScaledVector(d,fw).addScaledVector(_whR,rt).addScaledVector(_whU,up);
  const M=H.p;at(M[0].position,.040,.002,0);M[0].scale.set(.036,.019,.044);const X=new THREE.Matrix4().makeBasis(_whR,_whU,_whC.copy(d).negate());M[0].quaternion.setFromRotationMatrix(X);at(M[1].position,.004,0,-.001);M[1].scale.set(.029,.024,.030);M[1].quaternion.copy(M[0].quaternion);at(M[2].position,.026,-.022,-.003);M[2].scale.set(.017,.016,.028);M[2].quaternion.copy(M[0].quaternion);
  const L_=_whG.distanceTo(_whW),F=(k,fw,rt,up,mx,mu,ex,eu,al,r)=>{at(_whA,fw,rt,up);_whC.copy(_whG).addScaledVector(R.pa,al).addScaledVector(_whR,ex).addScaledVector(_whU,eu);_whB.lerpVectors(_whA,_whC,.52).addScaledVector(_whR,mx).addScaledVector(_whU,mu);whFing(H.f[k],_whA,_whB,_whC,r);};
  F(0,.034,-.028,-.004,-.012,.004,-.0115,-.004,.004,.0105);F(1,.074,-.020,.006,.002,.016,.001,.0115,0,.0098);F(2,.078,.000,.003,.008,.010,.0115,-.003,-.009,.0098);
  const Q=(k,rt,r)=>{at(_whA,.074,rt,.000);at(_whB,.098,rt-.001,-.004);at(_whC,.090,rt-.004,-.024);whFing(H.f[k],_whA,_whB,_whC,r);};Q(3,.017,.0095);Q(4,.031,.0085);}
const PENW=DE?['QSO Kp','Peilung 3','QTH ok','Wetter','EKI an','QRX 10','Funkst.']:['QSO base','brg 084','WX rpt','all OK','IFF on','QRX 10','msg rcvd'];
function krPenShow(R,on,w,sd){if(R.k!==(DE?0:7)||!PEN.g)return;const v=on&&w>.4;PEN.g.visible=v&&R.G.visible;whShow(R,v,PEN.tip,sd);if(!v)return;const dt=1/60;
  if(w>.85){if(PEN.lift>0){PEN.lift-=dt;}else{const u0=PEN.u;PEN.u+=dt*.16;const c=PEN.cv,g=c.getContext('2d'),X=14+(c.width-28)*(PEN.u),Y=PEN.row*PEN.lh-6;
      if(!PEN.txt){PEN.txt=(String(Math.floor(9+mt/3600)).padStart(2,'0')+String(Math.floor(mt/60)%60).padStart(2,'0'))+' '+PENW[Math.random()*PENW.length|0]+' '+PENW[Math.random()*PENW.length|0];}
      g.save();g.beginPath();g.rect(14+(c.width-28)*u0-1,Y-PEN.lh,(c.width-28)*(PEN.u-u0)+2,PEN.lh*1.4);g.clip();g.fillStyle='#26262c';g.font='italic 25px "Segoe Script","Bradley Hand","Comic Sans MS",cursive';g.textAlign='left';g.fillText(PEN.txt,18,Y,c.width-34);g.restore();
      if((PEN.ct-=dt)<0){PEN.ct=.12;PEN.tx.needsUpdate=true;}
      if(PEN.u>=.95){PEN.u=0;PEN.txt='';PEN.lift=.45;if(++PEN.row>10){PEN.row=2;const k=PEN.cv.getContext('2d');k.fillStyle='#d9d2ba';k.fillRect(0,PEN.lh*1.15,PEN.cv.width,PEN.cv.height);k.strokeStyle='rgba(70,90,120,.35)';for(let i=2;i<11;i++){k.beginPath();k.moveTo(14,i*PEN.lh);k.lineTo(PEN.cv.width-14,i*PEN.lh);k.stroke();}}PEN.tx.needsUpdate=true;}}}
  PEN.g.position.copy(PEN.tip);_gnA.copy(R.pa||_gnB.set(.3,.9,0));PEN.g.quaternion.setFromUnitVectors(_gnB.set(0,1,0),_gnA);}

/* sight pada senapang sebenar, sama seperti yang dilihat bila AIM: gelang + manik (senapang tangan), sight pantulan (turret atas) */
function gnSight(pv,k){const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0x17181a});const M=(G,x,y,z,rx,mt)=>{const q=new THREE.Mesh(G,mt||m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q);return q;};
  if(DE||k===2||k===3||k===6||k===7){const y=DE?.150:.125,z=DE?-.10:-.10,h=DE?.075:.070;M(new THREE.TorusGeometry(.040,.0032,6,28),0,y,z);M(new THREE.TorusGeometry(.015,.0022,6,18),0,y,z);for(const r of[0,1.5708]){const q=M(new THREE.CylinderGeometry(.0013,.0013,.080,5),0,y,z);q.rotation.z=r;}M(new THREE.CylinderGeometry(.0045,.0060,h,8),0,y-.040-h/2,z);
    const b=new THREE.Box3();pv.traverse(o=>{if(o.geometry&&!o.userData.dr){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox);}});const bz=b.min.z+.05;M(new THREE.CylinderGeometry(.0030,.0045,y-.018,6),0,(y+.018)/2,bz);M(new THREE.SphereGeometry(.0058,8,6),0,y,bz);}
  else if(k===0&&!DE){M(new THREE.BoxGeometry(.050,.042,.085),0,-.098,-.385);M(new THREE.CylinderGeometry(.018,.021,.04,14),0,-.058,-.37);M(new THREE.BoxGeometry(.60,.016,.022),0,-.122,-.385);for(const s of[-1,1])M(new THREE.BoxGeometry(.005,.10,.016),s*.044,0,-.365,-.62);mkRefl(M);}
  else return;
  g.traverse(o=>{o.userData.dr=1;});pv.add(g);pv.userData.sg=g;}
