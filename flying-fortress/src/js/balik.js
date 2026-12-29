/* ================= SEBAB SEBENAR: ENJIN DITUTUP, BERPATAH BALIK, KRU KECEMASAN (PLN) =================
   Satu tempat yang tahu KENAPA sesuatu berlaku. Enjin mati tidak bererti enjin rosak: enjin sihat yang ditutup dengan tangan boleh dihidupkan semula, tidak berasap, tidak menjadi alasan balik dan tidak menjadi kecemasan semasa mendarat.
   Berpatah balik: kapal betul-betul memusing (ASM.psi memusing dunia: tanah, laut, awan, matahari), yang lain terus terbang lurus dan hilang, bom dibuang ikut tempat, dan perjalanan pulang hanya dikira selepas pusingan siap. */
const PLN={tn:0,d:0,A:0,s:1,t:0,psi:0,ex:0,em:0,bt:-1,bn:0,c:{},n:0,lock:0,jet:0,jt:0,q:[],px:0,pz:0,sd:{},cd:0,say:0,eta:0,ot:0};
const plnR=()=>{const p=ASM.on?0:ASM.psi;if(!ASM.on)ASM.psi=0;return p;};
function plnReset(){Object.assign(PLN,{tn:0,d:0,A:0,s:1,t:0,psi:0,em:-1,bt:-1,bn:0,c:{},n:0,lock:0,jet:0,jt:0,q:[],px:0,pz:0,sd:{},cd:0,eta:0});PLN.ex++;PLU.clear();for(const T of[...wingmen,...sqShips]){T.bk=null;T.sep=false;T.gone2=0;}if(!ASM.on)ASM.psi=0;}
/* enjin yang ditutup orang, bukan rosak */
function plnOff(i){if(DE)i&=2;return P.e[i]<=0&&JU.sv[i]>=50&&!JU.bn[i]&&!JU.dry[i]&&!JU.lk[i]&&JU.ol[i]>.4&&!P.fire[i]&&!ebGone(P,i);}
const plnBad=()=>{let n=0;for(const i of EGI)if(P.e[i]<=0&&!plnOff(i))n++;return n;};
/* pernah sampai ke wilayah musuh atau pantai sana? */
const plnDeep=()=>!!(tlCi||bombDropped);
const plnTx=()=>PLN.sd.x!==undefined?PLN.sd.x:0;
/* ---- asap enjin: api, enjin rosak yang masih hidup, atau enjin yang baru rosak (reda selepas kira-kira 45 s) ---- */
function plnSmk(T,i,dt){const D=T.sdE||(T.sdE=[0,0,0,0]);if(T.e[i]>0){D[i]=0;return T.cut?0:T.e[i]<65?1:0;}if(T.isPlayer&&plnOff(i))return 0;D[i]+=dt;return D[i]<45?1:0;}
/* ---- kerosakan sebenar semasa mendarat ---- */
const plnHurt=()=>CREW.some(g=>!g.off&&!g.sub&&(g.hurt>=2||g.dead));
const plnCrip=()=>P.hull<55||P.wl<45||P.wr<45||P.tail<45||plnBad()>=(DE?1:2)||P.fire.some(Boolean)||plnHurt();
const plnBrk=()=>P.hull<70||P.wl<55||P.wr<55||LB4&&P.e[2]<=0;   /* brek dan hidraulik: badan atau sayap kena. B-24: pam hidraulik pada enjin 3 */
const plnFl=()=>plnHurt()?pick(['Pilot: Red flares. We have wounded on board. We land first.','Pilot: Red flares away. Get an ambulance to the runway.']):P.fire.some(Boolean)?'Pilot: Red flares. We are on fire. We land first.':plnBad()>=(DE?1:2)&&holeS.length<6?pick(['Pilot: Red flares. We are short of engines. We get one try at this.','Pilot: Red flares away. I cannot go around on what is left.']):pick(['Pilot: Firing red flares. We are shot up, we land first.','Pilot: Red-red flares away. Tell them we are coming in hurt.']);
/* sebelum masuk litar: juruterbang hidupkan semula enjin yang sihat */
function plnLand(){for(const i of EGI)if(plnOff(i)){juPair(P.e,i,JU.sv[i]);JU.ft[i]=JU.wm[i]=0;JU.sv[i]=0;JU.pw[i]=1;}recomputeHp(P);plnR();PLN.tn=0;PLN.d=0;}
/* ---- kecemasan: sembang santai berhenti, kru bangun ke senapang ---- */
const plnEm=()=>state==='play'&&!TRN.on&&(PLN.tn>0||mt<PLN.em||P.fire.some(Boolean)||UDN.on&&UDN.k==='back'||[0,1,2,3].some(i=>EB.wn[i]>0&&EB.wn[i]<3));
function plnAlarm(s){if(!plnEm())PLN.ex++;PLN.em=Math.max(PLN.em,mt+s);chT=Math.min(chT,rnd(7,10));}
function plnTalk(){const L=[],b=EGI.filter(i=>P.e[i]<=0&&!plnOff(i)),f=EGI.filter(i=>P.fire[i]),A=(k,...q)=>{if(!PLN.sd['k'+k]||mt-PLN.sd['k'+k]>150)L.push([k,q]);};
  if(f.length)A('f',(f[0]<2?'Zeke':'Eddie')+': It is still burning on my side!',(f[0]<2?'Zeke':'Eddie')+': I can feel the heat from here!');
  else if(b.length){const i=b[0],w=i<2?'Zeke':'Eddie';A('e',EGR+': The others are holding. I am watching every needle.',EGR+': Temperatures are good on what we have left.');A('w',...(ebGone(P,i)?[w+': There is no propeller there any more.']:JU.wm[i]?[w+': That propeller is still turning. It should not be.',w+': The dead engine is shaking the whole wing.']:[w+': I can see it from here. The propeller has stopped.',...(P.st[i]?[]:[w+': No smoke, no fire. It just stopped.'])]));}
  if(P.hp<45)A('h','Pilot: She is slow to answer. Move carefully back there.','Pilot: I need both hands for this. Keep the calls short.');
  if(SG.sep){A('t',DE?'Otto: Nothing below us.':'Walt: Nothing behind us. I am still looking.',DE?'Willi: Nothing above us. I am still looking.':'Hank: Nothing above us. Keep looking.');if(!DE)A('b','Jack: Nothing below us.','Jack: Clear underneath. Nobody has seen us.');if(!PLN.tn)A('n','Ray: Heading is good. Straight home.','Ray: I have us on the map. Keep this heading.');}
  const M=L.map(([k,q])=>[k,q.filter(lineOk)]).filter(q=>q[1].length);if(!M.length)return false;const[k,q]=pick(M);PLN.sd['k'+k]=mt;radio(pick(q));return true;}
/* ---- enjin sihat ditutup: kawan nampak, juruterbang tanya, kemudian hidupkan sendiri ---- */
function plnCut(i,why){if(TRN.on||NET.role||state!=='play'||!plnOff(i)||why)return;PLN.c[i]={t:0,s:0,f:Math.max(0,P.fd||0),d:0};PLN.n++;PLN.ex++;}
function plnRun(i){if(TRN.on||NET.role||state!=='play')return;const c=PLN.c[i];delete PLN.c[i];
  if(UDN.on&&UDN.k==='back'&&UDN.w==='eng'&&!plnBad()){UDN.on=false;$('udg').style.display='none';document.body.classList.remove('fg');udDn().eng=0;PLN.q.push([2,pick(['Pilot: She is running again. Forget my question. We go on.','Pilot: Good, we have her back. We go on.'])]);return;}
  if(mis.abortAlone){if(!PLN.sd.ab){PLN.sd.ab=1;PLN.q.push([2.2,PLN.jet?pick(['Pilot: She is running again, but the bombs are gone and so is the group. We keep going home.','Pilot: Good, she is back. Too late for the target. We still go home.']):'Pilot: Good, she is back. The group is too far ahead now. We still go home.']);}return;}
  if(c&&!c.ai)PLN.q.push([1.8,pick(['Pilot: Good. Leave her running.','Pilot: That is better. Now leave her alone.'])]);else if(!c)PLN.q.push([1.8,pick(['Pilot: Good work. She is pulling again.','Pilot: I can feel her. Good work.'])]);}
function plnEng(dt){for(const k in PLN.c){const i=+k,c=PLN.c[k];if(P.e[i]>0||!plnOff(i)){delete PLN.c[k];continue;}c.t+=dt;c.f=Math.max(c.f,P.fd||0);if(!RUT.on||PLN.tn)tcCap(1);else tcCap(1);
    const w=i<2?(DE?'Hans':'Zeke'):(DE?'Heinz':'Eddie');
    if(c.s===0&&c.t>2.6){c.s=1;const o=pick(['Zeke: The propeller on this side just stopped. Are we hit?','Zeke: Something stopped on my side. I see no smoke.'].map(q=>i<2?q:q.replace('Zeke','Eddie')));if(PLN.n<2&&lineOk(o))radio(o);}
    else if(c.s===1&&c.t>7){c.s=2;radio(PLN.n<2?pick(['Pilot: Who shut that engine down? There is nothing wrong with her. Start her again.','Pilot: That was a good engine. Start her up again.']):pick(['Pilot: Not again. Start that engine.','Pilot: I need that engine. Start her now.']));tlAdd(`${ENGU(i)} was healthy. The pilot wants it back`);}
    else if(c.s===2&&c.t>24){c.s=3;radio(pick(['Pilot: We are losing speed. I am starting her myself.','Pilot: Never mind. I will do it from up here.']));}
    else if(c.s===3&&c.t>28){c.ai=1;const m=Math.round(c.f/10)*10;juPair(P.e,i,JU.sv[i]);JU.ft[i]=JU.wm[i]=0;JU.sv[i]=0;JU.pw[i]=1;recomputeHp(P);sfxClunk(.5);delete PLN.c[k];tlAdd(`The pilot started ${ENGU(i).toLowerCase()} again`);czHit('cut',false,`${czEng(i)} was healthy and somebody shut it down`,m>=30?`We fell ${m} m behind the group before the pilot started it again`:'The pilot had to start it again himself');
      if(PLN.n>=3){PLN.lock=1;if(JU.on)juOff();PLN.q.push([2.5,'Pilot: That is enough. Nobody touches the engines but me.']);show('THE PILOT HAS THE ENGINES');}}}
  /* enjin yang benar-benar hilang */
  const b=plnBad();if(b>PLN.bn){PLN.bt=mt;plnAlarm(75);}PLN.bn=b;}
/* ---- berpatah balik ---- */
function plnMin(){const m=(routeL-rs)*KMU/5.2;return m<7?'Five minutes':m<13?'Ten minutes':m<20?'A quarter of an hour':m<40?'Half an hour':m<52?'Three quarters of an hour':m<75?'An hour':m<105?'An hour and a half':m<150?'Two hours':'Three hours';}
function plnHome(solo){const c=nvAt(),c2={x:c.x,y:c.y},h0=Math.atan2(c.hx,c.hy);PLN.sd.x=sgWhere();
  rpts=[c2,c2,c2,c2,BASE];rcum=[0,0,0,0,Math.hypot(BASE.x-c2.x,BASE.y-c2.y)];routeL=rcum[4];sT=0;rs=.01;/* bukan 0: kaki kosong tiada arah */NV.off=NV.oe=NV.c=0;NV.sf=0;NV.lg=4;NV.nf=rnd(20,34);rstate='out';wstate='fight';
  const h1=Math.atan2(BASE.x-c2.x,BASE.y-c2.y);let a=Math.atan2(Math.sin(h1-h0),Math.cos(h1-h0));if(Math.abs(a)>2.9)a=Math.abs(a)*(Math.random()<.5?1:-1);
  PLN.A=Math.abs(a);PLN.s=a<0?1:-1;/* +1 = ke kiri */PLN.t=0;PLN.psi=0;PLN.px=PLN.pz=0;PLN.tn=PLN.A>.15?1:0;SX.home=3;PLN.ex++;if(!plnDeep()&&RG.j&&!RG.on)RG.j=null;PLN.so=solo?1:0;plnAlarm(PLN.A/.06+(solo?45:5));
  if(!solo)return;
  SG.sep=true;SG.on=true;SG.t=4;SG.decT=Math.max(SG.decT,rnd(30,45));if(RG.j&&RG.j.k==='esc'&&!RG.on)RG.j=null;mis.abortAlone=1;tlAdd('Turned back alone');
  for(const w of wingmen)if(w.ok&&w.state==='form'){w.sep=true;w.jn=null;w.bk=w.m.position.clone();}for(const f of sqShips)if(f.ok&&f.state==='form'&&f.q<2)f.bk=f.m.position.clone();
  if(escorts.length>1){let k=0;for(const e of escorts)if(e.state==='fly'){if(k++){e.state='bye';e.byeT=0;e.tgt=null;}else{e.gd=P;e.gT=1e4;}}PLN.q.push([PLN.A/.06+4,'Mustang: Big friend, we see you. One of us is staying with you.']);}
  const L=PLN.s>0;PLN.q.push([1.2,L?'Pilot: Turning left, out of the group. Hold on.':'Pilot: Turning right, out of the group. Hold on.']);
  if(bombDropped)return;const x=PLN.sd.x;
  if(x==='eng')PLN.q.push([PLN.A/.12+4,DE?'Karl: The bombs stay on board. We are over our own people.':'Frank: The bombs stay on board. We are over our own people.']);
  else{PLN.jt=PLN.A/.12+6;PLN.q.push([PLN.jt-3,x==='sea'?'Frank: Open water below. Doors open, bombs are safe.':'Frank: Nothing but empty country below. Letting them go.']);}}
/* kapal lain terus lurus: kedudukan mereka dalam bingkai kita yang sedang berpusing */
const _plV=new THREE.Vector3(),_plY=new THREE.Vector3(0,1,0);
function plnShip(T){const m=T.m,p=T.bk,D=PLN.t*90;_plV.set(p.x-PLN.px,p.y,p.z-D-PLN.pz).applyAxisAngle(_plY,-PLN.psi);m.position.copy(_plV);m.rotation.y=-PLN.psi;m.rotation.z=m.rotation.z*.4;if(_plV.lengthSq()>4200*4200){m.visible=false;T.gone2=1;}else m.visible=true;}
/* dunia di luar formasi yang memakai bingkai kita (hujan, menara awan, asap jatuh): ikut pusingan semasa membelok, lurus semula selepasnya */
const WFL=new THREE.Group();WORLD.add(WFL);const plnFl2=(x,z,o)=>{const c=Math.cos(PLN.d),s=Math.sin(PLN.d);o.x=x*c-z*s;o.z=x*s+z*c;return o;},_plO={x:0,z:0};
function plnRot(o){plnFl2(o.x,o.z,_plO);o.x=_plO.x;o.z=_plO.z;}
function plnStep(dt){PLN.d=0;if(state!=='play'){if(PLN.tn)PLN.tn=0;return;}
  if(PLN.tn){tcCap(1,'TURNING HOME');PLN.t+=dt;const left=PLN.A-Math.abs(PLN.psi),am=PLN.so?.50:.32;EV.dir=PLN.s;EV.amp=Math.min(am,.03+left*.62);EV.t=0;EV.dur=2;
    const r=Math.tan(EV.b)*9.8/90*dt,q=PLN.s*r>left?PLN.s*left:r;PLN.d=q;PLN.psi+=q;ASM.psi=PLN.psi;PLN.px-=Math.sin(PLN.psi)*90*dt;PLN.pz-=Math.cos(PLN.psi)*90*dt;
    for(const w of WFL.children)plnRot(w.position);for(const T of TRP.T||[])if(T.x!==undefined)plnRot(T);
    if(left<.012||PLN.t>140){PLN.tn=0;EV.t=1e3;PLN.eta=1;PLN.sd.kn=mt;if(!DE)PLN.q.push([1.5,'Ray: On the heading for home. '+plnMin()+' to go.']);else PLN.q.push([1.5,'Karl: On the heading for home. '+plnMin()+' to go.']);}}
  else if(ASM.on)return;else if(PLN.t&&PLN.so&&PLN.t<150){PLN.t+=dt;PLN.px-=Math.sin(PLN.psi)*90*dt;PLN.pz-=Math.cos(PLN.psi)*90*dt;}
  WFL.rotation.y=ASM.on?0:ASM.psi;
  if(PLN.jt>0&&(PLN.t>PLN.jt||!PLN.tn)&&!RUT.tk){PLN.jt=0;PLN.jet=1;BAY.left=BAY.tot||8;BAY.close=15;const nb=BAY.tot||8;for(let i=0;i<nb;i++){const o=bayBomb(P.m,i,5+i*(DE?.20:.17),true,rnd(-.8,.8));o.junk=1;o.dud=1;}mis.jet=1;tlAdd(PLN.sd.x==='sea'?'Bombs dropped safe in the sea':'Bombs dropped safe on open ground');PLN.q.push([9,'Dan: Bomb bay clear. All of them are gone.']);}
  for(let i=PLN.q.length-1;i>=0;i--){const q=PLN.q[i];if((q[0]-=dt)<=0){PLN.q.splice(i,1);if(lineOk(q[1]))radio(q[1]);}}
  if(rstate!=='out')PLN.ot=mt;
  if(!TRN.on&&!NET.role)plnEng(dt);}
/* selepas misi: apa jadi dengan yang lain */
const plnNote=()=>{if(!mis||!mis.abortAlone)return'';const n=wingmen.filter(w=>w.ok&&w.sep).length;return`We turned back alone${mis.jet?', bombs dropped safe':bombDropped?'':', bombs still on board'}. ${n?`The other ${n} went on to the target and landed later`:''}`.trim();};
/* ================= PENAPIS KEBENARAN =================
   Ayat yang mendakwa sesuatu tentang keadaan sekarang hanya disebut bila ia benar. [corak, syarat] */
const plnMnt=s=>(s-rs)*KMU/5.4,plnQt=()=>flakRate<.35&&!queue.length&&!fighters.some(f=>f.state==='fly'&&f.kind!=='escort'&&f.m.position.lengthSq()<9e6);
const PLT=[[/Fuel looks even/,()=>Math.abs(smDif())<.04&&!JU.xa&&!P.leak[0]&&!P.leak[1]],[/Sight is level/,()=>!!RWT.lv],[/Engines are singing|Listen to those engines/,()=>EGI.every(i=>P.e[i]>80)],[/[Nn]umber (three|3) sounds/,()=>P.e[2]<80],[/left Jumo sounds/,()=>P.e[0]<80],
 [/Tail is quiet|Ball is quiet|Empty sky below|quiet is the worst|quiet minute|Quiet sky|Quiet again/,()=>plnQt()],[/when you stop shooting|ears are still ringing/,()=>plnQt()&&stats.shots>20],
 [/river bend|follow the river|a river\./,()=>landF>.5&&weather!=='fog'&&weather!=='over'],[/Forty minutes to the coast/,()=>rstate==='in'&&!tlCi&&plnMnt(rcum[1])>28&&plnMnt(rcum[1])<52],
 [/Everything steady up here|Gauges look good|running warm but steady/,()=>!plnBad()&&P.hp>70],[/white cliffs|England looks like a garden/,()=>plnDeep()||plnCo(60,.6)],[/(fighters|little friends|escort).*(should be here|in sight|never showed)|no little friends/i,()=>!SG.sep&&!mis.recalled&&!escOn],[/Take five|Just checking on you|I needed that|squeeze over|heat from up front|still owe me|better get you home|when it is over|wake you myself/,()=>!plnEm()],[/Sight is level/,()=>rs>sT*.5],[/Stay in formation/,()=>!SG.sep&&wingmen.some(w=>w.ok&&!w.sep)],[/How long until the target|wait for the initial point|Sight is level|Waiting for the target|waiting for us at the target|hit it right|ruin somebody|Bomb run is the longest|bomb run is the longest/,()=>rstate==='in'&&!mis.recalled&&!bombDropped],
 [/How long until the coast/,()=>rstate==='in'?!tlCi:rstate==='out'],[/Bomb bay is empty|Bombs are away|Bombs gone|Only halfway/,()=>bombDropped],[/flying heavy|Once I drop these/,()=>!bombDropped&&!PLN.jet],
 [/heated suit|Forty below|freezing|My toes|feet went numb|cannot feel my|Frost on|breath freez|feel dizzy|oxygen tastes|your oxygen|cold little egg|boots are frozen/,()=>AL>3000||JV],[/six miles up/,()=>AL>6500||JV],
 [/Contrails behind|white road behind|heavy contrails/,()=>ctrF()>.15],[/Visibility is excellent|Blue sky everywhere|Beautiful day|Sun on the wings|Sun is on the glass/,()=>(weather==='clear'||weather==='dawn')&&!(TC.e<0)],
 [/Wind has shifted|Wind is pushing/,()=>Math.hypot(windV.x,windV.y)>.05],[/Tailwind/,()=>{const q=routeAt(rs);return windV.x*q.hx+windV.y*q.hy>.02;}],[/closing in behind us/,()=>weather!=='clear'&&weather!=='dawn'],
 [/Little [Ff]riends (up|are with)|I count four of ours|fighter boys|High cover|right above you|Messerschmitts are with|Our fighters fly|Once the escort turns/,()=>escorts.some(e=>e.state==='fly')],[/I count four of ours/,()=>escorts.length===4],
 [/Third mission on this ship/,()=>!!camp&&camp.m===2],[/tight in formation|Formation is looking good|Keep it tight|drifting high|holding station|off your (left|right) wing|clean formation|Fortress to fortress/,()=>!SG.sep&&wingmen.some(w=>w.ok&&!w.sep&&Math.abs(w.base.z)<250)],
 [/drifting high/,()=>(P.fy||0)<-3],[/Anyone see Hawk/,()=>{const h=wingmen.find(w=>w.name==='Hawk');return!!h&&!SG.sep&&(!h.ok||Math.abs(h.base.z)>250);}],[/Smooth air|Altitude is steady|Altitude holding|Holding steady/,()=>!(climbV>0)&&!((P.sink||0)>.4)&&RB.k<.2],
 [/over the continent/,()=>rstate==='in'&&!tlCi],[/off the planned track/,()=>Math.abs(NV.off)*KMU>4],[/Channel is flat/,()=>landF<.5],[/even in August/,()=>!!camp&&new Date(camp.date).getUTCMonth()===7],[/There is the French coast/,()=>rstate==='out'&&rs>routeL*.75],
 [/under the clouds/,()=>weather==='over'||weather==='haze'||weather==='fog'],[/like new\. Not a scratch|Not a scratch on us/,()=>holeS.length===0&&!plnBad()],[/on the way home|Just the trip home/,()=>rstate==='out']];
function plnTrue(m){if(state!=='play'||!mis||TRN.on||NET.role==='client'||rstate==='form')return true;for(const[r,f]of PLT)if(r.test(m)){try{if(!f())return false;}catch(e){}}return true;}
/* baris santai: sekali sahaja setiap misi */
const PLU=new Set(),plnOnce=m=>!PLU.has(m);
const PLX=/crank you around|I owe you one|did not get me this time|I hate this part|cannot feel my hands any more/i;
function plnSaid(m){if(state!=='play'||TRN.on||rstate==='form')return true;if((CHAT.includes(m)||PLX.test(m))&&PLU.has(m))return false;if(PLX.test(m)){const t=m.replace(/^[^:]+: /,'');if(PLU.has(t))return false;PLU.add(t);}PLU.add(m);return true;}
/* jarak ke pantai musuh sebenar pada laluan */
const plnCo=(km,k)=>rs>Math.max(rcum[1]*k,rcum[1]-km/KMU)&&rs<rcum[1];
