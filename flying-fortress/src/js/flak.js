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
function flakBuild(tgtI){
  FLK.tr=[];FLK.sh=[];FLK.L=0;FLK.hd=0;FLK.S=0;FLK.msgT=-99;FLK.tgH=0;
  const date=camp&&camp.date||0,u=KMU*1000/FLK.cs;   // meter tempatan setiap unit peta
  const area=(nm,x,y,h,l,rkm,isT)=>{if(isT)FLK.tgH+=h;const R=flkRng(flkHash(nm)),rr=rkm*1000/u;
    const put=(n,kind,per)=>{for(let k=0;k<Math.ceil(n/per);k++){const a=R()*6.283,d=Math.sqrt(R())*rr;FLK.tr.push({nm,x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,k:kind,n:per,t:R()*4,sk:.75+R()*.5});}};
    put(h,'H',4);put(l,'L',3);};
  const src=curTh==='bob'?FLK_BOB:curTh==='eur'?FLK_EUR:[];
  for(const e of src){const h=e[6]&&date>=e[6]?e[7]:e[3];area(e[0],GLX(e[1]),GLY(e[2]),h,e[4],e[5]);}
  if(curTh==='bob'){
    /* lapangan RAF: Bofors + beberapa 3-inch, kecuali yang sudah dalam GDA */
    for(const a of AFS)area(a.nm,a.x,a.y,a.s>=3?4:2,a.s>=3?8:4,2);
  }else{
    TGT.forEach((t,i)=>{if(i===tgtI||curTh==='fic')area(t.n,t.x,t.y,Math.round(t.flak*45*(1-((camp&&camp.tg&&camp.tg[i])||0)*.004)),Math.round(t.flak*14),t.d>=1.85?12:7,i===tgtI);});
    for(const a of AFS)area(a.nm,a.x,a.y,4,12,2);
    if(curTh==='fic')COAST.forEach(c=>area(c.nm,c.x,c.y,16,12,6));
  }
  if(curTh==='bob'){const t=TGT[tgtI];if(t)FLK.tgH=FLK.tr.filter(q=>q.k==='H'&&Math.hypot(q.x-t.x,q.y-t.y)*u<14000).length*4;}
}
/* ralat peramal (meter, sigma setiap paksi) */
function flkSig(slant){
  let k=1;
  const radar=weather==='over'||weather==='fog'||weather==='night';
  if(DE){k=1.85;if(radar)k*=1.9;else if(weather==='haze')k*=1.15;}          // 1940: predictor No.1/No.2, radar GL Mk I masih kasar
  else{if(radar){k=1.3;if(flk.chaff)k*=1.45;}else if(weather==='haze')k=1.12;}  // 1943: Kommandogerät 40 + Würzburg; Window dari Dis 1943
  return (40+11*slant/1000)*k;
}
function flkTarget(){const L=fleet.filter(T=>T.ok&&T.m.visible);return L.length?pick(L):null;}
/* dipanggil setiap frame dari updateRoute; pulangkan keamatan (flakRate) untuk sistem lain */
function flakSys(dt,pos){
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
      const tof=sl/(560-sl*.014)+.6,sg=flkSig(sl)/q.sk,us=Math.random()<(DE?.42:.3);
      const T=us?flkTarget():null;
      for(let g=0;g<q.n;g++){
        if(T)FLK.sh.push({tb:mt+tof+rnd(-.25,.25),aS:FLK.S-T.m.position.z+v*tof,aL:FLK.L+T.m.position.x,aA:AL+T.m.position.y,e:[rnd(-1,1)*sg*1.2,(Math.random()+Math.random()+Math.random()-1.5)*sg*1.4,rnd(-1,1)*sg*1.2]});
        else FLK.sh.push({tb:mt+tof+rnd(-.3,.3),far:[rnd(-700,700),rnd(-160,260),rnd(-4200,-900)]});   // kumpulan lain dalam aliran pengebom
      }
      if(hz<6500){spawnPart('flash',rm,-AL+4,-fm,0,0,0,70,10,.18,SPEED);if(hz<2500&&Math.random()<.5)spawnPart('flak',rm,-AL+30,-fm,0,4,0,60,30,6,SPEED);}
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
