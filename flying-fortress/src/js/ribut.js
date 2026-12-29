/* ---------- RIBUT, KILAT DAN PANGKALAN DITUTUP ----------
   Ribut ialah tempat di peta (jarak sepanjang laluan), bukan masa. Di dalamnya: gelap, gelora, kilat; pejuang tidak masuk. Kapal boleh disambar: antena panjang yang masih terjulur menarik kilat dan membakar radio.
   Pangkalan boleh ditutup cuaca. Radio memberitahu; navigator memilih padang lain ikut jarak, bahan api dan keadaan yang hanya diketahui jika ditanya. Tanpa radio, kita baru tahu bila sampai. */
const RB={S:null,k:0,g:0,fl:0,f2:0,nx:3,need:false,an:null,rd:false,rt:0,hits:0,bl:[],cl:false,C:null,rn:0,rl:0,el:[],T:null,R:null,sv:null,said:{},ls:null};
const RBF=TDW?[['Malta',14.48,35.86],['Derna',22.64,32.76],['Tripoli',13.28,32.67],['Gambut',24.0,31.9],['Berka',20.05,32.08],['Alexandria',29.9,31.1]]:LBR?[['Pitu',128.33,2.10],['Noemfoor',134.80,-1.00],['Sansapor',132.09,-.40],['Middelburg Island',132.21,-.37],['Biak',136.11,-1.19],['Puerto Princesa',118.76,9.74],['Zamboanga',122.06,6.92],['Tarakan',117.57,3.33],['Labuan',115.25,5.30]]:JV?[['Madioen',111.52,-7.63],['Soerabaja',112.71,-7.20],['Semarang',110.37,-6.97],['Djokjakarta',110.43,-7.79],['Andir',107.58,-6.90],['Batavia',106.85,-6.15],['Djambi',103.64,-1.64],['Pakan Baroe',101.45,.46],['Bandjermasin',114.76,-3.44]]:DE?[['Saint-Omer',2.24,50.73],['Abbeville',1.83,50.14],['Amiens',2.39,49.87],['Cambrai',3.15,50.22],['Beauvais',2.11,49.45],['Brussels',4.48,50.90],['Antwerp',4.46,51.19],['Chartres',1.52,48.46]]
 :[['Wittering',-.48,52.61],['Bradwell Bay',.90,51.73],['Coltishall',1.36,52.75],['Manston',1.35,51.34],['Boscombe Down',-1.75,51.15],['Ford',-.59,50.82],['Exeter',-3.41,50.73],['Woodbridge',1.41,52.09]];
const rbLand=()=>curTh==='eur'||curTh==='plo'||curTh==='bob'||curTh==='mal'||curTh==='bor';
function rbReset(){Object.assign(RB,{S:null,k:0,g:0,fl:0,f2:0,nx:3,need:false,an:{u:1,tn:0,sl:0,ai:0,wk:0,hold:false},rd:false,rt:0,hits:0,cl:false,C:null,rn:0,rl:0,said:{},el0:0});for(const b of RB.bl)rbBolX(b);RB.bl.length=0;if(RB.T)RB.T.visible=false;if(RB.R)RB.R.visible=false;for(const s of RB.el)s.visible=false;}
/* rancangan cuaca misi: ribut petir musim panas, garisan ribut musim sejuk. Angka anggaran sendiri */
function rbPlan(){rbReset();if(NET.role||TRN.on||!mis||!routeL)return;const mo=camp&&camp.date?new Date(camp.date).getUTCMonth():6,sm=JV?.46:[.10,.10,.10,.12,.17,.26,.30,.30,.20,.14,.12,.10][mo],w=({clear:.7,haze:1,over:1.5,fog:.4,dawn:.9,night:1})[weather]||1;
  if(Math.random()<sm*w){const t=sT/routeL;let f=rnd(.16,.88);for(let i=0;i<9&&(Math.abs(f-t)<.10||f*routeL<50);i++)f=rnd(.16,.88);if(Math.abs(f-t)>=.10)RB.S={s:f*routeL,w:rnd(11,17),p:rnd(.55,1),st:''};}
  if(rbLand()&&!endless&&camp){let p=JV?.10:[.13,.12,.09,.07,.05,.05,.05,.05,.06,.10,.14,.14][mo];if(RB.S&&RB.S.s>routeL*.62)p+=.30;const l=mis.fr&&mis.fr.length?mis.fr[mis.fr.length-1].wx:weather;if(l==='fog')p+=.16;else if(l==='over')p+=.07;const L=camp.log;if(L&&L.length&&L[L.length-1].dv)p*=.3;RB.cl=Math.random()<p;}RB.rl=routeL;}
/* ================= SETIAP BINGKAI ================= */
function rbStep(dt){rbFx(dt);if(state!=='play'){RB.k+=(0-RB.k)*Math.min(1,dt);RB.need=false;if(state==='landing'){RB.rn+=((RB.C&&RB.C.st==='go'&&RB.C.w==='low'?.8:trBase())-RB.rn)*Math.min(1,dt);if(RB.rn>.5&&(RB.nx-=dt)<=0){RB.nx=rnd(5,11);rbFar(rnd(2600,4200));}}else RB.rn+=(trBase()-RB.rn)*Math.min(1,dt);return;}
  RB.rn+=(Math.max(RB.k,TRP.k)-RB.rn)*Math.min(1,dt);const S=RB.S;if(NET.role)return;if(routeL!==RB.rl&&!TRN.on){if(!(RB.C&&RB.C.st==='go'))RB.S=null;RB.rl=routeL;}
  let k=0;if(RB.S&&(rstate==='in'||rstate==='out')){const d=S.s-rs,al=!SG.jump;if(d<36+S.w&&!S.st&&al){S.st='near';RB.need=RB.an.u>0;RB.an.ai=rnd(6,11)+10*(1-rbSk(RGK));radio(NVN+': Big storm ahead. I can see the lightning from here.');show('STORM AHEAD');tlAdd('Storm ahead');RUTSAY(5,'Pilot: No way around it. Strap in and hold on. Radio, reel in that long antenna.');}
    if(S.st==='near'&&d<S.w){S.st='in';radio('Pilot: Here we go. Everybody hold on to something!');tlAdd('Inside the storm');}
    if(S.st==='in'&&d<-S.w){S.st='past';RB.need=false;tlAdd(RB.hits?`Out of the storm, struck by lightning${RB.hits>1?' '+RB.hits+' times':''}`:'Out of the storm');radio(RB.hits?'Pilot: We are through. Everybody sound off. Anything burned?':'Pilot: We are through. That was a rough one.');}
    if(S.st==='near'){tcCap(.42);if((RB.nx-=dt)<=0){RB.nx=rnd(1.6,4.6);rbFar(900+Math.max(0,d-S.w)*170);}}
    if(S.st==='in'){k=S.p*clamp((1-Math.abs(d)/S.w)*2.6,0,1);tcCap(.25);}
    if(S.st==='past'&&d<-S.w-30)RB.S=null;}
  RB.k+=(k-RB.k)*Math.min(1,dt*.9);rbTower(S);
  if(RB.k>.25){if((RB.nx-=dt)<=0){RB.nx=rnd(1.5,4.2)/(.6+RB.k*.6);rbFar(rnd(260,1300));}
    for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.mode!=='egress'&&Math.random()<dt*.35){f.mode='egress';f.age=99;}
    if(!TRN.on&&Math.random()<dt*RB.k*.028*(1+2*RB.an.u))rbHit();
    /* rangka yang sudah lemah menanggung hentakan */
    if(CU.g>.62&&Math.random()<dt*.5)for(const q of['wl','wr','tail'])if(P[q]<42){P[q]=Math.max(0,P[q]-rnd(.5,2));recomputeHp(P);if(!RB.said.w){RB.said.w=1;radio('Hank: The wing is bending! She cannot take much more of this!');}}
    if(!RB.said.e&&RB.k>.5){RB.said.e=1;RUTSAY(3,(DE?'Hans':'Zeke')+': There is blue fire on my gun! It is not burning anything!');RUTSAY(7.5,(DE?'Otto':'Hank')+': That is only the storm. Leave it alone and it leaves you alone.');}}
  rbAnt(dt);rbHome(dt);
  if(RB.rd&&(RB.rt-=dt)<=0&&RB.rt>-99){RB.rt=-999;if(!crw(RGK).dead&&Math.random()<.35+.45*rbSk(RGK)){RB.rd=false;radio(RGN+': The set is alive again. Weak, but it works.');tlAdd('Radio repaired');}else radio(RGN+': It is no use. The set is burned out.');}}
const rbSk=(k,t)=>{const c=crw(k);return Math.min(1,(c&&c.sk?c.sk.lead:.6)+trS(t||'storm'));},rbOk=()=>{const c=crw(RGK);return!RB.rd&&!!c&&!c.dead&&!(c.ox>0)&&!(NY.mute>0);};
/* ================= ANTENA PANJANG ================= */
const rbAT=['x','Reeling in the antenna',[],''];
function rbATask(){const T=RUTA.find(a=>a.k===RGK).T[0],V=T[2].find(v=>v[2]==='knob');rbAT[0]=T[0];rbAT[2]=[[V[0],600,...V.slice(2)]];return rbAT;}
const rbAW=k=>k===RGK&&RB.an&&RB.an.wk>0?rbAT:null;
function rbReel(dt,hold,r){const a=RB.an;if(a.sl>0){a.sl-=dt;hold=false;}a.tn=clamp(a.tn+(hold?(r===undefined?.46:r<=1?(r*.7-a.tn)*2:(r-1)*1.3+.1)*(1+CU.tb*.9)+(RB.k>.3?.12:0):-.85)*dt,0,1.05);if(hold){a.u=Math.max(0,a.u-dt*.125*(r===undefined?1:Math.min(1.35,r)));if(a.tn>=1){a.u=Math.min(1,a.u+.16);a.sl=1.3;a.tn=.55;a.bad=(a.bad||0)+1;sfxClunk(.7);vib(60);}}
  if(a.u<=0){RB.need=false;a.wk=0;a.tn=0;sfxClunk(.6);radio(RGN+': Antenna is in.');tlAdd('Antenna reeled in');return true;}return false;}
function rbAnt(dt){const a=RB.an;if(!RB.need||!a)return;if(UT.on&&UT.id==='ant'){a.wk=0;return;}if(TRN.on)return;const c=crw(RGK),R=hdBrain(RGK),bz=c.dead||c.ox>0||HELP&&HELP.k===RGK||R&&R.gun&&rutNear()||RUT.on&&RUT.k===RGK&&stnOn();if(bz){a.wk=0;return;}
  a.ai-=dt;if(a.ai<4&&!a.wk){a.wk=1;rbATask();if(R&&!R.gun)rutTask(rbAT,R);}if(a.ai<=0){a.aw=a.aw?a.tn>.35:a.tn>.62+.25*rbSk(RGK);if(rbReel(dt,!a.aw)&&R&&R.cur===rbAT)R.lt=1e4;}}
/* ================= KILAT ================= */
function rbBolX(b){if(b.m.parent)b.m.parent.remove(b.m);b.m.geometry.dispose();}
const RBM=[1,.34].map(o=>new THREE.MeshBasicMaterial({color:0xd6e2ff,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
/* laluan patah-patah dengan cabang; jalur menghadap kamera */
function rbBolt(a,b,w,life){const V=[],q=new V3(),seg=(p,r,n,wd,br)=>{const L=p.distanceTo(r),P0=[p.clone()];for(let i=1;i<n;i++)P0.push(p.clone().lerp(r,i/n).add(new V3(rnd(-1,1),rnd(-.5,.5),rnd(-1,1)).multiplyScalar(L*.030*(1+Math.random()*1.6))));P0.push(r.clone());
    for(let i=0;i<n;i++){const s=P0[i],e=P0[i+1],d=e.clone().sub(s),c=camera.position.clone().sub(s);q.crossVectors(d,c).normalize().multiplyScalar(wd*(1-i/n*.5));V.push(s.x-q.x,s.y-q.y,s.z-q.z,s.x+q.x,s.y+q.y,s.z+q.z,e.x+q.x,e.y+q.y,e.z+q.z,s.x-q.x,s.y-q.y,s.z-q.z,e.x+q.x,e.y+q.y,e.z+q.z,e.x-q.x,e.y-q.y,e.z-q.z);if(br>0&&i>1&&Math.random()<.30)seg(e,e.clone().add(new V3(rnd(-1,1)*L*.30,-L*rnd(.10,.28),rnd(-1,1)*L*.18)),5,wd*.45,br-1);}};
  seg(a,b,24,w,2);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));const m=new THREE.Mesh(g,RBM[0].clone());m.frustumCulled=false;m.renderOrder=6;scene.add(m);RB.bl.push({m,t:0,life:life||.42});}
/* sambaran jauh: kilat dulu, guruh mengikut jarak */
function rbFar(d){const an=rnd(-1.1,1.1),x=Math.sin(an)*d,z=-Math.cos(an)*d*(RB.k>.25&&Math.random()<.35?-1:1),y=rnd(200,700),n=clamp(1-d/7000,.1,1);
  if(Math.random()<.6)rbBolt(new V3(x,y+d*.25,z),new V3(x+rnd(-.3,.3)*d,-rnd(300,900)-d*.1,z+rnd(-.2,.2)*d),1.2+d*.0022);RB.fl=Math.max(RB.fl,.25+.55*n);RB.f2=Math.random()<.5?rnd(.09,.16):0;if(d<1500)dlAdd(_rbV.set(x*.12,30,z*.12),1.1*n,60,9000,.30);
  if(AC&&!muted){const t=Math.min(9,d/340)*1000,v=.05+.32*n*n;setTimeout(()=>{if((state==='play'||state==='landing')&&!paused&&!muted){guruh(d,.22+.62*n*n,Math.sin(an+userYaw)*.8);}},t);}}
const _rbV=new THREE.Vector3();
/* kita disambar */
function rbHit(){const a=RB.an,ant=a.u>.25;if(ant)CZ.s.ha=1;const s=Math.random()<.5?-1:1;RB.hits++;const p=new V3(ant?0:s*rnd(9,14),ant?-1:.5,ant?9:rnd(-3,1));P.m.localToWorld(p);rbBolt(new V3(p.x+rnd(-60,60),p.y+190,p.z-rnd(40,120)),p,.32,.36);rbBolt(p,new V3(p.x+rnd(-80,80),p.y-260,p.z+rnd(20,120)),.28,.36);RB.fl=1;RB.f2=.11;dlAdd(p,2.4,12,9000,.34);shake=Math.max(shake,.55);vib([60,30,90]);gpBuzz(.9,.9,260);
  if(AC&&!muted){sndBoom&&sndBoom(.8);noiseBurst(.16,'highpass',2400,1200,.55);noiseBurst(1.8,'lowpass',420,45,.5);guruh(120,.9);}sparks(p,16,SPEED);
  damageAt(P,P.m.worldToLocal(p.clone()),rnd(.8,1.8));show('LIGHTNING STRIKE');
  if(ant){a.u=0;RB.need=false;a.wk=0;if(UT.on&&UT.id==='ant')utOff();tlAdd('Lightning burned off the antenna');if(Math.random()<.72){RB.rd=true;RB.rt=rnd(70,115);if(RG.j)RG.j=null;if(RG.on)rgOff();radio(RGN+': It came down the antenna! My set is dead!');tlAdd('Radio burned out');}else radio(RGN+': It took the antenna with it! The set still works.');}
  else{radio('Pilot: We are hit! Lightning! Is everybody all right?');if(Math.random()<.45&&!(NY.el>0))elOut();}
  if(Math.random()<.45){NV.de+=(Math.random()<.5?-1:1)*rnd(.07,.16);NV.nf=Math.min(NV.nf,rs+7);RUTSAY(4.5,NVN+': My compass is swinging. I need to check where we are.');}}
/* ================= RUPA ================= */
function rbFx(dt){RB.fl*=Math.exp(-dt*7.5);if(RB.f2>0&&(RB.f2-=dt)<=0)RB.fl=Math.max(RB.fl,.55);
  for(let i=RB.bl.length-1;i>=0;i--){const b=RB.bl[i];b.t+=dt;b.m.position.z+=SPEED*dt*.4;const u=b.t/b.life;b.m.material.opacity=Math.max(0,1-u*u);if(u>=1){rbBolX(b);RB.bl.splice(i,1);}}
  const S=RB.S,near=S&&S.st==='near'?clamp(1-(S.s-rs-S.w)/36,0,1)*.45:S&&S.st==='past'?clamp(1-(rs-S.s-S.w)/20,0,1)*.4:0;RB.g+=(Math.max(near,RB.k,RB.rn*.6)-RB.g)*Math.min(1,dt*1.4);rbRain(dt);rbElmo();}
/* gelap dan kilat: diubah hanya semasa melukis, dipulangkan selepas itu */
function rbPre(){const g=RB.g,f=RB.fl;LGT.u.dk.value=g*.62;LGT.u.fl.value=f*(.25+.75*Math.max(g,.3));if(g<.005&&f<.01){RB.sv=null;return;}const F=scene.fog,v=RB.sv=RB.sv0||(RB.sv0={c:new THREE.Color(),h:0,s:0,d:0});v.c.copy(F.color);v.h=hemi.intensity;v.s=sunL.intensity;v.d=F.density;
  F.density=v.d+.0030*RB.k+.0006*RB.rn+.0009*TRP.k;F.color.lerp(_rbA,g*.72).lerp(_rbB,Math.min(.8,f*.62));hemi.intensity=v.h*(1-.48*g)+f*1.25;sunL.intensity=v.s*(1-.90*g);
  for(const im of cloudIM){const c=im.material.uniforms.col.value;c.copy(CLM.color).multiplyScalar((1-.55*g)*(1+f*1.6));}if(RB.T)for(const o of RB.T.children)o.material.uniforms.col.value.copy(o.userData.c).multiplyScalar((1-.25*g)*(1+f*1.5));}
const _rbA=new THREE.Color(0x3d4650),_rbB=new THREE.Color(0xdfe8ff);
function rbPost(){const v=RB.sv;if(!v)return;scene.fog.color.copy(v.c);scene.fog.density=v.d;hemi.intensity=v.h;sunL.intensity=v.s;RB.sv=null;}
/* menara kumulonimbus: kepulan awan game sendiri disusun menjadi tapak gelap, menara dan andas */
function rbTowerMk(){const G=new THREE.Group(),src=cloudIM[0].userData.nm&&GX.cl&&GX.cl.rdy?cloudIM[0].userData.nm:cloudIM[0].material,Q=[[],[]];let pn=0;const kq=gxQ()>1?1:gxQ()>0?.62:.42,put=(i,x,y,z,s,r)=>{pn+=kq;if(pn>=1){pn-=1;Q[i].push([x,y,z,s*(1.22-.22*kq),r||.62]);}};   /* kualiti rendah: kepulan lebih sedikit, lebih besar */
  /* tapak lebar dan gelap, badan yang padat dan bertindih, puncak merebak menjadi andas ke arah angin */
  for(const [cx,cz,h,g] of[[-200,0,1,1],[3300,-1100,.80,.85],[-3500,-900,.72,.9]]){for(let i=0;i<14;i++)put(0,cx+(i-6.5)*250*g+rnd(-90,90),-760+rnd(-50,50),cz+rnd(-260,260),rnd(1000,1350)*g,.50);
    for(let i=0;i<26;i++){const u=i/25,w=(1650-900*Math.sin(Math.min(1,u*1.15)*1.57)+rnd(-160,160))*g;for(const s of[-1,-.35,.3,1])put(u<.34+.10*Math.random()?0:1,cx+s*w*.62+rnd(-90,90),-560+u*2850*h,cz+rnd(-160,160)-Math.abs(s)*70,rnd(860,1300)*(1-.18*u)*g,.80);}
    for(let i=0;i<16;i++){const q=(i-5)/10;put(1,cx+q*2300*g+rnd(-90,90),2330*h+rnd(-50,60)+90*Math.abs(q),cz+rnd(-220,220),rnd(1200,1700)*g,.36);}}
  Q.forEach((L,i)=>{L.sort((a,b)=>a[2]-b[2]);const m=new THREE.ShaderMaterial({uniforms:Object.assign({},src.uniforms,{op:{value:.96},col:{value:new THREE.Color()}}),vertexShader:src.vertexShader,fragmentShader:src.fragmentShader,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide}),im=new THREE.InstancedMesh(cloudIM[0].geometry,m,L.length);im.userData.c=new THREE.Color(i?0x8e99a6:0x39424d);im.frustumCulled=false;im.renderOrder=-1;const M=new THREE.Matrix4(),q=new THREE.Quaternion();L.forEach((o,j)=>{M.compose(new V3(o[0],o[1],o[2]),q,new V3(o[3],o[3]*o[4],1));im.setMatrixAt(j,M);});G.add(im);});G.userData.gx=src===cloudIM[0].userData.nm;WFL.add(G);return G;}
function rbTower(S){const on=S&&S.st&&(rstate==='in'||rstate==='out');if(!on){if(RB.T)RB.T.visible=false;return;}if(!RB.T||!RB.T.userData.gx&&GX.cl&&GX.cl.rdy){if(RB.T){WFL.remove(RB.T);}RB.T=rbTowerMk();}
  const d=S.s-rs,e=Math.max(0,Math.abs(d)-S.w*.55);RB.T.visible=true;RB.T.position.z+=(-Math.sign(d)*(700+e*165)-RB.T.position.z)*(S.z0?.12:1);S.z0=1;const o=clamp(e/(S.w*.5),0,1);for(const c of RB.T.children)c.material.uniforms.op.value=.97*o*clamp(1.05-(Math.abs(d)-S.w)/70,.4,1);if(o<.01)RB.T.visible=false;}
/* ais dan hujan: coretan di luar badan sahaja */
function rbRain(dt){const v=RB.rn;if(v<.06){if(RB.R)RB.R.visible=false;return;}if(!RB.R){const N=420,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*6),3));RB.R=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xc4d0dc,transparent:true,opacity:.3,depthWrite:false,fog:false}));RB.R.frustumCulled=false;RB.R.userData.q=Array.from({length:N},()=>[rnd(-26,26),rnd(-15,15),rnd(-60,30)]);scene.add(RB.R);}
  const R=RB.R,A=R.geometry.attributes.position,L=R.userData.q,gd=state!=='play',sp=gd?Math.max(4,SPEED||0):SPEED,dy=gd?-9:-6,ln=.022,c=camera.position;R.visible=true;R.material.opacity=.34*v;const n=L.length*Math.min(1,v+.15)|0;
  for(let i=0;i<L.length;i++){const q=L[i];q[2]+=sp*dt;q[1]+=dy*dt;if(q[2]>30){q[2]-=90;q[0]=rnd(-26,26);q[1]=rnd(-13,15);}if(q[1]<-15)q[1]+=30;const x=c.x+q[0],y=c.y+q[1],z=c.z+q[2],h=i>=n||Math.abs(x)<1.7&&Math.abs(y)<2.1&&z>-12&&z<13;A.setXYZ(i*2,x,h?-9e3:y,z);A.setXYZ(i*2+1,x,h?-9e3:y-dy*ln*2,z-sp*ln-.25);}A.needsUpdate=true;}
/* api St. Elmo: cahaya biru pada muncung senapang dan kipas */
function rbElmo(){const k=clamp((RB.k-.35)*1.8,0,1),u=P.m.userData;if(k<=0||state!=='play'){if(RB.el0)for(const s of RB.el)s.visible=false;RB.el0=0;return;}
  if(!RB.el.length&&u.gunPiv){const M=()=>new THREE.SpriteMaterial({map:texGlow,color:0x5d86ff,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:0});u.gunPiv.forEach((g,i)=>{if(!g||g.userData.off||i>7)return;const s=new THREE.Sprite(M());s.scale.setScalar(.26);s.position.set(g.userData.mx||0,0,(g.userData.mz||-1)-.04);g.add(s);RB.el.push(s);});if(u.eng)for(const i of EGI){const e=u.eng[i];if(!e)continue;const s=new THREE.Sprite(M());s.scale.setScalar(4.2);s.position.set(e.x,e.y,e.z-1.0);s.userData.e=i;P.m.add(s);RB.el.push(s);}}
  RB.el0=1;RB.el.forEach((s,i)=>{s.visible=s.userData.e===undefined||P.e[s.userData.e]>0;s.material.opacity=k*(s.userData.e===undefined?.75:.16)*(.6+.4*Math.sin(time*(17+i*2.3)+i));});}
/* ================= PANGKALAN DITUTUP ================= */
const rbU=o=>{const q=nvAt();return Math.hypot(o.x-q.x,o.y-q.y);},rbFu=km=>Math.round(100*(fuel-km/2900*.86/Math.max(.65,1-Math.hypot(windV.x,windV.y)*.6)));
function rbFields(){const q=nvAt(),D=[];for(const f of RBF){if(JV&&jvWhere({x:GLX(f[1]),y:GLY(f[2])})!=='eng')continue;if(f[0]==='Woodbridge'&&camp.date<D43(1943,11,15))continue;const o={n:f[0],x:GLX(f[1]),y:GLY(f[2]),kn:false};o.dh=Math.hypot(o.x-BASE.x,o.y-BASE.y)*KMU;o.km=Math.hypot(o.x-q.x,o.y-q.y)*KMU;if(o.dh<25)continue;const r=Math.random(),ps=.06+.66*Math.exp(-o.dh/85);o.w=r<ps?'shut':r<ps+.34?'low':'open';D.push(o);}
  D.sort((a,b)=>a.km-b.km);return[D[0],D[1+(Math.random()*2|0)],D[3+(Math.random()*(D.length-3)|0)]].sort((a,b)=>a.km-b.km);}
function rbShut(why){RB.C={st:'pick',F:rbFields(),ak:null,ai:rnd(4,7),n:0,t:0,mx:20+14*(1-rbSk(NVK)),w:'',i:-1};tlAdd('Home base closed by weather');show('HOME BASE IS CLOSED');
  if(why)radio('Control: This is home. We are closed. Rain and cloud down to the ground. Go somewhere else.');else radio('Pilot: Home should be right under us. I cannot see a thing. Nobody told us they were closed.');RUTSAY(5.5,'Pilot: Navigator, find me another field. Watch the fuel.');}
function rbHome(dt){if(TRN.on){if(RB.C)rbAskStep(dt);return;}if(rstate!=='out'||mis.recalled||SG.div||SG.jump)return;const left=(routeL-rs)*KMU,C=RB.C;
  if(!C){if(RB.cl&&left<(rbOk()?(DE?110:170):36)&&left>9)rbShut(rbOk());return;}
  rbAskStep(dt);const nv=crw(NVK),me=UT.on&&UT.id==='fld';
  if(C.st==='pick'){tcCap(me?.12:.35);C.t+=dt;if(left<26){rs=Math.max(sT+.1,routeL-26/KMU);if(!C.cr){C.cr=1;radio('Pilot: I am circling here until somebody gives me a field.');}}   /* belum ada padang: berpusing, bahan api terus susut */
    if(me&&C.t<75)return;const G=hdBrain(NVK);if(G&&G.gun&&rutNear()&&C.t<45)return;
    C.ai-=dt;const sk=nv.dead?.25:rbSk(NVK);if(C.ai<=0){C.ai=rnd(3,5);if(C.t>C.mx){rbGo(rbBest(sk));return;}const u=C.F.findIndex(f=>!f.kn);if(rbOk()&&!C.ak&&u>=0&&Math.random()<.35+.6*sk)rbAsk(u);else if(C.F.some(f=>f.kn&&f.w==='open'&&rbFu(f.km)>4)&&sk>.45)rbGo(rbBest(sk));}return;}
  if(C.st==='go'){const f=C.F[C.i];if(f&&f.w==='shut'&&(left<40&&rbOk()||left<18)&&C.F.some(o=>o!==f&&(!o.kn||o.w!=='shut'))){f.kn=true;C.st='pick';C.t=0;C.mx=9;C.ai=3;C.F.forEach(o=>{o.km=rbU(o)*KMU;});C.F.sort((a,b)=>a.km-b.km);C.i=-1;radio('Pilot: This one is closed too! Find me another one, quickly!');tlAdd(f.n+' was closed as well');show(f.n.toUpperCase()+' IS CLOSED TOO');}}}
/* pilihan komputer: yang diketahui terbuka dahulu, kemudian yang cukup minyak */
function rbBest(sk){let b=0,bs=-1e9;RB.C.F.forEach((f,i)=>{const fu=rbFu(f.km),v=(f.kn?f.w==='open'?60:f.w==='low'?30:-200:10*sk)+(fu<3?-120:Math.min(fu,14))-f.km*.12+rnd(-8,8)*(1-sk);if(v>bs){bs=v;b=i;}});return b;}
function rbAsk(i){const C=RB.C,f=C&&C.F[i];if(!f||f.kn||C.ak)return false;if(!rbOk())return false;C.ak={i,t:rnd(4,6.5)*(1.25-.35*rbSk(RGK))*(RUT.on&&UT.on?.55:1)};const R=hdBrain(RGK);if(R&&R!==RUT&&!R.gun)rutTask(rgTaskK(),R);if(!RB.said.q){RB.said.q=1;radio(RGN+': Calling them now. Wait one minute.');}return true;}
const rgTaskK=()=>{const T=RUTA.find(a=>a.k===RGK).T[0],V=T[2].find(v=>v[2]==='key');return[T[0],'Calling the field',[[V[0],8,...V.slice(2)]],''];};
function rbAskStep(dt){const C=RB.C,a=C.ak;if(C.st!=='pick'){C.ak=null;return;}for(const f of C.F)f.km=rbU(f)*KMU;if(!a)return;if(!rbOk()){C.ak=null;return;}if((a.t-=dt)>0)return;C.ak=null;const f=C.F[a.i];f.kn=true;C.n++;radio(RGN+(f.w==='open'?': They are open. We can land there.':f.w==='low'?': Low cloud and rain, but they will take us.':': They are closed as well. Try the next one.'));}
/* haluan baharu: kaki terakhir laluan bertukar ke padang itu; BASE misi ini sahaja */
function rbGo(i){const C=RB.C,f=C.F[i];if(!f||C.st!=='pick')return;C.i=i;C.st='go';C.w=f.w==='shut'?'low':f.w;C.nm=f.n;C.ak=null;if(TRN.on)return;const q=nvAt();BASE={x:f.x,y:f.y};rpts=[rpts[0],rpts[1],rpts[2],{x:q.x,y:q.y},BASE];rcum=[rcum[0],rcum[1],Math.min(rcum[2],rs-.02),rs,rs+Math.hypot(f.x-q.x,f.y-q.y)];routeL=RB.rl=rcum[4];NV.off=NV.oe=NV.c=NV.de=0;NV.sf=rs;NV.lg=4;NV.n=0;NV.nf=rs+rnd(30,46);NV.due=false;tlCo=1;
  radio(NVN+': I have a field for us, skipper. Turn to the new heading.');RUTSAY(4,'Pilot: Turning now. Let us hope they leave the lights on.');tlAdd('Diverting to '+f.n);show('NEW FIELD · '+f.n.toUpperCase());}
/* pendaratan di padang lain */
function rbArrive(){const C=RB.C;if(!C||C.st!=='go'||TRN.on||endless)return;weather=C.w==='open'?(weather==='night'?'night':'haze'):weather==='night'?'night':'over';applyWeather(weather);if(C.w!=='open')LC.brk=Math.min(LC.brk,.72);RB.rn=C.w==='low'?.8:0;RB.nx=4;stats.dv=C.nm;if(camp&&camp.date)camp.date+=864e5;}
const rbAway=()=>!!(RB.C&&RB.C.st==='go'&&!TRN.on);
