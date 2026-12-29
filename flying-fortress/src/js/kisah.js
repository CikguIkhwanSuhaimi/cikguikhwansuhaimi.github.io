/* ================= KISAH KRU (KS2) =================
   Setiap lelaki ada kawan rapat, satu ketakutan dan satu tabiat. Semuanya disimpan pada camp.crew[i]: fr kawan, fe takut, fx berapa kali diatasi, hb tabiat, gr duka {n,d,k}.
   Ketakutan dan duka benar-benar mengubah kemahiran menembak (g.sk) semasa ia berlaku. Tiada babak wajib. */
const KSF={flak:'flak',fight:'fighters',fire:'fire',cold:'the cold',sea:'deep water'};
const KSHB=DE?['Folds every letter the same way.','Knocks twice on the hull before he climbs in.','Saves his chocolate until the wheels are down.','Hums when he is frightened. He does not know it.','Always puts the left boot on first.','Writes the date on the wall every evening.','Will not fly without his old scarf.','Counts the crew at every meal.']:['Folds every letter the same way.','Knocks twice on the hull before he climbs in.','Keeps his gum until the wheels are down.','Hums when he is frightened. He does not know it.','Always puts the left boot on first.','Writes the date on the wall every evening.','Will not fly without his old baseball cap.','Counts the crew at every meal.'];
/* baris yang boleh disebut oleh sesiapa: setiap suara kru ada rakamannya (pek _k) */
const KSL={flak:['I hate this part. I hate this part.','Count them. Just keep counting them.'],fight:['They all come at me. Every time.','Breathe. Breathe, then shoot.'],fire:['Is that smoke? Tell me that is not smoke.','I can smell it burning.'],cold:['I cannot feel my hands any more.','It gets into your bones up here.'],sea:['I never learned to swim.','That is a lot of water down there.'],
 over:['It did not get me this time.'],grief:['I keep looking at his place.','He would have laughed at that.','I still have his lighter.'],angry:['That one was for him.'],hurt:['Somebody get to him! Now!','Hold on. You hear me? Hold on.'],
 fa:['You still owe me five.','Wake me when it is over.','Save me a seat at supper.'],fb:['Then I had better get you home.','I will wake you myself.','I always do.']};
const KS2={t:0,ft:90,s:{},h:[],k:[],n:0};
const ksAct=()=>camp.crew.map((r,i)=>[r,i]).filter(q=>q[0]&&!GOFF.has(q[1])),ksBy=n=>camp.crew.findIndex((r,i)=>r&&!GOFF.has(i)&&r.nm===n);
/* beri sifat kepada sesiapa yang belum ada; pasangkan kawan daripada mereka yang belum berkawan */
function ksInit(){if(!camp||!camp.crew)return;const A=ksAct();for(const[r,i]of A){if(r.fe===undefined){const L=['flak','fight','fire','cold'].concat(DE||JV?['sea']:[]);r.fe=pick(L);r.fx=0;}if(!r.hb)r.hb=KSHB[(i+(r.kind==='rook'?(Math.random()*8|0):0))%8];}
  if(!camp.ksp){camp.ksp=1;const P=A.map(q=>q[0]).sort(()=>Math.random()-.5);for(let i=0;i+1<P.length;i+=2){P[i].fr=P[i+1].nm;P[i+1].fr=P[i].nm;}}}
/* duka 0-1, separuh hilang setiap dua selang misi */
const ksG=r=>r&&r.gr?Math.pow(.5,Math.max(0,(camp.date-r.gr.d)/864e5)/(klGap()*2)):0;
function ksSk(g,r){if(!g.sk||!r||endless||g.sub)return;const v=ksG(r),s=g.sk;if(v>.06){if(r.gr.k==='angry'){s.scatter*=1+.32*v;s.react=s.react.map(x=>x*(1-.16*v));}else{s.scatter*=1+.12*v;s.react=s.react.map(x=>x*(1+.45*v));}s.nerve=clamp(s.nerve+.22*v,0,1.2);}
  const f=ksBy(r.fr);if(f>=0&&!(camp.crew[f].out>0))s.nerve=Math.max(0,s.nerve-.06);g.sk0={scatter:s.scatter,react:s.react.slice(),nerve:s.nerve};g.fl=0;}
function ksReset(){KS2.t=0;KS2.ft=rnd(70,150);KS2.s={};KS2.h=CREW.map(g=>g.hurt||0);KS2.k=CREW.map(()=>0);}
const ksLvl=f=>f==='flak'?clamp((flakRate-.5)/.8,0,1):f==='fight'?clamp((fighters.filter(q=>q.state==='fly'&&q.kind!=='escort'&&q.m.position.length()<1300).length-2)/4,0,1):f==='fire'?(P.fire.some(Boolean)?1:0):f==='cold'?(AL>4500&&(suitOff>0||hyp>0||CU.cold>.8&&mt>420)?.6:0):f==='sea'?((AL<2600||P.hp<62)&&rstate==='out'&&sgWhere()==='sea'?.8:0):0;
const ksSay=(i,k)=>{const g=CREW[i];if(g&&!g.dead&&!(i===cur&&!RUT.on))radio(g.name+': '+pick(KSL[k]));};
function ksStep(dt){if(state!=='play'||!camp||endless||NET.role||TRN.on||coopQ)return;if((KS2.t-=dt)>0)return;const st=.5;KS2.t=st;const calm=flakRate<.35&&!fighters.some(q=>q.state==='fly'&&q.kind!=='escort');
  CREW.forEach((g,i)=>{const r=camp.crew[i];if(!r||g.off||g.sub||!g.sk0)return;
    /* takut */
    if(r.fe){const L=ksLvl(r.fe)*(1-.16*(r.fx||0));g.fl=(g.fl||0)+clamp(L-(g.fl||0),-st*.09,st*.35);const S=KS2.s[i]||(KS2.s[i]={});if(L>.45){S.t=(S.t||0)+st;if(!S.a&&S.t>4&&performance.now()>exBusy){S.a=1;ksSay(i,r.fe);}}
      else if(S.t>25&&!S.o&&calm){S.o=1;r.fx=Math.min(5,(r.fx||0)+1);if(!g.dead&&performance.now()>exBusy)ksSay(i,'over');if(r.fx>=5){klRec('train',`${r.full} is not afraid of ${KSF[r.fe]} any more.`);r.fe='';}}
      const m=g.fl;g.sk.scatter=g.sk0.scatter*(1+.34*m);g.sk.react[0]=g.sk0.react[0]*(1+.28*m);g.sk.react[1]=g.sk0.react[1]*(1+.28*m);g.sk.nerve=clamp(g.sk0.nerve+.25*m,0,1.2);}
    /* kawan cedera */
    const h=g.hurt||0;if(h>=2&&KS2.h[i]<2){const f=ksBy(r.fr),F=CREW[f];if(f>=0&&F&&!F.dead&&!F.sub&&F.name===r.fr){F.gugup=Math.max(F.gugup||0,1.6);camp.crew[f].st=clamp((camp.crew[f].st||0)+6,0,100);setTimeout(()=>{if(state==='play')ksSay(f,'hurt');},2600);}}KS2.h[i]=h;
    /* marah: jatuhkan pemburu selepas kehilangan kawan */
    if((g.kills||0)>KS2.k[i]){KS2.k[i]=g.kills;if(ksG(r)>.25&&r.gr.k==='angry'&&!KS2.s['a'+i]){KS2.s['a'+i]=1;setTimeout(()=>{if(state==='play')ksSay(i,'angry');},1800);}}});
  /* sunyi: dua kawan bersembang, atau seseorang teringat */
  if(!calm||performance.now()<exBusy||rutBomb())return;if((KS2.ft-=st)>0)return;KS2.ft=rnd(150,300);
  const D=ksAct().filter(([r,i])=>!CREW[i].sub&&!CREW[i].dead&&ksG(r)>.3&&!(i===cur&&!RUT.on));if(D.length&&Math.random()<.5){ksSay(pick(D)[1],'grief');return;}
  const Q=ksAct().filter(([r,i])=>{const f=ksBy(r.fr);return f>=0&&!CREW[i].sub&&!CREW[f].sub&&!CREW[i].dead&&!CREW[f].dead&&CREW[f].name===r.fr&&!(i===cur&&!RUT.on)&&!(f===cur&&!RUT.on);});if(Q.length){const[r,i]=pick(Q),q=KS2.n++%3;exch([CREW[i].name+': '+KSL.fa[q],r.fr+': '+KSL.fb[q]]);}}
/* ---- selepas misi: siapa yang kehilangan siapa ---- */
function ksEnd(m){const N=(camp.fallen||[]).filter(f=>f.m===m);for(const f of N)for(const[r]of ksAct()){if(r.nm===f.nm)continue;if(r.fr===f.nm){r.gr={n:f.nm,d:camp.date,k:Math.random()<.5?'angry':'numb'};r.fr='';r.st=clamp((r.st||0)+16,0,95);klRec('lost',`${r.nm} and ${f.nm} did everything together. ${r.gr.k==='angry'?'He says nothing and cleans his gun again.':'He sits outside until it is dark.'}`);}else r.st=clamp((r.st||0)+5,0,95);}ksInit();}
/* ---- satu hari di pangkalan ---- */
function ksDay(add){ksInit();const A=ksAct().filter(q=>!(q[0].out>0)),L=A.map(q=>q[0]);
  const lone=L.filter(r=>!r.fr||ksBy(r.fr)<0);if(lone.length>1&&Math.random()<1.6/klGap()){const a=lone[0],b=lone[1];a.fr=b.nm;b.fr=a.nm;a.st=clamp((a.st||0)-6,0,100);b.st=clamp((b.st||0)-6,0,100);add(`${a.nm} and ${b.nm} share a bench, a match and a long talk. It does both of them good.`,'back',1,'cards');return;}
  const G=L.filter(r=>ksG(r)>.35&&!r.gr.s);if(G.length&&Math.random()<1/klGap()){const r=pick(G);r.gr.s=1;add(pick([`${r.nm} writes to the family of ${r.gr.n}. It takes him the whole evening.`,`${r.nm} has moved his bed next to the one that was ${r.gr.n}'s.`]),'lost',1,'letter');}
  for(const r of L)if(r.gr&&ksG(r)<.06)r.gr=null;}
/* ---- dalam helaian CREW ---- */
function ksH(r){if(!r)return'';ksInit();const v=ksG(r),R=[];if(v>.08)R.push(['Mourning',`${r.gr.n}. ${r.gr.k==='angry'?'Quicker on the trigger, and wilder.':'Slow to react.'}`,1]);R.push(['Closest friend',r.fr&&ksBy(r.fr)>=0?r.fr:'nobody yet']);if(r.fe)R.push(['Afraid of',KSF[r.fe]+(r.fx?`, but he has faced it ${r.fx} ${r.fx>1?'times':'time'}`:'')]);if(r.hb)R.push(['Habit',r.hb]);return `<div class="ksl">${R.map(q=>`<div${q[2]?' class="g"':''}><span>${q[0]}</span><p>${q[1]}</p></div>`).join('')}</div>`;}
{const s=document.createElement('style');s.textContent='.ksl{margin-top:12px;border-top:1px solid var(--ln)}.ksl div{display:grid;grid-template-columns:104px 1fr;gap:10px;padding:8px 0;border-bottom:1px solid rgba(243,236,216,.09)}.ksl span{color:var(--dim);font-size:14.5px}.ksl p{margin:0!important;font-size:15px!important;line-height:1.35!important;text-align:left}.ksl .g p{color:#ff9a5a}.ogr{display:grid;grid-template-columns:82px 1fr 40px;gap:10px;padding:10px 0;align-items:start}.ogr b{font-size:14.5px;color:var(--dim);font-weight:600}.ogr p{margin:0!important;font-size:15px!important;line-height:1.35!important;text-align:left}.ogr em{text-align:right;font-size:15px;font-weight:700}';document.head.appendChild(s);}
