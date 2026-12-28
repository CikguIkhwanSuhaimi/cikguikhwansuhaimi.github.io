/* ---------- BOM HIDUP TERSANGKUT ----------
   Satu bom tidak lepas dari raknya. US: kipas kecil fius ekor berputar dalam angin ruang bom terbuka, dan bila cukup berputar bom itu hidup. DE: palam cas fius masih memercik.
   Dan / Willi mesti mengamankan fius, membuka cangkuk dengan tuil, dan melepaskannya di atas tempat kosong. Bom hidup yang masih ada bila sampai rumah = juruterbang tidak akan mendarat. */
const HB={on:false,ph:'',pin:false,ar:0,an:0,fr:0,L:0,h:false,no:0,m:null,k:-1,ai:0,at:0,msg:'',mt:0,bl:'',bt:0,sw:0,sv:0,t:0,said:{},tk:null,g:null,c:null,res:'',hid:false};
const HBI=DE?1:LB4?11:5,HBZ=DE?-.02:0,HBN=DE?'WILLI':'DAN';
/* titik kerja (meter, bingkai kabin): fius, tuil cangkuk */
const HBP=DE?{f:[.385,.16,-3.73],l:[.40,.40,-3.66],b:[.56,-.16,-3.73]}:{f:[.44,.32,-2.25],l:[.42,.50,-2.60],b:[.46,.34,-3.033]};
const hbHang=()=>!!mis&&state==='play'&&!NET.role&&!TRN.on&&Math.random()<.04+.07*(CU.cold||0)+(NY.el>0?.12:0);
function hbReset(){if(HB.g&&HB.g.parent)HB.g.parent.remove(HB.g);Object.assign(HB,{on:false,ph:'',pin:false,ar:0,fr:0,L:0,h:false,no:0,g:null,ai:0,at:0,msg:'',mt:0,bl:'',bt:0,sw:0,sv:0,t:0,said:{},tk:null,res:'',go:0,mi:0,w:0});BAY.hung=null;}
function hbStart(){if(HB.on)return;hbReset();HB.on=true;HB.ph='pin';HB.ai=rnd(7,13);BAY.hung={t:1e9};hbMesh();if(HB.g){BAY.left=0;baySync();}if(!TRN.on){tlAdd('One live bomb hung in the rack');radio(RGN+(DE?': One bomb is still hanging in here, and the fuse is live!':': One bomb is still hanging in here, and the fuse is turning!'));show('LIVE BOMB STUCK IN THE BAY');RUTSAY(4.5,'Pilot: Get rid of it. I am not landing with that thing on board.');}}
/* bom itu sendiri dengan kipas fius atau palam, cangkuk dan tuil */
function hbMesh(){if(!ACT.length||!BAY.geo)return;const g=new THREE.Group(),b=new THREE.Group();b.add(new THREE.Mesh(BAY.geo[HBI],bayBM));b.children[0].scale.z=BZ;const mt=(c,s)=>new THREE.MeshPhongMaterial({color:c,shininess:40,specular:s||0x555555}),A=(q,m,x,y,z,p)=>{const o=new THREE.Mesh(q,m);o.position.set(x,y,z);(p||b).add(o);return o;},st=mt(0x3c403a,0x333333),rd=mt(0xb02a1c,0x331111),br=mt(0x9a7f3c);
  const F=HBP.f,B=HBP.b,f=new THREE.Group();f.position.set(F[0]-B[0],F[1]-B[1],F[2]-B[2]);b.add(f);
  if(DE){f.rotation.y=-Math.PI/2;A(new THREE.CylinderGeometry(.040,.040,.022,20).rotateX(Math.PI/2),br,0,0,-.004,f);HB.v=A(new THREE.CylinderGeometry(.020,.024,.055,14).rotateX(Math.PI/2),st,0,0,.030,f);A(new THREE.TorusGeometry(.055,.0055,6,16,3.3).rotateY(.5),mt(0x1b1b18),0,.055,.035,f);}
  else{A(new THREE.CylinderGeometry(.020,.024,.16,14).rotateX(Math.PI/2),br,0,0,-.080,f);HB.v=new THREE.Group();f.add(HB.v);for(let i=0;i<4;i++){const p=A(new THREE.BoxGeometry(.016,.062,.003),st,0,0,.006,HB.v),q=i*Math.PI/2;p.position.set(-Math.sin(q)*.034,Math.cos(q)*.034,.006);p.rotation.set(0,.45,q,'ZYX');}A(new THREE.CylinderGeometry(.010,.010,.022,10).rotateX(Math.PI/2),br,0,0,.008,HB.v);}
  HB.pn=A(new THREE.CylinderGeometry(.0035,.0035,.10,8).rotateZ(Math.PI/2),st,-.02,0,DE?.045:-.012,f);HB.fl=A(new THREE.BoxGeometry(.004,.075,.040),rd,-.072,-.036,DE?.045:-.012,f);HB.pn.visible=HB.fl.visible=false;
  if(!DE){const l=new THREE.Group();l.position.set(.245,.56,-2.52);g.add(l);A(new THREE.BoxGeometry(.16,.05,.10),st,.07,0,0,l);A(new THREE.BoxGeometry(.018,.10,.05),st,.13,-.04,0,l);const v=new THREE.Group();l.add(v);A(new THREE.CylinderGeometry(.011,.009,.42,10),st,0,-.20,0,v);A(new THREE.CylinderGeometry(.014,.014,.10,10),rd,0,-.37,0,v);HB.lv=v;}
  else{const l=new THREE.Group(),P0=HBP.l;l.position.set(B[0]-(DE?.02:.03),P0[1]+.01,P0[2]+(DE?-.05:-.10));g.add(l);A(new THREE.BoxGeometry(.05,.05,.12),st,0,0,0,l);A(new THREE.BoxGeometry(.018,.14,.05),st,.02,-.05,0,l);const v=new THREE.Group();l.add(v);A(new THREE.CylinderGeometry(.009,.011,.30,10).rotateZ(Math.PI/2),st,-.10,0,.05,v);A(new THREE.CylinderGeometry(.014,.014,.08,10).rotateZ(Math.PI/2),rd,-.21,0,.05,v);HB.lv=v;}
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texGlow,color:0xffe0a0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));s.scale.setScalar(.10);f.add(s);s.position.z=.05;HB.sp=s;
  g.add(b);HB.b=b;HB.g=g;HB.f=f;ACT[0].W.add(g);hbPose();}
const hbHr=[0,0,0],hbHl=[0,0,0],hbLk=[0,0,0];
function hbPose(){if(!HB.g)return;const B=HBP.b,sw=HB.sw;
  /* tergantung pada satu cangkuk: hujung dekat jurukerja turun sedikit, berayun ikut gelora */
  HB.b.position.set(B[0],B[1],B[2]);HB.b.rotation.set(DE?sw*.25:.045+sw*.25,0,sw*.35);HB.b.updateMatrix();const F=HB.f.position;_hbV.copy(F).applyMatrix4(HB.b.matrix);const o=DE?.05:.0;hbHr[0]=_hbV.x-(DE?.045:.02);hbHr[1]=_hbV.y+o*.2;hbHr[2]=_hbV.z+(DE?.02:.03);
  const lv=HB.lv;if(lv){if(DE)lv.rotation.z=-HB.L*.55;else lv.rotation.x=-HB.L*.42;}const l=lv.parent.position,c=Math.cos(HB.L*.55),s=Math.sin(HB.L*.55);const q=HB.L*.42,lx=DE?l.x-.21*c:l.x-.02,ly=DE?l.y+.21*s:l.y-.37*Math.cos(q),lz=DE?l.z+.05:l.z+.37*Math.sin(q);
  if(HB.ph==='pin'){hbHl[0]=hbHr[0]+(DE?0:-.01);hbHl[1]=hbHr[1]+(DE?-.10:.0);hbHl[2]=hbHr[2]+(DE?.12:.0);hbLk[0]=_hbV.x;hbLk[1]=_hbV.y;hbLk[2]=_hbV.z;if(!DE){hbHl[0]=B[0]-.10;hbHl[1]=B[1]+.02;hbHl[2]=-2.42;}}
  else{hbHr[0]=lx;hbHr[1]=ly;hbHr[2]=lz;hbHl[0]=B[0]-(DE?.18:.19);hbHl[1]=DE?.04:B[1]+.02;hbHl[2]=DE?B[2]+.10:-2.52;hbLk[0]=l.x+(DE?-.05:.03);hbLk[1]=l.y-(DE?.04:.20);hbLk[2]=l.z;}}
const _hbV=new THREE.Vector3();
/* tempat berdiri: atas titian di sebelah ekor bom (US), di lorong antara sel (DE) */
function hbSt(){const a=RUTA.find(q=>q.k===RGK);if(!KRST[RGK].gantung){KRST[RGK].gantung=DE?{p:[-.12,-.82,-3.74],ry:-1.7,po:'gun',s:KRSC[RGK]}:{p:[-.02,-.95,-2.36],ry:-1.45,po:'gun',s:KRSC[RGK]};a.s.gantung=LB4?a.s.rak:a.s.bay;}return'gantung';}
const HBT=['bay','Working on the stuck bomb',[[hbLk,600,'dua',hbHr,0,0,hbHl]],''];
function hbTask(){HBT[0]=hbSt();return HBT;}
const hbWork=k=>k===RGK&&HB.on&&HB.go>0?hbTask():null;
const hbAt=()=>{const R=hdBrain(RGK),A=krAct(RGK);return!!R&&R.cur===HBT&&Math.abs(R.to-R.s)<.05&&(!A||(R.w||A.w||0)>.9);};
/* apa yang ada di bawah, di tempat bom akan jatuh (peta tanah sebenar) */
function hbBelow(){if(sgWhere()==='sea')return'OPEN SEA';if(!cruiseGround)return'FIELDS';const z=-SPEED*Math.sqrt(Math.max(1,AL)/14)*.95,S=ground.geometry.parameters.width*(ground.scale.x||1);_hbV.set(0,0,z);const u=(_hbV.x-ground.position.x+S/2)/S*GROUND_REP+landTexD.offset.x,v=(-(_hbV.z-ground.position.z)+S/2)/S*GROUND_REP+landTexD.offset.y,x=((u%1)+1)%1*GT,y=(1-((v%1)+1)%1)*GT;
  for(const[a,b,r]of townList){let dx=Math.abs(a-x),dy=Math.abs(b-y);dx=Math.min(dx,GT-dx);dy=Math.min(dy,GT-dy);if(dx*dx+dy*dy<(r*1.15+10)*(r*1.15+10))return r>40?'TOWN':'VILLAGE';}return'FIELDS';}
const hbBad=()=>HB.bl==='TOWN'||HB.bl==='VILLAGE';
/* ---- tiga kerja ---- */
const hbWin=()=>Math.cos(HB.an)>.84;
function hbPin(ai){if(HB.ph!=='pin'||HB.pin||HB.no>0)return;if(HB.ar>=1){hbArmed();return;}if(ai||hbWin()){HB.pin=true;HB.pn.visible=HB.fl.visible=true;HB.ph='free';HB.msg=DE?'The plug is out. The fuse is dead.':'The pin is in. The fuse is safe.';HB.mt=2.6;sfxClunk(.5);vib(30);radio(RGN+': The fuse is safe. Now the hook.');tlAdd('Fuse made safe');}
  else{HB.mi++;HB.no=.9;HB.msg=DE?'It sparked. Wait for the gap.':'Missed the hole. Wait for it to come round.';HB.mt=1.6;sfxClunk(.3);vib(20);}}
function hbArmed(){if(HB.ph==='pin'){HB.ph='free';HB.msg='The bomb is live. Do not hit it. Free the hook gently.';HB.mt=4;}}
function hbPry(ai){const L=HB.L;HB.h=false;HB.L=0;if(L<.12)return;if(ai||L>.62&&L<.88){HB.fr=Math.min(1,HB.fr+.34);HB.sv+=rnd(.5,.9);sfxClunk(.8);vib(35);HB.msg=HB.fr>=1?'The hook is open.':'It moved. Once more.';HB.mt=1.8;if(HB.fr>=1){HB.ph='let';HB.bt=0;radio(RGN+': The hook is open. Tell me when it is clear below.');}}
  else{HB.mi++;HB.msg=L>=.88?'Too hard, the bar slipped.':'Not enough. Lean on it longer.';HB.mt=1.8;sfxClunk(.5);if(L>=.88){HB.fr=Math.max(0,HB.fr-.12);HB.sv+=rnd(.8,1.4);shake=Math.max(shake,.12);}}}
function hbLet(){if(HB.ph!=='let')return;const w=HB.bl||hbBelow(),bad=w==='TOWN'||w==='VILLAGE',live=HB.ar>=1&&!HB.pin;if(HB.g&&HB.g.parent)HB.g.parent.remove(HB.g);HB.g=null;HB.on=false;HB.res=w;HB.go=0;BAY.hung=null;BAY.close=3.2;const b=bayBomb(P.m,HBI,0,true,0);b.junk=1;b.hb=1;b.dud=!live;sfxClunk(.9);shake=Math.max(shake,.14);vib(45);if(UT.on&&UT.id==='hb')utOff();const R=hdBrain(RGK);if(R&&R.cur===HBT)R.lt=1e4;
  if(TRN.on)return;radio(RGN+': It is gone! The bay is clear.');tlAdd('Stuck bomb dropped over '+(w==='OPEN SEA'?'the sea':w==='FIELDS'?'open fields':w==='TOWN'?'a town':'a village'));if(bad){RUTSAY(6,RGN+': There were houses down there. God forgive me.');const r=camp&&camp.crew&&camp.crew[RGK];if(r&&r.st!==undefined)r.st=Math.min(100,r.st+10);}else RUTSAY(4,'Pilot: Good work. Closing the doors.');}
/* ---- setiap bingkai ---- */
function hbStep(dt){if(state!=='play'){if(HB.on&&state!=='landing'&&state!=='down')hbReset();return;}if(!HB.on)return;HB.t+=dt;const op=bayOpen>.5;if(HB.mt>0&&(HB.mt-=dt)<=0)HB.msg='';HB.no=Math.max(0,HB.no-dt);
  /* fius: berputar selagi pintu terbuka dan belum dipin */
  if(!HB.pin){HB.an=(HB.an+dt*(op?DE?2.6:2.3:.6))%6.2832;if(op&&!TRN.on)HB.ar=Math.min(1,HB.ar+dt/70);if(HB.ar>=1&&!HB.said.a){HB.said.a=1;hbArmed();if(!TRN.on){radio(RGN+': It is live now! One hard knock and we are gone.');tlAdd('Stuck bomb is live');show('THE BOMB IS LIVE');}}}
  if(HB.v){if(DE){HB.v.position.z=HB.pin?.075:.030;HB.sp.material.opacity=HB.pin||!op?0:Math.max(0,-Math.cos(HB.an))*.9*(.6+.4*Math.random());}else HB.v.rotation.z=HB.pin?.4:HB.an*4;}
  if(HB.h&&HB.ph==='free')HB.L=Math.min(1,HB.L+dt*.62);else if(!HB.h&&HB.L>0)HB.L=Math.max(0,HB.L-dt*3);HB.sv+=(-HB.sw*26-HB.sv*1.5+rnd(-1,1)*CU.tb*3)*dt;HB.sw=clamp(HB.sw+HB.sv*dt,-.16,.16);
  if((HB.bt-=dt)<=0){HB.bt=.35;HB.bl=hbBelow();}hbPose();
  /* bom hidup dan hentakan kuat pada badan kapal */
  const me=UT.on&&UT.id==='hb',R=hdBrain(RGK),c=crw(RGK);if(me){HB.go=0;return;}if(TRN.on)return;
  if(c.dead||c.ox>0||HELP&&HELP.k===RGK||rutNear()&&!pilAI(RGK)||RUT.on&&RUT.k===RGK&&(stnOn()||RUT.tk)||!R||RB.need||RG.on){HB.go=0;return;}
  HB.ai-=dt;if(HB.ai>0)return;HB.go=1;if(R.cur!==HBT&&!R.gun){if((HB.rt=(HB.rt||0)-dt)<=0){HB.rt=2;rutTask(hbTask(),R);}return;}if(!hbAt())return;const s=rbSk(RGK,'hung');
  if(HB.ph==='pin'){HB.at+=dt;if(HB.at>3){HB.at=0;if(HB.ar>=1)hbArmed();else if(Math.random()<.25+.55*s)hbPin(1);else HB.no=.9;}}
  else if(HB.ph==='free'){HB.at+=dt;if(HB.at>2){HB.h=true;if(HB.L>.70){HB.at=0;hbPry(Math.random()<.45+.45*s);HB.h=false;}}}
  else if(HB.ph==='let'){HB.at+=dt;if(HB.at>1.6&&(!hbBad()||HB.at>40))hbLet();}}
/* dekat rumah: bom hidup yang belum lepas. Juruterbang beri amaran, kemudian menyuruh semua terjun di atas padang */
function hbHome(dt){if(!HB.on||rstate!=='out'&&rstate!=='finish'||TRN.on||NET.role)return false;const left=(routeL-rs)*KMU,live=!HB.pin;
  if(left<120&&!HB.said.h&&HB.t>20){HB.said.h=1;radio('Pilot: Is that bomb still in there? I need an answer before we get home.');show(RGN.toUpperCase()+' · GET RID OF THE BOMB');}
  if(rstate==='finish'){if(live){HB.w=(HB.w||0)+dt;   /* berpusing di atas padang sementara dia masih mencuba */
      if(!HB.said.c){HB.said.c=1;radio('Pilot: We circle the field until that thing is gone. Hurry up.');tlAdd('Circling over home with a live bomb');}
      if(HB.w>45&&!HB.said.j){HB.said.j=1;radio('Pilot: I will not land on a live bomb. Everybody jumps here, over our own field.');tlAdd('Jumped over the home field, live bomb on board');}
      if(HB.w>50)sgBailOrder('bomb');return true;}
    if(!HB.said.l){HB.said.l=1;radio('Pilot: That bomb is still with us. I will put her down like an egg.');tlAdd('Landed with a safe bomb still in the rack');}}return false;}
