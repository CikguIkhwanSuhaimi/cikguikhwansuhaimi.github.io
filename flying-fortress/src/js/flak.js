/* ---------- Flak bateri sebenar ----------
   Setiap kawasan pertahanan (GDA) dipecah kepada troop senapang (4 laras berat, 3 ringan) di kedudukan tetap
   sekitar bandar/pelabuhan/lapangan. Troop hanya menembak bila formasi dalam julat condong (slant) dan sentiasa
   dalam wilayah musuh: tiada flak atas pangkalan sendiri.
   Peluru berat: peramal (predictor) mengira kedudukan formasi selepas masa terbang (tof) dengan andaian terbang
   lurus; letupan berlaku di titik ramalan + ralat (ikut jarak, cuaca/radar, zaman, Window). Pusingan elak, ubah
   altitud atau kapal tercicir menjadikan ramalan salah dengan sendirinya. Ringan (20/37/40 mm): peluru pengesan
   sebenar dari tanah (spawnBullet), hanya bila kapal rendah.
   Peta dimampatkan masa; geometri tempatan guna skala CS (jarak peta / CS = jarak sebenar tempatan).
   Sumber kekuatan 1940: AA Command, susunan 11 Jul 1940 (HAA mengikut GDA). 1943: penilaian ikut sasaran. */
const FLK={tr:[],sh:[],L:0,hd:0,S:0,msgT:-99,eng:0,tgH:0,cs:5};
/* [nama, lon, lat, berat, ringan, jejari km, tarikh mula (pilihan), berat selepas tarikh] */
/* laras berat sebenar (anggaran) di sasaran mengikut tarikh. Sumber: bateri 4-6 laras (8 dari 1944, Grossbatterie hingga 40),
   ~7,900 laras berat Jan 1944 dan >10,000 Ogos 1944 di Reich; Leuna sekurang-kurangnya 1,700 laras 88/105 mm akhir 1944.
   Angka sasaran lain ialah anggaran ikut kepentingan relatif (Berlin, Ruhr, Hamburg tertinggi; pangkalan U-boat Perancis sederhana). */
const FLK_TGH={'St-Nazaire':[[-1e15,90],[D43(1944,1,1),110]],'Lorient':[[-1e15,80]],'Emden':[[-1e15,90],[D43(1944,1,1),120]],'Wilhelmshaven':[[-1e15,120],[D43(1944,1,1),160]],
 'Bremen':[[-1e15,200],[D43(1944,1,1),300]],'Kiel':[[-1e15,180],[D43(1944,1,1),250]],'Hamburg':[[-1e15,240],[D43(1943,9,1),330],[D43(1944,3,1),420]],
 'Gelsenkirchen':[[-1e15,260],[D43(1944,3,1),400]],'Cologne':[[-1e15,200],[D43(1944,3,1),300]],
 'Schweinfurt':[[-1e15,60],[D43(1943,9,1),120],[D43(1944,2,1),250]],'Regensburg':[[-1e15,30],[D43(1943,10,1),70],[D43(1944,3,1),120]],
 'Leuna':[[-1e15,400],[D43(1944,8,1),900],[D43(1944,10,15),1700]],'Berlin':[[-1e15,600],[D43(1944,4,1),750]],'Normandy':[[-1e15,60]]};
function flkTgH(t,date){for(const k in FLK_TGH)if(t.n.indexOf(k)===0){let h=0;for(const [d,n] of FLK_TGH[k])if(date>=d)h=n;return h;}return Math.round(t.flak*45);}
const FLK_EUR=[['Amsterdam-IJmuiden',4.6,52.46,40,24,7],['Rotterdam',4.48,51.92,40,24,7],['Antwerp',4.4,51.22,40,20,7],['Den Helder-Texel',4.76,52.96,20,16,6],['Heligoland',7.88,54.18,24,12,3],
 ['Cuxhaven',8.7,53.87,24,12,5],['Osnabrück',8.05,52.27,30,16,6],['Münster',7.63,51.96,40,20,6],['Hannover',9.73,52.37,60,30,8],['Frankfurt',8.68,50.11,80,40,9],['Kassel',9.5,51.32,40,20,6],
 ['Magdeburg',11.63,52.13,50,24,7],['Brunswick',10.52,52.27,50,24,7],['Paris',2.35,48.86,40,30,9],['Rouen',1.1,49.44,24,16,5],['Le Havre',0.11,49.49,30,20,5],['Brest',-4.49,48.39,40,24,6],
 ['Dunkirk',2.37,51.03,24,20,5],['Calais',1.85,50.95,24,20,5],['Boulogne',1.61,50.73,20,16,4],['Cherbourg',-1.62,49.64,24,20,5],['Flushing',3.57,51.44,20,16,5]];
/* Battle of Britain: pertahanan British (11 Jul 1940, HAA); London IAZ hampir digandakan dari 11 Sep 1940 */
const FLK_BOB=[['London Inner Artillery Zone',-0.10,51.51,92,24,13,Date.UTC(1940,8,11),190],['Thames & Medway South',0.55,51.40,70,20,11],['Thames & Medway North',0.55,51.53,46,16,11],
 ['Dover',1.31,51.13,18,16,4],['Portsmouth',-1.09,50.80,44,16,6],['Southampton',-1.40,50.91,43,16,6],['Portland',-2.45,50.56,6,8,3],['Bristol',-2.59,51.47,36,12,8],['Harwich',1.28,51.94,17,8,4]];
function flkRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function flkHash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h;}
/* bina troop untuk misi: kawasan sebenar ikut teater + sasaran + lapangan musuh */
function flakBuild(tgtI){FLK.cs=tcOld()?5:1;
  FLK.rU=0;FLK.rA=0;FLK.dS=new Set();FLK.tr=[];FLK.sh=[];FLK.L=0;FLK.hd=0;FLK.S=0;FLK.msgT=-99;FLK.tgH=0;
  const date=camp&&camp.date||0,u=KMU*1000/FLK.cs;   // meter tempatan setiap unit peta
  const area=(nm,x,y,h,l,rkm,isT)=>{if(isT)FLK.tgH+=h;const R=flkRng(flkHash(nm)),rr=rkm*1000/u;
    const per4=(curTh!=='bob'&&date>=D43(1944,1,1))?6:4;   // bateri Jerman dibesarkan 1944
    const put=(n,kind,per)=>{if(kind==='H')per=per4;for(let k=0;k<Math.ceil(n/per);k++){const a=R()*6.283,d=Math.sqrt(R())*rr;FLK.tr.push({nm,x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,k:kind,n:per,t:R()*4,sk:.75+R()*.5});}};
    put(h,'H',4);put(l,'L',3);};
  const src=curTh==='bob'?FLK_BOB:curTh==='eur'?FLK_EUR:[];
  for(const e of src){const h=e[6]&&date>=e[6]?e[7]:e[3];area(e[0],GLX(e[1]),GLY(e[2]),h,e[4],e[5]);}
  if(curTh==='bob'){
    /* lapangan RAF: Bofors + beberapa 3-inch, kecuali yang sudah dalam GDA */
    for(const a of AFS)area(a.nm,a.x,a.y,a.s>=3?4:2,a.s>=3?8:4,2);
  }else{
    TGT.forEach((t,i)=>{if(i===tgtI||curTh==='fic')area(t.n,t.x,t.y,Math.round((curTh==='eur'?flkTgH(t,date||D43(1944,3,1)):t.flak*45)*(1-((camp&&camp.tg&&camp.tg[i])||0)*.002)),Math.round(t.flak*14),t.d>=1.85?12:7,i===tgtI);});
    for(const a of AFS)area(a.nm,a.x,a.y,4,12,2);
    if(curTh==='fic')COAST.forEach(c=>area(c.nm,c.x,c.y,16,12,6));
  }
  flkBalBuild();
  if(curTh==='bob'){const t=TGT[tgtI];if(t)FLK.tgH=FLK.tr.filter(q=>q.k==='H'&&Math.hypot(q.x-t.x,q.y-t.y)*u<14000).length*4;}
}
/* ralat peramal (meter, sigma setiap paksi) */
function flkSig(slant){
  let k=1;
  const radar=weather==='over'||weather==='fog'||weather==='night';
  if(DE){k=1.6;if(radar)k*=1.7;else if(weather==='haze')k*=1.15;}          // 1940: predictor No.1/No.2, radar GL Mk I masih kasar
  else{if(radar){k=1.15;if(flk.chaff)k*=1.45;}else if(weather==='haze')k=1.08;}  // 1943: Kommandogerät 40 + Würzburg; Window dari Dis 1943
  if(weather==='night'&&FLK.cone>0)k*=.6;   // dalam kon lampu: peramal optik nampak sasaran
  return (70+17*slant/1000)*k;   // ditala: ~1 lubang serpihan setiap ~250 butir, ~1 kemusnahan setiap ~8,000 (statistik AAF 1943-44)
}
function flkTarget(){const L=fleet.filter(T=>T.ok&&T.m.visible);return L.length?pick(L):null;}
/* dipanggil setiap frame dari updateRoute; pulangkan keamatan (flakRate) untuk sistem lain */
function flakSys(dt,pos){
  if(state==='play')flkVis(dt,pos);
  if(RD.on)return RD.prac?0:Math.min(1.6,RD.A.reduce((a,T)=>a+(T.K.g&&T.al&&T.sup<=0?.14:0),0));
  if(!FLK.tr.length||state!=='play')return 0;
  const u=KMU*1000/FLK.cs,v=Math.max(40,SPEED||80);
  /* trek sebenar tempatan: pusingan elak (EV.b) ubah arah, arah kembali perlahan selepas pusingan */
  const tr=9.81*Math.tan(EV.b)/v;FLK.hd+=tr*dt;if(Math.abs(EV.b)<.01)FLK.hd*=Math.max(0,1-dt*.06);
  FLK.L+=v*Math.sin(FLK.hd)*dt;FLK.S+=v*Math.cos(FLK.hd)*dt;
  let eng=0;
  for(const q of FLK.tr){
    const dx=q.x-pos.x,dy=q.y-pos.y,fm=(dx*pos.hx+dy*pos.hy)*u,rm=(dx*pos.hy-dy*pos.hx)*u,hz=Math.hypot(fm,rm);
    if(hz>14000)continue;
    const sl=Math.hypot(hz,AL);
    if(q.k==='H'){
      if(sl>10500||AL<300)continue;eng++;q.t-=dt;if(q.t>0)continue;q.t=rnd(3.6,5.6)/q.sk;
      const tof=sl/(560-sl*.014)+.6,sg=flkSig(sl)/q.sk,L=flkFleet().filter(T=>T.ok&&T.m.visible),us=L.length&&Math.random()<Math.min(.96,(DE?.3:.2)*Math.max(1,L.length/5));   /* laras dibahagi ikut bilangan kapal dalam kumpulan kita */
      const T=us?pick(L):null;
      if(T)FLK.rU=(FLK.rU||0)+q.n;FLK.rA=(FLK.rA||0)+q.n;
      for(let g=0;g<q.n;g++){
        if(T)FLK.sh.push({tb:mt+tof+rnd(-.25,.25),aS:FLK.S-T.m.position.z+v*tof,aL:FLK.L+T.m.position.x,aA:AL+T.m.position.y,e:[rnd(-1,1)*sg*1.2,(Math.random()+Math.random()+Math.random()-1.5)*sg*1.4,rnd(-1,1)*sg*1.2]});
        else FLK.sh.push({tb:mt+tof+rnd(-.3,.3),far:[rnd(-700,700),rnd(-160,260),rnd(-4200,-900)]});   // kumpulan lain dalam aliran pengebom
      }
      if(hz<(weather==='night'?12000:6500)){spawnPart('flash',rm,-AL+4,-fm,0,0,0,70,10,.18,SPEED);if(hz<2500&&Math.random()<.5)spawnPart('flak',rm,-AL+30,-fm,0,4,0,60,30,6,SPEED);}
    }else{
      if(sl>2600)continue;eng++;q.t-=dt;if(q.t>0)continue;q.t=rnd(.08,.22);
      const T=flkTarget();if(!T)continue;
      const o=new THREE.Vector3(rm+rnd(-6,6),-AL+2,-fm+rnd(-6,6)),tp=T.m.position.clone(),d0=o.distanceTo(tp),sp=860;
      tp.z+=0;tp.y+=d0/sp*d0/sp*4.9;   // pampasan jatuh graviti
      const dir=tp.sub(o).normalize();dir.x+=rnd(-.02,.02)/q.sk;dir.y+=rnd(-.02,.02)/q.sk;dir.z+=rnd(-.02,.02)/q.sk;dir.normalize();
      spawnBullet('e',o,dir,sp,Math.min(4.5,d0/sp+1.2),.7);
      if(Math.random()<.25)spawnPart('flash',o.x,o.y,o.z,0,0,0,6,2,.08,SPEED);
    }
  }
  /* letupan peluru berat yang sampai masa */
  for(let i=FLK.sh.length-1;i>=0;i--){const s=FLK.sh[i];if(s.tb>mt)continue;FLK.sh.splice(i,1);
    if(s.far){flakBurst(s.far[0],s.far[1],s.far[2],false);continue;}
    const x=s.aL-FLK.L+s.e[0],y=s.aA-AL+s.e[1],z=-(s.aS-FLK.S)+s.e[2];
    if(Math.hypot(x,y,z)>9000)continue;flakBurst(x,y,z,true);}
  FLK.eng=eng;
  return eng?Math.min(2.8,.4+eng*.05):0;
}
/* ---------- Belon halangan (Balloon Command 1940) & lampu sorot ----------
   Belon LZ: 19 m panjang, terbang ~1,500 m (sebahagian London hingga ~3,000 m), kabel keluli ke winch. Hanya BoB.
   Lampu sorot: satu bagi setiap troop berat, malam sahaja. Mencari secara rawak; bila pancaran hampir lurus ke formasi
   ia mengunci (cone), lampu lain berdekatan menyertai. Peramal optik dapat sasaran jelas -> ralat flak lebih kecil. */
const FLK_BAL=[['London',-0.10,51.51,450,14],['Thames Estuary',0.62,51.47,60,10],['Dover',1.31,51.13,24,3],['Portsmouth',-1.09,50.80,60,5],
 ['Southampton',-1.40,50.91,40,5],['Bristol-Filton',-2.59,51.50,50,6],['Harwich',1.28,51.94,20,3],['Portland',-2.45,50.56,12,2]];
FLK.bl=[];FLK.cone=0;FLK.cT=0;FLK.saw=0;FLK.bSaw=0;FLK.bMsg=-99;FLK.vt=-9;
function flkMerge(L){L=L.map(g=>g.index?g.toNonIndexed():g);let n=0;L.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;
  L.forEach(g=>{g=g.index?g.toNonIndexed():g;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));return G;}
let FLKV=null;const BALN=140,SLN=26;
function flkVisInit(){if(FLKV)return;const g=new THREE.Group();g.frustumCulled=false;scene.add(g);
  const body=new THREE.SphereGeometry(1,14,10);body.scale(3.8,3.8,9.6);
  const fin=(rz)=>{const f=new THREE.BoxGeometry(.25,3.4,3.2);f.translate(0,2.6,7.6);f.rotateZ(rz);return f;};
  const bm=new THREE.InstancedMesh(flkMerge([body,fin(0),fin(2.094),fin(-2.094)]),new THREE.MeshLambertMaterial({color:0xa4aaa8}),BALN);bm.count=0;bm.frustumCulled=false;g.add(bm);
  const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(BALN*6),3));
  const cl=new THREE.LineSegments(cg,new THREE.LineBasicMaterial({color:0x2a2c2a,transparent:true,opacity:.45}));cl.frustumCulled=false;cl.renderOrder=-2;cl.material.onBeforeCompile=h=>{h.vertexShader='varying float vCd;\n'+h.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n vCd=-mvPosition.z;');h.fragmentShader='varying float vCd;\n'+h.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.a*=1.0-smoothstep(450.0,1300.0,vCd);if(gl_FragColor.a<.01)discard;\n#include <fog_fragment>');};g.add(cl);   /* kabel nipis: hanya nampak bila dekat, dan awan di depan menutupnya */
  const sg=new THREE.CylinderGeometry(55,.9,1,14,1,true);sg.translate(0,.5,0);
  const sm=new THREE.InstancedMesh(sg,new THREE.MeshBasicMaterial({color:0xd8e0ff,transparent:true,opacity:.045,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),SLN);sm.count=0;sm.frustumCulled=false;g.add(sm);
  FLKV={g,bm,cl,sm};}
function flkBalBuild(){FLK.bl=[];FLK.cone=0;FLK.cT=0;FLK.saw=0;FLK.bSaw=0;FLK.bMsg=-99;FLK.byaw=Math.random()*6.283;
  if(curTh!=='bob')return;const u=KMU*1000/FLK.cs;
  for(const e of FLK_BAL){const R=flkRng(flkHash('bal'+e[0])),rr=e[4]*1000/u,x0=GLX(e[1]),y0=GLY(e[2]);
    for(let k=0;k<e[3];k++){const a=R()*6.283,d=Math.sqrt(R())*rr;FLK.bl.push({x:x0+Math.cos(a)*d,y:y0+Math.sin(a)*d,h:(e[0]==='London'&&R()<.18)?2300+R()*700:1250+R()*500,bob:R()*6.283});}}}
const _fm=new THREE.Matrix4(),_fq=new THREE.Quaternion(),_fs=new THREE.Vector3(),_fp=new THREE.Vector3(),_fu=new THREE.Vector3(0,1,0),_fd=new THREE.Vector3();
function flkVis(dt,pos){
  const night=weather==='night',u=KMU*1000/FLK.cs;
  if(!FLK.bl.length&&!night){if(FLKV)FLKV.g.visible=false;return;}
  flkVisInit();FLKV.g.visible=true;FLK.vt=mt;
  const loc=(x,y)=>{const dx=x-pos.x,dy=y-pos.y;return[(dx*pos.hy-dy*pos.hx)*u,(dx*pos.hx+dy*pos.hy)*u];};
  /* belon */
  let n=0,near=0,lowAhead=false;const cp=FLKV.cl.geometry.attributes.position.array,yw=FLK.byaw-Math.atan2(pos.hx,pos.hy);
  for(const b of FLK.bl){if(n>=BALN)break;const[rm,fm]=loc(b.x,b.y);const hz=Math.hypot(rm,fm);if(hz>11000)continue;
    const y=-AL+b.h+Math.sin(mt*.3+b.bob)*6;_fp.set(rm,y,-fm);_fq.setFromAxisAngle(_fu,yw+Math.sin(mt*.2+b.bob)*.15);_fs.set(1,1,1);_fm.compose(_fp,_fq,_fs);FLKV.bm.setMatrixAt(n,_fm);
    cp.set([rm,-AL,-fm,rm,y-3.8,-fm],n*6);n++;if(hz<8000)near++;
    if(fm>0&&fm<3500&&Math.abs(rm)<600&&AL<b.h+250)lowAhead=true;
    /* hentaman kabel: kabel menegak dari tanah ke belon */
    for(const T of fleet){if(!T.ok||!T.m.visible)continue;const p=T.m.position;if(p.y<-AL||p.y>y)continue;
      if(Math.hypot(p.x-rm,p.z+fm)<11&&!(b.cut)){b.cut=1;for(let k=0;k<3;k++){fq.set((Math.random()<.5?-1:1)*rnd(2.5,10),rnd(-.3,.3),rnd(-1,1)).add(p);hitFleet(T,fq,rnd(3,5));}
        if(T===P){shake=Math.max(shake,.7);vib(60);radio('Pilot: Balloon cable! Hold on!');}}}}
  FLKV.bm.count=n;FLKV.bm.instanceMatrix.needsUpdate=true;FLKV.cl.geometry.setDrawRange(0,n*2);FLKV.cl.geometry.attributes.position.needsUpdate=true;
  FLKV.bm.visible=FLKV.cl.visible=n>0;FLKV.bm.material.color.setHex(night?0x3a3e46:0xa4aaa8);
  if(DE&&near>0&&!FLK.bSaw&&AL>2500&&!night){FLK.bSaw=1;radio('Karl: Barrage balloons over the city, well below us.');}
  if(DE&&lowAhead&&mt-FLK.bMsg>30){FLK.bMsg=mt;radio('Karl: Balloons ahead at our height! Climb!');}
  /* lampu sorot */
  let s=0,lock=0;const tgt=P&&P.m?P.m.position:_fp.set(0,0,0);
  if(night){const prevC=FLK.cone;
    for(const q of FLK.tr){if(q.k!=='H'||s>=SLN)continue;const[rm,fm]=loc(q.x,q.y);const hz=Math.hypot(rm,fm);if(hz>15000)continue;
      if(q.az===undefined){q.az=Math.random()*6.283;q.el=rnd(.6,1.3);q.lk=0;q.wt=rnd(0,3);}
      const o=_fp.set(rm,-AL+2,-fm),toT=_fd.copy(tgt).sub(o),sl=toT.length();toT.normalize();
      const taz=Math.atan2(toT.x,-toT.z),tel=Math.asin(clamp(toT.y,-1,1));
      if(q.lk>0){q.lk-=dt;q.az+=(taz-q.az+((taz-q.az)>Math.PI?-6.283:(taz-q.az)<-Math.PI?6.283:0))*Math.min(1,dt*2.5);q.el+=(tel-q.el)*Math.min(1,dt*2.5);
        if(sl>10500||Math.random()<dt*(Math.abs(EV.b)>.2?.22:.03))q.lk=0;}
      else{/* sound locator / radar GL beri arah kasar: pancaran menyapu sekitar anggaran itu */
        q.wt-=dt;if(q.wt<=0){q.wt=rnd(2,5);const e=weather==='night'&&DE?.22:.16;q.ea=rnd(-e,e)*(sl/6000);q.ee=rnd(-e,e)*.6;}
        const ga=taz+(q.ea||0),ge=clamp(tel+(q.ee||0),.4,1.5),dA=((ga-q.az)%6.283+9.425)%6.283-3.1416;q.az+=clamp(dA*1.2,-.35,.35)*dt+Math.sin(mt*.7+q.t*9)*.05*dt;q.el+=clamp((ge-q.el)*1.2,-.15,.15)*dt;
        let da=Math.abs(((q.az-taz)%6.283+9.425)%6.283-3.1416);const off=Math.hypot(da*Math.cos(tel),q.el-tel);
        if(sl<9500&&(off<.06&&Math.random()<dt*1.2||prevC>0&&prevC<8&&hz<9000&&Math.random()<dt*.22))q.lk=rnd(8,25);}
      if(q.lk>0)lock++;
      const dir=_fd.set(Math.sin(q.az)*Math.cos(q.el),Math.sin(q.el),-Math.cos(q.az)*Math.cos(q.el));_fq.setFromUnitVectors(_fu,dir);_fs.set(1,q.lk>0?Math.max(200,sl-160):11000,1);_fm.compose(o,_fq,_fs);FLKV.sm.setMatrixAt(s++,_fm);}
    if(s>0&&!FLK.saw){FLK.saw=1;radio('Pilot: Searchlights below. They are hunting for us.');}
    if(lock>0&&prevC===0&&mt-FLK.cT>40){FLK.cT=mt;radio('Pilot: We are coned! Searchlights on us, flak is coming!');FLK.cs0=mt;}
    if(lock===0&&prevC>0&&FLK.cs0&&mt-FLK.cs0>5){FLK.cs0=0;radio('Pilot: We are out of the lights. Keep it dark.');}
    FLK.cone=lock;}
  else FLK.cone=0;
  /* pesawat dalam kon disinari terang; kru silau bila memandang ke arah lampu */
  {const k=Math.min(1,FLK.cone/4);slL.intensity+=((night?k*2.4:0)-slL.intensity)*Math.min(1,dt*3);
   let el=$('slglare');if(!el){el=document.createElement('div');el.id='slglare';el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:6;background:radial-gradient(ellipse at 50% 115%,rgba(225,232,255,.85),rgba(200,210,255,.25) 45%,transparent 75%);opacity:0';document.body.appendChild(el);}
   const down=Math.max(0,-camera.getWorldDirection(_fd).y);el.style.opacity=(night&&FLK.cone>0?Math.min(.75,slL.intensity*.12+down*.5*k):0).toFixed(2);}
  FLKV.sm.count=s;FLKV.sm.instanceMatrix.needsUpdate=true;FLKV.sm.visible=s>0;
}
