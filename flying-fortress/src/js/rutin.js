/* ---------- PANDANGAN KRU: tengok melalui mata seorang kru semasa dia buat rutin ----------
   Setiap kru ada laluan (m) dengan hentian bernama, tugas rawak bila tenang, dan susunan khas semasa bomb run. Bila pejuang datang dia lari ke senapang dan pemain ambil alih turret itu. */
const RUT={p:new THREE.Vector3(),gun:false,on:false,k:-1,a:null,s:0,to:0,v:0,yaw:0,pit:0,q:[],cur:null,t:0,lt:0,li:0,ph:0,dk:0,dT:0,sx:0,sv:0,sr:0,srv:0,seq:'',last:'',uy:0,up:0,ut:0,sayT:-99,fl:-99,al:0,h:0};
/* p = laluan [x,y,z] (z dalam meter); s = indeks hentian; b = arah asal bila duduk */
const PILD={name:'Co-pilot',full:'Co-pilot',hurt:0,dead:false,ox:0,bd:0,burst:0},PILC={name:'Pilot',full:'Pilot',hurt:0,dead:false,ox:0,bd:0,burst:0};const crw=k=>CREW[k]||(k===9?PILD:PILC);   /* juruterbang tiada dalam senarai gunner */
const WBOX={2:[-.52,-.425,1.66,0],3:[.54,-.375,3.62,1]};
const NRH0=DE?[-.110,-.235,-7.600]:[.235,-.352,-10.120];   /* tombol kanan teropong bom; tangan kiri NRH[1] (norden.js) */
const RUTA=DE?[
 {k:0,nm:'WILLI',job:'RADIO',full:'RADIO OPERATOR',f:[-.74,-.74,-.74,-.74,-1.16],hs:[.27,.2,-3.52],p:[[0,.44,-3.42],[-.19,.34,-2.76],[0,.48,-2.80],[0,.44,-1.84],[0,-.30,-1.40]],s:{bay:0,set:1,seat:2,aft:2,help:4},
  T:[['set','At the FuG 10 set',[[[-.42,.12,-3.21],2.8,'knob',[-.44,.10,-3.205]],[[-.62,-.27,-2.84],3.6,'key',[-.60,-.238,-2.845],1],[[-.64,-.28,-2.98],4.6,'pen',[-.60,-.279,-3.0]],[[.40,.10,-3.21],2.4,'knob',[.38,.08,-3.205]]],'Dan: Log entry made. Nothing but static out here.'],
     ['seat','Watching the sky aft',[[[.0,1.2,-1.2],2.2],[[-3,2.0,1],2.6],[[3,1.6,2],2.6],[[0,1.30,-1.9],1.4]],'Dan: Nothing behind us. I keep looking.'],
     ['bay','Checking the bomb cells',[[[-.42,-.05,-4.2],4.0,'torch',[.27,.2,-3.52]],[[.42,-.05,-4.3],4.0,'torch',[.27,.2,-3.52]],[[0,.2,-6.5],1.4]],'Dan: Racks look good. All bombs secure.'],
     ['aft','Looking in on the beam gunners',[[[-.30,.25,-.44],2.0],[[.30,.25,-.44],2.0],[[0,-1.0,-.8],2.0]],'Dan: All quiet in the back. Hands are cold, guns are warm.']]},
 {k:1,nm:'OTTO',job:'ENGINEER',full:'FLIGHT ENGINEER',f:[-.74,-1.16,-1.0,-.86,-.74,-.67],p:[[0,.46,-1.84],[0,-.36,-1.25],[0,.30,-.22],[0,.36,.38],[0,.42,.75],[0,.38,1.7]],s:{near:0,gon:2,sub:2,mid:2,aft:4,tail:5},
  T:[['aft','Counting spare drums',[[[.66,.10,.60],4.4,'count',[.60,.11,.60],1,0,[[.612,.115,1.09],[.612,.115,.838],[.612,.115,.584],[.60,-.10,.838]]],[[-.66,.10,.85],4.4,'count',[-.60,.11,.85],0,0,[[-.612,.115,.584],[-.612,.115,.838],[-.612,.115,1.09],[-.60,-.10,.838]]]],'Hank: Plenty of ammunition left back here.'],
     ['gon','Looking down past the gondola',[[[0,-1.9,2.2],2.8],[[1.2,-1.5,1.6],2.4],[[-1.2,-1.5,1.6],2.4]],'Hank: Engines are running warm but steady.'],
     ['tail','Checking the oxygen bottles',[[[.585,-.07,1.885],3.0,'knob',[.585,-.062,1.885],1],[[-.585,-.07,1.885],3.0,'knob',[-.585,-.062,1.885]],[[-.60,-.07,1.60],2.6,'knob',[-.60,-.062,1.60]]],''],
     ['tail','Checking the control cables',[[[.60,.54,1.62],3.4,'hold',[.595,.545,1.62],1,.30],[[-.60,.54,1.62],3.4,'hold',[-.595,.545,1.62],0,.30],[[0,.72,2.6],2.0]],'Hank: Control cables look fine back here.']]},
 {k:5,nm:'KARL',job:'OBSERVER',full:'OBSERVER · BOMBARDIER',f:[-.47,-.47,-.47,-.47],p:[[.17,.02,-7.62],[.12,.20,-7.25],[.14,.46,-6.6],[.24,.52,-5.98]],s:{sight:0,seat:1,up:3},
  T:[['seat','Studying the ground',[[[.1,-.6,-9],2.6],[[-2,-1.2,-9],2.2],[[2,-1.4,-9],2.2],[[-.16,-.35,-7.62],1.8]],'Frank: Visibility is good. I can follow the river.'],
     ['sight','Setting the Lotfe sight',[[[-.16,-.18,-7.47],3.0,'sight',NRH0],[[.1,-1.2,-9],2.4],[[0,.2,-10],1.6]],'Frank: Sight is level. Waiting for the target.'],
     ['up','Comparing the map with the pilot',[[[.60,-.18,-6.02],3.2],[[-.27,.66,-5.85],2.0],[[.60,-.18,-6.02],2.0]],'Frank: On course. Hold this heading.']]},
 ...[2,3].map(k=>{const s=k===2?-1:1;return{k,fx:1,nm:k===2?'HANS':'HEINZ',job:k===2?'BEAM L':'BEAM R',full:'BEAM GUNNER',f:[-.73,-.72,-.72],hs:[s*.66,.36,-.30],p:[[s*.30,.50,-.44],[s*.32,.48,-.74],[s*.33,.46,-1.05]],s:{gun:0,stand:0,box:2},
  T:[['gun','Watching his sector',[[[s*9,.5,-6.6],3.2],[[s*9,1.3,-7.8],2.8],[[s*9,.9,-5.4],3.0]],k===2?'Zeke: I swear the clouds down there look like mashed potatoes.':'Eddie: Do the veterans ever stop being afraid?'],
     ['box','Checking his drums',[[[s*.68,.04,-1.365],9.4,'drum',[s*.66,.05,-1.365],s<0?0:1]],''],
     ['stand','A word with the other gunner',[[[-s*.30,.50,-.44],3.4],[[-s*8,.3,-1],2.2]],'']]};}),
 {k:8,fx:1,nm:'PILOT',job:'LEFT SEAT',full:'PILOT',f:[-.38,-.38],p:[[-.27,.71,-5.78],[-.27,.71,-5.75]],s:{seat:0},
  T:[['seat','Flying the formation',[[[-.2,.55,-14],3.6,'yoke',[-.12,.385,-6.105]],[[-7,1.0,-12],2.6,'yoke',[-.12,.385,-6.105]],[[7,.8,-12],2.4,'yoke',[-.12,.385,-6.105]]],'Pilot: Engines are singing nicely. Let us keep her that way.'],
     ['seat','Trimming the throttles',[[[-.56,.15,-5.90],3.4,'thr',[-.560,.175,-5.905],1],[[-6,.3,-6.5],2.0,'thr',[-.560,.175,-5.905],1]],''],
     ['seat','Reading the instruments',[[[-.30,.915,-6.30],3.0,'yoke',[-.12,.385,-6.105]],[[-.70,.17,-5.92],2.4,'yoke',[-.12,.385,-6.105]]],'']]}
]:[
 {k:7,nm:'DAN',job:'RADIO',full:'RADIO OPERATOR',f:[-.62,-.62,-.62,-.88,-.88,-.88,-.80,-.79,-.79,-.79,-.79],hs:[.27,.18,-1.98],p:[[0,.44,-2.06],[.03,.44,-1.86],[.30,.70,-1.60],[-.15,.36,-1.64],[-.20,.17,-1.30],[-.17,.40,-.93],[.02,.42,-.72],[.44,.42,-.32],[.66,.42,.02],[.46,.50,.68],[0,.56,1.95]],s:{bay:0,desk:4,win:2,aft:9,help:10,sub:10},
  T:[['desk','Working the liaison set',[[[-.60,.17,-1.34],2.8,'knob',[-.52,.17,-1.34]],[[-.48,-.18,-1.20],3.6,'key',[-.462,-.150,-1.19]],[[-.52,-.22,-1.53],4.6,'pen',[-.48,-.194,-1.53]],[[-.60,.10,-1.05],1.8]],'Dan: Log entry made. Nothing but static out here.'],
     ['win','Watching the sky through the hatch',[[[1.5,2.6,-.4],2.8],[[-1.6,2.6,-.2],2.6],[[-.1,2.3,1.6],2.0]],'Dan: Sky above us is clear.'],
     ['bay','Checking the bomb bay',[[[-.40,.0,-2.9],4.0,'torch',[.27,.18,-1.98]],[[.40,.0,-2.9],4.0,'torch',[.27,.18,-1.98]],[[0,.2,-5],1.4]],'Dan: Racks look good. All bombs secure.'],
     ['aft','Looking in on the waist gunners',[[[-.3,.2,2.6],2.0],[[.3,.2,2.6],1.8],[[0,-.6,1.6],1.8]],'Dan: All quiet in the back. Hands are cold, guns are warm.']]},
 {k:0,nm:'HANK',job:'ENGINEER',full:'FLIGHT ENGINEER',f:[-.2,-.2,-.2,-.2,-.2,-.2],p:[[0,.76,-6.80],[.12,.74,-6.50],[.18,.70,-6.10],[.09,.76,-5.40],[-.11,.90,-4.76],[.02,.46,-4.32]],by:{ck:0},s:{ck:0,aux:4,bay:5},
  T:[['ck','Reading the engine gauges',[[[0,.32,-7.75],2.8,'grip',[.24,.40,-6.86]],[[-4,.5,-9.2],2.2,'grip',[.24,.40,-6.86]],[[4,.5,-9.2],2.2,'grip',[.24,.40,-6.86]],[[.03,.27,-7.42],2.4,'knob',[.025,.290,-7.42]]],'Hank: Engines are running warm but steady.'],
     ['ck','Calling out speed with the pilots',[[[-.19,.27,-7.93],2.0],[[-.3,.80,-9],2.6],[[.19,.27,-7.93],1.6]],'Hank: Oxygen is good up front. Everybody stay on your masks.'],
     ['aux','Checking the fuel valves',[[[-.47,.20,-4.62],4.2,'val',[-.47,.215,-4.62],0,0],[[-.50,.05,-4.97],2.2,'val',[-.47,.215,-4.62],0,0],[[-.47,.20,-4.82],3.4,'val',[-.47,.215,-4.82],0,1]],'Hank: Fuel looks even on both sides. The valves stay shut.'],
     ['bay','Checking the bomb bay',[[[.40,.05,-3.2],4.0,'torch',[-.275,.30,-4.20]],[[-.40,-.05,-3.2],4.0,'torch',[-.275,.30,-4.20]]],'Dan: Racks look good. All bombs secure.']]},
 {k:5,nm:'FRANK',job:'BOMBARDIER',full:'BOMBARDIER',f:[-.72,-.72,-.72,-.72],p:[[0,.08,-9.74],[.08,.17,-9.50],[.31,.22,-9.40],[.24,.24,-9.08]],by:{map:1.15},s:{sight:0,seat:1,map:3},
  T:[['seat','Studying the ground',[[[0,-.5,-12],2.6],[[-2,-1.4,-12],2.2],[[2,-1.4,-12],2.2]],'Frank: Visibility is good. I can follow the river.'],
     ['sight','Setting the Norden sight',[[[-.05,-.19,-10.13],3.2,'sight',NRH0],[[0,-1.6,-12],2.2,'sight',NRH0],[[-.8,-.2,-9.9],2.4,'sw',[-.62,-.12,-9.88],1]],'Frank: Sight is level. Waiting for the target.'],
     ['map','Checking the map with the navigator',[[[-.74,-.06,-8.93],3.6,'point',[-.16,.02,-8.86]],[[-.42,.30,-9.2],2.0],[[-.74,-.06,-8.93],2.2,'point',[-.16,.02,-8.86]]],'Frank: On course. Hold this heading.']]},
 ...[2,3].map(k=>{const s=k===2?-1:1;return{k,fx:1,nm:k===2?'ZEKE':'EDDIE',job:k===2?'WAIST L':'WAIST R',full:'WAIST GUNNER',f:[-.79,k===2?-.79:-.76,k===2?-.80:-.73],hs:[s*.62,.42,2.95],p:[[s*.27,.46,2.26],[s*.23,.44,k===2?2.0:2.8],[s*.17,k===2?.30:.36,k===2?1.84:3.46]],s:{gun:0,stand:0,box:2},
  T:[['gun','Watching his sector',[[[s*9,-.6,2.2],3.2],[[s*9,.4,-1.2],2.8],[[s*9,.3,5.6],3.0]],k===2?'Zeke: My feet went numb an hour ago. I am pretty sure they are still attached.':'Eddie: Do the veterans ever stop being afraid?'],
     ['box','Checking his ammunition',[[[s*.60,k===2?-.44:-.36,k===2?1.50:3.80],10.6,'belt',[s*.60,-.40,k===2?1.50:3.80]],[[s*.6,-.2,2.0],3.0,'susur',[s*.62,-.25,k===2?1.75:3.55],k===2?1:0]],''],
     ['stand','A word with the other gunner',[[[-s*.30,.50,2.26],3.4],[[-s*8,.3,2.2],2.2]],'']]};}),
 {k:8,fx:1,nm:'PILOT',job:'LEFT SEAT',full:'PILOT',f:[-.2,-.2],p:[[-.40,.82,-7.12],[-.40,.82,-7.09]],s:{seat:0},
  T:[['seat','Flying the formation',[[[-.3,.75,-16],3.6,'yoke',[-.235,.57,-7.462]],[[-7,1.1,-13],2.6,'yoke',[-.235,.57,-7.462]],[[7,.9,-13],2.4,'yoke',[-.235,.57,-7.462]]],'Pilot: Engines are singing nicely. Let us keep her that way.'],
     ['seat','Setting the throttles',[[[-.03,.33,-7.715],3.4,'thr',[-.030,.335,-7.715]],[[0,.27,-7.93],2.0,'thr',[-.030,.335,-7.715]]],''],
     ['seat','Reading the instruments',[[[-.40,.27,-7.93],3.0,'yoke',[-.235,.57,-7.462]],[[.19,.27,-7.93],2.4,'yoke',[-.235,.57,-7.462]]],'']]},
 {k:9,fx:1,nm:'CO-PILOT',job:'RIGHT SEAT',full:'CO-PILOT',f:[-.2,-.2],p:[[.40,.82,-7.12],[.40,.82,-7.09]],s:{seat:0},
  T:[['seat','Watching the engines',[[[9,.2,-9.5],3.0],[[3.4,.0,-9.5],2.4],[[.19,.27,-7.93],2.6]],''],
     ['seat','Setting the mixture',[[[.03,.28,-7.62],3.4,'thr',[.045,.315,-7.590],1],[[.10,.27,-7.93],2.0,'thr',[.045,.315,-7.590],1]],''],
     ['seat','Holding the controls',[[[.3,.75,-16],3.4,'yoke',[.565,.57,-7.462]],[[7,1.0,-12],2.4,'yoke',[.565,.57,-7.462]],[[-6,.9,-13],2.4,'yoke',[.565,.57,-7.462]]],'']]},
 {k:6,fx:1,nm:'RAY',job:'NAVIGATOR',full:'NAVIGATOR',f:[-.80,-.78],p:[[-.40,.10,-9.22],[-.12,.20,-8.80]],by:{table:1.25},s:{gun:0,table:1},
  T:[['table','Plotting the course',[[[-.62,-.14,-8.76],4.2,'plot',[-.52,-.085,-8.74]],[[-.72,.20,-8.55],1.6],[[-.62,-.14,-8.70],3.4,'plot',[-.52,-.085,-8.74]]],'Ray: Landmark below, river bend. We are exactly on course.'],
     ['gun','Taking a sight through the side window',[[[-9,-3.0,-12],3.4],[[-9,-.4,-14],2.6]],'Ray: Tailwind is helping us a little. Small mercies.'],
     ['table','Checking the radio compass',[[[-.50,.16,-8.46],3.6,'knob',[-.50,.12,-8.462]],[[-.62,-.10,-8.62],2.2,'dua',[-.425,-.090,-8.80],0,0,[-.425,-.090,-8.47]]],'']]},
 {k:1,fx:1,bl:1,nm:'JACK',job:'BALL',full:'BALL TURRET GUNNER',f:[-1.9,-.80],p:[[0,-1.50,-.10],[.40,-.10,.98]],s:{gun:0,rest:1},
  T:[['gun','Curled up in the ball',[[[0,-3,-4],4.5],[[0,-4,4],3.5]],'Jack: Down here the world looks like a map somebody forgot to finish.']]},
 {k:4,fx:1,nm:'WALT',job:'TAIL',full:'TAIL GUNNER',f:[-.19,-.46,-.48],p:[[0,.74,10.12],[0,.36,9.75],[0,.22,9.42]],s:{gun:0,box:2},
  T:[['gun','Watching behind the formation',[[[0,.5,30],3.2],[[-14,1.5,26],2.8],[[14,2.5,26],2.8]],'Walt: Tail is quiet. Too quiet for my liking.'],
     ['box','Checking his ammunition',[[[.40,-.08,9.07],10.6,'belt',[.40,-.065,9.07]]],'']]}
];
/* susunan semasa bomb run; 'open' tunggu pintu, 'drop' ikut bom jatuh, 'gone' periksa rak kosong */
const RUTBAY=(z,s)=>[['bay','Doors are opening',[[[-.2,-1.1,z],2.2],[[.5,.1,z-.1],1.6],[[-.5,.1,z-.1],1.6]],'','open'],['bay','Standing by at the racks',[[[.32,-3,z+.1],2.4],[[-.32,-3,z+.1],2.4],[[-.46,0,z],1.2],[[.46,0,z],1.2]],'','wait'],['bay','Watching the bombs go',[[[.3,-4,z+.3],1]],'','drop'],['bay','Checking the empty racks',[[[-.46,.1,z],1.2],[[.46,.1,z],1.2],[[0,-3,z+.2],1.4]],'','gone']];
const RUTB={gon:[['gon','Looking down through the glass',[[[0,-3,2.4],2],[[.6,-3,2.0],2]],'','open'],['gon','Standing by under the belly',[[[-.5,-3,2.2],2.4],[[0,-1.9,2.2],2]],'','wait'],['gon','Watching the bombs go',[[[0,-4,2.6],1]],'','drop'],['gon','Counting the hits',[[[0,-5,5],4]],'','gone']],bay:RUTBAY(DE?-4.4:LB4?-1.6:-3.0),sight:DE?[['sight','Switches on, sight running',[[[-.16,-.34,-7.60],2.0,'knob',[-.050,-.38,-7.62],1],[[.1,-2,-9.6],2.0]],'Frank: Rack switches are on. A little left. Hold it there.','open'],['sight','Tracking the target',[[[.1,-3,-10],3.0],[[-.05,-.4,-8.2],2.0]],'','wait'],['seat','Watching the bombs go',[[[.1,-5,-8.6],1]],'','drop'],['seat','Counting the hits',[[[.1,-6,-8.0],4]],'','gone']]
  :[['sight','Switches on, doors open',[[[-.8,-.2,-9.9],2.4,'sw',[-.62,-.12,-9.88],1],[[0,-.16,-10.32],2.4,'two',[.105,-.165,-10.21]]],'Frank: Rack switches are on. A little left. Hold it there.','open'],['sight','Tracking the target',[[[0,-.16,-10.32],3.2,'two',[.105,-.165,-10.21]],[[0,-2.2,-12.4],2.4,'two',[.105,-.165,-10.21]]],'','wait'],['seat','Watching the bombs go',[[[0,-5,-11.4],1]],'','drop'],['seat','Counting the hits',[[[0,-6,-11],4]],'','gone']]};
const RUTL={};function rutCv(a){if(RUTL[a.k])return RUTL[a.k];const v=a.p.map(q=>new V3(q[0],q[1],q[2])),cv=new THREE.CatmullRomCurve3(v,false,'centripetal'),d=[0];const tot=cv.getLength(),n=v.length-1,L=cv.getLengths(n*40);for(let i=1;i<=n;i++)d.push(L[i*40]);return RUTL[a.k]={cv,tot:L[n*40],d};}
function RUTSAY(t,m){if(NET.role==='client')return;setTimeout(()=>{if(state==='play')radio(m);},t*1000);}
function rutSay(m,gap){if(!m||NET.role==='client'||mt-RUT.sayT<(gap||0))return;RUT.sayT=mt;radio(m);}
const rutNear=()=>{for(const f of fighters)if(f.state==='fly'&&f.kind!=='escort'&&f.m.position.lengthSq()<1500*1500)return true;return false;};
/* semasa bomb run hanya bombardier (dan orang yang menendang bom tersangkut) terikat pada kerja bom; semua gunner lain kekal di senapang bila ada pejuang */
const rutBz=k=>rutBomb()&&k===5;
const rutBomb=()=>state==='play'&&(rstate==='bomb'||bombDropped&&BAY.close>0);
/* boleh dibuka bila-bila dalam misi: parkir, taxi, takeoff, berkumpul, terbang, landing, taxi balik */
const rutOk=()=>INT.ok&&!!KRON.v&&(state==='play'||state==='takeoff'||(state==='landing'&&landPh!=='done'));
/* masa laju di landasan semua orang pegang tempat masing-masing */
const rutBrace=()=>state==='takeoff'?(tkPh==='runup'||tkPh==='roll'||tkPh==='climb'):state==='landing'?(landPh==='approach'||landPh==='rollout'):false;
const RUTBR=DE?{0:['seat',[[0,1.2,1],3],[[-2,1.4,1],2.4]],1:['aft',[[0,.30,-2],4,'hold',[.595,.262,.66]],[[.9,.45,-.75],2.4,'hold',[.595,.262,.66]]],5:['seat',[[.1,-.3,-10],4,'lap',[.24,.36,.12]],[[-1.5,-.3,-10],2.4,'lap',[.24,.36,.12]]],2:['duduk',[[.36,-.05,1.34],3.5,'riba',[0,0,0]],[[-.1,.35,-1.6],3,'riba',[0,0,0]]],3:['duduk',[[-.36,-.05,1.34],3,'riba',[0,0,0]],[[.1,.35,-1.6],4,'riba',[0,0,0]]],8:['seat',[[-.2,.6,-14],3.4,'yoke',[-.12,.385,-6.105]],[[-.30,.915,-6.30],1.8,'yoke',[-.12,.385,-6.105]]]}
 :{7:d7T(['desk',[[-.75,.05,-1.30],3,'dua',[-.41,-.190,-1.52],0,0,[-.41,-.190,-1.08]],[[-.55,-.22,-1.45],2.0,'dua',[-.41,-.190,-1.52],0,0,[-.41,-.190,-1.08]]]),0:['ck',[[.1,.55,-7.8],2.6,'grip',[.24,.40,-6.86]],[[0,.75,-12],3.4,'grip',[.24,.40,-6.86]],[[0,.05,-7.35],1.6]],5:['seat',[[0,-.3,-12],4,'dua',[.13,-.19,-9.99],0,0,[-.13,-.19,-9.99]],[[-2,-.6,-12],2.4,'dua',[.13,-.19,-9.99],0,0,[-.13,-.19,-9.99]]],2:['bangku',[[-.45,.10,-1.75],3.5,'riba',[0,0,0]],[[-.14,.05,-1.25],3,'riba',[0,0,0]]],3:['bangku',[[-.14,.05,-1.30],3,'riba',[0,0,0]],[[-.4,.25,-.75],3.5,'riba',[0,0,0]]],8:['seat',[[-.3,.8,-16],3.4,'thr',[-.030,.335,-7.715]],[[-.40,.27,-7.93],1.6,'thr',[-.030,.335,-7.715]]],9:['seat',[[.3,.8,-16],3.0,'yoke',[.565,.57,-7.462]],[[.19,.27,-7.93],2.4,'yoke',[.565,.57,-7.462]]],6:['table',[[-.60,-.10,-8.64],2.4,'dua',[-.425,-.090,-8.80],0,0,[-.425,-.090,-8.47]],[[-.96,-.06,-9.30],3.4,'dua',[-.425,-.090,-8.80],0,0,[-.425,-.090,-8.47]]],1:['rest',[[-.92,.34,2.50],4.5,'riba',[0,0,0]],[[0,.45,-1.2],2.4,'riba',[0,0,0]]],4:['gun',[[0,.3,30],4]]};
const rutBrT=k=>(k===2||k===3)&&dkBrace(k)||[RUTBR[k][0],k>7?(state==='takeoff'?'Flying the takeoff':'Flying the landing'):k===0&&!DE?'Calling out speed with the pilots':state==='takeoff'?'Braced for takeoff':'Braced for landing',RUTBR[k].slice(1),''];
function rutStart(i){if(!rutOk()||(SG&&SG.jump))return;const hot=rutNear()&&thKn((RUTA[i]||{k:0}).k)&&!rutBz((RUTA[i]||{k:0}).k);
  const a=RUTA[i];if(a.k>7&&0)return;if(crw(a.k).dead){show(crw(a.k).name.toUpperCase()+' IS BADLY WOUNDED');return;}if(NET.occ.has(a.k)&&a.k!==cur){show('Turret taken by '+netTakenBy(a.k));return;}
  if(walk)endWalk();ckView=false;ext=false;firing=false;$('fire').classList.remove('on');rutFade();const L=rutCv(a);
  Object.assign(RUT,{on:true,k:a.k,i,a,s:krS(i,L.d[a.s.seat??a.s.desk??a.s.ck??a.s.gon??a.s.gun??0]),v:0,gun:false,hold:false,q:[],cur:null,seq:'',al:0,dk:0,dT:0,sx:0,sv:0,sr:0,srv:0,tk:false});RUT.ce=null;RUT.to=RUT.s;L.cv.getPointAt(clamp(L.tot?RUT.s/L.tot:0,0,1),RUT.p);RUT.yaw=null;userYaw=userPitch=0;camera.near=.05;camera.fov=innerHeight>innerWidth?92:(FOVV[SET.fov]||68)+4;camera.updateProjectionMatrix();document.body.classList.add('walk','rut');rutUI();RUT.fc=hot;if(hot&&a.k<8){RUT.gun=true;RUT.al=1;}rutNext();}   /* dibuka semasa pertempuran: AI pegang semua senapang, pemain kekal dalam mata kru */
function rutEnd(k,auto,now){if(!RUT.on)return;RUT.tk=false;krBack();RUT.on=false;const to=k===undefined?cur:k,e=new THREE.Vector3().copy(RUT.p);{const A=krAct(RUT.k);if(A&&A.eyeOk)e.copy(A.eye);}
  if(!now&&walkFrom(e,to,auto)){document.body.classList.remove('rut');rutUI();ckView=false;return;}
  rutFade();document.body.classList.remove('rut','walk');camera.near=.3;ckView=false;setTurret(k===undefined?cur:k,false);camera.updateProjectionMatrix();rutUI();}
function rutFade(){const f=$('tfade');if(!f)return;f.style.transition='none';f.style.opacity='1';void f.offsetWidth;f.style.transition='opacity .35s ease-out';f.style.opacity='0';}
/* bar kru ikut kedudukan dalam kapal, hidung ke ekor; data-r = indeks RUTA (susunan RUTA sendiri tidak berubah) */
const RUTS=(DE?[5,8,0,1,2,3]:[5,6,8,9,0,7,1,2,3,4]).map(k=>RUTA.findIndex(a=>a.k===k)).filter(i=>i>=0);
for(const i of RUTS){const b=document.createElement('button');b.innerHTML='<b></b><i></i>';b.dataset.r=i;$('rutbar').appendChild(b);}
document.documentElement.style.setProperty('--rn',RUTA.length);document.documentElement.style.setProperty('--rc',RUTA.length>6?5:RUTA.length);document.documentElement.style.setProperty('--rb',RUTA.length>6?'98px':'58px');
const RUTJ={'RIGHT SEAT':'COCKPIT',NAVIGATOR:'NAV',ENGINEER:'ENGR',BOMBARDIER:'BOMBS','LEFT SEAT':'COCKPIT',OBSERVER:'NOSE'};
function rutUI(){const b=$('rutbar');b.style.display=RUT.on?'grid':'none';b.querySelectorAll('button').forEach(x=>{const i=+x.dataset.r;x.classList.toggle('act',RUT.on&&i===RUT.i);const a=RUTA[i],t=a.k===8?'PILOT':a.k===9?'CO-PILOT':CREW[a.k].name.toUpperCase();if(x.firstChild.textContent!==t){x.firstChild.textContent=t;x.lastChild.textContent=RUTJ[a.job]||a.job;}});}
function rutBtn(){const b=$('crewbtn'),v=rutOk()?'':'none',t='CREW';if(b.style.display!==v)b.style.display=v;if(b.textContent!==t)b.textContent=t;}
$('crewbtn').addEventListener('click',()=>{if(RUT.on)rutEnd();else rutStart(state==='play'&&(rstate==='bomb'||(rstate==='in'&&(sT-rs)*KMU<60))?0:RUT.li%RUTA.length);});
document.querySelectorAll('#rutbar button').forEach(x=>x.addEventListener('click',()=>{const i=+x.dataset.r;if(RUT.on&&RUT.i===i)return;RUT.li=i;rutStart(i);}));
/* berjaga di tingkap: garis pandang mesti melalui bahagian tengah bukaan, dari mana pun badannya berdiri (dulu boleh jatuh ke dinding di tepi tingkap) */
const RWN=DE?{x:.82,y:[.30,.54],z:[-.90,-.64]}:{x:.90,y:[.10,.48],z:[2.36,2.74]},_rwE=new THREE.Vector3(),_rwO=[0,0];
function rutWin(R,ty,tp){const k=R.a.k;if((k!==2&&k!==3)||R.gun||R.hold||!R.cur||R.cur[0]!=='gun'||Math.abs(R.to-R.s)>.05||Math.abs(R.v)>.05)return null;
  const s=k===2?-1:1,A=krAct(k);if(A&&A.eyeOk)_rwE.copy(A.eye);else _rwE.copy(R.p);const e=_rwE,dx=s*RWN.x-e.x;if(dx*s<.08)return null;
  const c=Math.cos(tp),x=-Math.sin(ty)*c,y=Math.sin(tp),z=-Math.cos(ty)*c,f=x*s>.12?dx/x:99;
  const wy=clamp(f>98?.34:e.y+y*f,RWN.y[0],RWN.y[1]),wz=clamp(f>98?(z<0?RWN.z[0]:RWN.z[1]):e.z+z*f,RWN.z[0],RWN.z[1]),vy=wy-e.y,vz=wz-e.z;
  _rwO[0]=Math.atan2(-dx,-vz);_rwO[1]=Math.atan2(vy,Math.hypot(dx,vz));return _rwO;}
function rutTask(T,R){R=R||RUT;R.cur=T;R.lk=0;R.lt=0;R.said=0;R.said2=0;R.to=rutCv(R.a).d[R.a.s[T[0]]];if(R===RUT)$('ruttask').textContent=T[1];}
function rutNext(R){R=R||RUT;const a=R.a,B=rutBomb(),pov=R===RUT;
  if(pov&&R.tk){rutTask(krGt(a.k),R);return;}if(pov&&RG.on&&!R.gun){rutTask(rgTask(),R);return;}if(pov&&NV.on&&!R.gun){rutTask(nvTask(),R);return;}if(pov&&OV.on){rutTask(obTask(),R);return;}if(pov&&CDF.on&&!R.gun){rutTask(cdTask(),R);return;}if(pov&&JU.on&&!R.gun){rutTask(juTask(),R);return;}if(pov&&LO.on&&!R.gun){rutTask(LO.T,R);return;}
  if(HELP&&HELP.go&&HELP.k===a.k){rutTask(HELP.T,R);kjClear(R);return;}
  {const X=R===RUT&&utTask(a.k)||kbTask(a.k)||!R.gun&&(juWork(a.k)||cdWork(a.k)||rbAW(a.k)||hbWork(a.k)||pilAI(a.k)&&pilTask(a.k));if(X){rutTask(X,R);kjClear(R);return;}}
  const gnd=state==='takeoff'||state==='landing'&&landPh!=='fadeout';if((a.bl||a.tw)&&gnd){const T=rutBrT(a.k);if(!rutBrace()&&saTask(a,R,pov)){}else if(R.cur!==T)rutTask([T[0],rutBrace()?T[1]:'Riding in the waist',T[2],''],R);if(Math.abs(R.to-R.s)>.05){R.s=R.to;R.v=0;}return;}   /* penembak bola duduk di waist semasa takeoff dan landing, masuk ke bola selepas berlepas */
  if(!R.gun&&rutBrace()){rutTask(rutBrT(a.k),R);return;}
  if(R.gun||(!pov&&((state!=='play'&&!gnd)||(B&&a.k===0&&!DE)||(B&&a.k===1&&DE)||(state==='play'&&cur===a.k&&!RUT.on)))){rutTask(krGt(a.k),R);return;}   /* di senapang sendiri */
  if((a.k===5||a.k===6)&&!DE&&!B&&R.cur&&!R.gun){const O=hdBrain(11-a.k);if(O&&O.mv&&!O.gun&&!crw(11-a.k).dead){R.lk=Math.min(R.lk,R.cur[2].length-1);R.lt=0;return;}}   /* hidung sempit: tunggu seorang lagi siap bergerak */
  if(B&&!a.fx){const S=a.s.bay!==undefined?RUTB.bay:a.s.gon!==undefined?RUTB.gon:RUTB.sight,w=bombDropped?(BAY.close>5.6?2:3):bayOpen<.98?0:1;const T=S[w];if(R.cur!==T||w===1||w===3)rutTask(T,R);return;}
  if(!pov&&DE&&a.k===5&&ckOn){R.last='';rutTask(krRest(5),R);return;}   /* jangan halang pandangan kokpit */
  if(!B&&(dkTask(a,R,pov)||saTask(a,R,pov)))return;
  {const Z=!B&&thTask(a,pov);if(Z&&(pov||krFree(R,Z[0]))){R.last='';rutTask(Z,R);return;}}
  {const Z=suTask(a,pov);if(Z&&(pov||krFree(R,Z[0]))){R.last='';rutTask(Z,R);return;}}
  const nvR=false;
  const fr=R.a.k===6?5:R.a.k===5?6:-1,fo=fr>=0&&!DE?hdBrain(fr):null;let L=a.T.filter(t=>t[1]!==R.last&&!(a.k===6&&t[0]==='table'&&fo&&fo.cur&&fo.cur[0]==='map')&&!(a.k===5&&t[0]==='map'&&fo&&fo.a.s.table===1&&fo.cur&&fo.cur[0]==='table')&&!(a.k===5&&t[0]==='map'&&!DE&&(RY.sd>0||RY.to>0))&&!(nvR&&t[0]==='map')&&!(gnd&&t[1].startsWith('Calling'))&&!(bombDropped&&t[0]==='bay'));if(!pov){L=L.filter(t=>krFree(R,t[0]));if(!L.length||Math.random()<.4||R.last===undefined){R.last='';rutTask(krRest(a.k),R);return;}}
  if(a.fx&&R.cur&&R.cur[0]==='box'&&R.last!=='')L=L.filter(t=>t[0]==='gun');   /* siap periksa peluru: terus balik ke senapang */
  L=kjCool(a,L);if(!L.length)L=kjCool(a,a.T);
  if(pov){const F=L.filter(t=>krFree(R,t[0]));if(F.length)L=F;else{R.last='';rutTask(krRest(a.k),R);R.cur[1]=R.cur[1]||(a.k>1&&a.k<5&&R.cur[0]==='gun'?'Watching his sector':'Waiting for the way to clear');$('ruttask').textContent=R.cur[1];return;}}   /* jalan sempit: tunggu orang lain lalu dulu */
  L=kjCool(a,L);if(!L.length){R.last="";L=kjCool(a,a.T);}const T=pickQ(L);R.last=T[1];rutTask(T,R);}
const pickQ=L=>L[Math.random()*L.length|0];
function rutFlak(d){if(!RUT.on)return;const p=clamp(1-d/300,0,1);if(mt-(RUT.dkT||-9)>rnd(2.6,5)-p*1.6&&Math.random()<p*1.1){RUT.dkT=mt;RUT.dT=Math.max(RUT.dT,rnd(.4,.9)+p*.5);}   /* tunduk hanya bila betul-betul dekat, bukan setiap letupan */
  RUT.sv+=rnd(-1,1)*p*1.6;RUT.srv+=rnd(-1,1)*p*2;
  if(d<110&&mt-RUT.fl>38&&Math.random()<.5){RUT.fl=mt;rutSay(pickQ(['Dan: Close one! I felt that through the floor.','Hank: Flak under us! Keep your heads down!']),3);}}
function rutHit(dm){if(!RUT.on)return;RUT.sv+=rnd(-1,1)*3;RUT.srv+=rnd(-1,1)*3.6;if(Math.random()<.6)RUT.dT=Math.max(RUT.dT,rnd(.4,1));}
function sfxKey(){if(!AC||muted)return;let t=AC.currentTime+.02;const g=AC.createGain(),o=AC.createOscillator();o.frequency.value=780;g.gain.value=0;o.connect(g);g.connect(master||AC.destination);for(const c of pickQ(['.-..','-.-','--.','...-','-..','.--.'])+pickQ(['.-','-.','..','--.'])){const L=c==='.'?.06:.18;g.gain.setValueAtTime(.022,t);g.gain.setValueAtTime(0,t+L);t+=L+.06;}o.start();o.stop(t+.05);}
/* bersama: pemain (POV) dan kru ambien guna otak yang sama */
function rutThink(R,dt){
  const a=R.a,L=rutCv(a),pov=R===RUT,B=rutBomb();let T=R.cur,md=T[4];
  /* berjalan: mula dan berhenti lembut, laju orang berhati-hati dalam lorong sempit */
  const dd=R.to-R.s,vm=R.gun&&!R.hw||btOn(a.k)?(!DE&&a.k===4&&pjVm(R,a)||a.k===1&&!DE&&bolVm({k:1,s:R.s,a,gun:R.gun})||2.3):!DE&&a.k===1&&bolVm({k:1,s:R.s,a})||pjVm(R,a)||R.vm||1.05,vt=R.hold?0:Math.sign(dd)*Math.min(vm,Math.sqrt(2*1.5*Math.abs(dd)));R.v+=clamp(vt-R.v,-2.4*dt,2.4*dt);if(Math.abs(dd)<.012&&Math.abs(R.v)<.12){R.s=R.to;R.v=0;}else R.s=clamp(R.s+R.v*dt,0,L.tot);
  const u=L.tot?R.s/L.tot:0,sp=Math.abs(R.v),mv=sp>.25;L.cv.getPointAt(clamp(u,0,1),_rA);
  if(mv){R.h+=dt*sp/.62*Math.PI;const p=Math.floor(R.h/Math.PI);if(p!==R.ph){R.ph=p;if(pov&&AC&&!muted)noiseBurst(.06,'lowpass',400,170,.09);}}
  /* sasaran pandangan */
  const k=T[2],q=k[Math.min(R.lk,k.length-1)];R.lt+=dt;
  if(R.hold)_rT.set(q[0][0],q[0][1],q[0][2]);
  else if(mv&&Math.abs(dd)>.35){L.cv.getTangentAt(clamp(u,0,1),_rB).multiplyScalar(Math.sign(R.v));_rT.copy(_rA).addScaledVector(_rB,1.6);_rT.y-=.45;R.lt=0;}
  else{_rT.set(q[0][0],q[0][1],q[0][2]);
    if(md==='drop'){const F=bombs.filter(x=>x.own&&x.rel),b=F.find(x=>x.t<1.7)||F[F.length-1];if(b&&b.pos.y>-1500){_rT.copy(b.pos);P.m.worldToLocal(_rT);_rT.z*=BZ;if(T[0]==='gon')_rT.z=Math.max(_rT.z,.75*Math.abs(_rT.y+.7)-.1);if(T[0]==='bay')_rT.z=Math.min(_rT.z,_rA.z-.58*Math.abs(_rT.y-_rA.y));}}   /* kekal tengok melalui bukaan, bukan ke lantai bawah kaki */
    if((R.gun||a.bl&&T[0]==='gun')&&(a.bl||T===krGt(a.k))){const f=krFoe();if(f){_rT.copy(f);P.m.worldToLocal(_rT);_rT.z*=BZ;}
      /* mata ikut laras: pandang ke arah senapang, kecuali pejuang berada dekat dengan arah itu */
      const gp=P.m.userData.gunPiv&&P.m.userData.gunPiv[SUB&&SUB.k===a.k?SUB.v:a.k];if(gp&&!gp.userData.off&&R.eyeOk&&!mv){_rB.set(0,0,-1).applyQuaternion(gp.quaternion);_rB.z*=BZ;_rB.normalize();{const q=!f&&wsGl(a.k);if(q){const y=Math.atan2(-_rB.x,-_rB.z)+q.gy,p=Math.asin(clamp(_rB.y,-1,1))+q.gp,c=Math.cos(p);_rB.set(-Math.sin(y)*c,Math.sin(p),-Math.cos(y)*c);}}   /* mata sampai dahulu, laras menyusul */const e=R.eye,l=Math.hypot(_rT.x-e.x,_rT.y-e.y,_rT.z-e.z)||1,c=((_rT.x-e.x)*_rB.x+(_rT.y-e.y)*_rB.y+(_rT.z-e.z)*_rB.z)/l;if(!f||c<.965||!DE&&a.k<2)_rT.copy(e).addScaledVector(_rB,30);}}
    if(R.gun&&pov&&!mv&&rwBt(a.k)){const o=krAct(a.k);const h=o&&(gnLf(a.k)?o.tL:o.tR);if(o&&o.eyeOk&&!(DE&&a.k===0)&&(DE||HH(a.k)))_rT.lerp(_rB.copy(h).sub(o.eye).multiplyScalar(_rT.distanceTo(o.eye)/Math.max(.2,h.distanceTo(o.eye))).add(o.eye),.5);}
    if(R.gun&&!R.tk&&!mv){const S=STN[a.k],o=S&&S.rl>0&&!SUB?krAct(a.k):null;if(o&&o.eyeOk){const u=gnU(S),e=kjS(.16,.30,u)*(1-kjS(.82,.94,u)),h=DE||a.k===6&&RY.sd<0?o.tL:o.tR;if(e>0&&!(DE&&a.k===0)&&!(o.st&&o.st.po[0]==='l'))_rT.lerp(_rB.copy(h).sub(o.eye).multiplyScalar(_rT.distanceTo(o.eye)/Math.max(.2,h.distanceTo(o.eye))).add(o.eye),e*.8);}}   /* tukar tali atau dram: mata turun ke kerja tangan */
    if(a.k===6&&!DE&&T[0]==='gun'&&!(STN[6].rl>0)&&!q[5]&&R.eyeOk&&!mv){   /* navigator tengok melalui tingkap pipi, bukan dinding: titik potong garis pandang dengan satah tingkap */
      const sd=RY.sd;if(!R.gun)_rT.set(q[0][0]*-sd,q[0][1],q[0][2]);const e=R.eye,u2=(_rT.x-e.x)*sd>.4?(.96*sd-e.x)/(_rT.x-e.x):1;_rT.set(.96*sd,clamp(e.y+(_rT.y-e.y)*u2,-.26,.06),clamp(e.z+(_rT.z-e.z)*u2,-9.52,-9.20));}
    if(pov&&q[2]&&!R.said2&&R.lt>.7){R.said2=1;if(q[2]==='key'){sfxKey();setTimeout(()=>RUT.on&&sfxKey(),1300);}else if(q[2]==='sw')sfxClunk(.25);else if(q[2]==='val')noiseBurst(1.6,'bandpass',900,600,.02);else if(q[2]==='pen'&&AC&&!muted)for(let i=0;i<5;i++)setTimeout(()=>noiseBurst(.07,'bandpass',3200,2600,.012),i*170);}
    if(R.lk===(k.length>1?1:0)&&R.lt>.8&&!R.said){R.said=1;if(T[3]&&state==='play'&&Math.random()<(pov?.75:.4))rutSay(T[3],pov?16:80);}
    if(R.lt>q[1]){R.lt=0;R.said2=0;R.lk++;if(R.lk>=k.length)rutNext(R);}
    else if(B&&!a.fx&&T!==krGt(a.k)&&(md===undefined||md==='open'&&bayOpen>.98&&R.lk>0||md!=='gone'&&md!=='drop'&&bombDropped||md==='drop'&&BAY.close<=5.6))rutNext(R);}
  if(!R.hold&&!mv&&R.cur===T&&R.lt>0){const o=krAct(a.k)||R;if(q[2]==='pen'&&PEN.on)_rT.copy(PEN.tip);else if(KJF[q[2]]&&o.nt)_rT.copy(o.nt);}   /* mata ikut mata pensel atau barang di tangan; masa tugas tetap berjalan (dulu tersekat selamanya pada tugas ini) */
  R.p.copy(_rA);R.L_=_rT.distanceTo(_rA);R.ly=_rT.y;R.mv=mv;
  const po=krAct(a.k),pv=po&&po.eyeOk?po.pvt:null;_rB.copy(_rT).sub(pov&&R.ce&&!mv&&!R.gun?R.ce:R.eye&&R.eyeOk?R.eye:_rA);let ty=Math.atan2(-_rB.x,-_rB.z),tp=Math.atan2(_rB.y,Math.hypot(_rB.x,_rB.z));
  /* arah toleh dikira dari paksi leher, bukan dari mata: mata beralih bila kepala menoleh, dan benda hampir di bawah hidung akan membuat badan berpusing mengejar diri sendiri */
  if(pv&&!mv&&!R.gun){const x=_rT.x-pv.x,z=_rT.z-pv.z,d=Math.hypot(x,z);ty=Math.atan2(-x,-z);if(R.yaw!==null)ty=R.yaw+angD(ty,R.yaw)*kjS(.09,.28,d);}else if(Math.hypot(_rB.x,_rB.z)<(pov?.06:.25)&&R.yaw!==null)ty=R.yaw;const tm=performance.now()/1000+a.k;ty+=Math.sin(tm*.7)*.02+Math.sin(tm*1.9)*.008;tp+=Math.cos(tm*.9)*.014;tp=clamp(tp,-1.25,1.1);
  if(R.gun&&!R.tk&&!mv&&!SUB&&po&&po.by!==undefined&&STN[a.k]&&STN[a.k].rl>0)ty=po.by+clamp(angD(ty,po.by),-.65,.65);   /* tengok kerja tangan: leher sahaja menoleh, bukan pandang ke belakang badan */
  {const w=rutWin(R,ty,tp);if(w){ty=w[0];tp=w[1];}}
  if(!DE&&a.k===1){const w=bolLook({k:1,s:R.s,a,to:R.to});if(w){ty=w[0];tp=w[1];}}{const w=pjLook(R);if(w){ty=w[0];tp=w[1];}}
  if(R.yaw===null){R.yaw=ty;R.pit=tp;R.yv=R.pv=0;}if(R.tk){const kk=Math.min(1,dt*7);R.yaw+=clamp(angD(ty,R.yaw)*kk,-2.6*dt,2.6*dt);R.pit+=clamp((tp-R.pit)*kk,-2*dt,2*dt);R.yv=R.pv=0;}
  else{const g=R.gun?7:3.6,ac=(R.gun?34:13)*dt;R.yv=(R.yv||0)+clamp(clamp(angD(ty,R.yaw)*g,-2.6,2.6)-(R.yv||0),-ac,ac);R.pv=(R.pv||0)+clamp(clamp((tp-R.pit)*g,-2,2)-(R.pv||0),-ac,ac);R.yaw+=R.yv*dt;R.pit+=R.pv*dt;}   /* kepala ada berat: mula dan berhenti menoleh dengan lembut, tidak tersentak */
}
const _rA=new THREE.Vector3(),_rB=new THREE.Vector3(),_rT=new THREE.Vector3(),_rQ=new THREE.Quaternion(),_rE=new THREE.Euler(0,0,0,'YXZ');
function rutStep(dt){
  const R=RUT,a=R.a;dt=Math.min(dt,.05);
  const B=rutBz(a.k);if(R.tk){R.gun=true;R.al=1;R.fc=true;}else if(!B&&rutNear()&&thKn(a.k)&&!(HELP&&HELP.go&&HELP.k===a.k)&&!kbFire(a.k)&&!pilHold(a.k)){R.al+=dt;if(R.al===dt&&a.k<8)show(`FIGHTERS! ${DE?crw(a.k).name.toUpperCase():a.nm} TO THE GUN`);if(a.k>7){R.al=0;if(R.gun){R.gun=false;rutNext();}}else if(R.al>.9&&(SET.crewf==='watch'||R.fc)){if(!R.gun){R.gun=true;rutNext();}R.al=1;}else if(R.al>.9){const k=a.k;if(NET.role&&k!==cur){krBack();R.on=false;document.body.classList.remove('rut','walk');rutUI();camera.near=.3;goTurret(k);}else rutEnd(k);return;}}else{R.al=0;const h=!R.tk&&(rwBt(a.k)||wsHold(a.k)&&!pilHold(a.k)&&!CDF.on);R.hw=h;if(R.gun!==h){R.gun=h;rutNext();}}
  {const br=rutBrace();if(br!==R.br){R.br=br;rutNext();}const nf=innerHeight>innerWidth?92:(FOVV[SET.fov]||68)+4;if(camera.fov!==nf||camera.near!==.04){camera.fov=nf;camera.near=.04;camera.updateProjectionMatrix();}}   /* tukar fasa misi menetapkan semula kamera */
  rutThink(R,dt);hfThink(R,dt);
  const body=krPov(R,dt);
  const L=rutCv(a),tm=performance.now()/1000,sp=Math.abs(R.v);
  /* badan: tunduk, terhuyung, bernafas */
  if(R.tk){R.dT=R.dk=0;R.sv=R.sx=R.srv=R.sr=0;}   /* pemain memegang senapang: badan ikut pemain, bukan otak kru */
  R.dT-=dt;const w=R.dT>0?1:0;R.dkv=(R.dkv||0)+((w-R.dk)*(w?9:2.6)-(R.dkv||0))*Math.min(1,dt*13);R.dk=clamp(R.dk+R.dkv*dt,0,1);R.sv+=(-R.sx*60-R.sv*6.5)*dt;R.sx+=R.sv*dt;R.srv+=(-R.sr*55-R.srv*6)*dt;R.sr+=R.srv*dt;
  const en=Math.min(1,sp/.9),bob=(Math.abs(Math.sin(R.h))-.6)*.032*en+(R.tk?0:Math.sin(tm*1.5)*.004),sway=Math.sin(R.h)*.016*en+R.sx*.35;
  _rA.copy(R.p);
  /* pemain boleh toleh sendiri; lepas 2.5 s kepala kembali kepada kerja */
  if(userYaw!==R.uy||userPitch!==R.up)R.ut=2.5;else if((R.ut-=dt)<0){const c=Math.max(0,1-dt*2);userYaw*=c;userPitch*=c;}userYaw=clamp(userYaw,-1.7,1.7);userPitch=clamp(userPitch,-1.2,1.2);R.uy=userYaw;R.up=userPitch;
  P.m.updateMatrixWorld(true);_rA.y+=bob-R.dk*.16;_rA.x+=sway;const cs=Math.cos(R.yaw),sn=Math.sin(R.yaw);_rA.z/=BZ;camera.position.copy(P.m.localToWorld(_rA));
  const sh=shake*.026;{const e=Math.min(1,dt*20);R.n1=(R.n1||0)+(rnd(-1,1)-(R.n1||0))*e;R.n2=(R.n2||0)+(rnd(-1,1)-(R.n2||0))*e;}camera.quaternion.setFromEuler(_rE.set(clamp(R.pit+userPitch-R.dk*.38+R.n1*sh,-1.5,1.4),R.yaw+userYaw+R.n2*sh,R.sr*.35+Math.sin(R.h)*.010*en)).premultiply(P.m.getWorldQuaternion(_rQ));
  if(body)krEye(body);{const z=body&&body.sh||0,k=KRON.t;_rB.set(CU.x+Math.sin(k*57)*.0011*z,CU.y+Math.sin(k*49+1)*.0013*z,0).applyQuaternion(P.m.getWorldQuaternion(_rQ));camera.position.add(_rB);}(R.ce=R.ce||new THREE.Vector3()).copy(camera.position);P.m.worldToLocal(R.ce);R.ce.z*=BZ;if(body){krEyeAt(body,RUT.yaw,clamp(RUT.pit,-1.5,1.2),_rB);R.ce.copy(_rB);}   /* tanpa gerakan kepala pemain: pemain menoleh tidak mengubah kerja badan */
  if(body)pvClear(body,dt);if(LO.on||LO.w>0)loCam(dt);gnKick();hfMark();}   /* mata sebenar: arah pandang dikira dari sini, bukan dari titik laluan */
//   /* mata duduk di kepala badan bertulang, bukan kamera terapung */
