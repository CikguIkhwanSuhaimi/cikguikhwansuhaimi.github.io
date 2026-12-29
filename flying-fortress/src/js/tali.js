/* ---------- TALI PELURU SEBENAR: .50 sebutir-sebutir dari kotak ke senapang, bergerak masuk bila menembak (US; He 111 guna dram) ---------- */
const TL={ok:false,L:[],key:'',ph:[],tg:[]},_tlA=new THREE.Vector3(),_tlB=new THREE.Vector3(),_tlC=new THREE.Vector3(),_tlX=new THREE.Vector3(),_tlY=new THREE.Vector3(),_tlZ=new THREE.Vector3(),_tlm=new THREE.Matrix4(),TLP=.0222;
function tlInit(){TL.ok=true;if(DE)return;const g=INT.g,I=g.index.array,U=g.attributes.uv.array;let n=0;
  for(let i=0;i<I.length;i+=3){let b=I[i]!==I[i+1];for(let k=0;k<3&&b;k++){const u=U[I[i+k]*2]/65535,v=U[I[i+k]*2+1]/65535;if(u>.2501||v>.2501)b=false;}if(b){I[i+1]=I[i+2]=I[i];n++;}}g.index.needsUpdate=true;TL.n=n;
  const V=(...a)=>new THREE.Vector3(...a),X=V(1,0,0),W=KJ.root;
  /* pt: titik tetap (m); gk: senapang, f: lubang suapan (paksi senapang), d: arah masuk; ax: paksi peluru di kotak */
  for(const s of[-1,1]){const k=s<0?2:3,z=s<0?1.645:3.665,m=s<0?1:-1,y=s<0?-.4238:-.3441;TL.L.push({k,ax:V(s,0,0),pt:[V(s*.60,y-.05,z),V(s*.60,y+.10,z+m*.01),V(s*.64,y+.19,z+m*.13),V(s*.71,-.09,z+m*(s<0?.36:.80))],f:V(.052,.004,-.03),d:V(.13,-.055,.0)});}
  TL.L.push({k:6,ax:V(-1,0,0),pt:[V(-.68,-.36,-9.10),V(-.685,-.22,-9.11),V(-.77,-.17,-9.15)],f:V(-.040,-.012,-.02),d:V(-.050,-.055,.055)});
  TL.L.push({k:-1,ax:V(1,0,0),pt:[V(.68,-.36,-9.10),V(.685,-.22,-9.11),V(.77,-.17,-9.15)],of:1,f:V(.040,-.012,-.02),d:V(.050,-.055,.055)});
  for(const s of[-1,1])TL.L.push({k:-1,ax:V(s,0,0),am:V(0,1,0),a1:V(0,0,1),pt:[V(s*.38,-.13,9.06),V(s*.38,.0,9.08),V(s*.39,.06,9.25),V(s*.385,.05,9.65),V(s*.35,.04,10.15),V(s*.27,.0,10.42),V(s*.20,-.03,10.50)]});
  for(const s of[-1,1])TL.L.push({k:-1,ax:V(0,0,-1),a1:V(0,0,-1),pt:[V(s*.44,.68,-6),V(s*.44,.745,-6),V(s*.50,.765,-6),V(s*.56,.745,-6),V(s*.56,.68,-6)]});
  const cg=new THREE.CylinderGeometry(.0085,.0095,.095,7).rotateZ(Math.PI/2),bg=new THREE.CylinderGeometry(.0018,.0066,.034,6).rotateZ(-Math.PI/2).translate(.064,0,0),lg=new THREE.CylinderGeometry(.0112,.0112,.026,7,1,true).rotateZ(Math.PI/2).translate(.012,0,0);
  TL.im=[cg,bg,lg].map((G,i)=>{const m=new THREE.InstancedMesh(G,KJ.mB[i],420);m.frustumCulled=false;W.add(m);return m;});
  /* bibir keluli di mulut kotak: tali keluar melalui celah, bukan menembusi papan */
  const st=new THREE.MeshLambertMaterial({color:0x4b4e4c}),dk=new THREE.MeshLambertMaterial({color:0x0c0c0b}),lip=(x,y,z,w,l)=>{const a=new THREE.Mesh(new THREE.BoxGeometry(w,.012,l),st),b=new THREE.Mesh(new THREE.BoxGeometry(w-.016,.013,l-.016),dk);a.position.set(x,y,z);b.position.set(x,y+.0006,z);W.add(a,b);};
  lip(-.60,-.4195,1.645,.165,.05);lip(.60,-.3398,3.665,.165,.05);lip(-.68,-.309,-9.10,.165,.05);lip(.68,-.309,-9.10,.165,.05);for(const s of[-1,1])lip(s*.385,-.0535+(-.005),9.07,.125,.05);
  /* bilik radio: kotak peluru dipasang pada senapang, seperti pelekap sebenar */
  const pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[7];if(pv){const c=TL.can=new THREE.Group(),od=new THREE.MeshLambertMaterial({color:0x4a5038});const b=new THREE.Mesh(new THREE.BoxGeometry(.075,.13,.17),od);b.position.set(.105,-.070,-.05);const r=new THREE.Mesh(new THREE.BoxGeometry(.080,.010,.175),st);r.position.set(.105,-.006,-.05);const ar=new THREE.Mesh(new THREE.BoxGeometry(.05,.014,.05),st);ar.position.set(.055,-.055,-.03);c.add(b,r,ar);c.userData.keep=1;c.scale.z=1/BZ;pv.add(c);TL.L.push({k:7,own:1,pl:[V(.118,-.02,-.05),V(.116,.012,-.05),V(.094,.028,-.05),V(.070,.018,-.05),V(.044,.004,-.05)]});}
  TL.L.forEach((b,i)=>{b.ph=0;b.tg=0;b.cv=new THREE.CatmullRomCurve3((b.pl||b.pt).map(p=>p.clone()),false,'centripetal');if(!b.pl&&b.f)b.cv.points.push(V(),V());});}
/* senapang pipi: tali yang bergerak ikut sisi tempat Ray berada, tali senapang yang ditinggalkan diam di sisi satu lagi */
function tlFlip(sd){if((TL.sd||-1)===sd)return;TL.sd=sd;const a=TL.L.find(b=>b.k===6),i=TL.L.indexOf(a),b=TL.L[i+1];for(const q of[a,b]){for(const p of q.pt)p.x*=-1;for(const p of q.cv.points)p.x*=-1;q.ax.x*=-1;if(q.f){q.f.x*=-1;q.d.x*=-1;}if(q.a1)q.a1.x*=-1;}TL.key='';}
/* titik pada pistol/senapang (tempatan) ke meter dalaman */
function tlLoc(k,v,o){const p=k===66?CHO.g:P.m.userData.gunPiv[k];o.copy(v).applyQuaternion(p.quaternion);o.x+=p.position.x;o.y+=p.position.y;o.z=o.z+p.position.z*BZ;return o;}
function tlShot(k){for(const b of TL.L)if(b.k===k||b.k===-1&&k===4&&b.am)b.tg+=1;}
function tlStep(dt){if(!INT.g||!KJ.ok||!KJ.root||!KRON.v)return;if(!TL.ok)tlInit();if(!TL.im)return;const gp=P.m.userData.gunPiv;if(!KJ.root.visible||!gp)return;
  tlFoto();if(!DE&&gp[6])tlFlip(gp[6].position.x<0?-1:1);
  if(!CHO.g)return;let key='';{const q=CHO.g.quaternion;key=(q.x*300|0)+','+(q.y*300|0)+','+(q.z*300|0)+';';}for(const b of TL.L){if(b.tg>b.ph){b.ph+=Math.min(b.tg-b.ph,Math.max(9,(b.tg-b.ph)*8)*dt);}if(b.k>=0){const q=gp[b.k].quaternion;key+=(q.x*400|0)+','+(q.y*400|0)+','+(q.z*400|0)+';';}key+=(b.ph*24|0)+'|';const S=b.k>=0?STN[b.k]:null;b.c0=0;b.c1=1;if(S&&state==='play'){if(S.rl>0){const u=gnU(S);b.c1=tlU(u);key+='r'+(u*300|0);}else if(b.len&&(S.bl||0)>0){b.c0=clamp(1-(TLB-S.bl)*TLP/b.len,0,1);if(b.c0>0)key+='h'+S.bl;}}}
  if(key===TL.key)return;TL.key=key;let n=0;
  for(const b of TL.L){if(b.k===7&&gp[7].userData.off)continue;const C=b.cv,P0=C.points,N=P0.length;
    if(b.pl)b.pl.forEach((p,i)=>tlLoc(b.k,p,P0[i]));else if(b.f){const kk=b.of?66:b.k;tlLoc(kk,b.f,P0[N-1]);_tlC.copy(b.f).add(b.d);tlLoc(kk,_tlC,P0[N-2]);if(b.k>=0&&b.k<4){const p=P0[N-2];p.x=Math.sign(p.x)*Math.min(Math.abs(p.x),.86);}}   /* di sebelah dalam bingkai tingkap */
    const a1=_tlC.set(0,0,-1);if(b.of)a1.applyQuaternion(CHO.g.quaternion);else if(b.k>=0)a1.applyQuaternion(gp[b.k].quaternion);else a1.copy(b.a1);const M=56,D=b.D||(b.D=new Float32Array((M+1)*4));let L=0;
    for(let i=0;i<=M;i++){C.getPoint(i/M,_tlA);if(i){L+=Math.hypot(_tlA.x-D[i*4-4],_tlA.y-D[i*4-3],_tlA.z-D[i*4-2]);}D[i*4]=_tlA.x;D[i*4+1]=_tlA.y;D[i*4+2]=_tlA.z;D[i*4+3]=L;}
    b.len=L;let j=0;for(let s=(b.ph%1)*TLP;s<L*b.c1&&n<420;s+=TLP){if(s<L*b.c0)continue;while(j<M-1&&D[j*4+7]<s)j++;const u=(s-D[j*4+3])/((D[j*4+7]-D[j*4+3])||1);_tlA.set(D[j*4]+(D[j*4+4]-D[j*4])*u,D[j*4+1]+(D[j*4+5]-D[j*4+1])*u,D[j*4+2]+(D[j*4+6]-D[j*4+2])*u);_tlY.set(D[j*4+4]-D[j*4],D[j*4+5]-D[j*4+1],D[j*4+6]-D[j*4+2]).normalize();
      const v=s/L;if(b.pl)_tlX.copy(a1);else if(b.am){const e=v<.3?kjS(.03,.24,v):1-kjS(.76,.97,v);_tlX.copy(v<.5?b.ax:a1).lerp(b.am,e);}else _tlX.copy(b.ax).lerp(a1,kjS(.35,.92,v));
      _tlX.addScaledVector(_tlY,-_tlX.dot(_tlY)).normalize();_tlZ.crossVectors(_tlX,_tlY);_tlm.makeBasis(_tlX,_tlY,_tlZ);_tlm.setPosition(_tlA);for(const m of TL.im)m.setMatrixAt(n,_tlm);n++;}}
  for(const m of TL.im){m.count=n;m.instanceMatrix.needsUpdate=true;}}
/* titik pada tali untuk tangan yang memeriksa, u 0..1 */
function tlAt(k,u,o){const b=TL.L.find(b=>b.k===k);if(!b||!b.D)return false;const M=56,s=u*b.len;let j=0;while(j<M-1&&b.D[j*4+7]<s)j++;o.set(b.D[j*4],b.D[j*4+1],b.D[j*4+2]);return true;}
/* mod foto dalam kapal kawan: salinan pegun kotak, carta dan tali (bahagian ini dipotong keluar dari mesh dalaman yang dikongsi) */
function tlFoto(){const on=!!photo;for(const w of wingmen){const u=w.m.userData,v=on&&u.intM&&u.intM.visible;if(v&&!u.kjc&&TL.key){const c=KJ.root.clone();c.scale.z=1/BZ;c.traverse(o=>{if(o===KJ.to)o.visible=false;});w.m.add(c);u.kjc=c;}if(u.kjc)u.kjc.visible=!!v;}}
/* pasang tali baharu: bahagian tali yang sudah keluar dari kotak pada saat u (0..1) masa tukar */
/* urutan tukar tali .50: buka penutup (0-.12), tarik tali dari kotak (-.72), letak dan hempas penutup (-.84), kokang dua kali (-1). tlO memetakan masa baharu ke gerak tangan lama */
const tlO=u=>u<.12?u:u<.72?.12+(u-.12)*1.2:u<.80?.84+(u-.72)*1.125:u<.84?.93+(u-.80)*1.75:1;
const tlCov=u=>{const e=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};return u<=0?0:u<.5?e((u-.05)/.08):1-Math.pow(clamp((u-.795)/.035,0,1),2);};   /* 1 = penutup terbuka */
const tlPull=u=>{const p=(a)=>u<a?0:u<a+.040?(u-a)/.040:u<a+.052?1:u<a+.060?1-(u-a-.052)/.008:0;return Math.max(p(.868),p(.932));};   /* pemegang kokang: tarik penuh, lepas; dua kali */
const tlU=v=>{const u=tlO(v),e=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};return u<.34?0:u<.48?.40*e((u-.34)/.14):u<.84?.40+.60*e((u-.48)/.36):1;};
/* tangan kiri: ke hujung tali, tarik naik ke lubang suapan, tekan penutup */
function tlLoad(R,k,u,o){const b=TL.L.find(b=>b.k===k);if(!b||!b.D)return false;const e=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
  if(u>.84)return true;_tlA.copy(o);if(!tlAt(k,b.pl?Math.max(.05,tlU(u)):Math.max(.40,tlU(u)),_tlB))return false;_tlB.y+=.010;u=tlO(u);_tlX.set(.0,.062+.05*tlCov(u<.13?u:u<.9?.5:.83),.030);tlLoc(k,_tlX.clone(),_tlC);
  if(u<.12)o.lerp(_tlC,e(u/.12));else if(u<.20)o.copy(_tlC).y+=.05*Math.sin((u-.12)/.08*Math.PI);else if(u<.46)o.copy(_tlC).lerp(_tlB,e((u-.20)/.20));else if(u<.84)o.copy(_tlB);else if(u<.93)o.copy(_tlB).lerp(_tlC,e((u-.84)/.07));else o.copy(_tlC).lerp(_tlA,e((u-.93)/.07));return true;}
/* kotak di luar capaian: penembak melangkah ke arah kotak, tarik tali dengan dua tangan, kembali ke senapang (tidak bila pemain memegang senapang) */
function tlShift(R,dt){const k=R.a.k;if(DE||k!==2&&k!==3)return 0;const S=STN[k],me=RUT.on&&RUT.tk&&RUT.k===k||REAL.on&&cur===k,on=S&&S.rl>0&&R.gun&&state==='play',u=on?gnU(S):0,w=on&&u>.18&&u<.60?1:0;R.rlw=(R.rlw||0)+clamp(w-(R.rlw||0),-dt*1.25,dt*1.45);const e=R.rlw*R.rlw*(3-2*R.rlw);return R.rls=e*(k===2?-.20:.62)*(me?.45:1);}
