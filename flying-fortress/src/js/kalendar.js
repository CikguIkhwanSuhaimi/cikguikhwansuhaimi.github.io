/* ================= KALENDAR KEMPEN DAN CATATAN KAPTEN (KL) =================
   Hari berlalu satu demi satu antara misi. Berhenti sendiri bila ada sesuatu berlaku. camp.kd = keadaan kalendar, camp.rec = catatan kapten.
   Baiki pesawat, hospital dan ganti kapal kini ikut hari sebenar, dan arahan harian pemain mengubah kelajuannya. */
const KDY=864e5,KLT={n:0,w:0};
const klGap=()=>TDW?7:JV?3:DE?4:10;
const klS=c=>{c=c||camp;if(!c.kd)c.kd={nx:TDW?Math.max(c.date,TDDAY[Math.min(5,c.m)]):c.date,o:'rest',u:[],tp:0,ev:null,mk:{}};if(!c.rec)c.rec=[];return c.kd;};
const klWait=()=>{const k=klS();return NET.role==='host'?false:camp.date<k.nx-KDY/2;};
const klDn=()=>Math.max(1,Math.round((klS().nx-camp.date)/KDY));
function klRec(k,t){klS();camp.rec.push([camp.date,k,t]);if(camp.rec.length>140)camp.rec.splice(0,camp.rec.length-140);}
/* lakaran dan teks setiap hari disimpan tiga minggu supaya boleh dibuka semula dari kalendar */
function klDy(key,e){const k=klS();if(!k.dy)k.dy={};if(!e.c||e.c.v===undefined)e.c=lkCtx(e.i,e.c);k.dy[key]=[e.i,e.L,e.s||'',e.c];for(const q in k.dy)if(+q<key-21)delete k.dy[q];}
const klDays=n=>n===1?'1 day':n+' days';
/* hari di hospital atau di hangar: ditetapkan sekali, dari bilangan misi */
function klSet(){const g=klGap();for(const r of camp.crew)if(r&&r.out>0&&!(r.hd>0))r.hd=Math.max(2,Math.round(r.out*g*rnd(.7,1.05)));for(const r of camp.crew)if(r&&!(r.out>0))r.hd=0;
  camp.fort.forEach((f,i)=>{if(f.out>0&&!(f.hd>0)){f.hd=Math.max(2,Math.round(f.out*g*rnd(.7,1.05)));const w=wingmen[i];f.ls=f.out>1||(w&&w.state!=='form'&&!w.abs&&w.endk!=='base')?1:0;}if(!(f.out>0))f.hd=0;});}
const klHd=r=>klDays(Math.max(1,r.hd||Math.round((r.out||1)*klGap())));
/* selepas misi: pagi esok, dan tarikh misi seterusnya */
function klGo(kind){const k=klS();camp.date+=KDY;const r=Math.random();
  const n=kind==='recall'||kind==='abort'?1+(r*2|0):JV?1+(r*3|0):DE?(r<.25?1:2+(Math.random()*4|0)):r<.25?1+(Math.random()*3|0):7+(Math.random()*8|0);
  k.nx=TDW?Math.max(camp.date,TDDAY[Math.min(5,camp.m)]):camp.date+n*KDY;k.ev=null;k.sc=0;KLT.sel=0;klSet();}
/* catatan misi: dipanggil di hujung endMission */
function klEnd(le,lostP){const mc={k:wrKind(le.t),l:lostP?1:Math.min(3,le.l||0),n:le.wx==='night'&&DE?1:0,w:(TGT[le.t]||{}).low?1:0,rc:le.rc?1:0,b:le.b};const k=klS(),m=le.m,d0=camp.date;camp.date=d0-KDY;const T=TGT[le.t]?TGT[le.t].n:'target';
  klRec(lostP?'lost':'mis',le.rc?`Recalled on the way to ${T}.`:`Mission ${m}, ${T}. ${lostP?'We did not bring the ship home.':le.b<0?'The bombs stayed on board.':le.sec?`Second target, ${le.b}% of the bombs on it.`:`${le.b}% of the bombs on target.`}${le.k?` ${le.k} fighter${le.k>1?'s':''} down${le.yk?`, ${le.yk} of them mine`:''}.`:''}`);
  for(const f of camp.fallen||[])if(f.m===m)klRec('lost',`${f.nm} ${f.fate==='kia'?'was killed':f.fate==='pow'?'was taken prisoner':f.fate==='interned'?'is interned':'is missing'}. His bed is empty tonight.`);
  for(const x of camp.mem||[])if(x.m===m)klRec('lost',`${x.n}: ${x.why}.`);
  udRec(le,lostP);ksEnd(m);for(const r of camp.crew)if(r&&r.gr&&!r.lf&&r.gr.d===camp.date)r.lf=r.gr.n;
  camp.crew.forEach(r=>{if(r&&r.hd>0&&r.hw===m)klRec('hurt',`${r.full} is in hospital, about ${klDays(r.hd)}.`);});
  {const q=Math.round((d0-KDY)/KDY),L=camp.rec.filter(r=>Math.round(r[0]/KDY)===q&&r[1]!=='news').map(r=>[r[1],r[2]]),dead=L.some(r=>r[0]==='lost');klDy(q,{i:lostP?'tewas':'mis',L,s:'',c:mc});const n=(camp.fallen||[]).some(f=>f.m===m);k.ev={d:d0,L:[],s:n?'Nobody says much at breakfast.':lostP?'A new ship stands where the old one was.':dead?'Everyone counts the empty places again.':le.rc?'Back in our own beds, and nothing to show for it.':'',i:n?'empty':lostP?'newship':dead?'lost':lkDayId()};if(!k.ev.s)Object.assign(k.ev,lkPagi());klDy(Math.round(d0/KDY),k.ev);}
  camp.date=d0;k.mk[Math.round((d0-KDY)/KDY)]='m';for(const q in k.mk)if(+q<d0/KDY-20)delete k.mk[q];}
/* ---- cuaca harian yang boleh membatalkan misi ---- */
const klBad=()=>{const m=new Date(camp.date).getUTCMonth();return TDW?.03:JV?[.2,.18,.16,.12,.08,.06,.06,.06,.08,.12,.18,.2][m]:[.34,.32,.26,.2,.14,.12,.12,.12,.16,.24,.32,.34][m];};
const klSky=bad=>bad?pick(TDW?['Sand in the air all day. Nobody flies.']:JV?['Rain since dawn. The strip is under water.','The clouds sit on the trees. Nobody flies.','Thunder all day, right over the field.']:['Fog down to the grass. Nobody flies.','Rain all day. The hardstands are mud.','Low cloud from one end of the sky to the other.','Wind and sleet. The tower is closed.']):pick(TDW?['Clear and hot.','Hot again. Work starts before the sun is up.']:JV?['Sun and steam.','Hot. The metal burns your hands by nine.','A dry day at last.']:['A fair day.','Clear in the morning, cloud by lunch.','Cold and bright.','A soft grey day.']);
/* ---- peristiwa: [nama, syarat, fungsi yang mengubah keadaan dan pulangkan teks] ---- */
const klFit=()=>camp.crew.filter((r,i)=>r&&!GOFF.has(i)&&!(r.out>0));
const klSt=(n,r)=>{for(const q of r?[r]:klFit())q.st=clamp((q.st||0)+n,0,100);};
const klP=(k,n)=>{const p=camp.P;if(k==='e'){const L=DE?[0,2]:[0,1,2,3],i=n<0?pick(L):L.reduce((a,b)=>p.e[b]<p.e[a]?b:a);p.e[i]=clamp(Math.round(p.e[i]+n),20,100);return i;}p[k]=clamp(Math.round(p[k]+n),20,100);};
const klSat=(r,d)=>{r.out=1;r.hd=d;};
const KLE=[
 ['letter',()=>1,()=>{const L=pickLetter();if(!L)return null;const r=klFit().find(q=>q.nm===L.nm);if(r)klSt(-14,r);BSU.let=L;BSU.lm=camp.m;return[`${L.nm} has a letter from home. He reads it twice.`,'let'];}],
 ['engine',()=>1,()=>{klP('e',-14);return['The crew chief finds a cracked engine mount. It has to come off.','fix'];}],
 ['chief',()=>1,()=>{klP('e',14);klP('hull',8);return['The ground crew worked through the night. The ship looks almost new.','fix'];}],
 ['match',()=>klFit().length>3&&!(JV&&!LBR),()=>{klSt(-7);const g=DE||TDW?'football':'baseball';if(Math.random()<.3){const r=pick(klFit());klSat(r,DE?4:JV?3:5);return[`Air crew against ground crew, ${g} behind the tents. ${r.full} twists his ankle and will miss ${klDays(r.hd)}.`,'hurt'];}return[`Air crew against ground crew, ${g} behind the ${TDW||JV?'tents':'hangar'}. ${Math.random()<.5?'We win. Nobody lets them forget it.':'We lose. They will not let us forget it.'}`,'day'];}],
 ['cards',()=>klFit().length>3,()=>{klSt(-3);return[`${pick(klFit()).nm} wins at cards again. Nobody wants to play him now.`,'day'];}],
 ['empty',()=>!TDW,()=>{klSt(5);return[JV&&!LBR?'Another crew did not come back from a patrol. Their mess tins are still on the table.':DE?'Another Staffel came back with two empty places. The mess was quiet.':'Another group came back with three empty places. The mess was quiet.','lost'];}],
 ['photo',()=>1,()=>{klSt(-3);return['A man with a camera lines us all up in front of the ship. Everyone combs his hair first.','day'];}],
 ['new',()=>camp.m>2&&!(JV&&!LBR),()=>['Two new crews came in today. They look very young. We must have looked like that.','new']],
 /* England 1943-44 */
 ['dance',()=>curTh==='eur',()=>{klSt(-9);return['A dance in the village hall. The band knows four songs and plays them all night.','day'];}],
 ['show',()=>curTh==='eur',()=>{klSt(-10);return['A show on the hangar floor. A comedian, a singer and a piano with one bad key.','day'];}],
 ['blitz',()=>curTh==='eur'&&camp.date>D43(1944,1,20)&&camp.date<D43(1944,5,20),()=>{klSt(4);return['Air raid alarm in the night. We stand in a wet trench and look for the plane we can hear.','raid'];}],
 ['xmas',()=>curTh==='eur'&&new Date(camp.date).getUTCMonth()===11,()=>{klSt(-10);return['Children from the village come to a party in the mess hall. Every man gave up his candy for it.','day'];}],
 ['bike',()=>curTh==='eur',()=>['Somebody has taken the colonel\'s bicycle. It is found in the duck pond.','day']],
 /* Perancis 1940 */
 ['blen',()=>DE,()=>{klP(pick(['tail','hull','wl','wr']),-10);klSt(5);return['British bombers come over the field after dark. Splinters go through our ship.','raid'];}],
 ['coffee',()=>DE,()=>{klSt(-7);return['Real coffee today. The cook will not say where it came from.','day'];}],
 ['lille',()=>DE,()=>{klSt(-9);return['An evening in Lille. The cinema shows a film we have all seen.','day'];}],
 ['harv',()=>DE&&new Date(camp.date).getUTCMonth()<8,()=>['The farmer next door brings in his wheat between two take-offs. He never looks up.','day']],
 /* Jawa dan Malaya 1942 */
 ['zero',()=>JV&&!LBR,()=>{klP(pick(['tail','hull','wl','wr']),-12);klSt(6);return['Zeros over the field at ten in the morning. We had pushed the ship under the trees, but not far enough.','raid'];}],
 ['wreck',()=>JV&&!LBR,()=>{klP('e',18);return['No spare parts are coming. The crew chief takes what he needs from a wreck by the fence.','fix'];}],
 ['ship',()=>JV&&!LBR,()=>{klSt(4);return['A ship leaves the harbour, full of families. People on the quay wave long after it is gone.','day'];}],
 ['rain',()=>JV,()=>['It rains so hard that the frogs come into the tents.','day']],
 /* Morotai 1944-45 */
 ['fox',()=>LBR&&camp.date<D43(1945,2,10),()=>{klSt(6);if(Math.random()<.5)klP(pick(['tail','hull','wl','wr']),-9);return['Japanese bombers before midnight again. An hour in the foxhole, up to the knees in water.','raid'];}],
 ['film',()=>LBR,()=>{klSt(-9);return['A film on the beach, in the rain. Nobody leaves.','day'];}],
 ['fish',()=>LBR,()=>{klSt(-6);return[`${pick(klFit()).nm} trades a mattress cover for a fish as long as his arm. We eat like kings.`,'day'];}],
 /* Benghazi 1943 */
 ['sand',()=>TDW,()=>{klP('e',-10);klP('e',-6);return['A sandstorm all day. Sand in the engines, in the food and in the beds.','fix'];}],
 ['swim',()=>TDW,()=>{klSt(-12);return['A truck to the sea. Forty men in the water and not one swimsuit.','day'];}],
 ['dummy',()=>TDW&&camp.date>D43(1943,7,20)&&camp.date<D43(1943,8,1),()=>{klFit().forEach(r=>r.xp=(r.xp||0)+1);return['Practice again, lower than anyone likes. The target is a whole refinery drawn in the sand with lime and oil drums.','train'];}]];
/* ---- arahan harian ---- */
const KLO={rest:['REST','Sleep, letters, a bath. The crew gets less tired.'],train:['TRAIN','Range and gunnery school. The gunners get better, but nobody rests.'],repair:['REPAIR','Everyone helps the ground crew. The ship is ready much sooner.'],pass:['LEAVE','A pass to town. The best rest there is. It costs credit, and not every man comes back on time.'],ward:['VISIT THE WARD','Somebody sits with the wounded every day. They come back sooner.']};
const klHos=()=>camp.crew.some((r,i)=>r&&!GOFF.has(i)&&r.out>0);
/* satu hari berlalu; pulangkan benar kalau kalendar patut berhenti */
function klDay(){const k=klS(),c=camp,g=1/klGap();if(k.o==='ward'&&!klHos())k.o='rest';if(k.o==='pass'&&c.cr<=0)k.o='rest';klSet();
  c.date+=KDY;const key=Math.round(c.date/KDY),out=[];let stop=false;let sid='',sx=null;const add=(t,kd,s,id,cx)=>{if(cx&&!sid)sx=cx;out.push([kd,t]);klRec(kd,t);k.mk[key]=kd;if(id&&(!sid||s))sid=id;if(s)stop=true;};
  /* arahan */
  const o=k.o;klSt(-(o==='rest'?26:o==='pass'?48:o==='train'?2:o==='ward'?10:4)*g);if(o==='pass')c.cr=Math.max(0,c.cr-Math.max(1,Math.round(14*g)));
  if(o==='train'){k.tp+=g*1.3;if(k.tp>=1){k.tp-=1;klFit().forEach(r=>r.xp=(r.xp||0)+1);add(pick(['A week on the range. The gunners hit more than they miss now.','The gunnery sergeant says we are nearly good. From him that is a medal.']).replace('A week',TDW||JV?'Days':'A week'),'train',1,'train');}}
  if(o==='pass'&&Math.random()<.35*g){const L=klFit();if(L.length>4){const r=pick(L);klSat(r,2+(Math.random()*3|0));add(`${r.full} did not come back from leave. The military police have him. ${klDays(r.hd)} without him.`,'hurt',1,'leave');}}
  /* baiki pesawat */
  {const p=c.P,a=(45+25*lvl('hang'))*g*(o==='repair'?1.9:1),lo=()=>Math.min(p.hull,p.tail,p.wl,p.wr,...(DE?[p.e[0],p.e[2]]:p.e)),w=lo();const f=v=>Math.min(100,v+a);p.e=p.e.map(f);for(const q of['hull','tail','wl','wr'])p[q]=f(p[q]);if(w<100&&lo()>=100)add('The ship is ready again. The crew chief signs the form and goes to bed.','fix',w<70,'ready');}
  /* hospital dan kapal lain */
  c.crew.forEach((r,i)=>{if(!r||GOFF.has(i)||!(r.out>0))return;r.hd-=o==='ward'?1.4:1;if(r.hd<=0){r.hd=0;r.out=0;r.bk=c.m;add(`${r.full} is back with the crew.`,'back',1,'back');}});
  c.fort.forEach(f=>{if(!(f.out>0))return;f.hd-=1;if(f.hd<=0){f.hd=0;f.out=0;if(f.ls){f.gen++;f.dm=null;f.ls=0;add(`A new ship and a new crew take the empty place: ${fname(f)}.`,'new',1,'newship');}else add(`${fname(f)} is out of the repair hangar.`,'back',0,'fixed');}else f.out=Math.max(1,Math.min(f.out,Math.ceil(f.hd*g)));});
  /* akhbar dunia pada tarikh sebenar */
  try{for(const q of wrElse(c.date,c.date-KDY).n)if(Math.abs(q.d-c.date+KDY)<KDY){out.push(['news',`The paper says: ${q.h}. ${q.t}`]);klRec('news',`${q.h}. ${q.t}`);sid=sid||'news';if(!k.mk[key])k.mk[key]='news';}}catch(e){}
  const bad=Math.random()<klBad();ogDay(bad,add);if(!stop)ksDay(add);
  if(!stop&&c.date<k.nx-KDY/2&&Math.random()<(JV?.34:TDW?.36:.2)){let L=KLE.filter(e=>e[1]()&&!k.u.includes(e[0]));if(L.length<3){k.u=k.u.slice(-3);L=KLE.filter(e=>e[1]()&&!k.u.includes(e[0]));}const e=pick(L),r=e&&e[2]();if(r){k.u.push(e[0]);add(r[0],r[1],1,e[0]==='match'&&r[1]==='hurt'?'ankle':e[0]);}}
  if(c.date>=k.nx-KDY/2){if(bad&&(k.sc||0)<2&&!TDW){k.sc=(k.sc||0)+1;k.nx=c.date+KDY*(1+(Math.random()*2|0));klSt(4);add(pick(JV?['Engines warm, everybody strapped in. Then the rain comes and the mission is scrubbed.','Briefed at four. Scrubbed at six. Nobody can see the end of the strip.']:DE?['Everybody is in the aircraft. Then a green flare: too much cloud over the Channel. We climb out again.','Briefed at five, called off at seven. Fog.']:['Up at three, briefed, engines running. Then a red flare from the tower: fog. Mission scrubbed.','We sit in the ship for two hours. The tower says no. Scrubbed, and all that fear for nothing.']),'scrub',1,'scrub');}else stop=true;}
  {const s=out.length?'':klSky(bad);k.ev={d:c.date,L:out,s,i:sid||(bad?/ind and/.test(s)?'wind':/[Ff]og|[Cc]loud/.test(s)?'fog':TDW?'sand':'rain':lkDayId()),c:Object.assign(sx||{},s?{g:/grey|cloud/.test(s)?1:2}:{})};klDy(key,k.ev);}KLT.sel=0;saveCamp();return stop;}
function klRun(){if(KLT.n){klStop();showBase();return;}BSU.tab='ship';const t=()=>{const s=klDay();BSU.same=1;if(s||!document.querySelector('#card.basec')||BSU.tab!=='ship'){klStop();}showBase();};KLT.n=1;t();if(KLT.n)KLT.w=setInterval(t,620);}
function klStop(){KLT.n=0;clearInterval(KLT.w);KLT.w=0;}
/* CO beri satu dua hari lagi bila kapal atau kru belum sedia */
const klWorst=()=>{const p=camp.P;return Math.min(p.hull,p.tail,p.wl,p.wr,...(DE?[p.e[0],p.e[2]]:p.e));},klAsk=()=>!TDW&&!klWait()&&klS().ask!==camp.m&&(klWorst()<65||camp.crew.filter((r,i)=>r&&!GOFF.has(i)&&r.out>0).length>=3);
function klDelay(){const k=klS();k.ask=camp.m;k.nx=camp.date+KDY*(2+(Math.random()*2|0));klRec('day','We asked for a few more days. The others fly without us.');k.ev={d:camp.date,L:[['day','The commander looks at the ship, then at us. "Two or three days. No more." The others fly without us.']],s:'',i:'delay'};klDy(Math.round(camp.date/KDY),k.ev);saveCamp();showBase();}
/* ---- skrin ---- */
const KLC={mis:'#e9b44c',m:'#e9b44c',lost:'#e0553a',hurt:'#ff9a5a',raid:'#ff7a4a',back:'#8fd06a',new:'#8fd06a',fix:'#9fb8c9',train:'#9fb8c9',scrub:'#b9b59f',let:'#f0e2bd',news:'#8f9285',day:'#8f9285'};
const klSd=d=>fmtDate(d).replace(/ \d{4}$/,'');
function klTab(){const k=klS(),c=camp,wait=klWait(),d0=Math.round(c.date/KDY),nx=Math.round(k.nx/KDY),W='SMTWTFS';let s='';
  for(let i=-4;i<10;i++){const d=d0+i,D=new Date(d*KDY),m=k.mk[d],fut=i>=0&&d===nx;const has=i<=0&&k.dy&&k.dy[d];s+=`<div ${has?`data-kd="${d}" role="button" tabindex="0" aria-label="${fmtDate(d*KDY)}"`:''} class="${i===0?'now':i<0?'ps':''}${fut?' nx':''}${KLT.sel===d?' se':''}"><small>${W[D.getUTCDay()]}</small><b>${D.getUTCDate()}</b><i style="background:${m&&i<=0?KLC[m]:'transparent'}"></i></div>`;}
  const sl=KLT.sel&&k.dy&&k.dy[KLT.sel],e=sl?{i:sl[0],L:sl[1],s:sl[2],c:sl[3]}:k.ev&&k.ev.d===c.date?k.ev:null,L=e?e.L:[],id=e&&e.i||'day';KLT.id=[id,KLT.sel||d0,e&&e.c||{}];const os=['rest','train','repair','pass'].concat(klHos()?['ward']:[]);
  let h=`<div class="kls" role="img" aria-label="Calendar">${s}</div><div class="klc"><canvas class="klk" role="img" aria-label="Pencil sketch of the day"></canvas><div class="klt">${sl?`<small>${klSd(KLT.sel*KDY)}</small>`:''}${L.length?L.map(q=>`<p><i style="background:${KLC[q[0]]}"></i>${q[1]}</p>`).join(''):`<p class="q">${e&&e.s?e.s:wait?'No mission today.':'The field order is in.'}</p>`}<em>${sl?'Tap today to come back':wait?`Next mission expected ${klSd(k.nx)}, in ${klDays(klDn())}`:'Mission today'}</em></div></div>`;
  if(wait){const o=KLO[k.o]?k.o:'rest';h+=`<h3>Orders until then</h3><div class="klo">${os.map(q=>`<button data-ko="${q}" class="${q===o?'on':''}"${q==='pass'&&c.cr<=0?' disabled':''}>${KLO[q][0]}</button>`).join('')}</div><p class="kld">${KLO[o][1]}</p>`;}
  else if(klAsk())h+=`<button id="klask" class="kla">ASK FOR A FEW MORE DAYS<small>${klWorst()<65?'The ship is not fit to fly':'Too many men in hospital'}</small></button>`;
  return h;}
function klWire(){{const v=document.querySelector('.klk');if(v)lkShow(v,KLT.id[0],KLT.id[1],0,KLT.id[2]);}document.querySelectorAll('#card [data-kd]').forEach(b=>b.addEventListener('click',()=>{if(KLT.n)return;const d=+b.dataset.kd;KLT.sel=d===Math.round(camp.date/KDY)?0:d;BSU.same=1;showBase();}));document.querySelectorAll('#card [data-ko]').forEach(b=>b.addEventListener('click',()=>{klS().o=b.dataset.ko;saveCamp();BSU.same=1;showBase();}));if($('klask'))$('klask').addEventListener('click',klDelay);}
/* catatan kapten: garis masa seluruh kempen */
function klLog(){klS();const R=camp.rec.slice().reverse();if(!R.length)return '<div class="bn">The first page is still empty.</div>';let mo='',h='';
  for(const[d,k,t]of R){const m=fmtDate(d).replace(/^\d+ /,'');if(m!==mo){mo=m;h+=`<div class="klm">${m}</div>`;}h+=`<div class="klr k_${k}"><b>${new Date(d).getUTCDate()}</b><i style="background:${KLC[k]||'#8f9285'}"></i><p>${t}</p></div>`;}return `<div class="klg">${h}</div>`;}
{const s=document.createElement('style');s.textContent=`.kls{display:grid;grid-template-columns:repeat(14,1fr);gap:2px;margin:14px 0 8px}.kls div{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0 5px;border-radius:8px;color:var(--ink);min-width:0}.kls small{font-size:10.5px;color:var(--dim)}.kls b{font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}.kls i{width:6px;height:6px;border-radius:50%}.kls .ps{opacity:.62}.kls .now{background:#2a2e23;box-shadow:inset 0 0 0 1px var(--amber)}.kls .nx b{color:#17140b;background:var(--amber);border-radius:5px;padding:0 3px;margin:0 -3px}
.klc{background:#181b15;border:1px solid var(--ln);border-radius:14px;overflow:hidden}.klk{display:block;width:100%;aspect-ratio:2/1;background:#e6dcc3}.klt{padding:12px 14px 13px;min-height:92px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:8px}.klt small{font-size:14px;color:var(--dim)}.kls [data-kd]{cursor:pointer}.kls .se{background:#2a2e23}.kls .se,.kls .se b{opacity:1}.klc p{margin:0 0 6px!important;font-size:16px!important;line-height:1.42!important;color:var(--ink);display:grid;grid-template-columns:8px 1fr;gap:10px;text-align:left}.klc p i{width:8px;height:8px;border-radius:50%;margin-top:8px}.klc p.q{display:block;color:var(--dim)}.klc em{font-size:14px;color:var(--amber)}
.klo{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.klo button{margin:0!important;min-height:46px;padding:0 4px!important;border:1px solid var(--ln);border-radius:10px;background:#181b15;color:var(--ink);font-size:14.5px!important;letter-spacing:.3px;width:auto!important}.klo button.on{background:var(--amber);color:#17140b;border-color:var(--amber)}.klo button:disabled{opacity:.4}.klo button[data-ko=ward]{grid-column:1/-1}.kld{margin:8px 2px 0!important;font-size:14.5px!important;line-height:1.4!important;color:var(--dim);text-align:left;min-height:41px}
.kla{width:100%!important;margin:10px 0 0!important;min-height:54px;border:1px solid var(--ln);border-radius:12px;background:#181b15;color:var(--ink);font-size:15.5px}.kla small{display:block;color:#ff9a5a;font-size:13px;margin-top:2px;font-weight:600}
.klm{font-size:14px;color:var(--amber);padding:12px 0 4px}.klr{display:grid;grid-template-columns:24px 8px 1fr;gap:10px;position:relative;padding:7px 0}.klr b{text-align:right;font-size:15px;font-variant-numeric:tabular-nums;line-height:21px}.klr i{width:8px;height:8px;border-radius:50%;margin-top:7px;z-index:1}.klr p{margin:0!important;font-size:15px!important;line-height:1.4!important;text-align:left}.klr::before{content:"";position:absolute;left:37.5px;top:0;bottom:0;width:1px;background:rgba(243,236,216,.16)}.k_news p,.k_day p{color:var(--dim)}
@media (orientation:landscape) and (max-height:560px){.klc{display:grid;grid-template-columns:1.05fr 1fr}.klt{min-height:0}#pause.on{flex-direction:row!important;flex-wrap:wrap;align-content:center;justify-content:center;padding:0 calc(50% - 290px)}#pause .pt,#pause .pn{width:100%;max-width:none;text-align:center}#pause .pt{margin:0}}`;document.head.appendChild(s);}
