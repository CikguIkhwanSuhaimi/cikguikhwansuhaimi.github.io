/* ---------- BOOT CAMP: latihan sebenar di udara, bukan bacaan ----------
   Setiap langkah menunggu pemain BUAT perkara itu dengan betul dahulu; markah dikira daripada apa yang dia buat (tepat, masa, tempat bom jatuh). */
const TRW=DE?{g:'Willi',c:'Hans',b:'Karl',w:2,wn:'HANS',wt:'BEAM L',al:3}:{g:'Hank',c:'Zeke',b:'Frank',w:2,wn:'ZEKE',wt:'WST L',al:1};
const TRC=[
  {k:'gun',n:'GUNNERY',d:'Aim, fire in bursts, lead a moving target, clear a jam. Ends with live fighters.'},
  {k:'crew',n:'CREW AND GUNS',d:'Move between the crew, take over a gun, use the sight, hand it back.'},
  {k:'radio',n:'RADIO OPERATOR',d:'Tune in a station, copy Morse, send your own. Then one signal alone.'},
  {k:'nav',n:'NAVIGATOR',d:'Find yourself with two radio stations, draw a new heading. Then once alone.'},
  {k:'eng',n:'ENGINEER',d:'Cool a hot engine, save fuel from a leak, stop an engine, fight a fire. Then two at once.'},
  {k:'med',n:'FIRST AID',d:'Stop the bleeding, bandage, tie it off, get him breathing. Then one man alone.'},
  {k:'obs',n:'FORMATION OBSERVER',d:'Watch the ships around us, report who is in trouble, count chutes. Then once alone.'},
  {k:'bomb',n:'BOMBSIGHT',d:'Find the target, teach the sight, let the bombs go. Then one run alone.'}];
/* ---- sasaran tunda: kain merah putih ditarik kapal terbang, seperti sekolah penembak sebenar ---- */
function trSleeve(){if(TRN.sl)return TRN.sl;const g=new THREE.Group(),c=document.createElement('canvas');c.width=256;c.height=16;const x=c.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?'#e9e2d0':'#d8481f';x.fillRect(i*32,0,32,16);}
  const m=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.25,13,14,1,true).rotateX(Math.PI/2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide,emissive:0x3a1c10}));m.material.map.center.set(.5,.5);m.material.map.rotation=Math.PI/2;g.add(m);
  const tug=makeFighter('escort'),ln=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(6),3)),new THREE.LineBasicMaterial({color:0x2a2a26}));ln.frustumCulled=false;scene.add(g,tug,ln);
  return TRN.sl={g,tug,ln,a:0,w:0,cx:0,cy:40,cz:-200,rx:0,rz:0,hd:0,p:new THREE.Vector3(),q:new THREE.Vector3(),hit:0,on:true};}
function trSleeveOff(){const s=TRN.sl;if(!s)return;scene.remove(s.g,s.tug,s.ln);TRN.sl=null;}
/* sudut dari hidung (kiri positif), dongak, jarak; r>0 = terbang bujur merentas pandangan */
function trPlace(y,p,d,r){const s=trSleeve();s.tx=-Math.sin(y)*Math.cos(p)*d;s.ty=Math.sin(p)*d;s.tz=-Math.cos(y)*Math.cos(p)*d;s.r=r||0;s.ty0=y;if(s.cx===0&&s.cz===-200){s.cx=s.tx;s.cy=s.ty;s.cz=s.tz;}}
function trSleeveStep(dt){const s=TRN.sl;if(!s)return;const e=Math.min(1,dt*1.1);s.cx+=(s.tx-s.cx)*e;s.cy+=(s.ty-s.cy)*e;s.cz+=(s.tz-s.cz)*e;s.rx+=(s.r-s.rx)*e;const w=s.rx>5?36/s.rx:0;s.a+=w*dt;
  const c=Math.cos(s.ty0),n=Math.sin(s.ty0),at=(a,o)=>{const u=Math.sin(a)*s.rx,v=-Math.cos(a)*s.rx*.22;return o.set(s.cx+u*c+v*-n,s.cy,s.cz-u*n+v*-c);};
  at(s.a,s.p);if(s.rx>8){at(s.a+48/Math.max(20,s.rx),s.q);}else s.q.set(s.p.x,s.p.y+1.5,s.p.z-48);
  s.g.position.copy(s.p);s.g.lookAt(s.q);s.tug.position.copy(s.q);if(s.rx>8){at(s.a+60/Math.max(20,s.rx),_trV);s.tug.lookAt(_trV);}else s.tug.lookAt(_trV.set(s.q.x,s.q.y,s.q.z-20));
  const A=s.ln.geometry.attributes.position;A.setXYZ(0,s.p.x,s.p.y,s.p.z);A.setXYZ(1,s.q.x,s.q.y-.4,s.q.z);A.needsUpdate=true;
  _trD.subVectors(s.q,s.p).normalize();
  for(const b of bullets){if(b.team!=='p'||b.life<=0||b.trh)continue;for(let k=-2;k<=2;k++){_trV.copy(s.p).addScaledVector(_trD,k*2.9);if(segDist2(b.prev,b.pos,_trV)<7){b.trh=1;b.life=0;s.hit++;TRN.h++;spawnPart('spark',_trV.x,_trV.y,_trV.z,rnd(-4,4),rnd(-2,5),rnd(-4,4),3,2,.3,0);sfxClunk(.35);break;}}}}
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const _trV=new THREE.Vector3(),_trD=new THREE.Vector3(),_trE=new THREE.Euler(0,0,0,'YXZ');
/* berapa jauh garis bidik dari sasaran (radian) */
function trOff(){const s=TRN.sl;if(!s)return 9;camera.getWorldDirection(_trD);return _trD.angleTo(_trV.subVectors(s.p,camera.position));}
/* ---- langkah: t tajuk, x arahan, hi butang disorot, s mula, u kemas kini -> 0..1 (1 = siap) ---- */
const trBtn=(sel)=>()=>document.querySelector(sel);
function trnSteps(c){const G=TRW.g+': ',C=TRW.c+': ',B=TRW.b+': ',T=TRN;
  if(c==='gun')return[
    {t:'LOOK AROUND',x:'Drag the screen until the ring is on the striped target.',v:G+'See that striped sleeve? Put your ring on it.',s(){setTurret(0,false);trPlace(DE?Math.PI-.42:.85,.2,190);T.n=0;T.h=0;},
      u(dt){const k=T.n;T.w=trOff()<.045?(T.w||0)+dt:0;if(T.w>.7){T.w=0;T.n++;sfxClunk(.4);trPlace(DE?Math.PI+.42:-.7,.14,190);}return T.n>=2?1:(k+Math.min(1,T.w/.7))/2;}},
    {t:'OPEN FIRE',x:'Hold FIRE. Put 6 rounds into it.',hi:()=>$('fire'),v:G+'Good. Now give it a burst.',s(){T.h=0;},u(){return T.h/6;}},
    {t:'SHORT BURSTS',x:'The ring around FIRE fills as the gun gets hot. Fire 3 short bursts, let go after about a second.',hi:()=>$('fire'),v:G+'Short bursts. Long ones cook the barrel and it jams.',s(){T.n=0;T.f0=stats.shots;T.fr=false;T.no='';},
      u(){if(firing&&!T.fr){T.fr=true;T.f0=stats.shots;}else if(!firing&&T.fr){T.fr=false;const n=stats.shots-T.f0;if(n<4)T.no='Too short. Hold it a little longer.';else if(n>30||over)T.no='Too long. Let go sooner.';else{T.n++;T.no='';sfxClunk(.4);}}return T.n/3;}},
    {t:'LEAD THE TARGET',x:'It flies across you now. Aim one length AHEAD of it so it flies into your rounds. 6 hits.',v:G+'It is moving now. Shoot where it is going, not where it is.',s(){T.h=0;T.f0=stats.shots;trPlace(DE?Math.PI:0,.17,175,DE?80:120);},u(){return T.h/6;}},
    {t:'CLEAR A JAM',x:'Your gun is jammed. Tap CLEAR JAM until it runs again.',hi:()=>$('clr'),v:G+'Jam! Do not stare at it. Clear it!',s(){setTurret(0,false);STN[0].jam=3;STN[0].rl=0;sndJam();},u(){return 1-STN[0].jam/3;}},
    DE?{t:'CHANGE THE DRUM',x:'75 rounds and it is empty. Tap RELOAD and wait for the click.',hi:()=>$('rld'),v:G+'Drum is empty. Change it before they come back.',s(){STN[0].ammo=6;STN[0].rl=0;},u(){const S=STN[0];return S.rl>0?.2+.7*gnU(S):S.ammo>=DRUM?1:0;}}:
      {t:'CHANGE STATION',x:'Tap BALL on the bar below to move to the ball turret.',hi:trBtn('#turrets button[data-i="1"]'),v:G+'Fighters do not wait for one gun. Move to another turret.',s(){},u(){return cur===1&&!walk?1:0;}},
    {t:'LIVE FIGHTER',x:'He comes from behind. '+(DE?'':'Turn to the tail. ')+'The radar shows him. Hit him '+(DE?3:5)+' times or shoot him down.',v:G+'Here comes the real thing. Wait until he is close.',ex:1,s(){if(cur!==0)setTurret(0,false);trSleeveOff();heat=0;over=false;T.fn=0;T.ht=stats.hits;T.kl=stats.kills;T.f=null;T.fw=1;},
      u(dt){const nd=DE?3:5;if(!T.f){T.fw-=dt;if(T.fw<=0){T.fn++;const l=fighters.length;spawnFighter('rear');T.f=fighters[l]||fighters[fighters.length-1];if(T.f){T.f.sk=.15;T.f.tgt=P;T.f.m.position.multiplyScalar(.55);}T.ft=0;T.no=T.fn>1?'He got away. Another one is coming.':'';}}
        else{T.ft+=dt;if(!fighters.includes(T.f)||T.f.state!=='fly'||T.ft>70||T.ft>18&&T.f.m.position.length()>2600){T.f=null;T.fw=2;}}
        const k=stats.kills>T.kl?1:(stats.hits-T.ht)/nd;if(k>=1)T.sc=T.fn<=1?3:T.fn===2?2:1;return k;}}];
  if(c==='crew')return[
    {t:'THE CREW',x:'Tap CREW at the top.',hi:()=>$('crewbtn'),v:C+'You are not stuck behind one gun. Come and see the rest of us.',s(){setTurret(0,false);},u(){return RUT.on?1:0;}},
    {t:'PICK A MAN',x:'Tap '+TRW.wn+' on the crew bar. You now see through his eyes, and he keeps working.',hi:()=>{const i=RUTA.findIndex(a=>a.k===2);return $('rutbar').querySelector('[data-r="'+i+'"]');},v:C+'This is me. Left side of the ship.',s(){trPlace(Math.PI/2,.05,170);},u(){return RUT.on&&RUT.k===2?1:0;}},
    {t:'TAKE GUN',x:'Tap TAKE GUN. He steps up and the gun is yours.',hi:()=>$('hftake'),v:C+'Go on, take it. I will step back.',s(){},u(){return RUT.on&&RUT.k===2&&RUT.tk?(HPF.rdy?1:.5):0;}},
    {t:'FIRE FROM THE HIP',x:'Hold FIRE. The gun follows your eyes, but it scatters. 12 rounds anywhere.',hi:()=>$('fire'),v:C+'Quick, but not very accurate.',s(){T.f0=stats.shots;},u(){return(stats.shots-T.f0)/12;}},
    {t:'USE THE SIGHT',x:'Tap AIM to put your eye behind the sight.',hi:()=>$('hfaim'),v:C+'Now get your eye behind the sight.',s(){},u(){return !RUT.on&&cur===2&&HPF.ads?1:0;}},
    {t:'HIT THE SLEEVE',x:'Through the sight: put 5 rounds into the striped target.',v:C+'Steady. Let it come to you.',s(){T.h=0;T.f0=stats.shots;trPlace(Math.PI/2,.05,170);},u(){return T.h/5;}},
    {t:'GIVE IT BACK',x:'Tap RELEASE GUN. He takes over and shoots for himself.',hi:()=>$('hfrel'),v:C+'Thanks. I have her from here.',s(){},u(){return RUT.on&&!RUT.tk?1:0;}},
    {t:'LOOK OUTSIDE',x:'Tap COCKPIT, then EXTERIOR.',hi:()=>T.n&1?$('extbtn'):$('tlview'),v:C+'Have a look around. We will keep watch.',s(){T.n=0;},u(){if(!RUT.on&&ckView)T.n|=1;if(ext&&T.n&1)T.n|=2;return T.n===3?1:T.n?.5:0;}},
    {t:'BACK TO THE GUN',x:'Tap GUNNER. That is where you fight.',hi:()=>$('sgun'),v:C+'That is all. You know the ship now.',ex:1,s(){T.sc=3;},u(){return !RUT.on&&!ext&&!ckView&&!walk?1:0;}}];
  if(c==='nav'){const N=NVN+': ',bk=()=>{if(!NV.on)trnGo(0);},put=()=>{NV.off=(Math.random()<.5?-1:1)*rnd(6,11);NV.oe=0;NV.sf=Math.max(0,rs-60);};return[
    {t:'LOST',x:'You are '+NVN+' now. The wind has pushed us off our line. Tap CHART.',hi:()=>$('nvbtn'),v:N+'I do not know exactly where we are. Nobody does. Let us find out.',s(){if(RUT.k!==NVK||!RUT.on)rutStart(RUTA.findIndex(a=>a.k===NVK));put();NV.strict=true;},u(){return NV.on?1:0;}},
    {t:'FIRST STATION',x:'Drag the compass strip. The tone and the bar fade when the red line points at us. Then tap MARK.',hi:()=>NV.tn<.2?$('nvgo'):$('nvdial'),v:N+'Turn the loop until the tone dies. That is the direction of the station.',s(){},u(){bk();return NV.st>=2?1:.9*(1-NV.tn);}},
    {t:'SECOND STATION',x:'Same again. We are somewhere on the first line, the second one shows where.',hi:()=>NV.tn<.2?$('nvgo'):$('nvdial'),v:N+'One line is not enough. Take another one.',s(){},u(){bk();return NV.st>=3?1:.9*(1-NV.tn);}},
    {t:'NEW HEADING',x:'The lines cross where we are. Put your finger on the ring, the arrow follows. Then GIVE TO PILOT.',hi:()=>$('nvgo'),v:N+'There we are. Now point her at the target.',s(){T.q=0;},u(){if(NV.st>=4&&NV.on){T.q=1;T.no='The ring shows where we really were. Tap DONE.';return .95;}if(T.q)return 1;bk();return clamp(1-Math.abs(angD(NV.h,Math.atan2(NV.wp.x-NV.F.x,NV.wp.y-NV.F.y))),0,.9);}},
    {t:'ON YOUR OWN',x:'We drifted again. Find us and give a heading, no help.',hi:()=>NV.on?null:$('nvbtn'),v:N+'Your turn. I will check your numbers afterwards.',ex:1,s(){nvOff();put();NV.strict=false;T.n=NV.dn;},u(){if(NV.dn>T.n){if(NV.on)return .95;const k=NV.er*KMU,h=NV.eh*57.3;T.sc=k<8&&h<8?3:k<20&&h<14?2:k<45&&h<25?1:0;T.txt=(k<3?'Perfect fix':'Fix '+nvKm(NV.er)+' out')+', heading '+Math.round(h)+'° out';return 1;}return NV.on?(NV.st-1)/3.2:0;}}];}
  if(c==='eng'){const E=EGR+': ',a=EGI[EGI.length-1],b=EGI[0],nA=DE?'the right engine':'engine 4',nB=DE?'the left engine':'engine 1',bk=()=>{if(!JU.on&&T.i>0)trnGo(0);},ok=()=>{for(const i of EGI){P.e[i]=100;P.fire[i]=P.spread[i]=false;JU.h[i]=.38;JU.ol[i]=1;}for(const k of['lk','fl','ft','sv','wm','bn','dry'])JU[k].fill(0);JU.pw.fill(1);P.leak=[false,false];JU.tk=[.7,.7];JU.xa=JU.xf=0;fuel=JU.fc=.7;recomputeHp(P);};return[
    {t:'THE ENGINES',x:'You are '+EGN+' now. Tap ENGINES.',hi:()=>$('egbtn'),v:E+'These engines get us home. Come and look after them.',s(){if(!T.back)ok();T.back=0;if(RUT.k!==EGK||!RUT.on)rutStart(RUTA.findIndex(q=>q.k===EGK));},u(){return JU.on?1:0;}},
    {t:'TOO HOT',x:'The needle of '+nA+' is going into the red. Tap that gauge, then COOLING.',hi:()=>JU.sel===a?$('egf'):$('egd').lastChild,v:E+'She is running hot. Give her some air.',s(){ok();JU.h[a]=.86;P.e[a]=48;JU.ol[a]=.8;},u(){bk();return JU.fl[a]&&JU.h[a]<.70?1:JU.fl[a]?.5+.4*clamp((.86-JU.h[a])/.16,0,1):JU.sel===a?.2:0;}},
    {t:'LEAKING TANK',x:'The left tank is leaking. Tap TO RIGHT to move the fuel. '+EGN+' has to walk to the valves.',hi:()=>JU.xa>0?null:$('egr'),v:E+'We are losing fuel on the left. Get it over to the other side.',s(){ok();JU.tk=[.25,.6];fuel=JU.fc=.425;P.leak[0]=true;T.w=0;},u(dt){bk();if(JU.xa>0){T.w+=dt;const m=Math.min(.02*dt,JU.tk[0]);JU.tk[0]-=m;JU.tk[1]+=m;T.no='Good. The fuel is going across.';}return JU.xa>0?Math.min(1,.4+T.w/5):0;}},
    {t:'NO OIL',x:cap1(nB)+' is almost out of oil. SHUT IT DOWN before the oil is gone, or the propeller will never stop.',hi:()=>JU.sel===b?$('egs'):$('egd').firstChild,v:E+'She is losing her oil. Stop her while we still can.',s(){ok();JU.ol[b]=.34;JU.lk[b]=.011;JU.h[b]=.6;P.e[b]=70;},u(){bk();if(JU.ft[b]&&JU.wm[b]){T.no='Too late, the propeller is loose. Once more.';if((T.zz=(T.zz||0)+1)>80){T.zz=0;T.no='';JU.ft[b]=JU.wm[b]=0;P.e[b]=70;JU.ol[b]=.34;}return .2;}return JU.ft[b]?1:0;}},
    {t:'FIRE',x:cap1(nA)+' is on fire. SHUT IT DOWN first to cut the fuel, then FIRE BOTTLE.',hi:()=>JU.sel!==a?$('egd').lastChild:P.e[a]>0?$('egs'):$('ege'),v:E+'Fire! Cut her fuel first, then the bottle.',s(){ok();P.fire[a]=true;P.fireT[a]=99;JU.bc[a]=0;},u(){bk();P.fireT[a]=99;P.spread[a]=false;if(JU.bc[a]>0&&P.fire[a]){JU.bc[a]=0;T.no='It did not hold. Use it again.';}return !P.fire[a]?1:P.e[a]<=0?.5:0;}},
    {t:'ON YOUR OWN',x:'One engine burns, the other side leaks. You decide what comes first.',v:E+'I will not say a word. Save her.',ex:1,s(){ok();T.t0=T.tm;JU.tk=[.6,.3];fuel=JU.fc=.45;P.leak[1]=true;P.fire[b]=true;P.fireT[b]=26;JU.bc[b]=0;T.hu=0;T.bn=0;},
      u(dt){bk();if(P.spread[b]){P.spread[b]=false;P.fire[b]=true;P.fireT[b]=20;JU.bc[b]=0;T.bn++;T.no='The fire is still burning.';}const f=!P.fire[b],l=JU.xa<0;if(f&&l){const q=T.tm-T.t0;T.sc=T.bn?1:q<16?3:q<30?2:1;T.txt='Both solved in '+Math.round(q)+' seconds'+(T.bn?', the fire flared up '+(T.bn===1?'once':T.bn+' times'):'');return 1;}return(f?.5:0)+(l?.4:0);}}];}
  if(c==='med'){const V=2,W=HDW[V][0],N=(HDSP[W])+': ',Vn=CREW[V].name,Wn=CREW[W].name,hurt=(h)=>{const g=CREW[V];g.hurt=h;g.dead=false;g.bd=0;g.bl=1;g.bq=undefined;g.wt=0;HELP=null;MD.last=null;T.md='w';},bk=()=>{if(!MD.on&&!MD.last&&T.i>0&&T.md)trnGo(T.i>3?T.i:0);};return[
    {t:'MAN DOWN',x:Vn+' is hit and '+Wn+' is closest. Go with him, then tap HELP HIM.',hi:()=>$('mdbtn'),v:N+'He is hit! Come on, he needs hands, not words.',s(){hurt(1);if(RUT.k!==W||!RUT.on)rutStart(RUTA.findIndex(q=>q.k===W));},u(){return MD.on?1:HELP&&HELP.go?.5:.2;}},
    {t:'PRESS',x:'Hold your finger on the wound until the ring is full. Stay on it when the ship moves.',hi:()=>$('mdc'),v:N+'Press hard. Do not let go.',s(){},u(){bk();return MD.ph>=1?1:.95*(1-(MD.f===undefined?1:MD.f));}},
    {t:'WRAP',x:'Circle around his arm four times. Calm and even.',hi:()=>$('mdc'),v:N+'Around and around. Keep it flat.',s(){},u(){bk();return MD.ph>=2?1:.95*Math.min(1,(MD.tu||0)/4);}},
    {t:'TIE IT',x:'Drag right and let go in the green.',hi:()=>$('mdc'),v:N+'Tight, but not too tight.',s(){},u(){if(MD.last)return 1;bk();return MD.pu*.6;}},
    {t:'NO AIR',x:Vn+' passed out, his hose is off. Tap HELP HIM, plug the hose in and turn the valve twice.',hi:()=>MD.on?$('mdc'):$('mdbtn'),v:N+'His hose is off! He has a minute, maybe less.',s(){const g=CREW[V];g.hurt=0;HELP=null;MD.last=null;T.md='o';hdStart(V);},u(){if(MD.last)return 1;if(!HELP)hdStart(V);return MD.on?.3+.3*(MD.ph||0)+.15*Math.min(2,MD.tu||0):.1;}},
    {t:'ON YOUR OWN',x:'He is hit badly this time. All of it, no help.',hi:()=>MD.on?null:$('mdbtn'),v:N+'Bad one. You do it.',ex:1,s(){hurt(1);T.t0=T.tm;},u(){if(MD.last){const q=MD.last.q,s=MD.last.t;T.sc=q>.82&&s<22?3:q>.6?2:1;T.txt='Bandage '+Math.round(q*100)+'%, done in '+Math.round(s)+' seconds';return 1;}return MD.on?.2+.25*(MD.ph||0):.1;}}];}
  if(c==='obs'){const O=OBR+': ',nm=()=>wingmen[T.wi].name,cl=()=>{for(const w of wingmen)if(w.ok){w.e.fill(100);w.fire.fill(false);w.fd=0;w.left=0;}},pick1=()=>{const L=wingmen.map((w,i)=>i).filter(i=>wingmen[i].ok&&i!==T.wi);T.wi=L.length?L[Math.random()*L.length|0]:wingmen.findIndex(w=>w.ok);},bk=()=>{if(!OV.on&&T.i>0&&!T.q)trnGo(0);},
      hurtE=()=>{const w=wingmen[T.wi];if(!w.ok)return;if(T.kd==='eng'){w.e[0]=0;if(DE)w.e[1]=0;}else if(T.kd==='fire'){w.fire[0]=true;w.fireT[0]=99;w.spread[0]=false;}else if(T.kd==='lag'){w.fd=Math.min(130,(w.fd||0)+0);}};T.hurtE=()=>{if(T.wi>=0&&T.kd!=='down')hurtE();};
    const ps=DE?[[-34,-13,74],[30,-17,66],[-12,-24,112],[16,-15,128]]:[[-26,2,74],[24,8,62],[-9,11,124],[13,4,142]];const set=k=>{cl();OV.rp=new Set();pick1();T.kd=k;T.nk=OV.nOk;T.nb=OV.nBad;OV.last=null;if(k==='down'){const w=wingmen[T.wi];loseWingman(w,'ekor');OV.dn.set(w,mt);OV.dk.set(w,OBK);const q=NY.ch[NY.ch.length-1];T.ch=q?q.ch:0;}hurtE();};const good=()=>OV.nOk>T.nk;
    return[
    {t:'YOUR POST',x:'You are '+OBL+' now. Tap REPORT.',hi:()=>$('obbtn'),v:O+'Nobody sees the group like I do. Sit down and look.',s(){wingmen.forEach((w,i)=>{if(w.ok){w.base.set(ps[i%4][0],ps[i%4][1],ps[i%4][2]);w.mv=null;}});if(RUT.k!==OBK||!RUT.on)rutStart(RUTA.findIndex(q=>q.k===OBK));},u(){return OV.on?1:0;}},
    {t:'WHO IS HIT?',x:'One propeller has stopped on one of the ships. Drag to look, pick his name, tap ENGINE OUT, then SEND.',v:O+'One of them has a dead engine. Which one?',s(){set('eng');},u(){bk();T.no=OV.nBad>T.nb&&!good()?'Not that one. It is '+nm()+'.':'';return good()?1:OV.wh?.5:.1;}},
    {t:'FIRE',x:'Another ship is burning. Find him and report it.',v:O+'Smoke! Somebody is burning.',s(){set('fire');},u(){bk();T.no=OV.nBad>T.nb&&!good()?'Look for the smoke. It is '+nm()+'.':'';return good()?1:OV.wh?.5:.1;}},
    {t:'COUNT THE CHUTES',x:'He is going down. Count the white chutes, then GOING DOWN, set the number and SEND.',v:O+'He is going down. Count them. Every one of them counts.',s(){set('down');},u(){bk();T.no=OV.nBad>T.nb&&!good()?'It was '+nm()+'.':'';if(good()){T.no=OV.last&&OV.last.e?'There were '+T.ch+'.':'';return 1;}return OV.wh?.5:.1;}},
    {t:'ON YOUR OWN',x:'One more ship is in trouble. Report him.',v:O+'Last one. I am watching you.',ex:1,s(){set(Math.random()<.5?'eng':'fire');T.t0=T.tm;},u(){bk();if(good()){const q=T.tm-T.t0,b=OV.nBad-T.nb;T.sc=!b&&q<22?3:b<=1&&q<45?2:1;T.txt=(b?b+(b===1?' wrong report, ':' wrong reports, '):'Right the first time, ')+Math.round(q)+' seconds';return 1;}return OV.wh?.5:.1;}}];}
  if(c==='radio'){const R=RGN+': ',bk=()=>{if(!RG.on){trnGo(0);T.back=1;}},job=k=>{if(!RG.j)rgNew(k);};return[
    {t:'THE RADIO',x:'You are '+RGN+' now. Tap RADIO SET.',hi:()=>$('rgbtn'),v:R+'Welcome to my office. Sit down at the set.',s(){if(RUT.k!==RGK||!RUT.on)rutStart(RUTA.findIndex(a=>a.k===RGK));if(!T.back)RG.j=null;T.back=0;},u(){return RG.on?1:0;}},
    {t:'TUNE IN',x:'Drag the dial until the amber line is on the number. The whistle drops as you get close. Then let go.',hi:()=>$('rgdial'),v:R+'Find the station. When the whistle goes low, you are on it.',s(){job('warn');},u(){bk();return RG.st===2?1:RG.st===1?.9*RG.lk/.9:0;}},
    {t:'COPY THE CODE',x:'Watch the lamp: short is a dot, long is a dash. Tap the letter with the same pattern. 3 letters.',v:R+'Listen to the rhythm. Short, long. Match it.',s(){T.n=RG.dn||0;},u(){bk();return(RG.dn||0)>T.n?1:RG.st===2?RG.pos/3:RG.st===4?.95:0;}},
    {t:'SEND A MESSAGE',x:'Tune in again. Then use the key: short tap for a dot, hold for a dash, exactly as shown.',v:R+'Now you talk to them. Short tap, long press.',s(){T.n=RG.dn||0;job('fix');},u(){bk();return(RG.dn||0)>T.n?1:RG.st===3?.3+.65*RG.pos/3:.25*Math.min(1,RG.lk);}},
    {t:'ON YOUR OWN',x:'One signal, no help. Tune in and take it down.',v:R+'You have the set. I will get some coffee.',ex:1,s(){T.n=RG.dn||0;T.t0=T.tm;job('wx');},u(){bk();if((RG.dn||0)>T.n){const b=RG.last?RG.last.bad:3,q=T.tm-T.t0;T.sc=b===0&&q<40?3:b<=1?2:1;T.txt=b===0?'Clean copy in '+Math.round(q)+' seconds':b+(b===1?' letter':' letters')+' misread';return 1;}return RG.st===2?.3+.6*RG.pos/3:.3*Math.min(1,RG.lk);}}];}
  const back=()=>{if(!BS.on&&!BS.wait&&!bombDropped)trnGo(0);},mid=()=>Math.hypot(BS.A.x-tgtG.position.x,BS.A.z-tgtG.position.z),rate=()=>Math.hypot(BS.R.x-BS.vx,BS.R.z-SPEED),
    see={t:'WATCH THEM FALL',x:'Follow your bombs down.',s(){T.w=0;},u(dt){if(!bombs.some(b=>b.own&&!b.junk))T.w+=dt;return Math.min(1,T.w/(BC.on?6:3));}};
  return T.run<1?[
    {t:'TAKE THE SIGHT',x:'We are on the bomb run. Tap BOMBSIGHT.',hi:()=>$('bsbtn'),v:B+'Come up front. I will show you the sight.',s(){},u(){return BS.on?1:0;}},
    {t:'1 · FIND THE TARGET',x:'Drag the ground until the buildings sit under the cross.',v:B+'Find the target and put the cross on it.',s(){T.w=0;},u(dt){back();if(!BS.on)return 0;T.w=mid()<110?(T.w||0)+dt:0;return Math.min(1,T.w/.6);}},
    {t:'2 · STOP THE DRIFT',x:'It slides away. Pull it back a little, again and again. Each pull teaches the sight.',v:B+'See it slide away? Bring it back. The sight learns every time you do it.',s(){T.w=0;T.r0=Math.max(6,rate());},u(dt){back();if(!BS.on)return 0;const r=rate(),d=mid();T.w=r<3.2&&d<80?(T.w||0)+dt:Math.max(0,(T.w||0)-dt);T.no=d>170?'Too far. Put the cross back on the buildings.':r<4?'Nearly still. Keep it there.':'';return Math.min(1,.6*clamp(1-(r-3)/T.r0,0,1)+.4*Math.min(1,T.w/1.2));}},
    {t:'3 · HANDS OFF',x:'White meets amber and the bombs go by themselves. Do not touch DROP NOW. Small corrections only.',hi:trBtn('#bspan .bsc'),v:B+'Now wait. When the two pointers meet, they go by themselves.',s(){},u(){back();return bombDropped?1:clamp(1-(BS.left||0)/12,0,.95);}},see]
   :[{t:'YOUR RUN',x:'No help this time. Tap BOMBSIGHT and take us in.',hi:()=>$('bsbtn'),v:B+'Your turn. I will not say a word.',s(){},u(){return BS.on?1:0;}},
    {t:'YOUR RUN',x:'Find it. Stop the drift. Let them go.',ex:1,s(){},u(){back();return bombDropped?1:0;}},see];}
/* ---- mula, langkah, tamat ---- */
function trnStart(c){TRN.c=c;TRN.run=0;TRN.acc=0;TRN.res=null;TRN.tm=0;TRN.sc=0;TRN.rt=0;trnFly();}
function trnFly(){const c=TRN.c;TRN.on=true;TRN.no='';TRN.say=false;trSleeveOff();nvOff();juOff();mdOff();obOff();NV.strict=false;TRN.wi=-1;TRN.kd='';if(BC.on)bcStop();if(BS.on||BS.wait)bsOut();if(RUT.on)rutEnd(undefined,false,true);applyTheatre(DE?'bob':'eur');if(!realCamp)realCamp=camp;camp=newCamp();camp.th=DE?'bob':'eur';camp.date=DE?Date.UTC(1940,7,20):Date.UTC(1944,5,20);camp.m=3;camp.up={hang:0,hosp:0,arm:1,tank:1};ensureCamp();
  endless=true;endLeg=0;endBombSum=0;document.body.classList.remove('menu');$('screen').classList.remove('menu');const t=Math.max(0,TGT.findIndex(q=>tgtType(q.n)==='factory'));
  launch({t,wx:'clear'},1,1);if(state==='takeoff')beginForm(true);$('fade').style.opacity=0;
  afs=[];flz=[];mis.rcl=0;mis.fr=[];mis.obs=0;mis.radar=0;mis.sec=0;mis.slot=mis.pos='lead';FLK.tr.length=0;FLK.sh.length=0;FLK.tgH=0;rstate='in';climbV=0;AL=5500;queue=[];windX=TRN.run?6:3.5;mis.t=t;
  TRN.rs=rs=sT*.55;document.body.classList.add('trn');SET.bcam==='off'||(TRN.bc=1);setTurret(0,false);
  if(c==='bomb'){rs=TRN.rs=sT-6;beginBomb();trnHold(16);if(tgtG&&tgtG.userData.smk){tgtG.userData.smk.forEach(m=>tgtG.remove(m));tgtG.userData.smk=null;}}
  TRN.S=trnSteps(c);trnGo(0);}
function trnHold(s){bombT-=s;tgtG.position.z-=SPEED*s;}
function trnGo(i){TRN.i=i;TRN.t=0;TRN.ok=0;TRN.no='';TRN.p=0;const S=TRN.S[i];S.s();if(S.v&&TRN.ps!==TRN.c+TRN.run+i){TRN.ps=TRN.c+TRN.run+i;TRN.say=true;radio._m&&radio._m.delete(S.v);radio(S.v);TRN.say=false;}trnUi();}
function trnUi(){const S=TRN.S[TRN.i],s=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v;};const Q=STN[cur],gun=TRN.c!=='bomb'&&(!RUT.on||RUT.tk)&&!ext&&!ckView&&Q,nd=!gun||TRN.ok?null:Q.jam>0?['clr','Jammed. Tap CLEAR JAM until it runs.']:DE&&Q.ammo<=0&&!(Q.rl>0)?['rld','The drum is empty. Tap RELOAD.']:Q.rl>0?['','Reloading. Wait for the click.']:over?['','Too hot. Let it cool.']:null;s('trt',TRN.ok?(TRN.c==='bomb'&&BS.res&&BS.res.p<60&&TRN.i===TRN.S.length-1?'MISSED':'GOOD'):S.t);s('trx',TRN.ok?'':gpTx(nd?nd[1]:TRN.no||S.x));s('trn1',(TRN.i+1)+' / '+TRN.S.length);$('trb').firstChild.style.width=(100*(TRN.ok?1:TRN.p)).toFixed(0)+'%';$('trn').classList.toggle('ok',!!TRN.ok);
  const h=nd?(nd[0]?$(nd[0]):null):!TRN.ok&&S.hi?S.hi():null;if(TRN.hE!==h){if(TRN.hE)TRN.hE.classList.remove('trhi');if(h)h.classList.add('trhi');TRN.hE=h;}}
function trnStep(dt){if(!TRN.on)return;if(state!=='play'){if(state==='menu'||state==='end')trnOff();return;}
  /* latihan: kapal tidak rosak, bahan api penuh, laluan ditahan, tiada kejadian rawak */
  for(const T of[P,...wingmen]){T.hull=T.tail=T.wl=T.wr=100;if(T.isPlayer?TRN.c==='eng':TRN.c==='obs')continue;if(T.e)for(let q=0;q<T.e.length;q++)T.e[q]=100;if(Array.isArray(T.fire))T.fire.fill(0);if(Array.isArray(T.leak))T.leak.fill(0);}if(TRN.c!=='eng')fuel=1;hyp=0;o2T=50;escOn=true;queue.length=0;hurtY=0;flakRate=0;if(rstate==='in')rs=TRN.rs;for(const g of CREW)if(!g.off&&TRN.c!=='med'){g.hurt=0;g.dead=false;g.ox=0;}
  TRN.t+=dt;TRN.tm+=dt;trSleeveStep(dt);const S=TRN.S[TRN.i];if(!S)return;
  if(TRN.c==='bomb'&&TRN.i===0&&!BS.on&&!bombDropped)trnHold(dt);   /* kapal menunggu sehingga pemain mengambil teropong */
  if(TRN.ok){TRN.ok-=dt;if(TRN.ok<=0){TRN.ok=0;if(TRN.i+1<TRN.S.length)trnGo(TRN.i+1);else trnNext();return;}trnUi();return;}
  if(TRN.c==='bomb'&&bombDropped&&TRN.i<TRN.S.length-1){TRN.er=TRN.run<1&&TRN.i<3?TRN.i:-1;TRN.S[TRN.i].ex=0;trnGo(TRN.S.length-1);return;}
  const j=TRN.i,p=S.u(dt);if(TRN.i!==j)return;TRN.p=clamp(p||0,0,1);if(p>=1){TRN.ok=.85;sfxClunk(.5);}trnUi();}
function trnNext(){if(TRN.c==='bomb'){const r=BS.res,p=r?r.p:0;
    if(TRN.run<1){TRN.rt++;const good=TRN.er===-1&&p>=60;TRN.no='';if(!good&&TRN.rt<3){trnFade(()=>{trnFly();TRN.S[0].x=TRN.er>=0?'They went before the sight was ready. Once more: tap BOMBSIGHT.':'Not close enough. Once more: tap BOMBSIGHT.';trnUi();});return;}
      trnFade(()=>{TRN.run=1;trnFly();});return;}
    TRN.sc=p>=85?3:p>=60?2:p>=30?1:0;TRN.txt=BS.txt?'Your bombs: '+BS.txt.toLowerCase().replace(/ m\b/,' m'):'';}
  else if(TRN.c==='gun'){const a=stats.shots?Math.round(100*(stats.hits+(TRN.sh||0))/stats.shots):0;TRN.txt=TRN.fn>1?'Shot down or hit on pass '+TRN.fn:'Hit him on the first pass';}
  else if(TRN.c==='crew')TRN.txt='Finished in '+Math.round(TRN.tm)+' seconds';
  trnEnd();}
function trnFade(f){$('fade').style.opacity=1;TRN.ok=1e9;setTimeout(()=>{if(TRN.on){TRN.ok=0;f();}},650);}
function trnOff(){TRN.on=false;trSleeveOff();if(TRN.hE)TRN.hE.classList.remove('trhi');TRN.hE=null;TRN.ps=-1;document.body.classList.remove('trn');}
/* balik ke menu dengan keputusan */
function trnEnd(quit){const c=TRN.c,r=trnRec();if(!quit&&TRN.sc>0&&(r[c]||0)<TRN.sc){r[c]=TRN.sc;try{localStorage.setItem(TRNK,JSON.stringify(r));}catch(e){}}
  const res=quit?null:{c,s:TRN.sc,x:TRN.txt};if(BS.on||BS.wait)bsOut();if(BC.on)bcStop();rgOff();RG.j=null;nvOff();juOff();mdOff();obOff();NV.strict=false;if(TRN.c==='med'){HELP=null;for(const g of CREW)if(!g.off){g.hurt=0;g.dead=false;g.ox=0;g.bd=0;}}if(RUT.on)rutEnd(undefined,false,true);firing=false;trnOff();radioEl.innerHTML='';$('callout').classList.remove('on');fighters.slice().forEach(removeFighter);
  $('clr').style.display='none';castHome();$('fade').style.opacity=0;$('frost').style.opacity=0;menuBoot();setMenuLook(true,false);showBoot(res);}
const trStars=n=>'<span class="trs">'+[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')+'</span>';
function showBoot(res){const r=trnRec(),nx=res&&res.s>0?TRC[TRC.findIndex(q=>q.k===res.c)+1]:null;
  $('card').innerHTML=`<div class="mtitle" style="font-size:26px">BOOT CAMP</div>${res?`<div class="trr"><b>${res.s?TRC.find(q=>q.k===res.c).n+' PASSED':'NOT THIS TIME'}</b>${trStars(res.s)}<small>${res.x||''}${res.s?'':'. Try it once more.'}</small></div>`:'<p style="font-size:13.5px;line-height:1.45;margin:4px 0 10px">Practice in the air. Nothing can shoot you down here, and nothing counts toward your tour.</p>'}
  ${TRC.map(q=>`<button class="trc${(res?(res.s?nx&&nx.k===q.k:res.c===q.k):!r[q.k]&&TRC.find(z=>!r[z.k])===q)?' pri':''}" data-c="${q.k}"><span><b>${q.n}</b><small>${q.d}</small></span>${trStars(r[q.k]||0)}</button>`).join('')}
  <button id="trh" class="ghost">READ THE MANUAL</button><button id="bk" class="ghost">BACK</button>`;
  document.querySelectorAll('#card .trc').forEach(b=>b.addEventListener('click',()=>{initAudio();trnStart(b.dataset.c);}));$('trh').addEventListener('click',showHow);$('bk').addEventListener('click',showMenu);}
