import json,sys
H="""window.CAPI=()=>{if(window.CV)return;window.CV=document.createElement('canvas');CV.width=1100;CV.height=700;window.CR=new THREE.WebGLRenderer({canvas:CV,antialias:true,preserveDrawingBuffer:true});CR.setClearColor(0xffffff,1);CR.setSize(1100,700,false);};
window.CAP=(o,az,el,hw,cy,dist)=>{CAPI();const S=new THREE.Scene(),w=o.parent;S.add(o);const bk=[];o.traverse(m=>{if(!m.isMesh&&!m.isSprite&&!m.isLine&&!m.isPoints)return;if(!m.isMesh||m.material&&m.material.transparent&&!Array.isArray(m.material)||m.isInstancedMesh){bk.push([m,null,m.visible]);m.visible=false;return;}bk.push([m,m.material,m.visible]);const N=new THREE.MeshNormalMaterial({side:THREE.DoubleSide,skinning:!!m.isSkinnedMesh});m.material=Array.isArray(m.material)?m.material.map(()=>N):N;m.frustumCulled=false;});
 const d=dist||60,c=new THREE.PerspectiveCamera(2*Math.atan(hw*700/1100/d)*57.3,1100/700,.5,400);c.position.set(Math.sin(az)*Math.cos(el)*d,cy+Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d);c.lookAt(0,cy,0);S.updateMatrixWorld(true);CR.render(S,c);const u=CV.toDataURL('image/png');for(const[m,a,v]of bk){if(a)m.material=a;m.visible=v;}if(w)w.add(o);return u;};
window.SHP=()=>{const m=P.m,g=m.clone?m:m;return m;};
window.MAN=(k,po,f,n)=>{const W=new THREE.Group(),A=orMk(W,k);A.po=po;A.q={...(ORP[po]||KRP[po])};A.p.set(0,0,0);A.ry=0;A.lift=0;if(f)f(A);for(let i=0;i<60;i++){if(f)f(A);orStep(A,1/30);}W.updateMatrixWorld(true);if(A.sh)A.sh.visible=false;return W;};
return 'ok'"""
V="const a=A._a||(A._a=new THREE.Vector3()),b=A._b||(A._b=new THREE.Vector3());"
men={
'stand':"MAN(0,'stand')",'hip':"MAN(2,'stand',orHip)",'fold':"MAN(4,'stand',orFold)",
'read':"MAN(3,'sit',A=>{%sA.hR=orLoc(A,.09,1.02,.36,a);A.hL=orLoc(A,-.09,1.02,.36,b);A.lk=orLoc(A,0,.95,.5,A._c||(A._c=new THREE.Vector3()));})"%V,
'sit':"MAN(1,'sit',A=>{%sA.hR=orLoc(A,.13,.66,.40,a);A.hL=orLoc(A,-.13,.66,.40,b);})"%V,
'squat':"MAN(7,'heel',A=>{A.nod=.1;})",
'slump':"MAN(5,'slump',A=>{%sA.nod=.2;A.hR=orLoc(A,.035,.60,.42,a);A.hL=orLoc(A,-.035,.60,.42,b);})"%V,
'reach':"MAN(6,'stand',A=>{%sA.hR=orLoc(A,.14,1.62,.36,a);A.hL=orLoc(A,-.12,1.50,.38,b);A.lk=orLoc(A,0,1.9,.6,A._c||(A._c=new THREE.Vector3()));})"%V,
'squat':"MAN(7,'heel',A=>{%sA.hR=orLoc(A,.10,.62,.42,a);A.hL=orLoc(A,-.10,.56,.42,b);A.nod=.1;})"%V,
'wave':"MAN(4,'stand',A=>{%sA.hR=orLoc(A,.30,1.85,.12,a);})"%V,
'aim':"MAN(3,'stand',A=>{%sA.hR=orLoc(A,.12,1.36,.34,a);A.hL=orLoc(A,-.06,1.38,.52,b);})"%V,
'run':"MAN(2,'stand',A=>{A.mv=3.4;A.h=1.2;})",
}
C=[["init",H]]
fac=sys.argv[1]
if fac=='us':
  for k,js in men.items():
    C.append(["m_"+k,"return CAP(%s,%s,.06,1.62,.95,9)"%(js,'Math.PI-.75')])
  C.append(["m_back","return CAP(MAN(0,'stand'),.5,.06,1.62,.95,9)"])
  C.append(["m_side","return CAP(MAN(0,'stand'),Math.PI/2,.06,1.62,.95,9)"])
  for n,e in(('jeep','VEH.on?vehAt(W,"jeep",0,0,0,1,2):obAdd(W,obJeep(),0,0,0)'),('truck','obAdd(W,obTruck(),0,0,0)'),('amb','obAdd(W,obAmb(),0,0,0)'),('bike','obAdd(W,obBike(),0,0,0)')):
    C.append(["v_"+n,"const W=new THREE.Group();const r=%s;if(r&&r.sh)r.sh.visible=false;const b=new THREE.Box3().setFromObject(W),s=b.getSize(new THREE.Vector3());return CAP(W,Math.PI-.8,.13,Math.max(s.x,s.z)*.66,s.y*.5,26)"%e])
  C.append(["v_dog","const W=new THREE.Group(),D=dogMk(W);D.st='sit';D.ob=[];D.p.set(0,0,0);D.ry=0;for(let i=0;i<90;i++)dogStep(D,1/30);D.sh.visible=false;return CAP(W,Math.PI-.9,.1,.75,.36,6)"])
ship="for(const w of(P.m.userData.props||[]))0;const m=P.m;m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.set(1,1,m.scale.z);const g=typeof gearGroup!=='undefined'?gearGroup:null;"
C.append(["s34_"+fac,ship+"return CAP(P.m,Math.PI-.72,.10,18,.4,95)"])
if fac=="us":C=C[:1]
C.append(["s34_"+fac,ship+"return CAP(P.m,Math.PI-.72,.10,18,.4,95)"])
C.append(["sback_"+fac,ship+"return CAP(P.m,.62,.10,18,.4,95)"])
C.append(["sside_"+fac,ship+"return CAP(P.m,Math.PI/2,.02,14,.4,95)"])
C.append(["sfr_"+fac,ship+"return CAP(P.m,Math.PI,.04,18,.4,95)"])
if fac in('us','my','de'):
  n={'us':'enemy','my':'enemy','de':'enemy'}[fac]
  C.append(["f34_"+fac,"const k=fighters.length;spawnFighter('head',1);const f=fighters[fighters.length-1],m=f.m;m.position.set(0,0,0);m.rotation.set(0,0,0);return CAP(m,Math.PI-.8,.18,7,0,40)"])
C=[C[0],['up','camp=newCamp();applyTheatre(THID);camp.th=THID;ensureCamp();genOffers();launch(camp.offers[0],1,1);beginForm(true);for(let i=0;i<200;i++)update(1/30);return 1'],['sfly_'+fac,ship+"return CAP(P.m,.62,.10,18,.4,95)"]]
json.dump(C,open('/tmp/cap.json','w'))
