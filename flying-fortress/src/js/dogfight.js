/* ---------- DOGFIGHT: pejuang lawan pejuang, dua hala ----------
   f.cap  = musuh yang ditugaskan mengikat escort (bukan menyerang bomber). BoB: kebanyakannya Spitfire; 1943-44: sebahagian kumpulan Bf 109.
   f.duel = escort yang sedang dilawan. Musuh biasa yang dikejar pun boleh berpusing melawan ikut kemahiran.
   e.df   = escort sedang mengelak (break turn); rakannya datang membantu. Peluru sebenar kedua-dua pihak. */
const DF={sT:{},n:0,caps:0,ek:0,el:0};
const ESN=4;   /* satu schwarm / satu flight */
function dfReset(){DF.sT={};DF.n=DF.caps=0;}
function dfSay(k,gap,m){if(mt<(DF.sT[k]||0)||mt<(DF.sT.all||0))return;DF.sT[k]=mt+gap;DF.sT.all=mt+5;radio(m);}
const dfFree=()=>escorts.filter(e=>e.state==='fly');
const dfOn=e=>fighters.reduce((n,f)=>n+(f.state==='fly'&&f.duel===e?1:0),0);
function dfPick(p){let b=null,bs=1e9;for(const e of dfFree()){const s=p.distanceTo(e.m.position)+dfOn(e)*900+(e.gd?500:0);if(s<bs){bs=s;b=e;}}return b;}
/* tugas semasa dilancar */
function dfRole(f,G){f.duel=null;f.cap=false;if(state!=='play'||!dfFree().length)return;const n=fighters.filter(o=>o.cap&&o.state==='fly').length;if(n>=dfFree().length+1)return;
  if(JV)return;let c;if(DE)c=Math.random()<(f.m.userData.rk==='spit'?.65:.1);else{if(G&&G.cap===undefined)G.cap=Math.random()<.27;c=G?G.cap:Math.random()<.27;}
  if(!c)return;f.cap=true;f.duel=dfPick(f.m.position);f.mode='dog';f.dt=0;DF.caps++;}
const dfTail=(a,b,r,c)=>{_dv.copy(b.m.position).sub(a.m.position);const d=_dv.length();return d<r&&d>15&&a.fw.dot(_dv)>c*d&&b.fw.dot(_dv)>.2*d;};   /* a di ekor b */
const _dv=new V3(),_dw=new V3();
function dfEnd(f){f.duel=null;f.burst=0;f.t=0;const sk=f.sk||.5;
  if(f.cap&&f.hp>f.max*.6&&f.age<100){const e=dfPick(f.m.position);if(e&&e.m.position.distanceTo(f.m.position)<2600&&Math.random()<.7){f.duel=e;f.mode='dog';f.dt=0;return;}}
  f.cap=false;if(f.hp<f.max*.6||f.age>75||Math.random()<.45-.3*sk)f.mode='egress';else{f.mode='reposition';f.standOff.set(f.s*rnd(150,400),rnd(80,260),rnd(900,1300));}}
/* musuh dalam dogfight. true = sudah digerakkan */
function dfFighter(f,dt){const e=f.duel;if(!e){if(f.mode==='dog')dfEnd(f);if(f.mode!=='dog'||!f.duel)return false;return dfFighter(f,dt);}
  const p=f.m.position,sk=f.sk===undefined?.5:f.sk;f.t+=dt;f.age+=dt;f.dt+=dt;
  if(e.state!=='fly'||!escorts.includes(e)){dfEnd(f);return f.mode==='dog';}
  const q=e.m.position,d=p.distanceTo(q),hunters=dfFree().filter(x=>x.tgt===f&&x.m.position.distanceTo(p)<700).length;
  if(f.engOut||f.hp<f.max*(.4+.25*(1-sk))||f.age>115||(f.dt>rnd(26,40)&&!f.cap)||(hunters>1&&sk<.7&&Math.random()<dt*.35)||d>3600&&f.dt>12){f.duel=null;f.cap=false;f.mode='egress';f.t=0;f.burst=0;return false;}
  let vT=250,g=6.2;const chased=dfFree().find(x=>dfTail(x,f,430,.86));
  if(chased){   /* defensif: gunting (scissors) memaksa pengejar terlepas ke depan; yang mentah menyelam lurus */
    if(!f.scT||f.scT<=0){f.scT=rnd(1.4,2.6);f.evS=-(f.evS||1);}f.scT-=dt;_dw.crossVectors(chased.fw,WUP).normalize().multiplyScalar(f.evS);
    /* jenis menentukan cara: yang belok lebih ketat menggunting, yang tidak menjunam pergi (kalau faham pesawatnya) */
    if(f.trn===undefined||mt>f.trT){f.trT=mt+4;f.trn=!chased.pf||pfTurn(f)>pfTurn(chased)*1.03;}const tn=sk>.45&&f.trn;
    dd.copy(f.fw).multiplyScalar(.25).addScaledVector(_dw,tn?1:.35);dd.y+=tn?.35*Math.sin(f.age*1.7):-.7;dd.normalize();vT=tn?165:270;g=6.8;f.burst=0;
  }else{f.scT=0;
    wp.copy(q).addScaledVector(e.vel,Math.min(1.3,d/290));uw.copy(wp).sub(p);const dw=uw.length()||1;uw.multiplyScalar(1/dw);_dv.copy(f.vel).sub(e.vel);
    if(dw>650)interceptDir(dd,p,wp,pfV(f,250));else{uw.copy(q).sub(p).normalize();gunDir(dd,_dv,uw,520);}
    if(dw<55){dd.y+=.8;dd.normalize();}
    vT=dw>600?255:clamp(e.v+(dw-130)*.14,e.v-20,262);f.dw=dw;
    if(f.burst>0){f.burstT-=dt;if(f.burstT<=0){f.burstT=DE?.04:.07;f.burst--;enemyShot(f);}}
    else if(dw<400&&dw>45&&f.fw.dot(dd)>.9955-.003*(1-sk)){f.fireT-=dt;if(f.fireT<=0){f.burst=(DE?rnd(10,18):rnd(5,10))|0;f.fireT=rnd(.35,.9);f.burstT=0;const bq=.009+.02*(1-sk);f.bx=rnd(-bq,bq);f.by=rnd(-bq,bq);}}}
  colAvoid(f,dd);flyStep(f,dt,dd,vT,g*(f.g/6.5),f.roll,.4,.97);passSnd(f);
  if(f.hp<f.max*.55){f.smokeT-=dt;if(f.smokeT<=0){f.smokeT=.05;spawnPart('smoke',p.x,p.y,p.z,0,rnd(0,1.5),0,2.8,6,1.7,SPEED);}}
  if(!DF.n&&d<900){DF.n=1;tlAdd('Dogfight: escort and enemy fighters tangle');dfSay('start',90,'Mustang: Bandits coming for us, not for you. We will keep them busy.');setTimeout(()=>{if(state==='play')radio(Math.random()<.5?'Walt: Dogfight up there! Our fighters are all over them.':'Walt: Escort is busy. Eyes open, the next ones are ours.');},7000);}
  if(p.length()>7000)removeFighter(f);return true;}
/* musuh yang sedang menyerang bomber dikejar escort: lari, atau pusing melawan */
function dfReact(f,e){const sk=f.sk||.5;if(state!=='play'||f.engOut||f.hp<f.max*.6||Math.random()>.08+.6*sk)return;f.duel=e;f.dt=0;f.mode='dog';f.t=0;}
/* escort mengelak dan dibantu. true = sudah digerakkan */
function dfEscort(e,dt){if(state!=='play'||e.net)return false;if(e.sk===undefined)e.sk=DE?rnd(.5,.93):camp&&camp.date>=D43(1944,1,1)?rnd(.6,.96):rnd(.45,.92);const p=e.m.position;
  if(e.hp<4.5&&!e.leak&&!e.hurt){e.hurt=1;radio('Mustang: I am shot up. Going home.');e.state='bye';e.byeT=0;e.tgt=null;e.gd=null;stats.elost=(stats.elost||0)+1;return false;}
  if(!(e.df>0)){let t=null;for(const f of fighters)if(f.state==='fly'&&f.duel===e&&dfTail(f,e,400,.94)){t=f;break;}
    if(t&&Math.random()<dt*(1.2+4*e.sk)){e.df=rnd(1.8,3.4);e.dfE=t;e.dfS=Math.random()<.5?-1:1;
      const m=escorts.filter(x=>x!==e&&x.state==='fly'&&!(x.df>0)&&x.m.position.distanceTo(p)<2200).sort((a,b)=>a.m.position.distanceTo(p)-b.m.position.distanceTo(p))[0];
      if(m){m.tgt=t;m.engT=0;m.cool=0;m.help=e;}
      dfSay('tail',40,'Mustang: One on my tail! Somebody get him off me!');if(m&&Math.random()<.6)setTimeout(()=>{if(state==='play'&&m.state==='fly')dfSay('onhim',45,'Mustang: I am on him. Break left!');},5200);}}
  if(e.help&&(!e.tgt||e.tgt.state!=='fly')){if(e.help.state==='fly')dfSay('clear',45,'Mustang: He is off you. You are clear.');e.help=null;}
  if(!(e.df>0))return false;
  e.df-=dt;const t=e.dfE;if(!t||t.state!=='fly'){e.df=0;return false;}
  /* pusing masuk ke arah penyerang; juruterbang mahir turut tukar satah */
  _dw.crossVectors(e.fw,WUP).normalize();_dv.copy(t.m.position).sub(p);const s=Math.abs(_dw.dot(_dv))>25?Math.sign(_dw.dot(_dv)):e.dfS;
  const tn=!t.pf||!e.pf||pfTurn(e)>pfTurn(t)*.97;dd.copy(e.fw).multiplyScalar(.2).addScaledVector(_dw,tn?s:s*.4);dd.y+=!tn?-.7:e.sk>.6?.4*Math.sin(e.df*2.4):-.25;dd.normalize();flyStep(e,dt,dd,tn&&e.sk>.6?185:260,6.6,e.roll*1.35,0,.96);passSnd(e);
  if(e.df<=0){e.tgt=t;e.engT=0;}return true;}
