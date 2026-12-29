/* ---------- borak radio ---------- */
const CHAT=['Hank: Anyone else smell burnt coffee, or is that the engines?','Zeke: My feet went numb an hour ago. I am pretty sure they are still attached.','Jack: Down here the world looks like a map somebody forgot to finish.','Walt: Tail is quiet. Too quiet for my liking.','Eddie: Do the veterans ever stop being afraid?','Frank: Plenty of time to think up here. Too much, if you ask me.','Ray: Wind has shifted a little. We are drifting south of the line.','Dan: Intercom check. Everybody still with me?','Pilot: Keep it tight, boys. A loose formation is a dead formation.','Hank: Keep your guns clean and your eyes cleaner.','Zeke: I swear the clouds down there look like mashed potatoes.','Jack: Ball turret is a cold little egg. I am the chick.','Walt: Never thought I would miss rain. Warm rain, on the ground.','Eddie: I wrote my mother a letter last night. Did not send it yet.','Frank: Hold on to something. The air is a little bumpy ahead.','Ray: Landmark below, river bend. We are exactly on course.','Dan: Nothing on the radio but static and prayers.','Hank: We have flown worse. Not much worse, but worse.','Zeke: If I get home, I am eating three breakfasts.','Jack: My toes are going to freeze solid and fall off in my boots.','Walt: Somebody sing something. Anything.','Eddie: The oxygen tastes like rubber today.','Pilot: Engines are singing nicely. Let us keep her that way.','Frank: Beautiful day to ruin somebody else’s afternoon.','Ray: Tailwind is helping us a little. Small mercies.','Hank: Check your oxygen masks. Do not wait until you feel dizzy.','Dan: Heard someone on the radio humming a tune. Sounded like home.','Zeke: Up here the sky is so wide you forget how small we are.','Jack: I saw a flock of birds a minute ago. Birds, at this height?','Walt: A quiet minute is worth a month of ordinary peace.','Pilot: Eyes up, gunners. The quiet ones are the dangerous ones.','Hank: Stay warm, stay sharp, stay alive. In that order.','Frank: The nose gets all the best views. And all the cold.','Ray: Compass is steady. If it is wrong, we are all wrong together.','Dan: My headset is cold against my ears. Feels like ice cubes.','Jack: Funny how quiet it gets when you stop shooting.','Walt: Keep checking your six. Then check it again.','Eddie: I counted the rivets on my window. Twice.','Hank: It is freezing up here. I cannot feel my fingers.','Zeke: Who brought the coffee? Useless now that it is cold.','Eddie: I see something moving at three o’clock... oh, a cloud.','Jack: Ball is quiet. Empty sky below.','Walt: Tail is quiet. Too quiet.','Frank: Checking the map. We are on course.','Eagle: Fortress 1, we are tight in formation. Hold it.','Swallow: Number 3 sounds different. I am watching it.','Falcon: Anyone see Hawk?','Pilot: All stations, stay awake.','Hank: My mother told me not to be a gunner. Should have listened.','Zeke: How long until the target?','Ray: Navigator to crew. Forty minutes to the coast, right on the nose.','Dan: Radio room. Nothing on the net but static and a bit of dance music.','Dan: Base says the weather is closing in behind us. Fine by me.','Zeke: I would give a month of pay for a hot sandwich.','Eddie: Is it always this loud? Or is it just me?','Hank: Easy, kid. Breathe. Scan your sector. That is all it is.','Jack: It is tight down here. My knees have not moved in an hour.','Walt: Count your oxygen. Check your hose. Do it now.','Frank: Bombardier to pilot. Nothing to do but wait for the initial point.','Pilot: Oxygen check. Everybody sound off.','Eddie: Anyone else hear that rattle in the waist?','Zeke: That is just the left gun. It rattles. It always rattles.','Hank: Twenty-five missions. I have lost count of how many I have left.','Ray: Wind is pushing us a little south. I will tell the pilot.','Jack: Sun is on the glass. I can barely see the ground.','Walt: Keep it short. Save the net for contact reports.','Swallow: Fortress 1, you are drifting high. Ease down a bit.','Hawk: Formation is looking good today.','Eagle: Smooth air. Enjoy it while it lasts.','Zeke: Someone owes me a cigarette from last week.','Dan: Fortress to fortress, radio check. Loud and clear.','Pilot: Altitude holding. Keep scanning.','Frank: Visibility is excellent. Good for bombing, good for fighters too.','Eddie: I wrote home before takeoff. Hope the letter gets there.'];

let exBusy=0,exLast=null,bt={},ksT=[],ksOn=0;
const lineOk=l=>{const m=l.match(/^([A-Za-z]+):/);if(!m)return true;const g=CREW.find(x=>x.name===(DE?deNm(m[1]):m[1]));if(['Pilot','Control','Mustang','Navigator','Bombardier','Intercom'].includes(m[1]))return true;if(WNAMES.includes(m[1]))return true;return !!g&&!g.dead&&!smOut(CREW.indexOf(g));};
function exch(arr,gap){if(state!=='play')return;exBusy=performance.now()+arr.reduce((a,l)=>a+(1800+l.length*72),0)+1500;let d=0;const xk=PLN.ex;arr.forEach(l=>{setTimeout(()=>{if(state==='play'&&xk===PLN.ex)radio(l);},d);d+=1800+l.length*72;});}
const EXCH=[
['Eddie: Hank, were you scared the first time?','Hank: Terrified. Anyone who says otherwise is lying.','Eddie: Then what did you do?','Hank: Same as you. Kept my hands busy and my mouth shut.'],
['Frank: Ray, are we on time?','Ray: Right on the line, give or take a minute.','Frank: Give or take is what worries me.','Ray: Then you navigate, bombardier.'],
['Dan: Anyone want to hear the news from home?','Zeke: Good news or bad?','Dan: Baseball scores. Does that count?','Zeke: Only if my team won.'],
['Walt: Tail to Top. How is the weather up there?','Hank: Cold and clear. How is the view back there?','Walt: Same as always. A long white road behind us.'],
['Jack: Ball to crew. I think I am getting used to this.','Zeke: Do not say that out loud. It is bad luck.','Jack: Right. Forget I spoke.','Hank: Knock on something.'],
['Pilot: Navigator, how long to the next checkpoint?','Ray: A few minutes, skipper. Wind is with us.','Pilot: Good. Gunners, stay sharp until then.'],
['Eddie: Do you think they have it any easier down there?','Walt: Who, the farmers?','Eddie: The people on the ground. Either side.','Hank: Nobody has it easy, kid. Eyes on the sky.'],
['Zeke: What are you going to do after the war, Frank?','Frank: Open a diner. Big breakfasts, bottomless coffee.','Zeke: I will be your first customer.','Frank: First and only, probably.'],
['Zeke: What I would not give for a plate of fried rice right now.','Hank: You and your stomach. We are six miles up.','Zeke: Even more reason. Food tastes better up high, I am sure of it.','Jack: Down here there is nothing but frozen sandwiches.'],
['Eddie: I got a letter from my mother yesterday.','Hank: Good news?','Eddie: She says the garden is doing well. She wants me home for the harvest.','Hank: Then we will bring you home for the harvest.'],
['Walt: My boots are frozen to the floor.','Dan: Plug in your heated suit.','Walt: It is plugged in. This is the heated suit.','Zeke: Then we are all going to freeze together.'],
['Dan: I have a station playing dance music. Want it on the intercom?','Pilot: Negative. Keep the net clear.','Dan: Ten seconds of a saxophone. Please?','Pilot: ...Ten seconds.'],
['Ray: We are off the planned track. Correcting.','Pilot: Do it. How is the wind?','Ray: Strong from the north. It will push us south the whole way.','Pilot: Understood. Keep me posted.'],
['Walt: I do not like flying on this day of the week.','Zeke: You do not like flying at all.','Walt: That is not true. I like landing.'],
['Frank: Once I drop these, I will never look at fireworks the same way.','Hank: Do not think about that now.','Frank: Sorry. Just thinking out loud.'],
['Jack: Down here I can see the whole world go by. Clouds, fields, a river.','Eddie: Is it pretty?','Jack: It is. Right up until somebody starts shooting.'],
['Hank: My first mission, the whole group flew through flak so thick you could walk on it.','Eddie: What did you do?','Hank: Prayed. Then I shot at everything that moved.'],
['Pilot: Altitude is steady. Nice and smooth.','Hank: Do not jinx it, skipper.','Pilot: Fair enough. Eyes open, everyone.'],
['Zeke: Dan, anything on the radio about us getting leave?','Dan: Only that the war is not over yet.','Zeke: Useless. Absolutely useless.'],
['Eddie: Do you ever think about after the war?','Walt: Every day.','Eddie: What will you do?','Walt: Sleep. For a very long time.'],
['Control: Flying Fortress, Control. Enemy fighters are scrambling over the continent. Stay alert.','Pilot: Roger, Control. We are ready.'],
['Ray: Did you know the ground speed is not the same as the airspeed?','Zeke: Is this one of your navigator lessons again?','Ray: It matters, Zeke. It is the difference between home and the sea.'],
['Hank: Smell that? Oil and cold metal.','Jack: Smells like home to me.','Hank: God help you, then.'],
['Dan: Radio room to everyone. Base says the mess has curry tonight.','Zeke: Do not tell me that. I will fly the aeroplane myself to get back.','Pilot: Hands off the controls, Zeke.']];
function beat(k,arr){if(bt[k])return;bt[k]=1;exch(arr);}
function beats(){
  if(state!=='play'||!mis||plnEm())return;
  if(rstate==='in'){const f=rs/Math.max(sT,1);
    if(f>.04)beat('a',['Control: Fortress group, Control. You are on course. Good hunting.','Pilot: Control, wilco. Climbing on course.']);
    if(DE&&weather==='night'){if(f>.12)beat('na',['Pilot: Night raid. We fly the Knickebein beam to the target.','Willi: Night fighters are rare. Watch the searchlights instead.']);if(f>.7)beat('nb',['Karl: London is burning ahead. You can see the fires from the coast.']);}
    if(JV?f>.28:plnCo(130,.35))beat('b',['Ray: Coast ahead. We will be over enemy territory soon.','Pilot: Everyone test your guns.','Hank: Short bursts only. Do not waste it.']);
    if(f>.55)beat('c',['Ray: Halfway to the target. The weather is holding.','Zeke: Halfway. I could really use that sandwich.']);
    if(f>.86)beat('d',['Frank: Initial point in two minutes. I will take the run from there.','Pilot: Roger. Everyone stay tight, we are going straight in.','Hank: Here we go. Eyes open, all of you.']);}
  else if(rstate==='out'){const f=(rs-sT)/Math.max(routeL-sT,1);
    if(!mis.abortAlone&&!mis.recalled&&BAY.close<=0&&!bombs.length&&mt-PLN.ot>9)beat('e',['Pilot: Rally off the target. Turning for home.','Zeke: Is it over? Please tell me it is over.','Hank: Not until the wheels touch the runway. Eyes open.']);
    if(plnDeep()&&(JV||rcum[3]<=sT?f>.5:rs>rcum[3]-60/KMU))beat('f',['Ray: Coast ahead. Almost out of enemy territory.',...(RB.cl||RB.C?[]:['Dan: Control says the field is clear and the weather is good at base.'])]);
    if(f>.8)beat('g',['Pilot: Starting our descent. Gear check soon.','Eddie: I think I am going to kiss the ground.','Hank: Wait until we are down, kid.']);}
}
function youKillBeat(){
  const n=mt;ksT=ksT.filter(t=>n-t<45);ksT.push(n);
  if(stats.kills===1&&Math.random()<.8){setTimeout(()=>{if(state==='play')radio(pick(['Hank: That is one. Keep count.','Eddie: You got one! The first one!','Zeke: First blood to the gunner. Nicely done.','Frank: Bombardier here, I saw that one go down!']));},900);return;}
  if(ksT.length>=3&&!ksOn){ksOn=1;setTimeout(()=>{ksOn=0;},30000);setTimeout(()=>{if(state==='play')radio(pick(['Hank: Three in a minute. You are on fire, kid.','Zeke: Somebody give that gunner a medal!','Pilot: Nice work back there. Keep it going.','Dan: Radio room. I can hear the cheering from here.','Walt: They are not going to like this.']));},1200);}
}
const FQ=['Hank: Stay on him! Do not let him slip away!','Zeke: He is turning! Watch your lead!','Walt: That one is smoking, finish him!','Eddie: I cannot hit anything! They move too fast!','Hank: Lead him, Eddie. Aim where he is going, not where he is.','Jack: Tracers everywhere! Keep your head down!','Frank: Nose gun is hot! They keep coming!','Ray: Cheek gun, firing! Got him in my sights!','Dan: Radio room, I see him! Taking the shot!','Zeke: Reloading! Cover me!','Walt: He broke off! Where did he go?','Hank: Do not chase them! Hold your sector!','Pilot: Steady, boys. Short bursts, short bursts.','Jack: He is under us! Coming around!','Frank: That was close. He nearly clipped the wing.','Eddie: I think I hit him! Did you see that?','Hank: Good shooting! Keep the pressure on!','Zeke: Another one coming around, same side!','Walt: They are regrouping. Do not relax.','Hank: Stay sharp. The quiet seconds are the dangerous ones.'];
let chT=12,chLast='',chKT=0;
function chatter(dt){
  if(state!=='play'||TRN.on)return;
  chT-=dt*(TH.av>=2.5?.5:TH.av>=1.6?.62:TH.av>=.7?.9:1.3);if(chT>0)return;
  for(const f of fighters)if(f.state==='fly'&&f.m.position.length()<800){chT=3;if(performance.now()>exBusy&&Math.random()<.18){const L=FQ.filter(lineOk);if(L.length){radio(pick(L));chT=rnd(6,10);}}return;}
  if(plnEm()){chT=rnd(9,15);if(performance.now()>exBusy)plnTalk();return;}
  chT=rnd(16,34);
  let pool=CHAT.slice();
  const tense=CREW.some(g=>g.gugup>1)||P.hp<60;
  if(!tense&&performance.now()>exBusy&&Math.random()<.45){const okE=EXCH.filter(x=>x!==exLast&&x.every(lineOk)&&x.every(plnTrue)&&plnOnce('x'+x[0])&&(!DE||x.every((l,i)=>!i||deTx(l).split(':')[0]!==deTx(x[i-1]).split(':')[0])));if(okE.length){const e=pick(okE);exLast=e;PLU.add('x'+e[0]);exch(e);chT=rnd(20,32);return;}}
  if(camp&&camp.crew&&Math.random()<.5){const pool2=[];
    CREW.forEach((g,i)=>{const r=camp.crew[i];if(!r||g.sub)return;const st=r.st||0;
      if(st>=60)pool2.push(`${g.name}: ${pick(['My hands will not stop shaking. Must be the cold.','How many more of these do I have? Somebody tell me.','I keep hearing flak even when there is none.','Do not talk to me right now. Just let me watch my sector.','I dreamed about the last one. All night.'])}`);
      if((r.k||0)>=4)pool2.push(`${g.name}: ${pick(['Let them come. I know how they fly now.','Steady, everybody. We have done this before.','They are just men in airplanes. They bleed too.'])}`);});
    const L=(camp.log||[]).filter(l=>(l.l>=2||!l.ok||l.h>25)&&TGT[l.t]);if(L.length){const l=pick(L),n=TGT[l.t].n.split(' ')[0];pool2.push(pick([`Hank: Anyone else thinking about ${n}?`,`Zeke: Nothing could be worse than ${n}. Nothing.`,`Walt: After ${n}, this is a picnic. Do not jinx it.`,`Jack: I still count the ships we lost at ${n}.`]));}
    if(pool2.length&&Math.random()<.6){radio(pick(pool2));return;}}
  if(stats.lost>chSeen){chSeen=stats.lost;chT=rnd(22,32);radio('Walt: ...I did not see any chutes.');return;}
  if(!tense&&Math.random()<.55){let l=null;for(let i=0;i<8&&!l;i++){l=c2Line();if(l&&!plnTrue(l))l=null;}if(l){radio(l);return;}}
  if(tense)pool=['Walt: I am okay. I am okay.','Jack: My hands are shaking. It is fine.','Frank: Do not go quiet. Talk to me.','Pilot: All stations report. Who is hit?','Ray: Keep calling positions. I will log them.','Jack: Ball turret, all clear. Please say yes.','Dan: Radio room is fine. Just cold hands and a loud heart.'];
  else{
    if(typeof camp!=='undefined'&&!endless&&camp.fallen&&camp.fallen.length&&Math.random()<.5)pool.push(...['Hank: We lost good men on this crew. Fly like it means something.','Eddie: I keep thinking I will hear his voice on the intercom.','Walt: There is an empty seat on this ship. I still look at it.','Pilot: Think of the ones who are not here. Then do your job.','Zeke: He would have made a joke about all this. I wish he were here to make it.','Jack: Funny how quiet it is without him.'].filter(lineOk));
    if(typeof camp!=='undefined'&&!endless){if(camp.m<3)pool.push('Eddie: Is it always like this? Tell me it is not always like this.','Hank: First missions are the worst. Breathe.');if(camp.m>=8)pool.push('Eddie: I used to be scared. Now I am just tired.','Hank: You are a veteran now, Eddie. Look at you.');}
    if(weather==='fog')pool.push('Walt: Thick fog. I cannot see the wingtip.','Pilot: Fog is thick. Stay close, do not lose the lead ship.');
    if(weather==='night')pool.push('Frank: Bright moon. I can see our shadow on the clouds.','Dan: Dark as the inside of a boot out here.');
    if(weather==='dawn')pool.push('Hank: Sun is coming up. Beautiful. Even the glare is beautiful.','Ray: Sunrise on the nose. We are heading east.');
    if(mt>300)pool.push('Eddie: My eyes are getting heavy. Talk to me.','Walt: Long way yet. Stay sharp.');if(stats.kills>=3)pool.push(`Hank: That is ${stats.kills} down so far. Do not get cocky.`,`Zeke: ${stats.kills} confirmed. Keep it up.`);
    if(bombDropped)pool.push('Frank: Bombs are away. Just the trip home now.','Hank: Only halfway. Do not go quiet yet.','Pilot: Bomb bay is empty. She feels lighter already.','Ray: Course for home. Keep your eyes open.');
    if(holeS.length>6)pool.push('Zeke: Wind is coming in through that hole. Cold.','Eddie: Look at all those holes in the skin...');
    if(plnBad())pool.push('Pilot: Three engines are enough. We will drop a little.','Pilot: Running on fewer engines. Everyone keep sharp.');
    if(wingmen.some(w=>w.ok&&!w.sep&&w.base.z>230))pool.push('Walt: One ship is straggling. We do not leave him.');
    {const al=(Math.round(AL*3.2808/500)*500).toLocaleString('en-US'),mn=Math.floor(mt/60),wl=wingmen.filter(w=>w.ok&&!w.sep),wn=wl.length?pick(wl).name:null,k=stats.kills;
     pool.push(`Pilot: Altitude ${AL*3.28>21000?'Twenty-one thousand':AL*3.28>19500?'Twenty thousand':AL*3.28>17000?'Eighteen thousand':AL*3.28>14000?'Fifteen thousand':'Twelve thousand'} feet. Holding steady.`,`Ray: ${mn<40?'Half an hour':mn<75?'An hour':mn<105?'An hour and a half':mn<150?'Two hours':'Three hours'} since we left the ground. Keep watching your sectors.`,`Pilot: ${mn>25?'Long day already':'Still early'}, boys. Stay focused.`,`Ray: Altitude ${AL*3.28>21000?'Twenty-one thousand':AL*3.28>19500?'Twenty thousand':AL*3.28>17000?'Eighteen thousand':AL*3.28>14000?'Fifteen thousand':'Twelve thousand'} feet. Air temperature is brutal, check your heaters.`);
     if(wn)pool.push(`${wn}: Fortress 1, I am off your ${Math.random()<.5?'left':'right'} wing. All good here.`,`Pilot: ${wn} is holding station nicely.`,`Hank: ${wn} is flying a clean formation today.`);
     if(k>=1)pool.push(`Zeke: ${k} down on this run. They will think twice.`,`Frank: That is ${k} for the gunner. I am keeping a tally.`);
     if(k===0&&mt>180)pool.push('Eddie: No contact yet. I do not trust it.','Hank: Quiet sky. Enjoy it, they will come.');
     if(P.hp>=90&&mt>240)pool.push('Pilot: She is flying like new. Not a scratch.','Walt: Not a scratch on us so far. Do not say it twice.');
     if(stats.kills>0&&!fighters.length&&mt-(chKT||0)>0)pool.push('Hank: They broke off. Check your guns, check your sector.','Jack: Quiet again. My ears are still ringing.','Zeke: That was a busy minute. Anyone hurt?');}
  }
  if(P.hp<60)pool.push('Pilot: She is heavy. But she is still flying.','Hank: Hear that? The airframe is groaning.');
  if(stats.lost>0)pool.push('Walt: That empty slot in the formation... do not look.');
  if(escorts.length)pool.push('Mustang: High cover is clear. Keep going.','Mustang: I am right above you. Do not worry.','Mustang: Little Friends are with you. Keep the big ones in line.');
  if(wstate==='bomb')pool=['Frank: Bomb bay open. Hold her straight.','Pilot: Do not wobble. Almost there.'];
  {const q=pool.filter(l=>lineOk(l)&&plnTrue(l)&&plnOnce(l));if(!q.length)return;pool=q;}
  pool=pool.filter(lineOk).length?pool.filter(lineOk):pool;let l;do{l=pool[(Math.random()*pool.length)|0];}while(l===chLast&&pool.length>1);
  chLast=l;radio(l);
}

