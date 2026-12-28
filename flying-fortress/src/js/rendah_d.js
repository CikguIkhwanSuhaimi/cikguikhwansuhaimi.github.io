/* ================= ARAS RENDAH: dialog, butang bom, laporan (RD) =================
   RDL dibaca juga oleh penjana suara (dev/tts_td/gen_td.py): setiap baris [penutur, teks] mesti ada suara. */
const RDL={
 down:[['Pilot','Going down. Hold on to something. From here on we stay under the trees if we can.'],['Pilot','Letting down. Tuck it in close, and nobody touches the radio.']],
 downPr:[['Pilot','A hundred feet and no higher. Watch the ground, it moves fast down here.'],['Pilot','Down we go. The trucks and pits with the red flags are yours, gunners.']],
 river:[['Ray','That is the Danube. Brown. Somebody lied about the blue.'],['Ray','Danube below us. Twenty minutes to go.']],
 field:[['Zeke','There are people waving at us. They think we are on their side.'],['Eddie','A man just jumped off his haystack. I am sorry, mister.'],['Jack','I can smell the hay from down here. I can smell the hay in a bomber.'],['Walt','We are blowing the straw off the roofs back here.'],['Hank','I looked up at a church tower. Up.']],
 desert:[['Jack','I have sand in the ball turret. We are flying.'],['Zeke','Our shadow is bigger than we are.'],['Walt','You should see the dust we leave. They can see us from Cairo.']],
 wires:[['Pilot','High wires ahead! Pulling up!'],['Pilot','Wires! Up, up, up!']],
 hay:[['Hank','That haystack just opened up! There is a gun inside!'],['Eddie','The haystacks are shooting at us!']],
 guns:[['Hank','Guns on the ground! Shoot back, make them keep their heads down!'],['Zeke','They are shooting down at us from the hill! Down!'],['Walt','Tracers coming level with us! Get those gunners!']],
 supp:[['Hank','They are ducking. Keep it on them.'],['Walt','That gun went quiet. Good shooting.']],
 gunYou:[['Hank','You got that one. The next ship will thank you.'],['Walt','That gun is finished. I saw it.'],['Zeke','Gun crew is down. Next one.']],
 train:[['Eddie','There is a train beside us, and the sides are falling off. It is full of guns!'],['Hank','Flak train on the track! It is racing us! Get the engine!']],
 trainStop:[['Walt','The locomotive blew up. The train is stopping. We are leaving them behind.']],
 tankYou:[['Frank','You set a tank on fire. Watch that smoke, we have to fly past it.'],['Hank','That tank went up like a match!']],
 tank:[['Jack','A tank just went up below us. I felt the heat.']],
 smoke:[['Pilot','Smoke! Cannot see a thing! Hold her straight!'],['Pilot','Into the smoke. Pray there is no chimney in it.']],
 blast:[['Pilot','That blast lifted us right up! Who left that bomb?'],['Jack','Bomb went off right under us! That was from the group in front!']],
 cable:[['Pilot','Balloon cable! It cut into the wing! She is still flying.']],
 stacks:[['Frank','I see the chimneys. We are lower than the chimneys.'],['Pilot','There it is. The stacks are higher than we are. Straight between them.']],
 stacksPr:[['Frank','There are the white lines. Boiler house in the middle.']],
 yours:[['Frank','You have the switch. Wait until the boiler house slides under the mark.']],
 inGood:[['Frank','Right through the front door! All of them went in!']],inFair:[['Frank','Some went in. Some skipped over the roof.']],inBad:[['Frank','Long. We put them in the yard behind it.']],
 prGood:[['Frank','All inside the white lines. Do that again on the real one.']],prBad:[['Frank','We missed the lines. Good thing it is only paint.']],
 hitGood:[['Walt','There they go! The whole boiler house just lifted off the ground!'],['Walt','Our bombs went off. The walls are coming down. We did that.']],
 hitBad:[['Walt','Our bombs went off in the open. The plant is still standing.']],
 out:[['Pilot','We are out the other side. Stay low, stay low. Gunners, watch the sky now.']],
 up:[['Pilot','Far enough. Climbing. Count your fingers and tell me what is broken.']],
 upPr:[['Pilot','That is enough for today. Climbing. Not one of us flew into the ground.']],
 friend:[['Walt','She went in, one of ours. Straight into the field. Nobody could have jumped from here.']],
 belly:[['Pilot','She will not stay up! Putting her down in the field! Hold on!']],
 level:[['Pilot','Level at five thousand feet. Over the water we stay down here, where the radar cannot see us.']]};
function rdSay(k,p){if(!RDL[k]||TRN.on&&!TRN.say||Math.random()>(p===undefined?1:p))return;const n=RD.msg[k]||0,mx={field:2,desert:2,gunYou:4,supp:2,smoke:2,blast:2,tank:1,tankYou:2,friend:2,guns:2}[k]||1;if(n>=mx)return;RD.msg[k]=n+1;const L=RDL[k].filter(q=>{const g=CREW.find(c=>c.name===q[0]);return!g||!g.off&&!g.dead;}),q=L.length?pick(L):null;if(q)radio(q[0]+': '+q[1]);}
/* perkara yang orang nampak, bila dia nampak */
function rdTalk(){if(RD.trn)return;const A=RD.aim,d=A.s-RD.S,pr=RD.prac;RD.dt0=(RD.dt0||rnd(9,16));
  if(rstate==='in'){if(RD.rv>0&&RD.rv-RD.S<250)rdSay('river',1);if(RD.t>RD.dt0){RD.dt0=RD.t+rnd(17,30);if(d>1500&&!RD.A.some(T=>T.K.g&&T.al&&!pr))rdSay(pr?'desert':'field',.85);}}
  if(rstate==='bomb'&&!bombDropped&&d<1700&&!RD.stk){RD.stk=1;rdSay(pr?'stacksPr':'stacks',1);}
  if(rstate!=='bomb'&&d>2000)RD.stk=0;
  const g=RD.A.filter(T=>T.K.g&&T.al&&T.sup<=0&&T.state==='fly').length;if(!pr&&g>=2)rdSay('guns',1);if(RD.sg>=2&&RD.sg>(RD.ss||0)+3){RD.ss=RD.sg;rdSay('supp',.7);}
  if(rstate==='out'&&RD.S>A.s+700)rdSay('out',pr?0:1);
  for(const w of wingmen)if(w.state==='lost'&&!w.rdl&&w.m.position.y<-AL+30){w.rdl=1;rdSay('friend',1);}}
/* butang lepas bom dan tanda di tanah: hanya bila kau di hidung */
function rdUI(){const b=$('rdb'),r=$('rds'),A=RD.aim,on=RD.on&&rstate==='bomb'&&!bombDropped&&state==='play'&&rdMine()&&!paused;b.classList.toggle('on',on);const s2=on&&cur===5&&!ckOn&&!RUT.on;if(on&&!RD.ym){RD.ym=1;rdSay('yours',1);}if(!on)RD.ym=bombDropped?1:RD.ym;
  if(on){const ds=A.s-rdImp((BAY.tot||8)*.17/2),t=ds/SPEED;b.classList.toggle('now',Math.abs(t)<.45);const tx=t>9?`${Math.round(ds/10)*10} m`:t>.45?t.toFixed(1)+' s':t>-.45?'NOW':'LATE';if(b.lastChild.textContent!==tx)b.lastChild.textContent=tx;
    _rp.set(0,-AL+1,-(rdImp((BAY.tot||8)*.17/2)-RD.S));WORLD.localToWorld(_rp);_rp.project(camera);const v=_rp.z<1&&Math.abs(_rp.x)<1.05&&Math.abs(_rp.y)<1.05;r.classList.toggle('on',v);if(v)r.style.transform=`translate(${((_rp.x*.5+.5)*innerWidth).toFixed(1)}px,${((-_rp.y*.5+.5)*innerHeight).toFixed(1)}px)`;}else r.classList.remove('on');}
$('rdb').addEventListener('pointerdown',e=>{e.preventDefault();if($('rdb').classList.contains('on')){RD.rel=1;sfxClunk(.6);vib(40);}});
/* laporan: apa yang kita buat di bawah menentukan nasib kumpulan di belakang kita. Meriam yang masih hidup menembak mereka juga */
function rdReport(){const R=RD.last;if(!R||R.pr)return'';return `<table><tr><td>Flak guns silenced</td><td><b>${R.gk}${R.yk?` (you ${R.yk})`:''}</b></td></tr><tr><td>Oil tanks set on fire by gunfire</td><td><b>${R.yt||0}</b></td></tr>${R.tl?'<tr><td>Flak train</td><td><b>stopped</b></td></tr>':''}<tr><td>Liberators lost in the group behind us</td><td><b>${R.lost}</b></td></tr></table>`;}
function rdTally(){const live=RD.px+RD.T.filter(T=>T.K.g&&T.state==='fly').length,k=n=>{let s=0;for(let i=0;i<n;i++)s+=RD.lr[i%RD.lr.length]<.085?1:0;return Math.min(17,s);};RD.lr=RD.lr||Array.from({length:90},()=>Math.random());const lost=k(live),was=k(live+RD.gk);RD.last={pr:RD.prac,gk:RD.gk,yk:RD.yk,yt:RD.yt,tl:RD.tl,lost,was,py:RD.py||0};
  if(RD.prac){if(RD.py)czHit('prac',true,`You hit ${RD.py} practice targets on the way`,'You know now how far behind the target you have to aim');return;}
  tlAdd(`Low level: ${RD.gk} flak guns silenced`);if(RD.gk>=3)czHit('lowgun',true,`We silenced ${RD.gk} flak guns on the way through`,was>lost?`The group behind us lost ${lost} ships. It would have been ${was}`:`The group behind us lost ${lost} ships`);else czHit('lowgun',false,'Most of the flak guns were still shooting when we left',`The group behind us flew into them and lost ${lost} ships`);}
if(TDW){TURRETS[5].n='NOSE';const b=document.querySelector('#turrets button[data-i="5"]');if(b)b.innerHTML='<i>6</i>NOSE';GREST[5]=[0,-.05,-1];
  GINFO[0]='Consolidated B-24D Liberator. The long thin wing carries it further than a B-17. In the summer of 1943 five groups flew them from the desert around Benghazi, with extra fuel tanks in the bomb bay. (Our ball turret is the one from the B-17. Some of the ships over Ploesti had none.)';}
