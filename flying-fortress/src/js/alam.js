/* ---------- WARNA IKUT SUHU (blackbody), TULANG BERPEGAS, KAWANAN BURUNG, TABURAN POISSON ---------- */
/* warna sinaran jasad hitam (K) ke sRGB; betul untuk 700-7000 K: merah malap -> jingga -> kuning -> putih */
function klCol(T,c){const t=T/100,g=clamp((99.47*Math.log(Math.max(t,1.01))-161.12)/255,0,1)*(T<1000?clamp((T-600)/400,.25,1):1),b=t<=19?0:clamp((138.52*Math.log(t-10)-305.04)/255,0,1);return c.setRGB(1,g,b);}
/* cahaya yang dipancar naik mendadak dengan suhu (Stefan-Boltzmann, dinormalkan pada T0) */
const klPow=(T,T0)=>Math.pow(T/T0,4);

/* pegas satu paksi: x mengejar sasaran g dengan kekakuan w (rad/s) dan redaman z */
function sprS(o,g,dt,w,z){const n=dt>.02?Math.ceil(dt/.016):1,h=dt/n;if(o.x===undefined){o.x=g;o.v=0;}for(let i=0;i<n;i++){o.v+=((g-o.x)*w*w-2*z*w*o.v)*h;o.x+=o.v*h;}return o.x;}
/* telinga dan ekor anjing: ditolak oleh pecutan badan dan pusingan kepala sebenar. US telinga lembik, German telinga tegak dan kaku */
function sprDog(D,dt){if(dt<=0)return;const S=D.spr||(D.spr={e:[{},{}],ex:[{},{}],t:{},tx:{},by:D.B.position.y,vy:0,hy:0,rv:0,ry:D.ry});
  const y=D.B.position.y+D.H.rotation.x*-.10+D.N.rotation.x*-.12,vy=clamp((y-S.by)/dt,-3,3),ay=clamp((vy-S.vy)/dt,-40,40);S.by=y;S.vy=vy;const h=D.ry+D.N.rotation.y+D.H.rotation.y,rv=clamp(angD(h,S.hy)/dt,-9,9);S.hy=h;
  const k=DE?.0035:.0135,w=DE?26:13,z=DE?.34:.20,fw=clamp(D.v*.10,0,.45);
  D.er.forEach((q,i)=>{const s=i?-1:1,b=q.rotation.z;q.rotation.z=sprS(S.e[i],b+s*clamp(-ay*k+ (DE?0:fw*.5),-.6,.9)-rv*(DE?.012:.045),dt,w,z);q.rotation.x=sprS(S.ex[i],clamp(fw*(DE?.35:1)+ay*k*.6,-.5,.8),dt,w,z);});
  const tv=clamp(angD(D.ry,S.ry)/dt,-6,6);S.ry=D.ry;D.tl.rotation.y=sprS(S.t,D.tl.rotation.y-tv*.09,dt,34,.42);D.tl.rotation.x=sprS(S.tx,D.tl.rotation.x+clamp(ay*.008,-.3,.3),dt,20,.30);}
/* hos oksigen juruterbang: hujungnya ketinggalan bila kepala berpusing, kemudian berayun balik */
function sprHose(P,dt){const h=P.msk&&P.msk[P.msk.length-1];if(!h||!h.userData.hz||dt<=0)return;const S=P.spr||(P.spr={a:{},b:{},y:P.hd.rotation.y,p:P.hd.rotation.x}),vy=clamp(angD(P.hd.rotation.y,S.y)/dt,-4,4),vp=clamp((P.hd.rotation.x-S.p)/dt,-3,3);S.y=P.hd.rotation.y;S.p=P.hd.rotation.x;h.rotation.z=clamp(sprS(S.a,-vy*.10,dt,11,.22),-.16,.16);h.rotation.x=clamp(sprS(S.b,-vp*.07,dt,11,.22),-.03,.14);}

/* ---- kawanan burung (boids): jarak, selaras, bersatu; lari daripada kapal yang bergerak dan daripada bunyi tembakan. Satu draw call ---- */
const BRD={m:null,L:[],n:34,g:0,h:new THREE.Vector3(),t:0,on:false};
function brdMk(){const P=[],N=[],F=[],T=(a,b,c,f)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;[a,b,c].forEach((q,i)=>{P.push(...q);N.push(n[0]/l,n[1]/l,n[2]/l);F.push(f[i]);});};
  /* badan: gelendong 6 sisi, ekor kipas, sayap dua ruas (gagak, bentang 0.95 m); -z ke hadapan */
  const R=[[-.24,.008,.0],[-.17,.034,.005],[-.05,.062,0],[.10,.046,0],[.20,.014,.005]];for(let i=0;i<4;i++)for(let j=0;j<6;j++){const p=(r,k)=>{const a=k/6*6.2832;return[Math.cos(a)*r[1],Math.sin(a)*r[1]+r[2],r[0]];},a=p(R[i],j),b=p(R[i],j+1),c=p(R[i+1],j),d=p(R[i+1],j+1);T(a,b,c,[0,0,0]);T(b,d,c,[0,0,0]);}
  T([0,.01,.15],[-.07,.012,.33],[.07,.012,.33],[0,0,0]);
  for(const s of[-1,1]){const a=[s*.04,.02,-.10],b=[s*.04,.02,.09],c=[s*.25,.03,-.13],d=[s*.25,.03,.08],e=[s*.475,.03,-.02],f=[s*.44,.03,.07];T(a,b,c,[.0,.0,s*.45]);T(b,d,c,[0,s*.45,s*.45]);T(c,d,e,[s*.45,s*.45,s]);T(d,f,e,[s*.45,s*.93,s]);}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('fl',new THREE.Float32BufferAttribute(F,1));
  const a=BRD.a=new THREE.InstancedBufferAttribute(new Float32Array(BRD.n*2),2);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute('ph',a);
  const mt=new THREE.MeshLambertMaterial({color:DE?0x23211f:0x17181b,side:THREE.DoubleSide});mt.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float fl;attribute vec2 ph;').replace('#include <begin_vertex>','#include <begin_vertex>\n{float f=abs(fl),k=sin(ph.x)*ph.y,o=sin(ph.x-1.1)*ph.y;transformed.y+=min(f,.45)*.62*(k*.75+.14)+max(0.0,f-.45)*.62*(k*.35+o*.75+.05);transformed.x*=1.0-f*.10*abs(k);}');};
  const m=BRD.m=new THREE.InstancedMesh(g,mt,BRD.n);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.frustumCulled=false;m.userData.byX=1;airfield.add(m);
  for(let i=0;i<BRD.n;i++)BRD.L.push({p:new THREE.Vector3(),v:new THREE.Vector3(),a:rnd(0,6.28),f:rnd(.9,1.1),k:1,b:0});}
const _brM=new THREE.Matrix4(),_brQ=new THREE.Quaternion(),_brS=new THREE.Vector3(1,1,1),_brE=new THREE.Euler(0,0,0,'YXZ'),_brP=new THREE.Vector3(),_brA=new THREE.Vector3();
function brdStep(dt){const on=airfield.visible&&!cruiseGround&&!SX.night&&dkF()<.35&&weather!=='fog'&&weather!=='over'&&GSN.s.value<.6&&QL.lv>0&&!garageOn;if(!on){if(BRD.m)BRD.m.visible=false;BRD.on=false;return;}
  if(!BRD.m)brdMk();airfield.updateWorldMatrix(true,false);_brP.set(0,0,-4);airfield.worldToLocal(_brP);const L=BRD.L,n=L.length,sp=Math.hypot(_brP.x-(BRD.px||_brP.x),_brP.z-(BRD.pz||_brP.z))/Math.max(dt,.004);BRD.px=_brP.x;BRD.pz=_brP.z;
  if(!BRD.on||BRD.h.distanceTo(_brP)>620){BRD.on=true;const a=rnd(0,6.28),r=state==='menu'?75:130;BRD.h.set(_brP.x+Math.cos(a)*r,24,_brP.z+Math.sin(a)*r);for(const b of L){b.p.set(BRD.h.x+rnd(-22,22),rnd(16,32),BRD.h.z+rnd(-22,22));b.v.set(rnd(-6,6),0,rnd(-6,6));}}
  BRD.m.visible=true;dt=Math.min(dt,.05);BRD.t+=dt;/* titik berkumpul bergerak perlahan mengelilingi ladang */const q=BRD.t*.085,R=state==='menu'?62:150,cx=(state==='menu'?_brP.x:BRD.h.x)+Math.cos(q)*R,cz=(state==='menu'?_brP.z:BRD.h.z)+Math.sin(q*1.31)*R,cy=21+Math.sin(q*2.3)*8,al=sp>6||firing;
  let mx=0,mz=0,vx=0,vy=0,vz=0,my=0;for(const b of L){mx+=b.p.x;my+=b.p.y;mz+=b.p.z;vx+=b.v.x;vy+=b.v.y;vz+=b.v.z;}
  for(let i=0;i<n;i++){const b=L[i],p=b.p,A=_brA.set(0,0,0);let c=0,ax=0,ay=0,az=0,px=0,py=0,pz=0;
    for(let j=0;j<n;j++){if(j===i)continue;const o=L[j],dx=o.p.x-p.x,dy=o.p.y-p.y,dz=o.p.z-p.z,d=dx*dx+dy*dy+dz*dz;if(d>196)continue;c++;ax+=o.v.x;ay+=o.v.y;az+=o.v.z;px+=dx;py+=dy;pz+=dz;if(d<9){const w=(9-d)/9*4.2/Math.sqrt(d+.01);A.x-=dx*w;A.y-=dy*w;A.z-=dz*w;}}
    if(c){A.x+=(ax/c-b.v.x)*.9+px/c*.22;A.y+=(ay/c-b.v.y)*.9+py/c*.22;A.z+=(az/c-b.v.z)*.9+pz/c*.22;}
    const hx=cx-p.x,hy=cy-p.y,hz=cz-p.z,hd=Math.hypot(hx,hy,hz)||1;A.x+=hx/hd*2.6;A.y+=hy/hd*2.0;A.z+=hz/hd*2.6;
    /* badan kapal: jangan sekali-kali menembusinya; bila kapal laju, lari lebih awal */
    const sx=p.x-_brP.x,sy=p.y-_brP.y,sz=p.z-_brP.z,sd=Math.hypot(sx,sy*1.4,sz)||1,rr=al?95:34;if(sd<rr){const w=(rr-sd)/rr*(al?60:34);A.x+=sx/sd*w;A.z+=sz/sd*w;A.y+=w*.35+(sd<24?12:0);}
    if(p.y<9)A.y+=(9-p.y)*5;A.y+=Math.sin(BRD.t*.9+b.a)*.7;b.v.addScaledVector(A,dt);const v=b.v.length()||1,vt=clamp(v,8.5,al&&sd<rr?19:13);b.v.multiplyScalar(vt/v);b.v.y=clamp(b.v.y,-5,5);p.addScaledVector(b.v,dt);if(p.y<4)p.y=4;
    /* mengepak bila naik, meluncur bila turun */const gl=b.v.y<-.9?.10:1;b.k+=(gl-b.k)*Math.min(1,dt*2.4);b.a+=dt*b.f*(24+Math.max(0,b.v.y)*3);const yw=Math.atan2(-b.v.x,-b.v.z),tr=clamp(angD(yw,b.y===undefined?yw:b.y)/Math.max(dt,.004)*.55,-1,1);b.y=yw;b.b+=(tr-b.b)*Math.min(1,dt*5);
    _brE.set(Math.asin(clamp(b.v.y/vt,-.6,.6))*.8,yw,b.b);_brQ.setFromEuler(_brE);_brM.compose(p,_brQ,_brS);BRD.m.setMatrixAt(i,_brM);BRD.a.setXY(i,b.a%6.28318,b.k);}
  BRD.m.instanceMatrix.needsUpdate=true;BRD.a.needsUpdate=true;}

/* ---- Poisson-disk: taburan rawak yang tidak bertindih (grid carian) ---- */
function pdMk(r){const G=new Map(),k=(x,z)=>x+'_'+z;return(x,z,s)=>{const R=r*(s||1),i=Math.floor(x/r),j=Math.floor(z/r);for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const L=G.get(k(i+a,j+b));if(L)for(const q of L)if((q[0]-x)**2+(q[1]-z)**2<R*R)return false;}const c=k(i,j);if(!G.has(c))G.set(c,[]);G.get(c).push([x,z]);return true;};}
