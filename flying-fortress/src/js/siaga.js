/* ---------- SIAGA: tahap berjaga ikut kawasan, cara menyapu langit ikut orang, uji senapang, salah nampak, badan penat ---------- */
const WS={lv:0,hot:0,k:[],q:[],wq:[],tst:0,al:0,fa:120,fat:0,cd:0};
/* sebahagian besar masa di senapang; pengebom, navigator dan operator radio ada kerja lain */
const WSD=DE?{0:.70,1:.75,2:.85,3:.85,5:.40}:{0:.92,1:1,2:.85,3:.85,4:.90,5:.40,6:.35,7:.55};
function wsReset(){WS.lv=WS.hot=WS.fat=0;WS.k.length=WS.q.length=WS.wq.length=0;WS.tst=0;WS.fa=rnd(60,160);WS.cd=0;}
/* di atas kawasan musuh: dari pantai masuk hingga pantai keluar */
function wsHostile(){if(state!=='play')return false;if(rstate==='bomb')return true;if(rstate==='in')return rs/Math.max(sT,1)>.28;if(rstate==='out')return(rs-sT)/Math.max(routeL-sT,1)<.5;return false;}
function wsCan(k){return state==='play'&&KRON.v&&WSD[k]!==undefined&&!GOFF.has(k)&&!!CREW[k]&&kbFree(k)&&!rutBz(k)&&!(rutBomb()&&!(RUTA.find(a=>a.k===k)||{}).fx)&&!(BT.run&&BT.run.k===k)&&!(SH&&(SH.k===k||SH.v===k))&&!(CAB&&CAB.k===k)&&!(HELP&&HELP.k===k);}
const wsHold=k=>!(MD.on&&HELP&&HELP.k===k)&&!(LO.on&&LO.k===k)&&!(RPX.job&&RPX.job.k===k)&&!(k===(DE?0:7)&&(RG.on||RG.j||TRN.on))&&!(k===(DE?1:0)&&(JU.on||JU.wk||TRN.on&&TRN.c==='eng'))&&!(k===(DE?5:6)&&(NV.on||NV.due||TRN.on&&TRN.c==='nav'))&&!(BB.gj&&BB.gj.k===k)&&!(BB.cr&&BB.cr.k===k)&&!(BB.hp&&BB.hp.k===k)&&!!(WS.k[k]&&WS.k[k].on);
/* arah sekarang yang laras sepatutnya tuju, dan jelingan mata yang mendahului laras */
function wsDir(k,o){const s=WS.k[k];if(!s||s.y===undefined)return null;const c=Math.cos(s.p);return o.set(-Math.sin(s.y)*c,Math.sin(s.p),-Math.cos(s.y)*c);}
const _wsD=new THREE.Vector3(),_wsE=new THREE.Vector3();
const wsAim=k=>{const R=hdBrain(k);return R&&R.gun&&KRON.v&&state==='play'?wsDir(k,_wsD):null;};
const wsGl=k=>WS.k[k]&&WS.k[k].y!==undefined?WS.k[k]:null;
function wsBase(k){const L=GLIM[k],pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[k];return k===6&&pv?(pv.position.x<0?1:-1)*L[0]:L[0];}
function wsClamp(s,k,y,p){const L=GLIM[k],b=wsBase(k);if(L[1]<3)y=b+clamp(angD(y,b),-L[1]*.86,L[1]*.86);const lo=gPmin(k,y)+.04,hi=gPmax(k,y)-.04;return[y,clamp(p,Math.min(lo,hi),Math.max(lo,hi))];}
/* titik jauh dalam sektor: berhenti dan pastikan */
function wsSpeck(k){const o=TV[k],L=[];for(const L0 of[fighters,escorts])for(const f of L0){if(f.state&&f.state!=='fly'||!f.m||!f.m.visible)continue;const q=f.m.position,d=q.distanceTo(o);if(d<700||d>4200)continue;if(wArc(k,q.x-o.x,q.y-o.y,q.z-o.z))L.push([f,d,L0===escorts]);}return L.length?L[Math.random()*L.length|0]:null;}
/* pilihan arah seterusnya. Yang berpengalaman menyapu teratur baris demi baris; yang baru melompat-lompat dan kerap berpatah balik ke tempat sama */
function wsPick(s,k,g){const L=GLIM[k],b=wsBase(k),W=L[1]<3?L[1]*.86:Math.PI,ld=g.sk.lead,o0=[s.ty,s.tp];s.f=null;s.sp=(1.15-.75*ld)*(rutNear()?1.5:1);const full=L[1]>=3;
  if(Math.random()<.34){const q=wsSpeck(k);if(q){s.f=q[0];s.dw=rnd(1.8,3.6)*(1.25-.35*ld);s.fr=q[2]?q[1]:0;s.seen=0;s.sp*=1.35;return;}}
  if(WS.fat>.5&&Math.random()<.10*WS.fat){s.dw=rnd(4,8);return;}   /* penat: termenung pada satu arah */
  if(SX.day&&ld>.8&&Math.random()<.16){const y=Math.atan2(-sunDir.x,-sunDir.z),p=Math.asin(clamp(sunDir.y,-1,1)),q=wsClamp(s,k,y,p);if(Math.abs(angD(q[0],y))<.25&&Math.abs(q[1]-p)<.35){s.ty=q[0]+rnd(-.08,.08);s.tp=q[1];s.dw=rnd(1.6,3.2);return;}}   /* orang lama tahu: serangan datang dari arah matahari */
  const lo=gPmin(k,s.ty),hi=Math.min(gPmax(k,s.ty),k===0||k===7?1:.45),row=[.42,.70,.22,.52];
  if(Math.random()<ld*.86+.08){s.dir=s.dir||1;let u=(full?angD(s.ty,b):angD(s.ty,b))+s.dir*(full?rnd(.26,.44):W*rnd(.24,.40));if(full)u=Math.atan2(Math.sin(u),Math.cos(u));else if(Math.abs(u)>W){u=clamp(u,-W,W);s.dir*=-1;s.row=(s.row||0)+1;}if(full&&Math.random()<.10){s.dir*=-1;s.row=(s.row||0)+1;}
    s.ty=b+u;s.tp=lo+(hi-lo)*row[(s.row||0)%4]+rnd(-.03,.03);s.dw=rnd(.9,1.9);}
  else if(s.oy!==undefined&&Math.random()<.46){s.ty=s.oy+rnd(-.05,.05);s.tp=s.op;s.dw=rnd(.5,1.3);}
  else{s.ty=b+(full?rnd(-Math.PI,Math.PI):rnd(-W,W));s.tp=lo+(hi-lo)*rnd(.12,.9);s.dw=rnd(.3,1.1);}
  s.oy=o0[0];s.op=o0[1];const q=wsClamp(s,k,s.ty,s.tp);s.ty=q[0];s.tp=q[1];}
function wsScan(k,g,s,dt){const b=wsBase(k);if(s.y===undefined){const u=P.m.userData.gunPiv&&P.m.userData.gunPiv[k]&&P.m.userData.gunPiv[k].userData;s.y=u&&u.yw!==undefined?u.yw:b;s.p=u&&u.pt!==undefined?u.pt:.05;s.ty=s.y;s.tp=s.p;s.vy=s.vp=0;s.dw=rnd(.3,2);s.sp=.6;s.gy=s.gp=0;}
  if(s.sy!==undefined&&(s.syT-=dt)>0){s.ty=s.sy;s.tp=s.spi;s.dw=1;s.f=null;}else{s.sy=undefined;
    if(s.f){const f=s.f,q=f.m.position,o=TV[k];if(!f.m.parent||!wArc(k,q.x-o.x,q.y-o.y,q.z-o.z)){s.f=null;s.dw=0;}else{const h=Math.hypot(q.x-o.x,q.z-o.z);s.ty=Math.atan2(-(q.x-o.x),-(q.z-o.z));s.tp=Math.atan2(q.y-o.y,h);const c=wsClamp(s,k,s.ty,s.tp);s.ty=c[0];s.tp=c[1];if(s.fr&&!s.seen&&Math.abs(angD(s.ty,s.y))<.1){s.seen=1;wsFalse(k,g,s.fr);}}}
    const ar=Math.abs(angD(s.ty,s.y))<.05&&Math.abs(s.tp-s.p)<.05;if(ar&&(s.dw-=dt)<0)wsPick(s,k,g);}
  /* laras berat: mula dan berhenti lembut, lalu jalan paling dekat tanpa melanggar penyekat */
  const L=GLIM[k],full=L[1]>=3,ey=full?angD(s.ty,s.y):(b+angD(s.ty,b))-(b+angD(s.y,b)),ep=s.tp-s.p,V=s.sp||.6,ac=2.2*dt;
  s.vy+=clamp(clamp(ey*2.6,-V,V)-s.vy,-ac,ac);s.vp+=clamp(clamp(ep*2.6,-V*.6,V*.6)-s.vp,-ac,ac);s.y+=s.vy*dt;s.p+=s.vp*dt;const c=wsClamp(s,k,s.y,s.p);s.p+=clamp(c[1]-s.p,-dt,dt);
  const e=Math.min(1,dt*5);s.gy+=(clamp(ey*.6,-.26,.26)-s.gy)*e;s.gp+=(clamp(ep*.6,-.16,.16)-s.gp)*e;}
/* salah nampak: yang kurang pengalaman ternampak kapal escort jauh dan menyangka musuh. Yang paling berpengalaman menegur */
function wsFalse(k,g,d){if(NET.role==='client'||WS.fa>0||d<1200||rutNear()||WS.lv<.4||g.sk.lead>.62||performance.now()<exBusy||WS.q.length||Math.random()>(1-g.sk.lead)*.8)return;
  const V=CREW.filter((c,i)=>c!==g&&c&&!c.dead&&!c.hurt&&!(c.ox>0)&&!GOFF.has(i)&&!(i===cur&&!RUT.on)&&(DE?['Willi','Otto','Hans']:['Hank','Walt','Jack','Zeke']).includes(c.name)).sort((a,b)=>b.sk.lead-a.sk.lead)[0];if(!V)return;WS.fa=rnd(260,460);
  const n=g.name,L=n==='Eddie'||n==='Heinz'?['Fighters! I see fighters out there!','Something is moving out there. Is that one of theirs?']:n==='Ray'?['I have a speck out here. Could be a fighter.']:['Contact, far out! Somebody confirm that?'];
  exBusy=performance.now()+12000;radio(n+': '+pickQ(L));g.gugup=Math.max(g.gugup,1.2);wsSay(rnd(3.2,4.4),V.name+': '+pickQ(['Those are ours. Hold your fire.','That is our escort. Easy on the trigger.','Friendly. Look at the wings first.']),()=>!rutNear());
  if(['Eddie','Frank','Ray','Heinz','Karl'].includes(n))wsSay(rnd(7,8.6),n+': '+pickQ(['Sorry. My mistake.','Sorry, everyone. My eyes are tired.']),()=>{if(rutNear())return false;const A=krAct(k);if(A&&!A.ge)A.ge={k:'malu',t:0,T:2.6};return true;});}
function wsSay(d,m,ok){WS.wq.push({t:mt+d,m,ok});}
/* uji senapang selepas pantai: setiap gunner pilih arah kosong, lepas satu burst pendek, seorang demi seorang; kapal lain pun sama */
function wsClear(o,d){_wsE.copy(o).addScaledVector(d,900);if(ffLine(o,_wsE))return false;for(const e of escorts){_wsE.copy(e.m.position).sub(o);const l=_wsE.length();if(l<1600&&_wsE.dot(d)/l>.985)return false;}return true;}
function wsTest(){WS.tst=1;if(NET.role==='client')return;let t=mt+rnd(1,2.5);const L=CREW.map((g,k)=>k).filter(k=>wsCan(k)&&!CREW[k].dead).sort(()=>Math.random()-.5);const say=new Set(L.slice().sort(()=>Math.random()-.5).slice(0,3));
  for(const k of L){const s=WS.k[k]=WS.k[k]||{on:false,t:0};s.on=true;s.t=rnd(28,60);WS.q.push({k,t,n:DE?rnd(8,14)|0:rnd(4,7)|0,x:0,say:say.has(k)});t+=DE?rnd(1.1,2.2):rnd(1.8,3.4);}
  if(RUT.on?RUT.tk:!ckOn)show('TEST YOUR GUN');
  for(const w of[...wingmen,...sqShips]){if(!w.ok||w.state!=='form')continue;const ks=DE?[0,1,2,3,5]:[0,1,2,3,4,5];for(const k of ks)if(Math.random()<(wingmen.includes(w)?.8:.35))WS.q.push({w,k,t:mt+rnd(2,34),n:DE?rnd(6,11)|0:rnd(3,6)|0,x:0});}}
const _wsO=new THREE.Vector3(),_wsQ=new THREE.Quaternion();
function wsFire(dt){for(let i=WS.q.length-1;i>=0;i--){const q=WS.q[i];if(mt<q.t)continue;if(rutNear()){WS.q.length=0;return;}
    if(q.w){const w=q.w;if(!w.ok){WS.q.splice(i,1);continue;}const r=(DE?GRDE:GREST)[q.k];if(!q.d){q.d=new THREE.Vector3(r[0]+rnd(-.25,.25),r[1]+rnd(-.05,.2),r[2]+rnd(-.2,.2)).normalize();const s=GUNPOS[q.k];if(!wsClear(_wsO.set(s[0],s[1],s[2]).add(w.m.position),q.d)){WS.q.splice(i,1);continue;}}
      if((q.x-=dt)<=0){q.x=DE?.062:TUN.rf;const s=GUNPOS[q.k];_wsO.set(s[0],s[1],s[2]).add(w.m.position);_wsD.copy(q.d);_wsD.x+=rnd(-.01,.01);_wsD.y+=rnd(-.01,.01);spawnBullet('a',_wsO,_wsD.normalize(),650,.95,.6,(w.gunners||[])[q.k%((w.gunners||[1]).length)]||null);if(_wsO.length()<1500)spawnPart('flash',_wsO.x,_wsO.y,_wsO.z,0,0,0,_wsO.length()<500?2.2:4,-.5,.065,SPEED);if(--q.n<=0)WS.q.splice(i,1);}continue;}
    const k=q.k,g=CREW[k],s=WS.k[k],S=STN[k],pv=P.m.userData.gunPiv&&P.m.userData.gunPiv[k];if(!pv||g.dead||mt-q.t>18||k===cur&&!RUT.on||RUT.tk&&RUT.k===k){WS.q.splice(i,1);continue;}if(!wsCan(k)||krAway(k)||!s||s.y===undefined||S.rl>0||S.jam)continue;
    if(!q.a){for(let n=0;n<14&&!q.a;n++){const L=GLIM[k],y=wsBase(k)+(L[1]<3?rnd(-.8,.8)*L[1]:rnd(-Math.PI,Math.PI)),p=rnd(-.1,.3)+(k===7?.8:0),c=wsClamp(s,k,y,p),cp=Math.cos(c[1]);_wsD.set(-Math.sin(c[0])*cp,Math.sin(c[1]),-Math.cos(c[0])*cp);if(!wsClear(TV[k],_wsD)||k===0&&finLine(_wsD.x,_wsD.y,_wsD.z))continue;q.a=c;}if(!q.a){WS.q.splice(i,1);continue;}}
    s.sy=q.a[0];s.spi=q.a[1];s.syT=1.2;s.sp=1;const u=pv.userData;if(Math.abs(angD(u.yw,q.a[0]))>.09||Math.abs(u.pt-q.a[1])>.09)continue;if((q.w0=(q.w0||0)+dt)<.45)continue;   /* bidik, tarik nafas, baru picit */
    if((q.x-=dt)>0)continue;q.x=DE?.062:TUN.rf;pv.updateWorldMatrix(true,false);g.sd=-(g.sd||1);_wsO.set(g.sd*(u.mx||0),0,u.mz||-1);pv.localToWorld(_wsO);_wsD.set(0,0,-1).applyQuaternion(pv.getWorldQuaternion(_wsQ));_wsD.x+=rnd(-.004,.004);_wsD.y+=rnd(-.004,.004);if(!wsClear(_wsO,_wsD.normalize())){WS.q.splice(i,1);continue;}
    spawnBullet('a',_wsO,_wsD,650,.95,.6,g);spawnPart('flash',_wsO.x+_wsD.x*1.5,_wsO.y+_wsD.y*1.5,_wsO.z+_wsD.z*1.5,0,0,0,2.2,-.5,.065,SPEED);gnFire(k);S.ammo--;if(!DE)S.bl=(S.bl||0)+1;
    if(--q.n<=0){WS.q.splice(i,1);const cold=clamp(((typeof CU!=='undefined'&&CU.cold)||0),0,1);const own=q.k!==1||cur===1&&!RUT.on||RUT.tk&&RUT.k===1;   /* minyak pekat dalam sejuk: MG gondola yang terdedah lebih mudah tersekat, dan klac bola boleh beku bila mula-mula dipusing */
      if(!DE&&!own&&Math.random()<.15*cold)bbJam();else if(Math.random()<(.02+(DE&&!own?.18:.05)*cold)*kjJam(S)){S.jam=1;S.jamT=rnd(5,9);if(!(DE&&q.k===1&&gjStart()))radio(`${g.name}: ${pick(['Gun jammed! Clearing it!','Jam! Give me a second!','Stoppage on my gun!'])}`);}
      else if(q.say){const T=DE?{Willi:'Dorsal gun tested. All good.',Otto:'Ventral gun tested. Works.',Hans:'Left beam gun tested. She barks fine.',Heinz:'Right beam gun tested. That was loud.',Karl:'Nose gun tested. Ready.'}:{Hank:'Top guns tested. All good.',Jack:'Ball guns tested. Smooth as butter.',Zeke:'Left waist tested. She barks fine.',Eddie:'Right waist tested. That was loud.',Walt:'Tail guns tested. Ready.',Frank:'Chin turret tested. Ready.',Ray:'Cheek gun tested. Working.',Dan:'Radio gun tested. Works.'};if(T[g.name])radio(g.name+': '+T[g.name]);}}}}
/* badan penat: makin lama terbang makin kerap menukar kaki, meregang, memusing leher dan menggosok mata */
function wsBody(k,s,R,dt){s.gt=s.gt===undefined?rnd(20,90):s.gt-dt;if(s.gt>0)return;s.gt=rnd(38,84)*(1.35-.85*WS.fat);const A=krAct(k),c=crw(k),S=STN[k];if(!A||A.ge||rutNear()||R.mv||R.hold||c.hurt||c.dead||RUT.tk&&RUT.k===k||R.tk||S&&(S.rl>0||S.jam)||WS.q.some(q=>q.k===k&&!q.w))return;const T=R.cur,q=T&&T[2][Math.min(R.lk,T[2].length-1)],busy=!R.gun&&q&&q[2],st=A.st?A.st.po:'gun',L=['leher'];
  if(!busy){L.push('mata');if(st==='gun'||st==='sit'||st==='kneel')L.push('bahu');if(st==='gun')L.push('kaki','kaki');}const g=pickQ(L);A.ge={k:g,t:0,T:g==='mata'?rnd(1.8,2.8):g==='kaki'?rnd(4,8):g==='bahu'?rnd(2.6,3.6):rnd(2.4,3.4)};
  if(g==='bahu'&&(k===2||k===4||DE&&(k===1||k===3))&&WS.fat>.35&&WS.cd<=0&&NET.role!=='client'&&performance.now()>exBusy&&Math.random()<.3){const M=DE?{2:'Hans: My shoulders are turning to stone back here.',1:'Otto: My knees gave up an hour ago.',3:'Heinz: I keep seeing spots on the glass.'}:{2:'Zeke: My shoulders are turning to stone back here.',4:'Walt: My knees gave up an hour ago.'};if(M[k]&&lineOk(M[k])){WS.cd=160;radio(M[k]);}}}
/* kesan isyarat pada pose (o = sudut sendi), dipanggil dari krPose. Pulangkan anjakan sisi */
function wsPose(R,o){const g=R.ge;if(!g||g.t<=0)return 0;const e=kjS(0,.5,g.t)*(1-kjS(g.T-.5,g.T,g.t));if(g.k==='bahu'){const u=e*(.55+.45*Math.sin(g.t*2.4));o.ln-=.13*u;o.sz-=.10*u;}else if(g.k==='kaki'&&!(o.pr>.5)){const s=R.kf=R.kf||1;if(s>0){o.hr+=.20*e;o.kr-=.42*e;}else{o.hl+=.20*e;o.kl-=.42*e;}if(g.t>g.T-.06&&!g.x){g.x=1;R.kf=-s;}return .035*e*s;}return 0;}
function wsHead(R,o){const g=R.ge;if(!g||g.t<=0)return;const e=kjS(0,.5,g.t)*(1-kjS(g.T-.5,g.T,g.t));if(g.k==='leher'){o[0]+=.10*e*Math.sin(g.t*2.1+1);o[1]+=.32*e*Math.sin(g.t*2.1);}else if(g.k==='mata')o[0]-=.14*e;else if(g.k==='malu')o[0]-=.26*e;else if(g.k==='bahu')o[0]+=.12*e;}
const wsFist=R=>!!(R.ge&&(R.ge.k==='fist'||R.ge.k==='mata'));
/* gosok mata: tangan kiri ke depan mata, kelopak tertutup */
function wsRub(R,o){const g=R.ge,y=R.yaw||0,s=Math.sin(y),c=Math.cos(y),w=Math.sin(g.t*11)*.012,f=.125,x=-.020+w;o.set(R.eye.x+c*x-s*f,R.eye.y-.035+.008*Math.cos(g.t*11),R.eye.z-s*x-c*f);return 1;}
const wsLid=()=>{if(!RUT.on)return 0;const A=krAct(RUT.k),g=A&&A.ge;return g&&g.k==='mata'&&g.t>0?kjS(.10,.45,g.t)*(1-kjS(g.T-.45,g.T-.10,g.t))*.74:0;};
/* He 111: papan pijak di kiri dan kanan bukaan gondola. Otto keluar masuk di hujung belakang (z > -.45), jadi laluannya tidak terhalang */
function wsPlank(){if(!DE||WS.pk||!ACT[0])return;WS.pk=new THREE.Group();const w=new THREE.MeshLambertMaterial({color:0x5b4a34}),w2=new THREE.MeshLambertMaterial({color:0x4b3c2a}),m=new THREE.MeshLambertMaterial({color:0x4a5046}),A=(x,y,z,a,b,c,t)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(a,b,c),t);q.position.set(x,y,z);WS.pk.add(q);};
  for(const s of[-1,1]){A(s*.252,-.747,-.955,.072,.018,.90,w);A(s*.212,-.748,-.955,.006,.026,.90,m);A(s*.250,-.747,.055,.076,.018,1.12,w);A(s*.324,-.747,.055,.066,.018,1.12,w2);A(s*.209,-.750,.055,.006,.030,1.12,m);A(s*.360,-.750,.055,.006,.030,1.12,m);for(const z of[-1.36,-1.09,-.82,-.55,-.30,.0,.30,.58]){A(s*.262,-.764,z,z<-.5?.085:.17,.016,.030,m);for(const x of z<-.5?[.236,.268]:[.232,.268,.308,.340])A(s*x,-.7375,z,.008,.003,.008,m);}}
  ACT[0].W.add(WS.pk);}
function wsStep(dt){wsPlank();thStep(dt);dkStep(dt);saStep(dt);bolStep(dt);pjStep(dt);if(state!=='play'){if(WS.lv||WS.k.length)wsReset();return;}WS.fa-=dt*ff;WS.cd-=dt;WS.hot=rutNear()?1:WS.hot*Math.exp(-dt/110);const h=wsHostile();WS.lv+=clamp(Math.max(h?.75:0,WS.hot)-WS.lv,-dt*.05,dt*.12);WS.fat=clamp(rs/Math.max(routeL,1),0,1);{const a=WS.lv>=.4?1:0;if(a&&!WS.al)for(const q of WS.k)if(q&&!q.on)q.t=rnd(.5,7);WS.al=a;}   /* melepasi pantai: semua ke senapang, masing-masing pada masanya */
  if(!WS.tst&&bt.b&&rstate==='in'&&!rutNear()){WS.tst=.5;WS.tt=mt+(DE?rnd(6.5,8):rnd(9,11));}if(WS.tst===.5&&mt>WS.tt){if(rutNear()||!h)WS.tst=1;else wsTest();}
  for(let i=WS.wq.length-1;i>=0;i--){const q=WS.wq[i];if(mt<q.t)continue;WS.wq.splice(i,1);if(!q.ok||q.ok())radio(q.m);}
  for(const k0 in WSD){const k=+k0,g=CREW[k];if(!g||GOFF.has(k))continue;const s=WS.k[k]=WS.k[k]||{on:false,t:rnd(1,14)},R=hdBrain(k);if(!R)continue;const D=WSD[k];
    if(thL(k)<2||!wsCan(k)||dkWatch(k)&&mt%26>16){s.on=false;s.go=0;}else if(!s.go){s.go=1;s.t=rnd(.3,3);}else if(!s.on&&thNeed(k)&&(s.wt=(s.wt||0)+dt)<14){}else{s.t-=dt;if(s.on){if(s.t<0&&D<1){s.on=false;s.t=Math.max(12,rnd(45,85)*(1-D)/D);}}else if(s.t<0&&(D>=1||s.t<-9||R.cur&&(R.cur[0]===KRG[k][0]||!R.cur[1]))){s.on=true;s.t=rnd(50,100)*(.75+.5*g.sk.lead);}}
    if(R.gun&&!krAway(k)&&!(RUT.tk&&RUT.k===k)&&!(g.aimT>0))wsScan(k,g,s,dt);else s.y=undefined;
    wsBody(k,s,R,dt);}
  if(WS.q.length)wsFire(dt);}
