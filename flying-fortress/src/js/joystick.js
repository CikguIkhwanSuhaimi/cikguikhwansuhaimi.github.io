/* ---------- JOYSTICK (Gamepad API) ----------
   Semua stesen dan semua menu boleh dikawal tanpa sentuh skrin. Butang menekan butang skrin yang sama, jadi tiada logik kedua untuk dijaga.
   Gegaran dicampur di sini: goncangan badan kapal sebenar (shake), tembakan, kena, nada Morse. */
const GP={on:false,idx:-1,id:'',std:true,ps:false,blk:false,b:{},pv:{},rest:null,hat:-1,foc:null,rt:0,rp:0,L:[],rk:0,ev:[],cap:null,tg:0,sx:0,sy:0,lx:0,ly:0,bnd:{},scr:'',said:0,quiet:0,err:0};
const GPK='kubuPad1',GPA=[['fire','FIRE','b7'],['aim','AIM / UN-AIM','b6'],['use','USE (the button marked on screen)','b0'],['back','BACK / STEP AWAY','b1'],['gun','CLEAR JAM / RELOAD / WIPE','b2'],['take','TAKE GUN / RELEASE GUN','b3'],['prev','PREVIOUS GUN OR CREWMAN','b4'],['next','NEXT GUN OR CREWMAN','b5'],['vgun','GUNNER VIEW','b14'],['vcrew','CREW VIEW','b15'],['vext','EXTERIOR VIEW','b12'],['vck','COCKPIT VIEW','b13'],['map','MAP','b8'],['time','TIME SPEED','b11'],['pause','PAUSE','b9'],
  ['lx','FINE AIM: RIGHT','a0+'],['ly','FINE AIM: DOWN','a1+'],['rx','LOOK: RIGHT','a2+'],['ry','LOOK: DOWN','a3+']];
const GPDEF=()=>Object.fromEntries(GPA.map(a=>[a[0],a[2]]));
function gpLoad(){let D={};try{D=JSON.parse(localStorage.getItem(GPK)||'{}');}catch(e){}GP.bnd=Object.assign(GPDEF(),D[GP.id]||{});}
function gpSave(){try{const D=JSON.parse(localStorage.getItem(GPK)||'{}');D[GP.id]=GP.bnd;localStorage.setItem(GPK,JSON.stringify(D));}catch(e){}}
/* tanda butang ikut keluarga joystick */
const GPX={0:'A',1:'B',2:'X',3:'Y',4:'LB',5:'RB',6:'LT',7:'RT',8:'VIEW',9:'MENU',10:'L3',11:'R3',12:'▲',13:'▼',14:'◀',15:'▶',16:'HOME'},GPP={0:'✕',1:'○',2:'□',3:'△',4:'L1',5:'R1',6:'L2',7:'R2',8:'SHARE',9:'OPT'};
const gpGl=b=>{if(!b)return'';if(b[0]==='a')return(['L','L','R','R'][+b.slice(1,-1)]||'AX'+b.slice(1,-1))+' STICK';const n=+b.slice(1);return GP.std?(GP.ps&&GPP[n])||GPX[n]||'B'+(n+1):'B'+(n+1);};
/* ---- baca ---- */
function gpPads(){if(GP.blk||!navigator.getGamepads)return[];try{return[...navigator.getGamepads()].filter(p=>p&&p.connected!==false);}catch(e){GP.blk=true;return[];}}
function gpVal(p,b){if(!b)return 0;if(b[0]==='b'){const n=+b.slice(1);if(GP.hat>=0&&n>=12&&n<=15){const h=p.axes[GP.hat];if(h>1.05||h<-1.05)return 0;const i=Math.round((h+1)*3.5);return({12:[7,0,1],15:[1,2,3],13:[3,4,5],14:[5,6,7]})[n].includes(i)?1:0;}const q=p.buttons[n];return q?Math.max(q.value||0,q.pressed?1:0):0;}
  const i=+b.slice(1,-1),s=b.slice(-1)==='-'?-1:1,r=GP.rest&&Math.abs(GP.rest[i])>.8?GP.rest[i]:0;return r?clamp((p.axes[i]-r)*s/2,0,1):(p.axes[i]||0)*s;}
function gpFind(){const L=gpPads();let p=L.find(q=>q.index===GP.idx&&q.id===GP.id);if(p){const A=p.vibrationActuator||(p.hapticActuators&&p.hapticActuators[0])||null;if(!A!==!GP.act){GP.act=A;GP.err=0;gpScr();}else GP.act=A;return p;}p=L.find(q=>q.buttons.some(b=>b.pressed)||q.axes.some(a=>Math.abs(a)>.5&&Math.abs(a)<.99))||L[0];if(!p){if(GP.idx>=0){GP.idx=-1;gpUse(false);if(!paused&&(state==='play'||state==='takeoff'||state==='landing')){setPause(true);$('pnote').textContent='Controller disconnected.';}}return null;}
  GP.idx=p.index;GP.id=p.id;GP.std=p.mapping==='standard';GP.ps=/054c|dualshock|dualsense|playstation|ps[345]/i.test(p.id);GP.rest=[...p.axes];GP.hat=!GP.std&&p.axes.length>9?9:-1;GP.pv={};GP.act=p.vibrationActuator||(p.hapticActuators&&p.hapticActuators[0])||null;gpLoad();gpScr();return p;}
function gpUse(on){if(GP.on===on)return;GP.on=on;GP.bt=GP.vt=performance.now();gpWords();document.body.classList.toggle('gp',on);if(!on){gpFocus(null);gpMarks(true);if(GP.fr){GP.fr=0;firing=false;fb.classList.remove('on');HPB.delete('fire');}}
  else if(!GP.said){GP.said=1;try{initAudio();}catch(e){}if(state!=='menu')show('CONTROLLER READY');gpBuzz(.5,.6,160);}}
document.addEventListener('pointerdown',e=>{if(e.isTrusted&&GP.on&&e.pointerType!=='mouse')gpUse(false);},true);
addEventListener('gamepadconnected',()=>{gpFind();});addEventListener('gamepaddisconnected',()=>{gpFind();});
/* ---- tekan butang skrin ---- */
const gpVis=e=>{if(!e||e.disabled)return false;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const c=getComputedStyle(e);return c.visibility!=='hidden'&&c.display!=='none'&&c.pointerEvents!=='none'&&+c.opacity>.05;};
function gpTap(e){if(!e)return false;const r=e.getBoundingClientRect(),o={bubbles:true,cancelable:true,pointerId:77,pointerType:'gamepad',clientX:r.left+r.width/2,clientY:r.top+r.height/2};e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointerup',o));if(e.isConnected)e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:o.clientX,clientY:o.clientY}));return true;}
const GPU=['bailbtn','o2btn','bsbtn','rgbtn','nvbtn','egbtn','mdbtn','obbtn','cdbtn','wtbtn','utbtn','lobtn','jobc','tkskip'];
const gpFirst=L=>{for(const i of L){const e=$(i);if(e&&gpVis(e))return e;}return null;};
/* arahan ikut peranti: skrin sentuh kekal, controller sebut stick dan butang */
function gpTx(t){if(!GP.on||!t)return t;const g=k=>gpGl(GP.bnd[k]);for(const[a,b]of[[/Hold your finger on the wound/g,'Keep the right stick on the wound and hold '+g('use')],[/Put your finger on the ring, the arrow follows/g,'Point the right stick and the arrow follows'],[/Circle around his arm/g,'Circle the right stick around his arm'],[/Turn the valve around twice/g,'Circle the right stick twice to open the valve'],[/Drag right to pull the knot, let go in the green/g,'Push the right stick right to pull the knot, press '+g('use')+' in the green'],[/Drag right and let go in the green/g,'Push the right stick right and press '+g('use')+' in the green'],[/Drag the screen/g,'Move the right stick'],[/Drag the (compass strip|dial|ground|arrow|hose)/g,'Move the $1 with the right stick'],[/Turn until the tone/g,'Turn with the right stick until the tone'],[/Drag to look around/g,'Look around with the right stick'],[/Drag to look/g,'Look with the right stick'],[/DRAG TO HOLD/g,'RIGHT STICK: HOLD'],
  [/Tap BALL on the bar below/g,'Press '+g('next')+' until you reach BALL'],[/Tap (\S+) on the crew bar/g,'Press '+g('next')+' until you reach $1'],[/Then let go\./g,'Then release it.'],[/\bTap\b/g,'Press'],[/\btap\b/g,'press'],[/\bTAP\b/g,'PRESS']])t=t.replace(a,b);return t;}
function gpWords(){try{if(NV.on)nvTxt();if(MD.on)mdTxt();if(RG.on)rgTxt();if(OV.on)obUi();}catch(e){}}
const gpUseE=()=>{if(TRN.on&&TRN.hE&&GPU.includes(TRN.hE.id)&&gpVis(TRN.hE))return TRN.hE;for(const i of GPU){const e=$(i);if(e&&e.classList.contains('sig')&&gpVis(e))return e;}return gpFirst(GPU);},gpGunE=()=>gpFirst(['clr','rld','wipe']),gpBackE=()=>gpFirst(['bcx','lox']),gpCheek=()=>!DE&&cur===6&&!RUT.on&&!ext&&!ckView&&state==='play'?$('turrets').querySelector('.act'):null;   /* pipi: tekan sekali lagi = tukar sisi kiri/kanan */
/* ---- pusing: seperti seretan maya, jadi had, kelajuan turret dan teropong bom ikut kod yang sama ---- */
const GPS={low:.6,normal:1,high:1.55};
const gpCv=(x,y)=>{const m=Math.hypot(x,y),d=.13;if(m<d)return[0,0];const k=Math.pow(Math.min(1,(m-d)/(1-d)),1.9)/m;return[x*k,y*k];};
/* BANTUAN BIDIK (controller sahaja; ikutan mesti >= perlahan, kalau tidak pemain tertinggal pejuang yang melintas): peluru, serakan dan arah laras TIDAK diubah, tiada kunci sasaran.
   (1) kayu bedik jadi lebih halus bila bidikan dekat dengan pejuang atau laluan di depannya, (2) semasa kayu digerakkan, pandangan ikut sebahagian gerakan pejuang itu */
const GAA={off:null,low:[.22,.26],med:[.40,.46],high:[.55,.66]},GA={f:null,px:0,py:0,k:1,a:9,x:new THREE.Vector3(),v:new THREE.Vector3(),q:new THREE.Quaternion(),t:new THREE.Vector3(),o:new THREE.Vector3()};
function gpAng(p,o){const t=GA.t.copy(p).sub(GA.o).applyQuaternion(GA.q);const d=t.length()||1;o[0]=Math.atan2(-t.x,-t.z);o[1]=Math.asin(clamp(t.y/d,-1,1));return d;}
const _ga=[0,0],_gb=[0,0];
function gpAim(dt){const L=GAA[SET.ga||'med'],tk=RUT.on&&RUT.tk;GA.k=1;GA.w=0;GA.dx=GA.dy=0;if(!L||state!=='play'||ext||ckView||walk||photo||BS.on||stnOn()||RUT.on&&!tk||dt<=0){GA.f=null;return;}
  const y=tk?HPF.y:TURRETS[cur].b+userYaw,p=tk?HPF.p:userPitch;camera.getWorldPosition(GA.o);P.m.getWorldQuaternion(GA.q).invert();
  let B=null,ba=9,bd=0;const see=(o,pos)=>{const d=gpAng(pos,_ga);if(d>950||d<25)return;const a=Math.hypot(angD(_ga[0],y)*Math.cos(p),_ga[1]-p);if(a<ba){ba=a;B=o;bd=d;}};
  for(const f of fighters)if(f.state==='fly')see(f,f.m.position);if(TRN.on&&TRN.sl)see(TRN.sl,TRN.sl.p);
  if(!B||ba>.5){GA.f=null;return;}const pos=B.m?B.m.position:B.p;gpAng(pos,_ga);
  if(GA.f!==B){GA.f=B;GA.x.copy(pos);GA.v.set(0,0,0);GA.px=_ga[0];GA.py=_ga[1];return;}
  GA.v.lerp(GA.t.copy(pos).sub(GA.x).divideScalar(dt),Math.min(1,dt*10));GA.x.copy(pos);
  gpAng(_gaL.copy(pos).addScaledVector(GA.v,bd/660),_gb);
  /* jarak sudut bidikan ke garis pejuang -> titik di depannya */
  const c=Math.cos(p),ax=angD(_ga[0],y)*c,ay=_ga[1]-p,bx=angD(_gb[0],y)*c,by=_gb[1]-p,ex=bx-ax,ey=by-ay,u=clamp(-(ax*ex+ay*ey)/(ex*ex+ey*ey||1),0,1),a=Math.hypot(ax+ex*u,ay+ey*u),r=.022+7/bd,w=clamp((r*2.4-a)/(r*1.4),0,1)*clamp((950-bd)/200,0,1)*(typeof CU!=='undefined'&&CU.in>.6?0:1);
  GA.a=a;GA.w=w;GA.k=1-L[0]*w;GA.dx=clamp(angD(_ga[0],GA.px),-.9*dt,.9*dt)*L[1]*w;GA.dy=clamp(_ga[1]-GA.py,-.9*dt,.9*dt)*L[1]*w;GA.px=_ga[0];GA.py=_ga[1];}
const _gaL=new THREE.Vector3();
function gpLook(dt){gpAim(dt);const k=GPS[SET.gs]||1,iv=SET.gi===true&&!BS.on?-1:1,V=innerHeight*dt*k,dx=(GP.sx*.62+GP.lx*.17)*V,dy=(GP.sy*.50+GP.ly*.14)*V*iv;if(!dx&&!dy)return;
  if(photo&&PH.free){phLook(dx*1.6,dy*1.6);return;}if(ext||garageOn||photo){extYaw-=dx*.010;extPitch=clamp(extPitch+dy*.007,-1.3,1.3);return;}
  const s=SENS()*(BS.on?.34:1)*GA.k,q=BS.on?-1:1;userYaw-=dx*s*q;userPitch-=dy*s*q;if(GA.w){const m=Math.min(1,Math.hypot(GP.sx,GP.sy)*4);userYaw+=GA.dx*m;userPitch+=GA.dy*m;}}
/* ---- skrin mana yang sedang menerima butang ---- */
function gpLayer(){{const v=document.getElementById('gcv');if(v)return v;if(LOB.on&&LOB.sheet){const s=LOB.el.querySelector('.sh');if(s&&gpVis(s))return s;}}if($('phout')&&$('phout').style.display==='flex')return $('phout');if($('pause').classList.contains('on')&&!photo)return $('pause');if(photo)return $('phui');const l=document.querySelector('.lob.on,#lob.on,#lobby.on');if(l&&gpVis(l))return l;const s=$('screen');return s&&!s.classList.contains('off')&&getComputedStyle(s).display!=='none'?s:null;}
const gpItems=R=>[...R.querySelectorAll('button,input:not([type=hidden]),select,a[href],[role=button],.fc,[data-seat],[data-s]')].filter(e=>{if(e.closest('.gpno'))return false;const r=e.getBoundingClientRect();return r.width>8&&r.height>8&&!e.disabled&&getComputedStyle(e).visibility!=='hidden'&&!e.querySelector('button');});
const gpDef=L=>L.find(e=>e.id!=='bk'&&(e.classList.contains('pri')||e.id==='presume'))||L[0];
function gpFocus(e,sc){if(GP.foc===e)return;if(GP.foc)GP.foc.classList.remove('gpf');GP.foc=e;if(e){e.classList.add('gpf');if(e.classList.contains('trc'))trSel(e.dataset.c);if(sc!==false)e.scrollIntoView({block:'nearest',inline:'nearest'});}}
function gpMove(R,dx,dy){const L=gpItems(R);if(!L.length)return;const c=GP.foc&&L.includes(GP.foc)?GP.foc:null;if(!c){gpFocus(gpDef(L));return;}
  if(c.type==='range'&&dx){c.value=+c.value+dx*(+c.step||((+c.max||100)-(+c.min||0))/20);c.dispatchEvent(new Event('input',{bubbles:true}));return;}
  const a=c.getBoundingClientRect(),ax=(a.left+a.right)/2,ay=(a.top+a.bottom)/2;let b=null,bd=1e9;for(const e of L){if(e===c)continue;const r=e.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2,al=dx?dx>0?r.left-a.right+4:a.left-r.right+4:dy>0?r.top-a.bottom+4:a.top-r.bottom+4;if(al<-2)continue;const ov=dx?Math.max(0,Math.max(r.top,a.top)-Math.min(r.bottom,a.bottom)):Math.max(0,Math.max(r.left,a.left)-Math.min(r.right,a.right)),cr=dx?Math.abs(y-ay):Math.abs(x-ax),d=al+ov*3+cr*.25;if(d<bd){bd=d;b=e;}}
  if(b){gpFocus(b);sndClick();gpBuzz(0,.22,26);}}
function gpMenu(R,hit,rep,dt){if(photo&&R.id==='phui'){if(R.classList.contains('hid')){if(['use','back','pause'].some(hit))R.classList.remove('hid');PH.jx=GP.lx;PH.jy=GP.ly;PH.up=(GP.tr||0);gpLook(dt);return;}if(PH.free&&(GP.tr||PH.gu)){PH.up=GP.tr||0;PH.gu=!!GP.tr;}}if(GP.foc&&(!GP.foc.isConnected||!R.contains(GP.foc))){const o=GP.fk;GP.foc=null;const L=gpItems(R),m=o&&L.find(e=>gpKey(e)===o);gpFocus(m||gpDef(L)||null);}
  if(!GP.foc){const L=gpItems(R);gpFocus(gpDef(L)||null);}
  if(rep('vext')||rep('ly-'))gpMove(R,0,-1);else if(rep('vck')||rep('ly+'))gpMove(R,0,1);else if(rep('vgun')||rep('lx-'))gpMove(R,-1,0);else if(rep('vcrew')||rep('lx+'))gpMove(R,1,0);
  if(hit('use')&&GP.foc){const e=GP.foc;GP.fk=gpKey(e);if(e.tagName==='INPUT'&&/text|search/.test(e.type))e.focus();else gpTap(e);gpBuzz(.15,.35,45);return;}
  if(hit('back')){if(LOB.on&&LOB.sheet&&R.classList.contains('sh')){const n=R.querySelector('[data-a=no]');if(n)gpTap(n);else lobSheet('');return;}const L=gpItems(R),b=L.find(e=>e.id==='gcvx'||e.dataset.a==='hide')||L.find(e=>e.dataset.a==='leave')||L.find(e=>['bk','phclose','presume','phdone','tomenu'].includes(e.id))||L.find(e=>/^(back|leave|close|done|resume|cancel)\b/i.test(e.textContent.trim()));if(b)gpTap(b);return;}
  for(const[k,d]of[['prev',-1],['next',1]])if(hit(k)){const T=[...R.querySelectorAll('[data-bt]')];if(T.length){const i=T.findIndex(e=>e.classList.contains('on')||e.classList.contains('act')||e.classList.contains('sel')||e.dataset.bt===(typeof BSU!=='undefined'&&BSU.tab));gpTap(T[(i+d+T.length)%T.length]);}}
  if(hit('pause')&&R===$('pause'))setPause(false);
  if(Math.abs(GP.sy)>.02){let e=GP.foc;while(e&&e!==document.body&&!(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY)))e=e.parentElement;(e&&e!==document.body?e:R).scrollTop+=GP.sy*900*dt;}
  if(photo){PH.jx=GP.lx;PH.jy=GP.ly;gpLook(dt);}else if(garageOn)gpLook(dt);}
const gpKey=e=>e.id||[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name+a.value).join()+'|'+(e.dataset.k||e.dataset.uk||e.dataset.ck?'':e.textContent.trim().slice(0,24));
/* ---- panel stesen ---- */
function gpPanel(hit,rep,dt,down){if(RM.on)return rmPad(hit,rep,dt,down);if(WD.on)return wdPad(hit,rep,dt,down);if(UDN.on&&!UDN.v){if(hit('use')){udVote(1);return true;}if(hit('back')){udVote(2);return true;}}const X=GP.sx+GP.lx*.35;if(PIL.on){if(hit('take')){pilGo();return true;}if(hit('gun'))pilFin();}
  if(RG.on){if(RG.st<=1){const v=X*620*dt;if(v){RG.dg=true;RG.f=clamp(RG.f+v,3000,6200);GP.rg=1;}else if(GP.rg){GP.rg=0;RG.dg=false;}}
    else if(RG.st===2){const L=[...$('rgo').querySelectorAll('button')].filter(b=>!b.disabled);if(L.length){if(!L.includes(GP.foc))gpFocus(L[0],false);const i=L.indexOf(GP.foc);if(rep('vgun')||rep('lx-'))gpFocus(L[(i+L.length-1)%L.length],false);else if(rep('vcrew')||rep('lx+'))gpFocus(L[(i+1)%L.length],false);if(hit('use'))gpTap(GP.foc);}}
    else if(RG.st===3){const k=down('use')||down('fire');if(k!==!!GP.kd){GP.kd=k;rgKey(k);}}
    if(RG.st!==2)gpFocus(null);if(hit('back')){GP.kd=false;rgOff();}return true;}
  if(NV.on){if(NV.st<3){const v=X*.62*dt;if(v){NV.a[NV.st-1]+=v;if(NV.bad){NV.bad='';nvTxt();}}}else if(NV.st===3){if(Math.hypot(GP.sx,GP.sy)>.35)NV.h+=clamp(angD(Math.atan2(GP.sx,-GP.sy),NV.h),-3*dt,3*dt);NV.h+=GP.lx*.5*dt;}if(hit('use'))nvGo();if(hit('back'))nvOff();return true;}
  if(BS.on){gpLook(dt);if(hit('use'))gpTap($('bsgo'));if(hit('gun'))gpTap($('bsm'));if(hit('back'))bsOut();return true;}
  if(typeof gpExtra==='function')return gpExtra(hit,rep,dt,down);return false;}
/* ---- satu bingkai ---- */
function gpStep(dt){const p=gpFind();if(!p){gpRumble(dt);return;}const now={};for(const a of GPA){const v=gpVal(p,GP.bnd[a[0]]);now[a[0]]=v;}
  const pv=GP.pv,T=.45,hit=k=>now[k]>T&&!(pv[k]>T);[GP.lx,GP.ly]=gpCv(now.lx,now.ly);[GP.sx,GP.sy]=gpCv(now.rx,now.ry);
  if(GP.cap){gpCap(p);GP.pv=now;gpRumble(dt);return;}
  const live=Math.hypot(now.lx,now.ly)>.3||Math.hypot(now.rx,now.ry)>.3||GPA.some(a=>!/^[lr][xy]$/.test(a[0])&&now[a[0]]>T);if(live&&!GP.on)gpUse(true);
  if(!GP.on){GP.pv=now;gpRumble(dt);return;}
  const ax=k=>k.slice(-1)==='-'?-now[k.slice(0,-1)]:k.slice(-1)==='+'?now[k.slice(0,-1)]:now[k],R=GP.R||(GP.R={}),rep=k=>{const v=ax(k)>.6;if(!v){R[k]=0;return false;}if(!R[k]){R[k]=.42;return true;}R[k]-=dt;if(R[k]<=.0001){R[k]=.13;return true;}return false;},down=k=>now[k]>T;
  const L=gpLayer();GP.tr=now.fire>T?1:now.aim>T?-1:0;
  if(L){if(GP.fr){GP.fr=0;firing=false;fb.classList.remove('on');HPB.delete('fire');}gpMenu(L,hit,rep,dt);}
  else{if(GP.foc&&!stnOn())gpFocus(null);
    if(hit('pause'))setPause(true);
    else if($('lmap').style.display!=='none'&&(hit('map')||hit('back')||hit('use')))$('lmap').style.display='none';
    else if(!gpPanel(hit,rep,dt,down)){gpLook(dt);
      /* picu */
      const can=state==='play'&&gpVis(fb)&&!ckView&&!ext,f=can&&down('fire');if(f&&!GP.fr){GP.fr=1;firing=true;fb.classList.add('on');HPB.add('fire');}else if(!f&&GP.fr){GP.fr=0;firing=false;fb.classList.remove('on');HPB.delete('fire');}
      if(hit('fire')&&!can&&RUT.on&&gpVis($('hftake')))gpTap($('hftake'));
      if(hit('aim')&&gpVis($('hfaim')))hfAim();
      if(hit('take')){if(gpVis($('hfrel')))gpTap($('hfrel'));else if(gpVis($('hftake')))gpTap($('hftake'));}
      if(hit('gun'))gpTap(ext?$('extz'):gpGunE());
      if(hit('use')){if(walk)endWalk();else if(ext)gpTap($('extbtn'));else{const e=gpUseE();if(e)gpTap(e);else if(gpCheek())gpTap(gpCheek());}}
      if(hit('back')){const b=gpBackE();if(b)gpTap(b);else if(ext||ckView)gpTap($('sgun'));else if(gpVis($('hfrel')))gpTap($('hfrel'));}
      if(['vgun','vcrew','vck','vext','map'].some(k=>now[k]>T))GP.vt=performance.now();if(hit('vgun'))gpTap($('sgun'));if(hit('vcrew')&&gpVis($('crewbtn'))&&!RUT.on)gpTap($('crewbtn'));if(hit('vck')&&gpVis($('tlview')))gpTap($('tlview'));if(hit('vext')&&gpVis($('extbtn')))gpTap($('extbtn'));if(hit('map'))gpTap($('mapbtn'));if(hit('time')&&gpVis($('tcb')))gpTap($('tcb'));
      for(const[k,d]of[['prev',-1],['next',1]])if(hit(k)){if(ext){gpTap($('extbtn'));break;}GP.bt=performance.now();const rb=RUT.on&&!RUT.tk,B=[...(rb?$('rutbar'):$('turrets')).querySelectorAll('button')].filter(e=>rb||gpVis(e)),i=B.findIndex(e=>e.classList.contains('act'));if(B.length)gpTap(B[(i+d+B.length)%B.length]);}}}
  GP.pv=now;if((GP.tg-=dt)<=0){GP.tg=.2;gpMarks();}gpRumble(dt);}
/* LB/RB duduk di dalam bar, di hujung kiri dan kanan; bar kru mengecil selepas 3 s; tanda paparan (D-pad, peta, jeda) pudar selepas 6 s */
function gpBar(off){const on=!off&&GP.on&&!gpLayer(),n=performance.now(),C=document.body.classList,l=on?gpGl(GP.bnd.prev):'',r=on?gpGl(GP.bnd.next):'';for(const i of['turrets','rutbar']){const e=$(i);if((e.dataset.l||'')!==l){e.dataset.l=l;e.dataset.rr=r;}}
  const v=state+(RUT.on?'c':'')+(ext?'e':'')+(ckView?'k':'');if(v!==GP.vw){if(!GP.vw||v.replace('c','')!==GP.vw.replace('c','')||!RUT.on)GP.vt=n;if(RUT.on&&(GP.vw||'').indexOf('c')<0)GP.bt=n;GP.vw=v;}
  C.toggle('gpq',on&&n-(GP.vt||0)>6000);C.toggle('rbm',on&&!TRN.on&&RUT.on&&!RUT.tk&&n-(GP.bt||0)>3000);}
/* tanda butang pada UI */
function gpMarks(off){const w=new Map();if(!off&&GP.on&&!gpLayer()){const g=k=>gpGl(GP.bnd[k]),p=(e,k)=>{if(e&&gpVis(e))w.set(e,g(k));};if(PIL.on){p($('fgG'),'take');p($('fgF'),'gun');}if(UDN.on&&!UDN.v){p($('ud1'),'use');p($('ud2'),'back');}
    if(BS.on){p($('bsgo'),'use');p($('bsm'),'gun');p($('bsx'),'back');}else if(NV.on){p($('nvgo'),'use');p($('nvx'),'back');}else if(RG.on){p($('rgx'),'back');if(RG.st===3)p($('rgkey'),'use');if(GP.foc)w.set(GP.foc,g('use'));}
    else if(typeof gpExtraM==='function'&&gpExtraM(p)){}
    else{p(fb,'fire');p($('hfaim'),'aim');if(gpVis($('hfrel')))p($('hfrel'),'take');else p($('hftake'),'take');p(gpGunE(),'gun');p(gpUseE(),'use');p(gpBackE(),'back');p($('pausebtn'),'pause');p($('mapbtn'),'map');if(gpVis($('tcb')))p($('tcb'),'time');p($('sgun'),'vgun');p($('crewbtn'),'vcrew');p($('tlview'),'vck');p($('extbtn'),'vext');if(ext){p($('extz'),'gun');p($('extn'),'use');}else if(!gpUseE()&&gpCheek())p(gpCheek(),'use');}}
  for(const e of GP.L)if(!w.has(e))e.removeAttribute('data-gp');for(const[e,t]of w)if(e.dataset.gp!==t)e.dataset.gp=t;GP.L=[...w.keys()];gpBar(off);}
/* ================= GEGARAN ================= */
const GPR={off:0,low:.45,med:.75,high:1};
/* kuat (motor besar), halus (motor kecil), tempoh ms */
function gpBuzz(s,w,ms){if(GP.ev.length>14)GP.ev.shift();GP.ev.push({s,w,t:ms/1000,d:ms/1000});}
function gpVib(p){if(GP.idx<0)return;if(p===9){const tw=!DE&&(cur<2||cur===4||cur===5&&!NCH);gpBuzz(DE?.30:tw?.58:.46,DE?.55:.70,DE?85:105);return;}if(Array.isArray(p)){const t=p.reduce((a,b)=>a+b,0);gpBuzz(Math.min(1,t/150),.6,t*1.5);}else gpBuzz(Math.min(1,.25+p/80),Math.min(1,.3+p/90),p*3);}
function gpRumble(dt){let s=0,w=0;for(let i=GP.ev.length-1;i>=0;i--){const e=GP.ev[i];s=Math.max(s,e.s*Math.min(1,.35+e.t/e.d));w=Math.max(w,e.w*Math.min(1,.35+e.t/e.d));if((e.t-=dt)<=0)GP.ev.splice(i,1);}
  if(!paused&&(state==='play'||state==='takeoff'||state==='landing'||state==='down')){const h=clamp(shake,0,1);if(h>.02){s=Math.max(s,Math.min(1,h*1.15));w=Math.max(w,Math.min(1,h*.8));}
    if(state==='takeoff'&&tkPh==='roll'){w=Math.max(w,.10+Math.min(.35,tkV/150));}else if(state==='landing'&&landPh==='rollout')w=Math.max(w,Math.min(.3,landV/200));
    if(RG.on&&RG.tone)w=Math.max(w,.55);if(NV.on&&NV.st<3)w=Math.max(w,.30*NV.tn*NV.tn);}
  const k=GPR[SET.gr]??.75;s*=k;w*=k;GP.s=s;GP.w=w;if(s<.015)s=0;if(w<.015)w=0;gpPhone(dt,s,w);gpMotor(dt,s,w);}
/* motor controller: satu kesan panjang, dihantar semula hanya bila kuatnya berubah atau hampir habis (sambungan Bluetooth tidak sempat menerima arahan setiap bingkai) */
function gpMotor(dt,s,w){GP.rk-=dt;GP.rt=(GP.rt||0)-dt;const A=GP.act;if(!A||GP.err>4||SET.gv==='phone')return;
  if(!s&&!w){if(GP.rl&&GP.rk<=0){GP.rl=0;GP.ls=GP.lw=0;try{if(A.reset)A.reset().catch(()=>{});}catch(e){}}return;}
  const ch=Math.abs(s-(GP.ls||0))+Math.abs(w-(GP.lw||0));if(GP.rk>0||GP.rl&&ch<.10&&GP.rt>.06)return;GP.rk=.08;GP.rt=.22;GP.rl=1;GP.ls=s;GP.lw=w;
  try{const q=A.playEffect?A.playEffect('dual-rumble',{startDelay:0,duration:220,strongMagnitude:Math.min(1,s),weakMagnitude:Math.min(1,w)}):A.pulse?A.pulse(Math.min(1,Math.max(s,w*.7)),220):null;if(q&&q.then)q.then(r=>{GP.res=String(r);GP.err=0;},e=>{GP.res='refused';GP.err++;});}catch(e){GP.res='refused';GP.err++;}}
/* motor telefon: controller kepit memegang telefon, jadi getarannya terasa di tangan. Telefon hanya ada hidup/mati, jadi kuat = lama denyut dalam setiap 100 ms */
const gpPhOk=()=>!!navigator.vibrate&&matchMedia('(pointer:coarse)').matches;
function gpPhone(dt,s,w){GP.pk=(GP.pk||0)-dt;if(SET.gv==='pad'||!gpPhOk()||!GP.on||GP.pk>0)return;const a=Math.max(s,w*.7);if(a<.05)return;GP.pk=.1;try{GP.pr=navigator.vibrate(Math.round(10+75*Math.min(1,a)));}catch(e){GP.pr=false;}}
/* ================= SKRIN CONTROLLER ================= */
function gpScr(){if(document.getElementById('gpcard'))showPad();}
function showPad(){const p=gpPads().find(q=>q.index===GP.idx),nm=p?GP.id.replace(/\s*\((STANDARD GAMEPAD )?.*\)\s*$/i,'').replace(/^[0-9a-f]{4}-[0-9a-f]{4}-/i,'').slice(0,34)||'Controller':'',o=(k,v,l,d)=>`<button class="sm ${(SET[k]===undefined?d:SET[k])===v?'sel':''}" data-k="${k}" data-v="${v}">${l}</button>`,sec=(t,h)=>`<p>${t}</p>${h}`;
  $('card').innerHTML=`<div id="gpcard"><div class="mtitle" style="font-size:26px">CONTROLLER</div>
  <div class="gpt ${p?'ok':''}"><b>${p?nm:GP.blk?'Blocked by this browser':'No controller found'}</b><small>${p?(GP.act?'Connected. Controller rumble available.':gpPhOk()?'Connected. This browser does not offer controller rumble, so the phone vibrates instead.':'Connected. This browser cannot make it rumble.'):GP.blk?'Open the game from its own web link instead of inside another app.':'Pair it by Bluetooth or USB, then press any button on it.'}</small>${p?'<div class="gps"><i id="gpl"><b></b></i><i id="gpr"><b></b></i><span id="gpn"></span></div>':''}</div>
  ${sec('Rumble',o('gr','off','Off','med')+o('gr','low','Light','med')+o('gr','med','Medium','med')+o('gr','high','Strong','med'))}
  ${gpPhOk()?sec('Rumble from',o('gv','both','Both','both')+o('gv','pad','Controller','both')+o('gv','phone','Phone','both')):''}
  <button id="gptest" class="ghost">TEST RUMBLE</button><div id="gprs" class="gph"></div>
  ${sec('Aim assist',o('ga','off','Off','med')+o('ga','low','Light','med')+o('ga','med','Normal','med')+o('ga','high','Strong','med'))}
  <div class="gph">The stick slows near a fighter and helps you follow it. Your bullets are never bent.</div>
  ${sec('Stick speed',o('gs','low','Low','normal')+o('gs','normal','Normal','normal')+o('gs','high','High','normal'))}
  ${sec('Up and down',o('gi',false,'Normal',false)+o('gi',true,'Inverted',false))}
  <p class="gph">Buttons. Tap one, then press the button you want on the controller.</p><div class="gpl">${GPA.map(a=>`<button data-a="${a[0]}"><span>${a[1]}</span><b>${gpGl(GP.bnd[a[0]]||a[2])}</b></button>`).join('')}</div>
  <button id="gpdef" class="ghost">RESET BUTTONS</button><button id="bk" class="pri">BACK</button></div>`;
  document.querySelectorAll('#card button[data-k]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.v;SET[b.dataset.k]=v==='true'?true:v==='false'?false:v;saveSet();showPad();if(b.dataset.k==='gr'||b.dataset.k==='gv')gpBuzz(.7,.7,260);}));
  $('gptest').addEventListener('click',()=>{GP.err=0;GP.res='';GP.pr=null;gpBuzz(.4,.9,300);setTimeout(()=>gpBuzz(1,.4,500),420);setTimeout(()=>{const e=$('gprs');if(!e)return;const c=SET.gv==='phone'?'':!GP.act?'Controller: not offered by this browser.':GP.res==='refused'?'Controller: the browser refused it.':GP.res?'Controller: signal sent. If you felt nothing, switch the controller to Xbox (XInput) mode and raise its own vibration level.':'Controller: no answer.',f=SET.gv==='pad'||!gpPhOk()?'':GP.pr?'Phone: signal sent.':'Phone: touch the screen once, then test again.';e.textContent=SET.gr==='off'?'Rumble is off.':[c,f].filter(Boolean).join(' ');},1100);});
  document.querySelectorAll('#card [data-a]').forEach(b=>b.addEventListener('click',()=>{if(!gpPads().length)return;document.querySelectorAll('#card [data-a]').forEach(q=>q.classList.remove('cap'));b.classList.add('cap');b.lastChild.textContent='PRESS...';GP.cap={a:b.dataset.a,w:1,t:performance.now(),ax:null};}));
  $('gpdef').addEventListener('click',()=>{GP.bnd=GPDEF();gpSave();showPad();});$('bk').addEventListener('click',()=>{GP.cap=null;showSettings();});gpLive();}
/* tangkap butang baharu: tunggu semua dilepaskan dahulu */
function gpCap(p){const C=GP.cap,st=/^[lr][xy]$/.test(C.a);if(performance.now()-C.t>8000){GP.cap=null;showPad();return;}
  const bt=p.buttons.findIndex(b=>b.pressed||b.value>.6);if(C.w){if(bt<0){C.w=0;C.ax=[...p.axes];}return;}let v='';if(bt>=0&&!st)v='b'+bt;
  else for(let i=0;i<p.axes.length;i++){const d=p.axes[i]-C.ax[i];if(i===GP.hat){if(!st&&Math.abs(d)>.2&&p.axes[i]<=1.05){const h=Math.round((p.axes[i]+1)*3.5);v='b'+({0:12,2:15,4:13,6:14}[h]||12);}continue;}if(Math.abs(d)>.6){v='a'+i+(d>0?'+':'-');break;}}
  if(!v)return;const o=GP.bnd[C.a];for(const k in GP.bnd)if(k!==C.a&&GP.bnd[k]===v)GP.bnd[k]=o;   /* butang sudah dipakai: bertukar tempat, tiada tindakan hilang */
  GP.bnd[C.a]=v;gpSave();GP.fk='data-a'+C.a+'|';GP.cap=null;GP.quiet=1;gpBuzz(.3,.5,90);showPad();}
function gpLive(){const l=document.getElementById('gpl');if(!l)return;const p=gpPads().find(q=>q.index===GP.idx);if(p){const s=(e,x,y)=>{e.firstChild.style.transform=`translate(${(clamp(x,-1,1)*17).toFixed(1)}px,${(clamp(y,-1,1)*17).toFixed(1)}px)`;};s(l,gpVal(p,GP.bnd.lx),gpVal(p,GP.bnd.ly));s($('gpr'),gpVal(p,GP.bnd.rx),gpVal(p,GP.bnd.ry));const d=GPA.filter(a=>!/^[lr][xy]$/.test(a[0])&&gpVal(p,GP.bnd[a[0]])>.45).map(a=>a[1].split(' (')[0]);$('gpn').textContent=d[0]||'Press a button to test it';}requestAnimationFrame(gpLive);}
