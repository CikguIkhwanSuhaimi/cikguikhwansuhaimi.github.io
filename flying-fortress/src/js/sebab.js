/* ---------- SEBAB DAN AKIBAT ----------
   Setiap kerja kru mengubah sesuatu yang sebenar dalam misi. Modul ini TIDAK mencipta kesan palsu: ia memerhati keadaan sebenar, menunggu akibatnya berlaku, kemudian memberitahu pemain apa puncanya.
   czHit = kad dua baris semasa misi (sebab kecil, akibat besar) dan baris yang sama dalam debrief. Kesan yang dibawa ke misi berikut: enjin baharu (camp.nE). Bintang BOOT CAMP menaikkan kemahiran kerja itu bila komputer yang membuatnya (trS), bukan ketepatan menembak. */
const CZ={L:[],q:[],t:0,s:{},on:0};
const TRS_={};let trsT=-1e9;
/* bintang kursus -> tambahan kemahiran kerja 0..0.15 */
function trS(c){const n=performance.now();if(n-trsT>4000){trsT=n;const r=trnRec();for(const k in TRS_)delete TRS_[k];Object.assign(TRS_,r);}return .05*(TRS_[c]||0);}
function czReset(){CZ.L=[];CZ.q=[];CZ.t=0;CZ.s={wn:0,mw:-999,wt:-999,fo:false,bn:[0,0,0,0],ft:[0,0,0,0],fi:[0,0,0,0],lv:null,dv:0,fk:0,hl:0,kn:0,sp:0,cl:0};}
function czHit(id,good,cause,effect,quiet){if(CZ.L.some(q=>q.id===id)||NET.role==='client')return;CZ.L.push({id,g:good?1:0,c:cause,e:effect});if(!quiet&&!TRN.on)CZ.q.push([good,cause,effect]);}
const czTx=s=>escW(deTx(s));
function czCard(){const c=$('callout');if(!CZ.q.length)return;TLQ.c=11;tenStep();if(!CZ.q.length||state!=='play'||c.classList.contains('on')||stnOn()||rutBomb()||BS.on)return;const[g,a,b]=CZ.q.shift();c.textContent='';const s=document.createElement('small');s.className='czc'+(g?'':' bad');s.textContent=czTx(a);c.append(s,czTx(b));c.classList.add('on');clearTimeout(coT);coT=setTimeout(()=>c.classList.remove('on'),5200);}
const czSay=(k,t)=>{if(!CZ.s['v'+k]){CZ.s['v'+k]=1;RUTSAY(t||2,k);}};
const czEng=i=>DE?(i<2?'Left engine':'Right engine'):'Engine '+(i+1);
/* ---- setiap bingkai: perhati akibat sebenar ---- */
function czStep(dt){if(TRN.on||NET.role==='client'){return;}const S=CZ.s;if(!S.bn)return;if(state!=='play')return;CZ.t+=dt;
  /* amaran pejuang: berapa laras sudah dipegang semasa musuh pertama sampai */
  const foe=fighters.some(f=>f.state==='fly'&&f.kind!=='escort'&&f.m.position.lengthSq()<2300*2300);
  if(foe&&!S.fo){const G=ACT.filter(R=>R.k<8&&!GOFF.has(R.k)&&!crw(R.k).dead),n=G.filter(R=>R.gun||R.k===cur&&!RUT.on).length;
    if(RG.wn>0&&mt-S.wt<130&&!S.w1){S.w1=1;czHit('wn',n>=G.length*.6,'You took down the fighter warning'.replace('You',S.wm?'You':RGN),`${n} of ${G.length} guns were ready when they came`);if(n>=G.length*.6)czSay('Pilot: That warning saved us. We were ready for them.',3);}
    else if(mt-S.mw<130&&!S.w0){S.w0=1;if(n<G.length*.8)czHit('mw',false,'The fighter warning was never read',`They came without warning. Only ${n} of ${G.length} guns were ready`);if(n<G.length*.6)czSay('Pilot: They were on us before anybody was ready.',3);}}
  S.fo=foe||S.fo&&fighters.some(f=>f.state==='fly'&&f.kind!=='escort');
  if(S.es&&escOn){S.es=0;czHit('es',true,'You reached the escort by radio'.replace('You',S.em?'You':RGN),`They came ${S.ed} minutes sooner`);}
  /* navigasi: di sasaran */
  if(rstate==='in'&&!S.nv&&sT-rs<9.5&&sT-rs>0){S.nv=1;const o=Math.abs(NV.off)*KMU,m=NV.fx&&NV.fx.length;if(o>8)czHit('nv',false,`We were ${nvKm(NV.off)} off course at the target`,'We had to turn and look for it. That burned fuel and time');else if(m&&nvLead()){czHit('nv',true,`Your ${m>1?m+' position fixes':'position fix'}`,'We came straight to the target');czSay('Pilot: We came straight to it. Good work, navigator.',2);}}
  /* enjin */
  for(const i of EGI){if(P.fire[i])S.fi[i]=mt;if(JU.ft[i]&&!S.ft[i]&&!JU.bn[i]&&!JU.dry[i]&&P.e[i]<=0&&(JU.lk[i]>0||JU.h[i]>.72)&&!JU.wm[i])czHit('ef'+i,true,`${czEng(i)} shut down in time`,'The propeller stopped. Little drag, and the engine can be saved');
    if(JU.bn[i]&&!S.bn[i]){const oil=JU.ol[i]<.2,hot=JU.h[i]>.8&&!S.fi[i];if(oil||hot)czHit('eb'+i,false,oil?`${czEng(i)} ran out of oil`:`${czEng(i)} ran too hot for too long`,JU.wm[i]?'It seized. The dead propeller drags us back, and the engine is scrap':'It is scrap. The ground crew must hang a new one');}
    S.ft[i]=JU.ft[i];S.bn[i]=JU.bn[i];}
  /* laporan formasi -> ketua memperlahankan kumpulan */
  if(FRM.pt<.985&&(S.pt||1)>=.985&&OV.kn&&!S.ob)for(const[w,t]of OV.kn)if(mt-t<120&&w.ok){S.ob=w;czHit('ob',true,`You reported ${w.name}`.replace('You',S.om?'You':obR(OBK)),'The leader slowed the whole group down for her');czSay('Pilot: The lead has slowed down for her. That report did it.',3);break;}
  S.pt=FRM.pt;if(OV.nBad>(S.nb||0)){S.nb=OV.nBad;czHit('on',false,'A wrong report went to the leader','He trusts our calls less now');}
  /* warna pengenalan */
  if(CDF.fk&&!S.fk){S.fk=1;S.hl=holeS.length;}if(!CDF.fk&&S.fk===1){S.fk=2;const n=holeS.length-S.hl;czHit('cd',false,'Our colors were late or wrong at the coast',n>0?`Our own guns put ${n} hole${n>1?'s':''} in us`:'Our own guns shot at us');}
  if(CDF.ok&&!S.fk&&!S.cd&&S.cm){S.cd=1;czHit('cd',true,'You fired the right colors','Our own guns held their fire');}
  /* ribut */
  if(RB.S&&RB.S.st==='in')S.rb=1;if(S.rb===1&&(!RB.S||RB.S.st==='past')){S.rb=2;if(RB.rd){}else if(!RB.hits&&RB.an&&RB.an.u<=.02){czHit('rb',true,'The antenna was in before the storm','Lightning found nothing to follow');czSay('Pilot: Lightning found nothing to hit. Good work on that antenna.',4);}else if(RB.hits)czHit('rh',false,'Lightning struck us',S.ha?'It followed the long antenna':'Even with the antenna in, a storm can hit');}
  if(RB.rd&&!S.rd){S.rd=1;czHit('rd',false,'The antenna was still out in the storm','Lightning burned out the radio. No warnings, no bearings');}
  if(RB.C&&!S.cl){S.cl=1;if(RB.rd)czHit('cl',false,'Our radio was dead','Nobody could tell us that home was closed');}
  /* bom tersangkut */
  if(HB.res&&!S.hb){S.hb=1;const b=HB.res==='TOWN'||HB.res==='VILLAGE';czHit('hb',!b,`The stuck bomb fell on ${HB.res==='OPEN SEA'?'the open sea':HB.res==='FIELDS'?'empty fields':HB.res==='TOWN'?'a town':'a village'}`,b?`${RGN} cannot forget it. He flies the next mission shaken`:'Nobody was hurt, and the pilot could land');}
  czCard();}
/* laras macet: hanya jika panas benar-benar puncanya */
function czJam(h){if(TRN.on)return;if(h>.62)czHit('jam',false,'You fired too long','The gun got hot and jammed');else if(jamMul(cur)>1.15)czHit('jam',false,'The gun was too cold','Thick oil jammed it. Gun heaters stop that');}
/* ---- radio: siapa yang membuat kerja itu ---- */
function czRadio(k,q,ok){const S=CZ.s;if(TRN.on)return;const me=RG.on;if(k==='warn'){if(ok){S.wt=mt;S.wm=me;S.mw=-999;}else if(RG.wn<=0)S.mw=mt;}
  if(k==='esc'&&ok){S.es=1;S.em=me;}if(k==='strike')stats.rgM=me&&ok?1:stats.rgM||0;}
/* ---- selepas misi ---- */
/* laporan serangan sampai ke pangkalan: ambulans menunggu, jadi luka tidak bertambah teruk semasa menunggu */
function czBase(lost){if(lost||NET.role||TRN.on)return;const W=CREW.filter(g=>!g.off&&!g.sub&&(g.hurt===1||g.hurt===2));if(!W.length)return;if(stats.rgS){for(const g of W)g.bl=Math.min(1,mdQ(g)+.22);czHit('am',true,'The radio report reached home before us',W.length>1?'Ambulances were waiting for our wounded':`An ambulance was waiting for ${W[0].name}`,1);}else if(bombDropped)czHit('am',false,'No radio report was sent home',W.length>1?'Our wounded had to wait for an ambulance':`${W[0].name} had to wait for an ambulance`,1);}
function czMed(g,n,out){if(g.hurt!==1&&g.hurt!==2)return;const q=g.bq,s=v=>v===0?'flies the next mission':v===1?'misses 1 mission':`misses ${v} missions`;if(out<n)czHit('md'+g.name,true,`${g.name} was bandaged fast and well`,`He ${s(out)} instead of ${n}`,1);else if(out>n)czHit('md'+g.name,false,q===undefined?`Nobody bandaged ${g.name}`:`${g.name} lost a lot of blood before help came`,`He ${s(out)} instead of ${n}`,1);}
function czEnd(lost){if(NET.role==='client'||TRN.on)return;const S=CZ.s;if(!S.bn)return;
  if(BS.res&&bombDropped&&mis){const p=bombPct,t=Math.round((camp.tg&&camp.tg[mis.t])||0);czHit('bs',p>=50,`You put ${p}% of the bombs on the target`,p>=50?`Target damage is now ${t}%. Its guns are weaker next time`:`Target damage is only ${t}%. Its guns are still there`,1);}
  dudEnd();
  if(NY.sv>0)czHit('ch',true,'You counted the parachutes'.replace('You',OV.nOk?'You':'Somebody'),`The rescue boats knew how many men to look for. ${NY.sv} more came back`,1);
  if(stats.dv&&RB.C){const f=RB.C.F&&RB.C.F[RB.C.i];if(f)czHit('dv',RB.C.w==='open',f.kn?`We asked ${f.n} before we went there`:`Nobody asked ${f.n} about its weather`,RB.C.w==='open'?'The runway was dry and in sight':'We came down in rain, with poor brakes',1);}
  if(HB.on&&lost)czHit('hl',false,'The live bomb was still on board at home','The pilot could not land. We had to jump',1);
  if(!lost){camp.nE=EGI.filter(i=>JU.bn[i]||P.lostE&&P.lostE[i]);if(camp.nE.length)czHit('ne',false,`${camp.nE.map(czEng).join(' and ')} could not be saved`,'New engine for the next mission. It loses oil until it is run in',1);}else camp.nE=[];}
/* enjin baharu belum haus: minyak kurang dan bocor perlahan. Jurutera yang menjaganya akan nampak */
function czStart(){czReset();if(NET.role||TRN.on||endless||!camp||!camp.nE||!camp.nE.length)return;for(const i of camp.nE){if(P.e[i]<=0)continue;JU.ol[i]=.80;JU.lk[i]=Math.max(JU.lk[i]||0,.00055);}CZ.s.ne=1;setTimeout(()=>{if(state==='play'||state==='takeoff')radio(EGR+': We have a new engine today. I will watch her oil.');},9000);camp.nE=[];}
const czHTML=()=>{const L=CZ.L.slice().sort((a,b)=>a.g-b.g);return L.length?`<div class="czl"><b>CAUSE AND EFFECT</b>${L.map(q=>`<div class="${q.g?'g':'b'}"><small>${czTx(q.c)}</small>${czTx(q.e)}</div>`).join('')}</div>`:'';};
/* ---- BOOT CAMP: apa maksud keputusan itu dalam misi sebenar ---- */
const TRQ={low:['Their gunners would take their time and hit us.','Their crews would be on the ground with their hands on their helmets while we fly over.'],rimba:['The patrol would find you on the first day.','The people of the longhouse would find you before the patrol did.'],gun:['He would have had time to hit us first.','He would have broken off before he hurt us.'],crew:['The attack would be over before you had the right gun.','You would meet every attack with the right gun.'],radio:['The guns would still be empty when the fighters came.','Every gun would be ready before the fighters came.'],nav:['We would be searching for the target and burning fuel.','We would come straight to the target.'],eng:['The engine would be scrap, and its propeller would drag us out of formation.','The engine would be saved, and we would keep up with the group.'],
  med:['He would be in hospital for weeks.','He would be flying again after the next mission.'],obs:['The leader would not know that a ship needs help.','The leader would slow down, and she would get home with us.'],ditch:['Some of us would not have reached the raft.','All of us would be picked up.'],storm:['The radio would be dead, and nobody could guide us home.','We would land on a dry runway with a working radio.'],hung:['We would have to jump over our own field and lose the ship.','The ship and all of us would come home.'],bomb:['We would have to come back to this target.','The target would be weaker the next time.']};
const trWho=c=>({radio:RGN,nav:NVN,eng:EGN,obs:DE?'Otto':'Walt',storm:RGN,hung:RGN,med:'the crew',ditch:'the crew',low:'the crew'})[c];
const trGain=(c,n)=>{const w=trWho(c);return w&&n?`Your training stays with ${w}. ${w==='the crew'?'They do':'He does'} this job better when you leave it to ${w==='the crew'?'them':'him'}.`:'';};
