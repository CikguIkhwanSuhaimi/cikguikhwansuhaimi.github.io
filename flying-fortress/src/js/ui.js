/* ---------- mod endless ---------- */
let endless=false,realCamp=null,endLeg=0,endBombSum=0;
function startEndless(){
  applyTheatre(THID);realCamp=camp;camp=newCamp();camp.th=THID;if(DE)camp.date=Date.UTC(1940,7,13);if(TDW)camp.date=D43(1943,7,17);if(JV)camp.date=LBR?Date.UTC(1944,10,16):Date.UTC(1942,0,28);camp.m=6;camp.up={hang:0,hosp:0,arm:1,tank:1};ensureCamp();
  endless=true;endLeg=0;endBombSum=0;document.body.classList.remove('menu');$('screen').classList.remove('menu');
  launch({t:tdRnd(),wx:pickWx()},(Math.random()*3)|0,(Math.random()*3)|0);
}
function nextLeg(){bt={};fuel=1;fuelSaid=100;fuelShort=false;
  endLeg++;endBombSum+=bombPct;camp.m=6+Math.floor(endLeg*1.3);
  const t=tdRnd(),vi=(Math.random()*3)|0,vo=(Math.random()*3)|0;
  mis={t,wx:pickWx(),vi,vo};weather=mis.wx;if(!DE&&weather==='night')mis.wx=weather='dawn';applyWeather(weather);buildRoute(t,vi,vo);windX=rnd(-9,9);planMission({});
  const df=dif();
  afs=AFS.map(a=>({nm:a.nm,x:a.x,y:a.y,s:a.s,n:Math.round(a.s*3.4*df),t:rnd(4,10),on:false,said:false,ret:[],rad:AR(a.s)}));
  flz=[...COAST.map(c=>({x:c.x,y:c.y,r:COR,k:.8})),...AFS.map(a=>({x:a.x,y:a.y,r:30,k:.6})),{x:TGT[t].x,y:TGT[t].y,r:65,k:TGT[t].flak*.55}];flakBuild(t);
  rs=0;cdReset();ebReset();wtReset();rstate='in';wstate='fight';bombDropped=false;bombPct=0;ff=1;
  show(`LEG ${endLeg+1}: ${TGT[t].n}`);radio('Navigator: Next leg. New target selected, we are not going home.');
}
/* Endless = shuttle run (gaya Operation Frantic): mendarat di pangkalan hadapan, isi minyak dan peluru, baiki sedikit, berlepas semula. Kerosakan terkumpul sampai jatuh. */
const SHB=TDW?['Suda Bay, Crete','Gambut, Libya','Benghazi, Libya']:LBR?['Puerto Princesa, Palawan','Zamboanga, Mindanao','Pitu, Morotai']:JV?['Palembang, Sumatra','Samarinda, Dutch Borneo','Singosari, Java']:DE?['Cormeilles-en-Vexin, France','Vitry-en-Artois, France','Lille-Vendeville, France']:['Poltava, Ukraine (USSR)','Foggia, Italy','Thurleigh, England'];
/* tour tamat kerana nasib kau (tetapan Realistic) */
function showOver(){const c=camp,o=c.over;const T={pow:['PRISONER OF WAR',TDW?'You spent a year in a camp near Bucharest. In August 1944 Romania changed sides, and B-17s flew you out to Italy.':JV?'You were held in a Japanese prison camp until 1945. Your tour ended there.':'You spent the rest of the war in Stalag Luft IV. Your tour ended there.'],interned:['INTERNED','You sat out the war in a neutral country. The crew wrote to you once.'],
  evade:['EVADER',TDW?'Shepherds in the hills hid you and passed you from village to village. A small boat took you off the coast at night.':JV?'Villagers in the interior hid you, fed you and passed you from longhouse to longhouse. By the time you reached the coast, '+(LBR?'the Australians had landed.':'Java had fallen.'):'The Resistance hid you for weeks and walked you over the Pyrenees. Evaders were sent home and not allowed to fly over Europe again.'],lost:['MISSING AT SEA',(LBR?'A Catalina':JV?'A Dutch flying boat':'Air-Sea Rescue')+' searched for two days. Your name went on the Wall of the Missing.'],kia:['KILLED IN ACTION','Your name is on the memorial at the base.']}[o.f]||['TOUR OVER',''];
  return tmShow(T[0],`${fmtDate(o.d)} · mission ${o.m} of ${tourN()}`,T[1]);
  $('screen').classList.remove('brief');$('card').className='card';
  $('card').innerHTML=`<h1>${T[0]}</h1><p class="sub">${fmtDate(o.d)} · mission ${o.m} of ${tourN()}</p><p style="font-size:12.5px;text-align:left;line-height:1.5">${T[1]}</p>
  <table><tr><td>Missions flown</td><td><b>${o.m}</b></td></tr><tr><td>Crew kills</td><td><b>${c.kills||0}</b></td></tr><tr><td>Medals</td><td><b>${(c.med||[]).length}</b></td></tr></table>
  <button id="ovnew">NEW CAMPAIGN</button><br><button id="ovbook" class="ghost">CREW JOURNAL</button><br><button id="ovmenu" class="ghost">MAIN MENU</button>`;
  $('screen').classList.remove('off');
  $('ovnew').addEventListener('click',()=>showTheatrePick());$('ovmenu').addEventListener('click',showMenu);$('ovbook').addEventListener('click',()=>{try{showBook();}catch(e){}});}
function showShuttle(kind){
  endLeg++;endBombSum+=bombPct||0;const base=SHB[(endLeg-1)%3],R=[];
  const fix=(T,who)=>{const b={h:T.hull,e:T.e.filter(v=>v<=0).length};T.hull=Math.min(100,T.hull+rnd(6,10));T.wl=Math.min(100,T.wl+rnd(4,8));T.wr=Math.min(100,T.wr+rnd(4,8));T.tail=Math.min(100,T.tail+rnd(4,8));
    let ch=0;T.e=T.e.map(v=>{if(v<=0){if(Math.random()<.3){ch++;return 60;}return 0;}return Math.min(100,v+(v<65?10:4));});T.fire=[false,false,false,false];if(T.leak)T.leak=T.leak.map(l=>l&&Math.random()<.5);recomputeHp(T);
    if(who)R.push(`${who}: hull ${Math.round(b.h)}% to ${Math.round(T.hull)}%${b.e?`, ${b.e} dead engine${b.e>1?'s':''}${ch?`, ${ch} changed`:', no spare engine'}`:''}`);return T;};
  fix(P,'Fortress 1');camp.P={e:P.e.slice(),wl:P.wl,wr:P.wr,hull:P.hull,tail:P.tail};
  camp.shW=wingmen.map((w,i)=>{const f=camp.fort[i];
    if(f.out>=99){if(Math.random()<.22){f.out=0;f.gen++;R.push(`${fname(f)}: a straggler from another group joins you`);}return null;}
    if(f.out>0){f.out--;if(!f.out)R.push(`${w.name}: repaired, rejoins the formation`);return null;}
    if(!w.ok&&!w.abt){f.out=99;R.push(`${w.name}: did not make it`);return null;}
    if(w.abt){return null;}
    const T=fix({e:w.e.slice(),wl:w.wl,wr:w.wr,hull:w.hull,tail:w.tail,fire:w.fire.slice(),leak:(w.leak||[false,false]).slice()},null);
    if(T.hp<38||T.e.filter(v=>v<=0).length>=2){f.out=1;R.push(`${w.name}: too badly shot up, stays behind for one leg`);return null;}
    return T;});
  // kru makin letih setiap leg
  if(camp.crew)camp.crew.forEach(r=>{r.st=Math.min(95,(r.st||0)+rnd(5,9));});
  const hp=Math.round(P.hp),eng=P.e.filter(v=>v>0).length;
  $('card').className='card';
  $('card').innerHTML=`<h1>SHUTTLE BASE</h1><p class="sub">${base} · leg ${endLeg} complete</p>
  <p style="font-size:12px;text-align:left;margin:6px 0">Fuel and ammunition loaded. The ground crew here has few tools and fewer spare parts. Damage carries over.</p>
  <table><tr><td>Fortress 1</td><td><b>${hp}%</b></td></tr><tr><td>Engines running</td><td><b>${eng}/4</b></td></tr><tr><td>Ships in the box</td><td><b>${1+camp.shW.filter(Boolean).length}</b></td></tr><tr><td>Enemies downed</td><td><b>${stats.kills}</b></td></tr><tr><td>Bombs on target</td><td><b>${bombPct||0}%</b></td></tr></table>
  <p style="text-align:left;font-size:11.5px;margin:8px 0 0">${R.map(x=>'· '+x).join('<br>')}</p>
  <p style="text-align:left;font-size:11.5px;opacity:.8;margin:6px 0 0">Crew is tired. Nerves are wearing thin.</p>
  ${gcHTML()}<button id="shgo">TAKE OFF · LEG ${endLeg+1}</button><br><button id="shend" class="ghost">END THE RUN</button>`;
  $('screen').classList.remove('off');gcPlay();
  stats.shK=(stats.shK||0)+stats.kills;
  $('shgo').addEventListener('click',()=>{shuttleGo();});
  $('shend').addEventListener('click',()=>{stats.kills=stats.shK;stats.shK=0;endlessDebrief('land');});
}
function shuttleGo(){
  camp.m=6+Math.floor(endLeg*1.3);const kk=stats.shK||0;
  const t=tdRnd();launch({t,wx:pickWx()},(Math.random()*3)|0,(Math.random()*3)|0);
  stats.shK=kk;
  // pasang semula kerosakan wingmen yang terbang (startGame reset mereka)
  wingmen.forEach((w,i)=>{const s=camp.shW&&camp.shW[i];if(!s||!w.ok)return;w.e=s.e.slice();w.wl=s.wl;w.wr=s.wr;w.hull=s.hull;w.tail=s.tail;w.leak=s.leak;recomputeHp(w);});
  show(`LEG ${endLeg+1}: ${TGT[t].n}`);
}
function endlessDebrief(kind){
  if(stats.shK){stats.kills+=stats.shK;stats.shK=0;}
  const score=Math.round(stats.kills*10+endLeg*150+endBombSum);
  let best=0;try{best=+localStorage.getItem(ENDK)||0;if(score>best){localStorage.setItem(ENDK,String(score));}}catch(e){}
  const nb=score>best;
  $('card').className='card';
  $('card').innerHTML=`<h1>ENDLESS OVER</h1><p class="sub">${kind==='down'?(DE?'ANTON IS DOWN':'FORTRESS 1 IS DOWN'):'Mission over'}</p>${WD.res?`<p class="sub">${WD.res.t}</p>`:''}
  <table><tr><td>Legs flown</td><td><b>${endLeg}</b></td></tr><tr><td>Enemies downed</td><td><b>${stats.kills}</b></td></tr><tr><td>${DE?'Heinkels':'Fortresses'} lost</td><td><b>${stats.lost}</b></td></tr><tr><td>Flight time</td><td><b>${Math.round(mt/60)} min</b></td></tr><tr><td>Score</td><td><b>${score}</b></td></tr><tr><td>Best</td><td><b>${Math.max(best,score)}${nb?' (NEW!)':''}</b></td></tr></table>
  ${gcHTML()}<button id="again">AGAIN</button><br><button id="bk" class="ghost">MENU</button>`;
  $('screen').classList.remove('off');gcPlay();
  $('again').addEventListener('click',()=>{endless=false;camp=realCamp;startEndless();});
  $('bk').addEventListener('click',()=>{if(NET.role==='host'){for(const p in NET.rem)NET.rem[p].rd=0;menuBoot();setMenuLook(true,false);showCoop('');}else showMenu();});
}

/* surat dari rumah untuk kru Luftwaffe (dalam terjemahan English, sama macam UI) */
const LETS_DE={Willi:['Dear Willi, the bakery is still open, though flour is rationed now. Father listens to the Wehrmacht report every evening and says nothing. Your little sister keeps your bicycle polished. Come home. Your Mother','Willi, the radio club asked about you. They say nobody in Bremen sends Morse as clean as you. Write when you can. Lotte'],
 Otto:['Dear Otto, the boys miss their father. Klaus fixed the gate himself, just like you showed him. The garden gave us beans enough for the winter. We pray for you every night. Your Anna','Otto, the workshop foreman says your bench is waiting. He has not let anyone touch your tools. Come back in one piece. Gustav'],
 Hans:['Dear Hans, your mother cried when she read that you are flying over England. Be careful, my boy, and do not try to be a hero. Your Father','Hans, the football team lost again without you in goal. Greta from the dairy asks about you, every single week. Paul'],
 Heinz:['Dear Heinz, the harvest in the Pfalz was good, the wine will be young but honest. We saved a bottle for your return. Mother and Father','Heinz, I saw your photo at the post office and nearly did not recognise you in the uniform. Please write more often. Your sister Inge'],
 Karl:['Dear Karl, the university has postponed your examinations until the war is over. Professor Lindner sends his regards and says the map room misses you. Your Mother','Karl, the little one took her first steps on Sunday. I wish you could have seen it. We are waiting for you in Kassel. Your Elisabeth']};
const LETS={Hank:['Dear Hank, the harvest was good this year and the little ones keep asking when you are coming home. I tell them soon. Come back safe. Mary','Hank, the neighbours ask about you every Sunday after church. I tell them you are doing your duty and doing it well. We are waiting for you.'],
Jack:['Jack, Mother has been baking again, enough for the whole street. Your sister says the cinema is not the same without you. Write when you can.','Dear Jack, I got a job at the factory, so do not worry about money. Just keep your head down in that little ball of yours.'],
Zeke:['Zeke, your uncle opened a new diner and he saved you a stool at the counter. He says the first plate is on him. Hurry home. Love, Ma','Dear Zeke, I made your favourite pie and nobody would touch it until you got back. It is going stale. Please hurry.'],
Eddie:['Dear Eddie, the garden is doing well and the dog sleeps by your door every night. Mother is knitting you socks, which will be too big. Come home for the harvest.','Eddie, the whole village has your picture in the window. Little Tom says he will be a gunner just like you. Do not tell him it is cold up there.'],
Walt:['Dear Walt, it rained all week and I thought of you. Everything is quiet here, almost too quiet. Please write more often. Yours, Anne','Walt, the church bell rang for the good news from the front. I hope it brings you home sooner. I am saving every letter you send.'],
Frank:['Frank, I sketched the house the way you like it, with the light on in the window. Everyone here is proud of you. Come home soon and we will fly kites.','Dear Frank, I got your last letter and read it three times. The lilacs are blooming. I want you to see them.'],
Ray:['Ray, I found your old maps in the attic and I traced the route you took to school. It is a silly thing, but it made me smile. Come home and show me the stars again.','Dear Ray, your father tells everyone you are the best navigator in the air force. He says it even to strangers. We miss you.'],
Dan:['Dan, I kept the radio on all night in case you were on it. It was only dance music, but I listened anyway. Come home safe.','Dear Dan, the shop is quiet without your humming. Mother says the house has gone silent. We keep the lamp lit for you.']};
const LETR=['Dear {n}, the whole family is thinking of you. The house is quiet and the supper table feels too big. Come back safe.','{n}, the neighbours ask after you every week. We keep your room as you left it. Write when you can.','Dear {n}, spring is here and the fields are green. I hope this letter finds you well. Hurry home.'];
function pickLetter(){const c=camp.crew.filter(r=>r.out===0);if(!c.length)return null;const r=c[(Math.random()*c.length)|0],a=(DE?LETS_DE:LETS)[r.nm];return{nm:r.nm,t:a?a[(Math.random()*a.length)|0]:LETR[(Math.random()*LETR.length)|0].replace('{n}',r.nm)};}

const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function fmtDate(ms){const d=new Date(ms||Date.UTC(1943,0,20));return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`;}
function tlStory(tl){if(!tl||!tl.length)return'';const out=[];const at=c=>`${c.slice(0,2)}${c.slice(2)}`;
  for(const [c,t] of tl){let m;
    if(t==='Takeoff')out.push(`Wheels up at ${at(c)}.`);
    else if(m=t.match(/^Group assembled, (\d+) ships/))out.push(`By ${at(c)} we had ${m[1]} ships in the box over the beacon.`);
    else if(TDW&&(m=t.match(/^Crossed the (.+)/)))out.push(`We crossed the ${m[1]} at ${at(c)}.`);
    else if(m=t.match(/^Crossed the (.+)/))out.push(`We crossed the ${m[1].toLowerCase().replace(/\b\w/g,x=>x.toUpperCase())} at ${at(c)}.`);
    else if(m=t.match(/^First fighters, (\d+) o'clock (\w+)/))out.push(`The first fighters came at ${at(c)}, out of ${m[1]} o'clock ${m[2]}.`);
    else if(t==='Mustangs arrive late')out.push('Our little friends showed up late, and we felt every minute of it.');
    else if(t==='Escort missed the rendezvous')out.push('The escort never found us.');
    else if(m=t.match(/^Bombs away, (\d+)%/))out.push(`Bombs away at ${at(c)}.`);
    else if(t.startsWith('RECALL'))out.push(`At ${at(c)} the recall came. All that way for nothing.`);
    else if(t.startsWith('Target covered')||t.startsWith('Primary covered'))out.push('The target was hidden under cloud.');
    else if(m=t.match(/^(.+) shot down$/))out.push(`${m[1]} went down at ${at(c)}.`);
    else if(m=t.match(/^Engine (\d) on fire/))out.push(`Number ${m[1]} caught fire.`);else if(m=t.match(/^(Left|Right) engine on fire/))out.push(`The ${m[1].toLowerCase()} engine caught fire.`);
    else if(t.startsWith('Weather front'))out.push('We flew through a wall of weather.');
    else if(/Landed|Hard landing|Belly landing/.test(t))out.push(`${t==='Landed'?'We touched down':t==='Hard landing'?'We came down hard':'We slid in on our belly'} at ${at(c)}.`);}
  return [...new Set(out)].slice(0,7).join(' ');}
function showBook(i){
  const L=camp.log.filter(l=>l.d);if(!L.length){showBase();return;}
  i=clamp(i===undefined?L.length-1:i,0,L.length-1);const l=L[i],T=TGT[l.t]||{n:'?'};
  const st=tlStory(l.tl),first=l.d.charAt(0),rest=l.d.slice(1);
  $('card').className='card';
  $('card').innerHTML=`<div style="background:linear-gradient(#efe6cf,#e4d8ba);color:#2a2317;font-family:Georgia,'Times New Roman',serif;text-align:left;padding:16px 16px 12px;border-radius:2px;box-shadow:0 4px 14px rgba(0,0,0,.65);min-height:420px">
   <div style="text-align:center;font-size:11px;letter-spacing:3px;opacity:.7">CHAPTER ${l.m}</div>
   <div style="text-align:center;font-size:19px;font-weight:bold;margin:4px 0 2px">${T.n}</div>
   <div style="text-align:center;font-style:italic;font-size:12px;opacity:.8">${l.dt||''}${l.ev?' · '+l.ev:''}${l.rc?' · recalled':l.ty==='div'?' · diversion':l.ty==='max'?' · maximum effort':l.ty==='milk'?' · milk run':''}</div>
   <div style="text-align:center;margin:8px 0 10px;opacity:.5">❦</div>
   <p style="font-size:14px;line-height:1.6;margin:0"><span style="float:left;font-size:42px;line-height:.9;padding:4px 6px 0 0;color:#7a2418">${first}</span>${rest}</p>
   ${st?`<p style="font-size:14px;line-height:1.6;margin:10px 0 0">${st}</p>`:''}
   <p style="text-align:right;font-style:italic;font-size:12.5px;margin:12px 0 0;opacity:.85">— ${l.by||'the crew'}</p></div>
   <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><button class="sm" id="bkp" ${i<=0?'disabled':''}>‹ PREV</button><span style="font-size:12px">${i+1} / ${L.length}</span><button class="sm" id="bkn" ${i>=L.length-1?'disabled':''}>NEXT ›</button></div>
   <button id="bkb" class="ghost">BACK TO BASE</button>`;
  $('bkp').addEventListener('click',()=>showBook(i-1));$('bkn').addEventListener('click',()=>showBook(i+1));$('bkb').addEventListener('click',showBase);}
function diaryText(l){
  const R=pick,wx={clear:['Clear skies all the way.','Not a cloud in sight, which cuts both ways.','Bright and cold, visibility forever.'],over:['A lid of grey cloud all the way out.','Cloud thick as wool, the formation barely held together.','Overcast, and the sun never once showed.'],haze:['A dirty haze hung over the coast.','Visibility was poor, everything blurred together.'],fog:['Fog so thick the ground crew vanished at ten paces.','We climbed out of the fog half blind and hoped for the best.'],dawn:['We took off in the half-light with the sun just breaking.','Dawn colours on the wings as we formed up.'],night:['A moonlit sky made the whole formation glow.','It was dark as pitch and cold enough to crack metal.']};
  const tgt=TGT[l.t].n.split(' ').slice(0,2).join(' ');
  const o=[R(['Briefing at dawn: ','Up before sunrise. Target: ','They woke us in the dark for ','Today the board said ']) +tgt+'. '+R(wx[l.wx]||wx.clear)];
  if(l.b<0)o.push(R(['We never reached the bomb run.','The bombs never left the bay.','Turned back before the target.']));
  else if(l.b>=85)o.push(R(['Bombs went right on the money.','The bombardier grinned for an hour. A perfect run.','Smoke rose exactly where it should.']));
  else if(l.b>=60)o.push(R(['A decent run, the target took a beating.','The bombs landed close enough to count.','Good enough, though not by much.']));
  else o.push(R(['Flak ruined the run and the bombs fell wide.','Our bombs scattered. We will have to go back.','The smoke hid everything, a poor run.']));
  if(l.k===0)o.push(R(['The fighters never came near us.','Not one bandit got close enough to shoot.','Empty sky, and I did not trust it.']));
  else if(l.k<=2)o.push(R(['A couple of fighters tangled with us and we drove them off.','Only a few bandits, but they made noise.','We sent the few that attacked away with smoke on their tails.']));
  else o.push(R(['The sky was full of fighters, and we claimed '+l.k+' of them.','We lost count of the scrap. The gunners claimed '+l.k+'.','It was a real fight, and '+l.k+' of them went down.']));
  if(l.yk>0)o.push(R(['I took '+l.yk+' of them myself.','The kid on the gun scored '+l.yk+' today.','Our gunner downed '+l.yk+' on his own.']));
  if(l.l>0)o.push(R(['We lost '+(l.l>1?l.l+' ships':'a ship')+' from the formation and nobody spoke about it on the way home.','The empty slot in the formation is all I can think about.','Count the chutes, the lieutenant said. We counted too few.']));
  if(l.h>12)o.push(R(['The ground crew counted the holes in the skin and gave up.','We came home with more windows than we left with.']));
  if(!l.ok)o.push('Fortress 1 did not come back. The pencil stops here.');
  else o.push(R(['Hot meal and a cold cot.','Mail came when we landed. Small mercies.','Boots still on, asleep before supper.','Tomorrow there will be another one.','The coffee tasted better than it ever has.']));
  return o.join(' ');
}
/* BASE: empat tab, kepala dan butang misi melekat supaya sentiasa nampak */
const BSU={tab:'ship',let:null,lm:-1,same:0};
function showBase(){$('screen').classList.remove('brief');
  applyTheatre(camp.th||'fic');
  const c=camp;ensureCamp();
  if(c.over)return showOver();if(c.m>=tourN())return showTour();
  if(c.stDay!==c.m){c.stDay=c.m;c.crew.forEach(r=>{r.st=Math.max(0,(r.st||0)-5);});}
  if(c.letter){BSU.let=c.letter;BSU.lm=c.m;delete c.letter;saveCamp();}if(BSU.let&&BSU.lm!==c.m)BSU.let=null;
  ensureCamp();const p=c.P,keep=document.querySelector('#card.basec')?$('screen').scrollTop:0,q=BSU.tab;
  const col=v=>v>66?'#93b05e':v>33?'#e0a63c':'#e0553a',stc=s=>s>=70?'#ff6a4c':s>=45?'#ffb04a':s>=25?'#d8d0a0':'#8fd06a';
  const cond=(n,v)=>{v=Math.max(0,Math.round(v));return `<div class="bc"><span>${n}</span><i><b style="width:${v}%;background:${col(v)}"></b></i><em style="color:${col(v)}">${v}%</em></div>`;};
  const sec=(t,h)=>`<h3>${t}</h3><div class="bp">${h}</div>`,none='<div class="bn">Nothing yet.</div>';
  const T={};if(q==='news')T.news=wrTab();
  klS();T.ship=klTab()+(BSU.let?`<div class="blet"><b>LETTER FOR ${BSU.let.nm.toUpperCase()}</b>${BSU.let.t}</div>`:'')
    +sec('Our aircraft',(DE?[['Left engine',p.e[0]],['Right engine',p.e[2]]]:p.e.map((v,i)=>['Engine '+(i+1),v])).concat([['Left wing',p.wl],['Right wing',p.wr],['Hull',p.hull],['Tail',p.tail]]).map(x=>cond(x[0],x[1])).join(''))
    +sec(DE?'The Kette':'The squadron',c.fort.map(f=>`<div class="br"><span>${fname(f)}</span><em style="color:${f.out>0?'#ffb04a':'#8fd06a'}">${f.out>0?`${f.ls?'replaced':'back'} in ${klHd(f)}`:'ready'}</em></div>`).join(''));
  if((q==='crew'||q==='up')&&!stgOpen(q)){T.crew=T.up='<div class="bn">Loading the base...</div>';setTimeout(()=>{if(BSU.tab===q&&document.querySelector('#card.basec'))showBase();},900);}
  else if(q==='crew')T.crew=stgCrewH();else if(q==='up')T.up=stgUpH();else stgOff();
  const J=c.log.filter(l=>l.d),jl=J[J.length-1],log=c.log.slice().reverse();
  T.rec=`<div class="bst"><div><b>${c.m}</b>missions</div><div><b>${c.yk}</b>your kills</div><div><b>${c.med.length}</b>medals</div></div>`
    +sec("Captain's log",klLog()).replace('class="bp"','class="bp klb"')+(jl?`<div class="bq">"${jl.d.split('. ')[0].replace(/\.$/,'')}."<small>${jl.by||''}, chapter ${jl.m}</small><button id="book">OPEN CREW JOURNAL</button></div>`:'')
    +sec('Mission log',log.map(l=>`<div class="bl"><b>${l.m}</b><div><span>${TGT[l.t]?TGT[l.t].n:'Target'}</span><p>${l.ok?(l.ab?'Aborted':`Bombs ${l.b<0?'not dropped':l.b+'%'}`):'Your ship was lost'} · kills ${l.k} · lost ${l.l}</p></div></div>`).join('')||none)
    +sec('Wall of honour',(c.fallen||[]).slice().reverse().map(x=>`<div class="br"><span>${x.nm}</span><em>mission ${x.m}, ${x.fate==='kia'?'killed':'missing'}</em></div>`).join('')||none)
    +sec('Lost ships',c.mem.slice().reverse().map(x=>`<div class="br"><span>${x.n}</span><em>mission ${x.m}, ${x.why}</em></div>`).join('')||none);
  const tired=c.crew.some((r,i)=>!GOFF.has(i)&&(r.st||0)>=55&&!(r.out>0)),buy=Object.keys(UPN).some(k=>lvl(k)<KMX[k]&&c.cr>=upCost(k));
  const sg=STG.on;$('card').className='card basec'+(sg?' sg':'');
  $('card').innerHTML=`<div class="bh"><div class="bht"><div><h1>BASE</h1><p class="sub">${fmtDate(c.date)} · Mission ${c.m+1} of ${tourN()}</p></div><div class="bcr"><b>${c.cr}</b>credit</div></div>
  <div class="btb">${[['ship','TODAY',0],['crew','CREW',tired],['up','UPGRADES',buy],['news','NEWS',wrS().news.length&&!wrS().rd],['rec','RECORDS',0]].map(t=>`<button data-bt="${t[0]}" class="${q===t[0]?'on':''}">${t[1]}${t[2]?'<i></i>':''}</button>`).join('')}</div></div>
  ${sg?`<div id="stgv"></div>${q==='crew'?`<div id="stgn">${STR.filter(z=>!GOFF.has(z[0])).map(z=>`<b data-k="${z[0]}">${stgRec(z[0])?stgNm(z[0]).split(' ').pop():z[0]===8?'Pilot':'Co-pilot'}</b>`).join('')}</div>`:''}`:''}<div class="bb">${T[q]}</div>
  <div class="bf"><button id="tomenu" class="ghost">MENU</button>${NET.role==='host'?'<button id="tolob" class="ghost">LOBBY</button>':''}<button id="tomap" class="pri">${KLT.n?'STOP':klWait()?'LET THE DAYS PASS':'PICK MISSION'}</button></div>`;
  $('screen').scrollTop=BSU.same?keep:0;BSU.same=0;const re=()=>{BSU.same=1;showBase();};
  document.querySelectorAll('#card [data-bt]').forEach(b=>b.addEventListener('click',()=>{klStop();BSU.tab=b.dataset.bt;showBase();}));
  if($('tolob'))$('tolob').addEventListener('click',()=>{for(const p in NET.rem)NET.rem[p].rd=0;menuBoot();setMenuLook(true,false);showCoop('');});
  if(sg)stgWire();
  klWire();$('tomap').addEventListener('click',()=>{if(KLT.n||klWait()){stgOff();klRun();return;}BSU.tab='ship';stgOff();showWake();});
  $('tomenu').addEventListener('click',()=>{klStop();stgOff();saved=camp;showMenu();});
  if($('book'))$('book').addEventListener('click',()=>showBook());
  document.querySelectorAll('#card button[data-rest]').forEach(b=>b.addEventListener('click',()=>{const r=c.crew[+b.dataset.rest];r.out=1;r.st=15;r.hd=Math.max(2,Math.round(klGap()*.8));klRec('day',`${r.full} is sent away for ${klDays(r.hd)} of rest.`);saveCamp();re();}));
}
function drawLive(){
  const cv=$('lmap');if(!cv||cv.style.display==='none'||!mis)return;if(cv.height!==Math.round(640*MH/MW))cv.height=Math.round(640*MH/MW);
  liveMap=true;drawMap(cv,{t:mis.t},mis.vi,mis.vo);liveMap=false;
  const g=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/MW,X=x=>x*k,Y=y=>H-y*k;
  afs.forEach(a=>{if(a.on||a.ret.length){g.fillStyle='rgba(255,90,60,.35)';g.beginPath();g.arc(X(a.x),Y(a.y),a.rad*k,0,6.283);g.fill();}});
  const T=TGT[mis.t];g.strokeStyle='#ffc24a';g.lineWidth=3;g.beginPath();g.arc(X(T.x),Y(T.y),16,0,6.283);g.stroke();g.fillStyle='#ffc24a';g.font='700 22px HUD,sans-serif';{const r=X(T.x)>540;g.textAlign=r?'right':'left';g.fillText('TARGET',X(T.x)+(r?-22:22),Y(T.y)+7);g.textAlign='left';}
  const q=nvEst();g.strokeStyle='rgba(140,255,106,.5)';g.lineWidth=2;g.beginPath();g.arc(X(q.x),Y(q.y),clamp((3+(rs-NV.sf)*.07)*k,14,90),0,7);g.stroke();g.save();g.translate(X(q.x),Y(q.y));g.rotate(Math.atan2(-q.hy,q.hx));
  g.fillStyle='#8cff6a';g.beginPath();g.moveTo(14,0);g.lineTo(-9,-9);g.lineTo(-5,0);g.lineTo(-9,9);g.closePath();g.fill();g.restore();
  const nf=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort').length,fl=fleet.filter(x=>x.ok).length;
  g.fillStyle='rgba(10,12,9,.72)';g.fillRect(0,H-36,g.canvas.width,36);g.fillStyle='#f3ecd8';g.font='700 21px HUD,sans-serif';g.fillText(`${Math.round(rs*KMU)}/${Math.round(routeL*KMU)} km  ${DE?'Heinkels':LBR?'Liberator':'Fortress'} ${fl}/5  Enemies near ${nf}  ${DE?'Bf 109':escW('Mustang')} ${escorts.filter(e=>e.state!=='bye').length}`,10,H-12);
}
setInterval(drawLive,500);
let paused=false,pQ=[];
function setPause(on){if(state!=='play'&&state!=='landing'&&state!=='down'&&state!=='takeoff'&&on)return;
  const solo=NET.role!=='host'&&NET.role!=='client';paused=on&&solo;
  $('pause').classList.toggle('on',on);firing=false;fb.classList.remove('on');
  $('pnote').textContent=solo?'':'Co-op: the battle keeps going while this menu is open.';
  $('pquit').textContent=TRN.on?'END TRAINING':solo&&!endless?'CALL OFF THE MISSION':'QUIT TO MENU';$('pquit').dataset.k='';if(on&&solo)smPause();
  try{if(AC){if(paused)AC.suspend();else AC.resume();}}catch(e){}
  if(!on){const q=pQ.splice(0);q.forEach((m,i)=>setTimeout(()=>radio(m),i*1400));}}
$('pausebtn').addEventListener('click',()=>setPause(true));
$('tlview').addEventListener('click',()=>{if(state==='play'){if(RUT.on)rutEnd(undefined,false,true);if(walk)endWalk();ckView=!ckView;if(ckView){userYaw=0;userPitch=-.05;ext=false;firing=false;$('fire').classList.remove('on');}else{setTurret(cur,false);}return;}if(RUT.on)rutEnd();SET.tlv='cockpit';saveSet();});
$('o2btn').addEventListener('pointerdown',e=>{e.preventDefault();if(hyp>0){hyp=Math.max(0,hyp-.34);if(hyp<.06){hyp=0;$('o2btn').style.display='none';$('view').style.filter='';radio(pick(['You: Ice in the mask. Got it out. Breathing again.','You: That is better. Oxygen flowing.']));}else if(AC&&!muted)noiseBurst(.15,'bandpass',1200,800,.06);}});
$('tkskip').addEventListener('click',()=>{if(state==='takeoff'){$('fade').style.opacity=1;setTimeout(()=>{if(state==='takeoff')beginForm(true);},400);}
  else if(state==='play'&&rstate==='form'){$('fade').style.opacity=1;setTimeout(()=>{if(state==='play'&&rstate==='form')beginForm(true);},400);}
  else if(state==='landing'&&(landPh==='taxi'||landPh==='turun')){$('fade').style.opacity=1;setTimeout(()=>{if(state==='landing'&&(landPh==='taxi'||landPh==='turun')){trStop();landPh='done';$('tkskip').style.display='none';endMission();}},500);}
  else if(state==='landing'&&landPh==='peel'){$('fade').style.opacity=1;setTimeout(()=>{if(state==='landing'&&landPh==='peel'){LCK=LC.Dp-.02;$('fade').style.opacity=0;}},400);}});
$('presume').addEventListener('click',()=>setPause(false));
$('pquit').addEventListener('click',()=>{const b=$('pquit');if(TRN.on){setPause(false);trnEnd(1);return;}if(!b.dataset.k){b.dataset.k='1';b.textContent=NET.role==='client'?gpTx('TAP AGAIN: BACK TO LOBBY'):coopQ?gpTx('TAP AGAIN: CALL OFF MISSION'):endless?gpTx('TAP AGAIN: END RUN'):gpTx('TAP AGAIN: ABANDON MISSION');$('pnote').textContent=NET.role==='client'?'The AI crew takes over your gun.':coopQ?'Everyone returns to the lobby.':endless?'This run will not be scored.':'Abort: the mission does not count toward your tour, no credit or crew XP, and the damage and bullet holes stay on the ship.';return;}
  if(NET.role==='client'){setPause(false);NET.out=true;netLeaveMission('You left the flight. Join again any time.');return;}
  if(NET.role==='host'&&coopQ){setPause(false);try{recAdd();}catch(e){}firing=false;lobEnd('abort');return;}
  try{recAdd();}catch(e){}if(!endless)smDel();
  try{if(!endless&&camp&&NET.role!=='client'&&state==='play'){const rp=45+25*lvl('hang'),R=v=>Math.round(v);
    camp.P={e:P.e.map(R),wl:R(P.wl),wr:R(P.wr),hull:R(P.hull),tail:R(P.tail)};camp.aborts=(camp.aborts||0)+1;ripFix(false,rp);
    camp.log=camp.log||[];camp.log.push({m:camp.m+1,t:mis?mis.t:0,wx:mis?mis.wx:'clear',b:-1,k:stats.kills,l:stats.lost,ok:true,ab:1,yk:YOU.kills,h:holeS.length});if(camp.log.length>25)camp.log.shift();
    klRec('scrub',`We turned back from ${mis&&TGT[mis.t]?TGT[mis.t].n:'the mission'}. It does not count.`);klGo('abort');camp.offers=null;saveCamp();}}catch(e){}
  location.reload();});
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='p'||e.key==='P')setPause(!$('pause').classList.contains('on'));});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play'&&!$('pause').classList.contains('on'))setPause(true);});
$('mapbtn').addEventListener('click',()=>{const cv=$('lmap');cv.style.display=cv.style.display==='none'?'block':'none';drawLive();});
$('lmap').addEventListener('click',()=>{$('lmap').style.display='none';});
$('extbtn').addEventListener('click',()=>{if(RUT.on)rutEnd(undefined,false,true);if(walk)endWalk();const L=extList();if(!ext){ext=true;extI=0;}else{extI++;if(extI>=L.length){ext=false;extI=0;}}
  document.body.classList.toggle('ext',ext);$('extn').textContent=ext?L[extI].n+'  ›':'';$('extz').style.display=ext?'inline-block':'none';});
$('extz').addEventListener('click',()=>{extZ=extZ>1.5?.4:extZ*1.6;});
function showTour(){{const n=(camp.fallen||[]).length;return tmShow('TOUR COMPLETE',`${fmtDate(camp.date)} · ${tourN()} missions flown`,n?'You came home. Not all of them did.':'You came home, and you brought everybody with you.');}
  const c=camp;$('card').className='card';
  $('card').innerHTML=`<h1>TOUR COMPLETE</h1><p class="sub">${tourN()} missions flown</p>
  <table><tr><td>Enemies downed (formation)</td><td>${c.kills}</td></tr><tr><td>You</td><td>${c.yk}</td></tr><tr><td>${DE?'Heinkels':'Fortresses'} lost</td><td>${c.lost}</td></tr><tr><td>Medals</td><td>${c.med.length}</td></tr></table>
  <p>${(camp.fallen||[]).length?'You came home. Not all of your crew did.':'You came home, and you brought everybody with you.'}</p><button id="nw">NEW CAMPAIGN</button>`;
  $('nw').addEventListener('click',showTheatrePick);
}
function pickWx(){const r=Math.random();if(TDW)return r<.55?'clear':r<.76?'haze':r<.90?'dawn':'over';if(JV)return r<.34?'clear':r<.60?'over':r<.80?'haze':r<.84?'fog':r<.94?'dawn':'night';return r<.30?'clear':r<.52?'over':r<.66?'haze':r<.76?'fog':r<.88||DE&&camp&&!endless&&camp.date&&camp.date<D43(1940,9,7)?'dawn':'night';}   /* Blitz malam bermula 7 Sep 1940 */
/* angin, front cuaca, rancangan escort: nilai dinamik setiap misi */
const WXTR={clear:['over','haze'],over:['clear','fog','haze'],haze:['clear','over'],fog:['over','haze'],dawn:[],night:[]};
function mkWind(){const a=rnd(-.7,.7)+(Math.random()<.15?Math.PI:0),s=rnd(.04,.22);return{x:+(Math.cos(a)*s).toFixed(3),y:+(Math.sin(a)*s).toFixed(3)};}
function mkFronts(wx){const fr=[];let w=wx;const n=(Math.random()<(JV?.7:.45)?1:0)+(Math.random()<(JV?.35:.15)?1:0);
  for(let i=0;i<n;i++){const o=WXTR[w];if(!o||!o.length)break;w=o[(Math.random()*o.length)|0];fr.push({f:+(rnd(.12,.88)).toFixed(2),wx:w});}
  return fr.sort((a,b)=>a.f-b.f);}
let windV={x:0,y:0},fuel=1,fuelSaid=100,fuelOutT=0,escPlan=null,escWait=0,wxTr=null,boxF=1,boxSaid=5,fuelShort=false;
let tlKm=0,tlMin=0,tlCi=0,tlCo=0,tlFirst=0;
function tlFront(w){tlAdd('Weather front: '+(WXW[w]||w));}
function tlClock(){if(!tcOld()&&NET.role!=='client')return tcHM(TC.h).replace(':','');const m=(mis&&DE&&mis.wx==='night'?1245:mis&&mis.dl?(mis.dl.p?400:355):450)+tlMin+tlKm/290*60;return String(Math.floor(m/60)%24).padStart(2,'0')+String(Math.round(m%60)%60).padStart(2,'0');}
function tlAdd(t){t=escW(t);if(!stats.tl)stats.tl=[];/* perkara yang sama tidak diulang dalam masa sejam */const k=t.replace(/[\d,].*$/,'').trim(),h=TC.h;if(!tcOld()){const K=stats.tk||(stats.tk={});if(K[k]!==undefined&&h-K[k]<1&&k.length>6)return;K[k]=h;}if(stats.tl.length<40)stats.tl.push([tlClock(),t]);}
/* posisi ditetapkan pegawai operasi: skuadron bergilir lead/high/low; dalam skuadron, kru baru di hujung (tail-end) */
const ROT=['lead','high','low'];
function pickSlot(){if(JV&&!LBR)return'lead';if(!camp||endless)return ROT[(Math.random()*3)|0];if(camp.sqo===undefined)camp.sqo=(Math.random()*3)|0;return ROT[(camp.m+camp.sqo)%3];}
function pickPos(){const m=camp&&!endless?camp.m||0:6,r=Math.random();if(m<4)return r<.7?'tail':'second';if(m<12)return r<.3?'tail':r<.8?'second':'lead';return r<.15?'tail':r<.55?'second':'lead';}
const SLOTD={lead:'1. STAFFEL (lead)',high:'2. STAFFEL (right, stepped up)',low:'3. STAFFEL (left, stepped down)'},POSD={lead:'Kettenführer of the lead Kette',second:'right wing of the second Kette',tail:'Kettenhund, left wing of the rear Kette'};
const SLOTN={lead:'LEAD SQUADRON',high:'HIGH SQUADRON',low:'LOW SQUADRON'},POSN={lead:'lead element (lead crew)',second:'second element',tail:'tail-end'};
function fBoard(slot,pos){const sq={lead:[110,52],high:[172,26],low:[48,80]},el={lead:[[0,0],[-9,6],[9,6]],second:[[0,17],[-9,23],[9,23]]};let s='';
  for(const k of ROT){const [cx,cy]=sq[k];s+=`<text x="${cx}" y="${cy-9}" font-size="7" text-anchor="middle" fill="#2a2317">${k.toUpperCase()}</text>`;
    for(const e of ['lead','second'])el[e].forEach(([dx,dy],i)=>{const me=k===slot&&((pos==='lead'&&e==='lead'&&i===0)||(pos==='second'&&e==='second'&&i===0)||(pos==='tail'&&e==='second'&&i===2));
      s+=`<path d="M${cx+dx} ${cy+dy-3} l2.6 5 h-5.2z" fill="${me?'#b0241c':'#3d3426'}"/>${me?`<circle cx="${cx+dx}" cy="${cy+dy}" r="6" fill="none" stroke="#b0241c" stroke-width="1.2"/>`:''}`;});}
  return `<svg viewBox="0 0 220 112" style="width:100%;max-width:300px;display:block;margin:4px 0">${s}<text x="110" y="109" font-size="6.5" text-anchor="middle" fill="#2a2317">GROUP COMBAT BOX (seen from behind)</text></svg>`;}
function fBoardDE(slot,pos){const st={lead:[110,30],high:[170,44],low:[50,44]},ke=[[0,0],[-16,14],[16,14]],v=[[0,0],[-5,5],[5,5]];let s='';
  for(const k of ['lead','high','low']){const [cx,cy]=st[k];s+=`<text x="${cx}" y="${cy-9}" font-size="7" text-anchor="middle" fill="#1d1f1a">${k==='lead'?'1.':k==='high'?'2.':'3.'} STAFFEL</text>`;
    ke.forEach(([kx,ky],ki)=>v.forEach(([dx,dy],i)=>{const x=cx+kx+dx,y=cy+ky+dy,me=k===slot&&((pos==='lead'&&ki===0&&i===0)||(pos==='second'&&ki===1&&i===2)||(pos==='tail'&&ki===2&&i===1));
      s+=`<path d="M${x} ${y-2.6} l2.2 4.4 h-4.4z" fill="${me?'#b0241c':'#2e3128'}"/>${me?`<circle cx="${x}" cy="${y}" r="5.5" fill="none" stroke="#b0241c" stroke-width="1.2"/>`:''}`;}));}
  return `<svg viewBox="0 0 220 100" style="width:100%;max-width:300px;display:block;margin:4px 0">${s}<text x="110" y="96" font-size="6.5" text-anchor="middle" fill="#1d1f1a">GRUPPE IN KETTEN (seen from above, flying up)</text></svg>`;}
function slotDy(){return({lead:0,high:-55,low:55})[mis&&mis.slot]||0;}
function planMission(o){tlKm=0;tlMin=0;tlCi=0;tlCo=0;tlFirst=0;stats.tl=[];
  windV=o.wd||mkWind();fuel=1;fuelSaid=100;fuelOutT=0;fuelShort=false;escWait=0;wxTr=null;boxF=1;boxSaid=5;
  let fr=(o.fr||mkFronts(weather)).map(x=>({f:x.f,wx:x.wx}));
  if(o.fr&&Math.random()<.25){fr=mkFronts(weather);}  /* ramalan cuaca boleh salah */
  mis.fr=fr;mis.ty=o.ty||'std';mis.slot=o.slot||pickSlot();mis.pos=o.pos||pickPos();mis.ev=o.ev||null;
  mis.rcl=Math.random()<recallP(o)?rnd(.2,.55):0;
  const ep=()=>{const bad=weather==='fog'||weather==='over'||weather==='night',r=Math.random();const miss=r<.05+(bad?.1:0);return{miss,d:miss?0:(r<.32?rnd(35,120):0)};};
  escPlan={in:ep(),out:ep()};
}
const WXW={clear:'clear',over:'overcast',haze:'haze',fog:'fog',dawn:'dawn takeoff',night:DE?'night':'takeoff before sunrise'};
function fcText(o){const w=o.wd||{x:0,y:0},s=Math.round(Math.hypot(w.x,w.y)*170),from=['N','NE','E','SE','S','SW','W','NW'][((Math.round((Math.atan2(-w.x,-w.y)/6.2832)*8)%8)+8)%8];
  const fr=o.fr&&o.fr.length?o.fr.map(x=>`${WXW[x.wx]} ${x.f<.5?'on the way in':'on the way home'}`).join(', then '):'no change expected';
  return `Winds aloft: from ${from} ~${DE?Math.round(s*1.609)+' km/h':s+' mph'}${w.x>.06?' (headwind coming home)':w.x<-.06?' (headwind going in)':''}<br>Forecast: ${fr}`;}
function misType(t){const T=TGT[t],d=Math.hypot(T.x-BASE.x,T.y-BASE.y);if(T.d>=1.85)return'max';if(T.d<=1.15&&d<escRange()*.95)return'milk';return'std';}
const MTN={milk:['MILK RUN','#8fd06a'],std:['STANDARD','#e8e4d0'],max:['MAXIMUM EFFORT','#ff7a4a'],div:['DIVERSION','#7ab8ff']};
function crewReact(o){const T=TGT[o.t],n=T.n.split(' ')[0],ty=o.ty||'std';if(TDW)return tdReact(o);if(JV)return jvReact(o,T);
  if(o.ev)return pick([`Hank: ${n}. The whole Air Force is going. That means they know it will hurt.`,`Zeke: ${o.ev}... somebody upstairs gave it a name. That is never good.`,`Walt: Max effort. Every ship that can fly.`]);
  const L={max:[`Zeke: ${n}. Oh, brother.`,`Eddie: ${n}? That is the one everybody talks about...`,`Hank: ${n}. Write your letters tonight, boys.`,`Walt: Deep one. Half the Luftwaffe lives on that road.`],
   milk:[`Eddie: France? That is a milk run, right?`,`Hank: No such thing as a milk run, kid.`,`Zeke: Short trip. Home for supper, maybe.`,`Ray: Escort all the way there and back. I like it.`],
   div:[`Frank: A diversion? We carry the bombs to scare them and bring nobody home a target?`,`Hank: We are the bait today. Fly loud, look big.`,`Ray: Our job is to pull their fighters away from the main force.`],
   std:[`Jack: ${n}. Could be worse.`,`Walt: ${n} again? They will be waiting.`,`Zeke: ${n}. I have heard of it. Not good things.`,`Dan: ${n}. Long day.`]};
  return pick(L[ty]);}
function genOffers(){if(TDW)return tdOffers();
  const maxd=curTh!=='fic'?(camp.m<5?1.25:camp.m<10?1.6:camp.m<16?1.95:9):9;let pool=JV?jvPool():TGT.map((t,i)=>i).filter(i=>TGT[i].d<=maxd&&(!TGT[i].from||(camp.date&&camp.date>=TGT[i].from)));if(pool.length<3)pool=TGT.map((t,i)=>i);
  const ids=pool.sort(()=>Math.random()-.5).slice(0,3);
  let dv=camp.m>=3&&Math.random()<.35?((Math.random()*ids.length)|0):-1;
  const SL=pickSlot(),PO=pickPos();
  camp.offers=ids.map((t,i)=>{let wx=pickWx();if(DE&&camp.date>=D43(1940,9,7)&&/London|Thames|Docks/.test(TGT[t].n)&&Math.random()<(camp.date>=D43(1940,9,20)?.8:.45))wx='night';return{t,wx,wd:mkWind(),fr:mkFronts(wx),ty:i===dv?'div':misType(t),slot:SL,pos:PO};});
  {const ev=dueEvent();if(ev){const wx=pickWx();camp.offers[0]={t:ev.t,wx,wd:mkWind(),fr:mkFronts(wx),ty:'max',ev:ev.e.nm,slot:SL,pos:PO};}}camp.offersM=camp.m;camp.hard=pbHard(camp.offers)?camp.m:-1;saveCamp();
}
function threatEst(t,vi,vo){
  buildRoute(t,vi,vo);const d0=1+0.04*camp.m+(TGT[t].d-1)*(curTh!=='fic'?.75:.35);let tot=0;
  threatEst.vet=[];threatEst.weak=[];
  for(const a of AFS){let md=1e9;for(let s=0;s<=routeL;s+=15){const p=routeAt(s);md=Math.min(md,Math.hypot(p.x-a.x,p.y-a.y));}
    if(md<AR(a.s)){const I=afInfo(a.nm),st=afStrength(a);tot+=a.s*3.4*d0*st;if(I.sk>.42)threatEst.vet.push(a.nm);if(I.str<.75)threatEst.weak.push(a.nm);}}
  return Math.round(tot*0.55);
}
function drawMap(cv,o,vi,vo){
  const g=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/MW,X=x=>x*k,Y=y=>H-y*k;
  g.fillStyle='#14303c';g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(255,194,74,.08)';g.lineWidth=1;
  for(let x=0;x<=MW;x+=100){g.beginPath();g.moveTo(X(x),0);g.lineTo(X(x),H);g.stroke();}
  for(let y=0;y<=MH;y+=100){g.beginPath();g.moveTo(0,Y(y));g.lineTo(W,Y(y));g.stroke();}
  LAND.forEach(p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.closePath();g.fillStyle='#3f4a2e';g.fill();g.strokeStyle='#8a9660';g.lineWidth=2;g.stroke();});
  g.setLineDash([8,6]);g.strokeStyle='rgba(106,182,255,.75)';g.lineWidth=2;g.beginPath();g.arc(X(BASE.x),Y(BASE.y),escRange()*k,0,6.283);g.stroke();g.setLineDash([]);
  AFS.forEach(a=>{g.strokeStyle='rgba(255,90,60,.45)';g.lineWidth=1;g.beginPath();g.arc(X(a.x),Y(a.y),(AR(a.s))*k,0,6.283);g.stroke();
    g.fillStyle='#ff5a3c';g.beginPath();g.moveTo(X(a.x),Y(a.y)-9);g.lineTo(X(a.x)+8,Y(a.y)+6);g.lineTo(X(a.x)-8,Y(a.y)+6);g.closePath();g.fill();});
  COAST.forEach(c=>{g.strokeStyle='rgba(255,154,58,.9)';g.lineWidth=2;g.setLineDash([3,4]);g.beginPath();g.arc(X(c.x),Y(c.y),COR*k,0,6.283);g.stroke();g.setLineDash([]);});
  if(o){
    buildRoute(o.t,vi,vo);g.strokeStyle='#ffc24a';g.lineWidth=3;g.setLineDash([10,6]);g.beginPath();
    rpts.forEach((p,i)=>i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y)));g.stroke();g.setLineDash([]);
  }
  g.fillStyle='#9ccf6a';g.fillRect(X(BASE.x)-9,Y(BASE.y)-9,18,18);g.fillStyle='#ffc24a';g.font='bold 20px Courier New';g.fillText('BASE',X(BASE.x)-60,Y(BASE.y)+32);
  const offs=liveMap?[]:(camp.offers||[]);
  offs.forEach((of,i)=>{const T=TGT[of.t],sel=i===selO;g.fillStyle=sel?'#ffc24a':'#d9a23a';g.beginPath();g.arc(X(T.x),Y(T.y),sel?16:12,0,6.283);g.fill();
    g.fillStyle='#1a1a10';g.font='bold 18px Courier New';g.fillText(String(i+1),X(T.x)-5,Y(T.y)+6);});
  if(curTh!=='fic'&&!liveMap){g.fillStyle='rgba(235,225,190,.8)';g.font='12px Courier New';const nt=[];TGT.forEach(T=>{const o=offs.some(o=>TGT[o.t]===T),x=X(T.x),y=Y(T.y);if(!o&&!((LBR||TDW)&&nt.some(q=>Math.abs(q[0]-x)<95&&Math.abs(q[1]-y)<13))){nt.push([x,y]);g.fillText(JV||TDW?T.n.replace(/ (Airfield|Harbour|Fleet Harbour|Invasion Convoy|Oil Refinery|Oil Refineries|Oil Fields|Coastal Batteries)$/,''):T.n.split(' ').slice(-1)[0],x+6,y+4);}g.fillRect(X(T.x)-2,Y(T.y)-2,4,4);});}
}
function showWake(){$('screen').classList.remove('brief');
  const c=camp,h=pick(['0300','0315','0330','0345','0400']);
  $('card').className='card';
  $('card').innerHTML=DE?`<div class="mtitle" style="font-size:24px">WECKEN · ${h.slice(0,2)}.${h.slice(2)} UHR</div>
  <p style="font-size:13px;line-height:1.6;margin:12px 0">${pick(['The Unteroffizier vom Dienst bangs on the door of the farmhouse loft. "Raus! Einsatz! Briefing in the château in forty minutes."','A torch in your face. "Willi. Up. We fly today."','Rain drips through the barn roof onto your blanket. Somebody is already lacing his flying boots.','A cock crows in the yard. French farm dogs bark at the lorries rolling in.'])}<br><i style="opacity:.8">${pick(['Ersatzkaffee again. It tastes of acorns.','Real Bohnenkaffee and white bread. That means a long one.','The French farmer\'s wife watches the lorries in silence.','Nobody talks much over the Kommissbrot.','A letter from home is still unopened in your pocket.'])}</i></p>`
  +`<p style="font-size:12px;opacity:.75">Feindflug ${c.m+1} of ${tourN()} · ${fmtDate(c.date)}</p><button id="wk" class="pri">TO THE BRIEFING (GEFECHTSSTAND)</button>`:`<div class="mtitle" style="font-size:24px">${h} HOURS</div>
  <p style="font-size:13px;line-height:1.6;margin:12px 0">${pick(['A flashlight in your face. "Mission today. Breakfast in thirty."','The CQ shakes your bunk. "Up. Briefing at five."',...(TDW?['The wind has been blowing sand against the tent all night. It is still dark and already warm.','You shake out your boots before you put them on. Everybody here does.']:JV?LBR?['Rain hammers on the tent. Somebody has already emptied his boots of crabs.','Already too warm. You untangle yourself from the mosquito net.']:['Rain hammers on the palm roof. A gecko calls from the rafters.','Already too warm. You untangle yourself from the mosquito net.']:['Rain on the tin roof. Somebody is already coughing in the dark.','Cold Nissen hut. The stove went out hours ago.'])])}<br><i style="opacity:.8">${pick(TDW?['Powdered eggs, with sand.','One canteen of water a day, for drinking and for shaving.','Two canteens each this morning. That means a long one.','Nobody talks much at breakfast.']:LBR?['Powdered eggs and tinned beef again.','Two canteens each instead of one. That means a long one.','The coffee tastes of the drum it was boiled in.','Nobody talks much at breakfast.']:JV?['Rice and tinned beef again.','The coffee is the best in the world. Nobody enjoys it.','The Dutch cook has given you two eggs each. That means a long one.','Nobody talks much at breakfast.']:['Powdered eggs again.','Real eggs. That means a long one.','Coffee tastes like the stove.','Nobody talks much at breakfast.'])}</i></p>
  <p style="font-size:12px;opacity:.75">Mission ${c.m+1} of ${tourN()}</p>
  <button id="wk" class="pri">TO THE BRIEFING ROOM</button>`;
  $('wk').addEventListener('click',()=>showMap(true));
}
function yarn(cv){const g=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/MW,X=x=>x*k,Y=y=>H-y*k,img=g.getImageData(0,0,W,H);let t0=null;
  const step=ts=>{if(!t0)t0=ts;const u=Math.min(1,(ts-t0)/1300);g.putImageData(img,0,0);g.strokeStyle='#d8252a';g.lineWidth=3.2;g.lineCap='round';g.beginPath();
    for(let i=0;i<=60*u;i++){const p=routeAt(routeL*i/60);if(i===0)g.moveTo(X(p.x),Y(p.y));else g.lineTo(X(p.x),Y(p.y));}g.stroke();
    if(u<1&&document.body.contains(cv))requestAnimationFrame(step);};requestAnimationFrame(step);}
function showMap(reveal){
  applyTheatre(camp.th||'fic');const c=camp;if(!c.offers||c.offersM!==c.m)genOffers();
  if(selO>2)selO=0;
  $('card').className='card wide';$('screen').classList.add('brief');
  $('card').innerHTML=`<h1 style="margin-bottom:2px">${DE?'EINSATZBESPRECHUNG · FEINDFLUG':'BRIEFING · MISSION'} ${c.m+1}/${tourN()}</h1>
  <div style="position:relative;overflow:hidden"><div id="curt" style="position:absolute;inset:0;z-index:2;background:repeating-linear-gradient(90deg,#4a1d1a 0 14px,#5c2420 14px 28px);transition:transform 1.1s ease-in;transform:translateY(${reveal?'0':'-102%'})"></div><canvas id="mp" width="640" height="${Math.round(640*MH/MW)}" style="width:100%;border:1px solid var(--amber);touch-action:manipulation"></canvas></div>
  <p style="font-size:10.5px;opacity:.8;margin:3px 0">Red triangles: enemy airfields (circle = range). ${JV||TDW?'Orange circles: turning points on your three tracks. No escort.':'Orange circles: coastal flak. Blue line: escort range.'}</p>
  <div id="offs" style="display:flex;gap:5px;justify-content:center"></div>
  <div id="mi" style="margin-top:6px"></div>
  <div style="font-size:12px;margin-top:4px">ENTRY <span id="vin"></span><br>EXIT <span id="vout"></span></div>
  <div id="bfoot"><button id="go">START MISSION</button><button id="bk" class="ghost">BASE</button></div>`;
  const refresh=()=>{
    const o=c.offers[selO],T=TGT[o.t];if(TDW)tdRoute(o.t);
    $('offs').innerHTML=c.offers.map((x,i)=>`<button class="sm ${i===selO?'sel':''}" data-o="${i}">${i+1}. ${TGT[x.t].n.split(' ').slice(0,2).join(' ')}</button>`).join('');
    const mk=(id,cur,key)=>{$(id).innerHTML=COAST.map((cc,i)=>`<button class="sm ${i===cur?'sel':''}" data-k="${key}" data-v="${i}">${cc.nm}</button>`).join(' ');};
    mk('vin',selIn,'in');mk('vout',selOut,'out');
    const th=threatEst(o.t,selIn,selOut),L=Math.round(routeL*KMU),dT=Math.round(Math.hypot(T.x-BASE.x,T.y-BASE.y)*KMU),er=Math.round(escRange()*KMU);
    const card=(t,b)=>`<div style="border:1px solid rgba(255,194,74,.35);border-radius:4px;padding:5px 6px;background:rgba(0,0,0,.25)"><div style="color:var(--amber);font-size:10px;letter-spacing:1px;margin-bottom:2px">${t}</div>${b}</div>`;
    const ty=o.ty||'std',mt=MTN[ty];if(o._re===undefined||o._ro!==o.t)o._re=DE?crewReact(o).split('<br>').map(deTx).join('<br>'):crewReact(o),o._ro=o.t;
    const stc={milk:'#2f7a2a',std:'#5a4a2a',max:'#b0241c',div:'#24569a'}[ty];
    const bad=o.wx==='fog'||o.wx==='over';
    const fo=(n,h,b)=>`<div style="margin:7px 0 0"><b>${n}. ${h}</b><div style="padding-left:14px">${b}</div></div>`;
    const u=COAST.map((cc,i)=>[cc.nm,(c.ru?c.ru.in[i]+c.ru.out[i]:0)]).filter(x=>x[1]>=1.6);
    const mul=ty==='div'?1.25:1,dd=T.date?T.date.split(' ').slice(-1)[0]:'';
    /* Luftwaffe: Einsatzbefehl Geschwader, kertas kelabu, cop merah, tajuk Jerman berserta terjemahan */
    const SEC=DE?['ZIEL <span style="font-weight:normal">(Target)</span>','FEINDLAGE · Ic <span style="font-weight:normal">(Enemy situation)</span>','WETTERBERATUNG <span style="font-weight:normal">(Weather)</span>','JAGDSCHUTZ <span style="font-weight:normal">(Fighter cover)</span>','AN- UND ABFLUG <span style="font-weight:normal">(Route)</span>','VERBAND <span style="font-weight:normal">(Formation)</span>']:['TARGET','ENEMY (S-2)','WEATHER','FRIENDLY FORCES','ROUTE','FORMATION'];
    const MTD={milk:'LEICHTER EINSATZ',std:'EINSATZ',max:'GROSSANGRIFF',div:'SCHEINANGRIFF'},stamp=DE?(o.wx==='night'?'NACHTANGRIFF':MTD[ty]):mt[0];
    const paper=DE?'linear-gradient(#dedfd0,#cfd1bf)':'linear-gradient(#ece2c8,#e2d6b8)',ink=DE?'#1d1f1a':'#2a2317';
    $('mi').innerHTML=`<div style="position:relative;text-align:left;background:${paper};color:${ink};font-family:'Courier New',monospace;font-size:11.5px;line-height:1.42;padding:12px 12px 14px;border-radius:2px;box-shadow:0 3px 10px rgba(0,0,0,.6);transform:rotate(-.4deg)">
     <div style="position:absolute;right:10px;top:8px;transform:rotate(8deg);border:2px solid ${stc};color:${stc};font-weight:bold;padding:1px 6px;letter-spacing:2px;font-size:12px;opacity:.85">${stamp}</div>
     <div style="position:absolute;right:22px;top:36px;transform:rotate(-7deg);border:2px solid #a8221a;color:#a8221a;font-weight:bold;padding:0 5px;letter-spacing:${DE?1:3}px;font-size:${DE?9.5:11}px;opacity:.6">${DE?'GEHEIME<br>KOMMANDOSACHE':'SECRET'}</div>
     <div style="font-size:10px;letter-spacing:1px;padding-right:96px">${DE?'KG 53 "LEGION CONDOR"<br>GEFECHTSSTAND<br>LILLE-VENDEVILLE<br>GESCHWADERBEFEHL':TDW?'98TH BOMBARDMENT GROUP (H)<br>BENGHAZI · FIELD ORDER':JV?(LBR?'307TH BOMBARDMENT GROUP (H)<br>':'19TH BOMBARDMENT GROUP<br>')+(BASE&&jvBase())+' · FIELD ORDER':'HQ 8TH AIR FORCE · FIELD ORDER'} No. ${100+c.m*3+selO}<br>${fmtDate(c.date).toUpperCase()}</div>
     ${o.ev?`<div style="color:#a8221a;font-weight:bold;letter-spacing:2px;margin-top:4px">OPERATION: ${o.ev.toUpperCase()}</div>`:''}
     <div style="font-size:15px;font-weight:bold;margin:4px 0 2px;max-width:68%">${DE?'EINSATZBEFEHL · FEINDFLUG':'MISSION'} ${c.m+1}: ${T.n.toUpperCase()}</div>
     ${T.note?`<i>${T.note}</i>`:''}
     ${fo(1,SEC[0],`${T.n}${T.date?` (${T.date})`:''}. Route ${L} km, target ${dT} km out.${ty==='div'?'<br><b>Feint only: turn back at the IP, no bombing.</b>':''} Target damage so far ${(c.tg&&c.tg[o.t])||0}%.`)}
     ${fo(2,SEC[1],`${DE?'Ic (intelligence) estimates':'Estimate'} ${Math.max(0,Math.round(th*.75*mul))}-${Math.round(th*1.3*mul)} fighters.${T.d>1.5?' Heavy flak at target.':''}${threatEst.vet.length?`<br>Veteran pilots: ${threatEst.vet.slice(0,3).join(', ')}.`:''}${threatEst.weak.length?`<br>Weakened by losses: ${threatEst.weak.slice(0,3).join(', ')}.`:''}${u.length?`<br><b>Enemy expects us over ${u.map(x=>x[0]).join(', ')}.</b>`:''}`)}
     ${fo(3,SEC[2],`${DE?'Wetterflieger report: ':''}${WXN[o.wx]}. ${fcText(o).replace('<br>','. ')}.${bad?' Target may be covered; base may close in later.':''}`)}
     ${fo(4,SEC[3],DE&&o.wx==='night'?'Night raid: no fighter escort. Navigation lights out at the coast, and stay dark until you are home.':DE?`Bf 109 E of JG 26 and JG 51, close escort ${dT<er?'to the target and back':'<b>must turn back before the target: red fuel light</b>'} (range ${er} km). Rendezvous over Cap Gris-Nez.${o.ev?'<br>Every Gruppe of Luftflotte 2 flies today.':''}`:TDW?(T.low&&!T.prac?'None. 178 Liberators of five groups, and nothing else. The first ships carry bombs with long delay fuses, so expect explosions in front of you.':T.prac?'Not needed. The whole group flies together.':'None. No friendly fighter can fly that far. Your guns are the escort.')+(o.ev?'<br>Every ship that can still fly goes today.':''):JV?(lbEscT(o.t,c.date)?'P-38 Lightnings of the 49th and 475th Fighter Groups, from Morotai with drop tanks. They meet you near the target and can stay only for minutes.':'None. No friendly fighter can fly that far. Your guns are the escort.')+(o.ev?'<br>Every ship that can still fly goes today.':''):`${escName()} escort ${dT<er?'to the target and back':'<b>turns back before the target</b>'} (range ${er} km).${o.ev?'<br>Every group in the 8th Air Force flies today.':''}`)}
     ${fo(5,SEC[4],TDW?(T.low?(T.prac?'Straight out into the desert at a hundred feet, over the range and back again. ':`Out over the sea by way of ${COAST[selIn].nm.replace('DIRECT OVER GREECE','Greece').replace('CORFU','Corfu').replace('AEGEAN','the Aegean')}, over the mountains, then down to treetop height for the last two hundred kilometres. `)+'Choose below.':`Out on the ${COAST[selIn].nm.toLowerCase().replace('direct','direct track')}, home on the ${COAST[selOut].nm.toLowerCase().replace('direct','direct track')}. Choose below.`):JV?`Take off from ${jvBase()}. Out on the ${COAST[selIn].nm.toLowerCase().replace('direct','direct track')}, home on the ${COAST[selOut].nm.toLowerCase().replace('direct','direct track')}. Choose below.`:`In over the ${COAST[selIn].nm}, out over the ${COAST[selOut].nm}. Choose below.`)}
     ${fo(6,SEC[5],DE?`Your aircraft: <b>${SLOTD[o.slot||(o.slot=pickSlot())]}, ${POSD[o.pos||(o.pos=pickPos())]}</b>.<br>The Gruppe flies in three Staffeln of three Ketten (V of three). New crews fly as Kettenhund on the wing.${fBoardDE(o.slot,o.pos)}`:`Your ship: <b>${JV&&!LBR?((o.slot='lead'),'ONE FLIGHT'):SLOTN[o.slot||(o.slot=pickSlot())]}, ${POSN[o.pos||(o.pos=pickPos())]}</b>${o.slot==='low'&&o.pos==='tail'?' — "Purple Heart Corner"':''}.${JV&&!LBR?'<br>Five or six ships, that is all there is. New crews fly at the tail; experience moves you forward.'+jvBoard(o.pos):'<br>Squadrons rotate lead, high and low each mission. New crews fly at the tail; experience moves you forward.'+fBoard(o.slot,o.pos)}`)}
     ${DE?'<div style="margin-top:9px;font-size:10.5px">F.d.R. (certified true copy)<br>gez. <span style="font-family:Georgia,serif;font-style:italic;font-size:13px">Der Kommodore</span> · Verteiler: I./KG 53, Stab</div>':''}
     <div style="margin-top:10px;font-family:Georgia,serif;font-style:italic;color:#3a2f8a;font-size:12.5px;transform:rotate(-1deg)">${o._re}</div></div>`;
    if(false)$('mi').innerHTML=card('TARGET',`<b>${T.n}</b>${T.date?` (${T.date})`:''}${T.note?`<br><i style="opacity:.85">${T.note}</i>`:''}<br>Route ${L} km · ${dT} km out${ty==='div'?'<br><span style="color:#7ab8ff">Feint toward this target, turn back at the IP. No bombing.</span>':''}`)
     +card('S-2 INTELLIGENCE',`${Math.max(0,Math.round(th*.75*(ty==='div'?1.25:1)))}-${Math.round(th*1.3*(ty==='div'?1.25:1))} fighters expected${threatEst.vet.length?`<br>Veteran pilots: ${threatEst.vet.slice(0,3).join(', ')}`:''}${threatEst.weak.length?`<br>Weakened: ${threatEst.weak.slice(0,3).join(', ')}`:''}${(()=>{const u=COAST.map((cc,i)=>[cc.nm,(c.ru?c.ru.in[i]+c.ru.out[i]:0)]).filter(x=>x[1]>=1.6);return u.length?`<br><span style="color:#ff9a3a">Enemy expects us over ${u.map(x=>x[0]).join(', ')}</span>`:''})()}<br>Target damage ${(c.tg&&c.tg[o.t])||0}%${T.d>1.5?' · heavy flak':''}`)
     +card('WEATHER',`${WXN[o.wx]}<br>${fcText(o)}${bad?'<br>Target may be covered. Base may close in later.':''}`)
     +card('ESCORT',DE&&o.wx==='night'?'None. Night raid.':`${escW('Mustangs')} ${dT<er?'reach the target':`<span style="color:#ff9a3a">turn back before the target</span>`}<br>Range ${er} km`);
    if(false)$('mi').innerHTML=`<b>${T.n}</b>${T.date?` <span style="opacity:.7">(${T.date})</span>`:''}${T.note?`<br><i style="font-size:11px;opacity:.85">${T.note}</i>`:''}<br>Route length ${L} km · target ${dT} km from base<br>Weather: ${WXN[o.wx]}${o.wx==='night'||o.wx==='dawn'?' (dark, cold)':''}<br>${fcText(o)}<br>Target damage: ${(c.tg&&c.tg[o.t])||0}%<br>Mustang: ${dT<er?'reaches the target':`<span style="color:#ff9a3a">will NOT reach the target</span> (range ${er} km)`}<br>S-2 estimate: ${Math.max(0,Math.round(th*.75))}-${Math.round(th*1.3)} fighters${threatEst.vet.length?`<br>Experienced pilots at: ${threatEst.vet.slice(0,3).join(', ')}`:''}${threatEst.weak.length?`<br>Weakened by losses: ${threatEst.weak.slice(0,3).join(', ')}`:''}${(()=>{const u=COAST.map((cc,i)=>[cc.nm,(c.ru?c.ru.in[i]+c.ru.out[i]:0)]).filter(x=>x[1]>=1.6);return u.length?`<br><span style="color:#ff9a3a">Enemy expects us over: ${u.map(x=>x[0]).join(', ')}</span>`:''})()}${T.d>1.5?', heavy flak at target':''}`;
    drawMap($('mp'),o,selIn,selOut);yarn($('mp'));
    document.querySelectorAll('#offs button').forEach(b=>b.addEventListener('click',()=>{selO=+b.dataset.o;refresh();}));
    document.querySelectorAll('#vin button,#vout button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.k==='in')selIn=+b.dataset.v;else selOut=+b.dataset.v;refresh();}));
  };
  refresh();
  if(reveal)setTimeout(()=>{const cu=$('curt');if(cu)cu.style.transform='translateY(-102%)';},350);
  $('mp').addEventListener('click',e=>{const r=$('mp').getBoundingClientRect(),px=(e.clientX-r.left)/r.width*MW,py=(1-(e.clientY-r.top)/r.height)*MH;
    let bi=-1,bd=60;c.offers.forEach((x,i)=>{const d=Math.hypot(TGT[x.t].x-px,TGT[x.t].y-py);if(d<bd){bd=d;bi=i;}});if(bi>=0){selO=bi;refresh();}});
  $('go').addEventListener('click',()=>{launch(c.offers[selO],selIn,selOut);});
  $('bk').addEventListener('click',showBase);
}
showIntro();

/* ---------- HUD ---------- */
const rctx=$('radar').getContext('2d');
function dot(c,R,RANGE,p,color,rad){
  const d=Math.min(Math.hypot(p.x,p.z)/RANGE,1)*(R-6);const b=Math.atan2(p.x,-p.z);
  rctx.fillStyle=color;rctx.beginPath();rctx.arc(c+d*Math.sin(b),c-d*Math.cos(b),rad,0,6.283);rctx.fill();
}
const _rdD=new THREE.Vector3();let rdOn=null;
function drawRadar(){
  {let n=false;if(state==='play')for(const f of fighters)if(f.state!=='dead'&&f.m.position.lengthSq()<2900*2900){n=true;break;}if(n!==rdOn){rdOn=n;document.body.classList.toggle('bnd',n);}}   /* pandangan kru: radar keluar bila ada musuh sahaja */
  const W=184,c=92,R=84,RANGE=2500;rctx.clearRect(0,0,W,W);
  rctx.fillStyle='rgba(10,14,6,.55)';rctx.beginPath();rctx.arc(c,c,R,0,6.283);rctx.fill();
  rctx.strokeStyle='rgba(255,194,74,.5)';rctx.lineWidth=2;rctx.stroke();
  rctx.lineWidth=1;rctx.strokeStyle='rgba(255,194,74,.22)';rctx.beginPath();rctx.arc(c,c,R/2,0,6.283);rctx.moveTo(c,c-R);rctx.lineTo(c,c+R);rctx.moveTo(c-R,c);rctx.lineTo(c+R,c);rctx.stroke();
  rctx.font='bold 10px monospace';rctx.textAlign='center';rctx.textBaseline='middle';
  for(let h=1;h<=12;h++){const a=h/12*6.283,sx=Math.sin(a),cy=-Math.cos(a),mj=h%3===0;
    rctx.strokeStyle=mj?'rgba(255,194,74,.7)':'rgba(255,194,74,.35)';rctx.lineWidth=mj?2:1;rctx.beginPath();rctx.moveTo(c+sx*R,c+cy*R);rctx.lineTo(c+sx*(R-(mj?7:4)),c+cy*(R-(mj?7:4)));rctx.stroke();
    if(mj){rctx.fillStyle='rgba(255,194,74,.85)';rctx.fillText(h,c+sx*(R-15),c+cy*(R-15));}}
  rctx.lineWidth=1;
  {let nb=null,nd=1e9;for(const f of fighters){if(f.state==='dead'||f.net&&f.state!=='fly')continue;const q=f.m.position,d=Math.hypot(q.x,q.z);if(d<nd&&d<RANGE){nd=d;nb=q;}}
   if(nb){let h=Math.round(Math.atan2(nb.x,-nb.z)/6.283*12);h=((h%12)+12)%12||12;const el=Math.atan2(nb.y,Math.hypot(nb.x,nb.z));
     rctx.fillStyle='#ff5a3c';rctx.font='bold 11px monospace';rctx.fillText(`${h} ${el>.17?'HIGH':el<-.17?'LOW':'LEVEL'}`,c,c+R*.62);}}
  const hf=2*Math.atan(Math.tan(26*D)*camera.aspect);camera.getWorldDirection(_rdD);const cb=Math.atan2(_rdD.x,-_rdD.z);
  rctx.fillStyle='rgba(255,194,74,.22)';rctx.beginPath();rctx.moveTo(c,c);rctx.arc(c,c,R,cb-hf/2-Math.PI/2,cb+hf/2-Math.PI/2);rctx.closePath();rctx.fill();
  rctx.fillStyle='#ffc24a';rctx.beginPath();rctx.moveTo(c,c-9);rctx.lineTo(c+6,c+7);rctx.lineTo(c-6,c+7);rctx.closePath();rctx.fill();
  srbRad(rctx,c,R);
  for(const w of wingmen)if(w.ok)dot(c,R,RANGE,w.m.position,'#9ccf6a',4);
  for(const e of escorts)dot(c,R,RANGE,e.m.position,'#6ab6ff',3.5);
  for(const f of fighters)dot(c,R,RANGE,f.m.position,f.state==='dead'?'#888':'#ff5a3c',f.state==='dead'?3:5);
}
const dctx=$('dmg').getContext('2d');
const dcol=v=>v<=0?'#1a1a1a':v>66?'#8a9660':v>33?'#d9a23a':'#d9482e';
function drawDmg(time){
  dctx.clearRect(0,0,184,124);dctx.fillStyle='rgba(10,14,6,.5)';dctx.fillRect(0,0,184,124);
  const R=(c,x,y,w,h)=>{dctx.fillStyle=c;dctx.fillRect(x,y,w,h);};
  R(dcol(P.wl),8,56,76,18);R(dcol(P.wr),100,56,76,18);R(dcol(P.hull),84,12,16,86);R(dcol(P.tail),66,96,52,9);if(LB4){R(dcol(P.tail),60,90,6,21);R(dcol(P.tail),118,90,6,21);}   /* B-24: dua sirip */
  for(let i=0;i<4;i++){
    const x=[24,56,128,160][i];
    dctx.fillStyle=dcol(P.e[i]);dctx.beginPath();dctx.arc(x,50,9,0,6.283);dctx.fill();
    if(P.fire[i]&&((time*6)|0)%2){dctx.fillStyle='#ff7a2a';dctx.beginPath();dctx.arc(x,36,7,0,6.283);dctx.fill();}
  }
  if(P.leak[0])R('#9ad0ff',14,76,64,3);if(P.leak[1])R('#9ad0ff',106,76,64,3);
  dctx.font='bold 9px monospace';dctx.textAlign='left';dctx.fillStyle=fuel<.15?((time*4|0)%2?'#ff5a3c':'#7a2a1a'):fuel<.3?'#d9a23a':'#e8e4d0';dctx.fillText('FUEL '+Math.round(fuel*100)+'%',6,118);
  const TP=[[92,34],[92,76],[82,60],[102,64],[92,102],[92,12],[81,26],[92,50]];
  TP.forEach(([x,y],i)=>{if(GOFF.has(i))return;const jam=STN[i]&&STN[i].jam>0;dctx.lineWidth=1.6;dctx.strokeStyle=jam?'#ff5a3c':'#e8e4d0';dctx.fillStyle=i===cur?'#ffc24a':'rgba(10,14,6,.85)';dctx.beginPath();dctx.arc(x,y,5.5,0,6.283);dctx.fill();dctx.stroke();dctx.fillStyle=i===cur?'#1a1a10':'#e8e4d0';dctx.font='bold 7px Courier New';dctx.textAlign='center';dctx.fillText(String(i+1),x,y+2.6);});
}
let lastK=-1,lastHp=-1,lastF=-1,lastY=-1;
const cmx=$('cmp').getContext('2d');
function drawCompass(){
  const W=320,H=34,g=cmx;g.clearRect(0,0,W,H);
  if(state!=='play'&&state!=='down')return;
  const look=-(TURRETS[cur].b+userYaw)/D,SP=1.9; // px per darjah
  const nb=d=>{while(d>180)d-=360;while(d<-180)d+=360;return d;};
  g.strokeStyle='rgba(255,194,74,.55)';g.fillStyle='rgba(255,194,74,.8)';g.lineWidth=1;g.font='9px Courier New';g.textAlign='center';
  g.beginPath();g.moveTo(0,26);g.lineTo(W,26);g.stroke();
  for(let a=-80;a<=80;a+=5){const x=W/2+nb(Math.round(look/5)*5+a-look)*SP;if(x<0||x>W)continue;const b=nb(Math.round(look/5)*5+a);
    const big=b%15===0;g.beginPath();g.moveTo(x,26);g.lineTo(x,big?19:22);g.stroke();
    if(b%30===0){const nm={0:'12',30:'1',60:'2',90:'3',120:'4',150:'5',180:'6','-30':'11','-60':'10','-90':'9','-120':'8','-150':'7'}[b];if(nm)g.fillText(nm,x,15);}}
  g.fillStyle='#ff5a3c';
  fighters.forEach(f=>{if(f.state!=='fly'||f.kind==='escort')return;const d=nb(bearingDeg(f.m.position)-look),x=W/2+d*SP;if(Math.abs(d)>84)return;
    const r=f.m.position.length();g.globalAlpha=r>2500?.45:1;g.beginPath();g.moveTo(x,28);g.lineTo(x-3.5,33);g.lineTo(x+3.5,33);g.closePath();g.fill();g.globalAlpha=1;});
  g.strokeStyle='#ffc24a';g.beginPath();g.moveTo(W/2,2);g.lineTo(W/2,8);g.stroke();
}
let gnK='';
function updGname(){
  const c=CREW[cur];if(!c)return;const k=c.full+'|'+c.kills+'|'+cur+'|'+(STN[cur]&&STN[cur].jam>0?1:0);if(k===gnK)return;gnK=k;
  $('gname').innerHTML=`${c.full}<br><span style="opacity:.75">${TN[cur]} · ${c.kills} kills${STN[cur]&&STN[cur].jam>0?' · <span style="color:#ff5a3c">JAMMED</span>':''}</span>`;
}
function updateHud(){updGname();
  if(stats.kills!==lastK||YOU.kills!==lastY){lastK=stats.kills;lastY=YOU.kills;$('kills').textContent=stats.kills;$('mine').textContent=YOU.kills?`(you ${YOU.kills})`:'';}
  const h=Math.round(P.hp);if(h!==lastHp){lastHp=h;const b=$('hpbar');b.style.width=h+'%';b.style.background=h>60?'#8a9660':h>30?'#d9a23a':'#d9482e';}
  srbUi();hcTop();const fl=SG.sep&&(state==='landing'||!VG.in&&state==='play')?(state==='play'?-1:-2):fleet.filter(x=>x.ok).length;if(fl!==lastF){lastF=fl;$('fort').textContent=fl<0?(fl===-1?'FLYING ALONE':'CAME HOME ALONE'):`${DE?'HEINKELS':LB4?'LIBERATOR':'FORTRESS'} ${fl}/5`;}
  const hb=document.querySelector('#heat i');hb.style.width=(heat*100)+'%';hb.style.background=over?'#ff5a3c':heat>0.7?'#ff9a3a':'#ffc24a';
  const S=STN[cur],hl=$('heatl');{const f=$('fire').style;f.setProperty('--ht',heat.toFixed(2));f.setProperty('--hc',over?'#ff5a3c':heat>.7?'#ff9a3a':'#ffc24a');}hl.textContent=over?'OVERHEAT!':S.jam?'JAMMED!':S.rl>0?'RELOADING':DE?S.ammo+' / '+DRUM:'';hl.classList.toggle('warn',over||S.jam>0);
  $('clr').style.display=(state==='play'&&S.jam>0&&(!RUT.on||RUT.tk)&&!ckOn)?'block':'none';
  hurtFlash=Math.max(0,hurtFlash-0.016);$('hurt').style.opacity=(state==='play'||state==='down')?Math.max(hurtFlash,hurtY?0.3:0):0;
  document.querySelectorAll('#turrets button').forEach(b=>{
    const i=+b.dataset.i;let ping=false;
    if(i!==cur&&state==='play')for(const f of fighters){if(f.state==='fly'&&inArc(i,f.m.position)&&f.m.position.length()<650){ping=true;break;}}
    b.classList.toggle('ping',ping);
  });
  /* pandangan kru: amaran yang sama pada nama orang yang memegang senapang di sektor itu */
  if(RUT.on)for(const b of $('rutbar').querySelectorAll('button')){const k=RUTA[+b.dataset.r].k;let ping=false;if(k<8&&k!==RUT.k&&state==='play')for(const f of fighters){if(f.state==='fly'&&f.m.position.length()<650&&inArc(k,f.m.position)){ping=true;break;}}if(b.classList.contains('ping')!==ping)b.classList.toggle('ping',ping);}
  // silau matahari
  const gl=$('glare');camera.getWorldDirection(tmp);const dp=tmp.dot(sunDir);
  if(dp>0.86&&!ckOn){tmp2.copy(sunDir).multiplyScalar(1000).project(camera);
    const x=(tmp2.x*.5+.5)*innerWidth,y=(-tmp2.y*.5+.5)*innerHeight;
    gl.style.background=`radial-gradient(circle at ${x}px ${y}px,rgba(255,250,225,.95),rgba(255,240,200,.35) 22%,rgba(255,240,200,0) 62%)`;
    gl.style.opacity=clamp((dp-.86)*9,0,.85)*wxGlare*(GX.ok&&gxQ()>0?.30:1);
  }else gl.style.opacity=0;
}

