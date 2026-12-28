/* ===== MUZIK: rakaman alat muzik sebenar (VSCO 2 CE, CC0), gubahan sendiri. Setiap pihak ada mood sendiri. Tiada muzik synth. =====
   menu: lagu tema -> senyap sekejap -> radio pangkalan -> senyap -> ulang. Selepas misi: ikut hasil, kemudian radio sayup. Dalam misi: tiada muzik (kecuali Willi menala radionya). */
const MLD={raw:{},buf:{},ld:{},cur:null,ph:0,t:0,md:'',sad:0,sadT:0,g:null};
/* Borneo: sape' (menu, rumah panjang, ada yang hilang), taboh (semua selamat balik, dan berlapis dalam hutan); radio Morotai ialah radio tentera Amerika. Malaya/Jawa 1942: gong, suling, trompet jauh; radionya keroncong */
const mldN=k=>(DE?'de_':LBR?(k==='radio'?'us_':'lb_'):JV?'my_':'us_')+k;
function mldLoad(n){const L=MLD.ld;if(MLD.buf[n]||L[n]&&(L[n]===1||L[n]>performance.now()))return;L[n]=1;const bad=()=>{L[n]=performance.now()+20000;};
  const dec=b=>new Promise((ok,no)=>{AC.decodeAudioData(b.slice(0),ok,no);}).then(a=>{MLD.buf[n]=a;L[n]=0;});
  (MLD.raw[n]?dec(MLD.raw[n]):window.fetch('music/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>{MLD.raw[n]=b;return dec(b);})).catch(bad);}
/* hanya simpan lagu yang sedang atau akan dimainkan (satu lagu ~15-30 MB selepas dinyahkod) */
function mldFree(keep){for(const n in MLD.buf)if(!keep.includes(n)&&!(MLD.cur&&MLD.cur.n===n))delete MLD.buf[n];}
function mldStop(f){const c=MLD.cur;if(!c)return;MLD.cur=null;const t=AC.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setValueAtTime(c.g.gain.value,t);c.g.gain.linearRampToValueAtTime(0,t+f);try{c.s.stop(t+f+.05);}catch(e){}setTimeout(()=>{try{c.g.disconnect();}catch(e){}},(f+.3)*1000);}
function mldPlay(n,rad,v){const b=MLD.buf[n];if(!b){mldLoad(n);return false;}mldStop(.6);const s=AC.createBufferSource(),g=AC.createGain(),c={n,s,g,rad,done:0};s.buffer=b;g.gain.value=v;s.connect(g);g.connect(rad?rdBus():MLD.g||(MLD.g=(()=>{const x=AC.createGain();x.gain.value=1;x.connect(master);return x;})()));s.onended=()=>{c.done=1;};s.start(c.t0=AC.currentTime+.05);MLD.cur=c;return true;}
/* TABOH dalam hutan: gendang sahaja masa berjalan; tawak bila rondaan ada, bebendai bila dekat, engkerumong bila lari atau kapal penyelamat sampai */
const TBH={t:null,ld:0,k:-1,h:0};
function tbWant(){if(!LBR||!RM.on||SET.music===false||!RM.tb)return 0;if(RM.v&&RM.v.cap)return 1;if(RM.pl&&RM.pl.parent)return 4;if(RM.ui&&RM.ui.t==='RUN')return 4;if(JL.on)return JL.mu;let l=RM.tb;if(RM.jp.length&&RM.me){let m=99;for(const A of RM.jp)m=Math.min(m,Math.hypot(A.p.x-RM.me.p.x,A.p.z-RM.me.p.z));l=Math.max(l,m<11?3:2);}return l;}
function tbStep(dt){const w=tbWant();if(!RM.on){if(TBH.t){const t=TBH.t;TBH.t=null;TBH.k=-1;t.stop(1.6);setTimeout(()=>{try{t.bus.disconnect();}catch(e){}},2200);}return;}
  if(!w&&!TBH.t)return;if(!TBH.t){if(TBH.ld>performance.now())return;TBH.ld=performance.now()+20000;const t=Taboh(AC,master,'music/tb_');t.bus.gain.value=.30;t.load().then(()=>{TBH.ld=0;if(RM.on&&!TBH.t){TBH.t=t;TBH.k=0;}else t.bus.disconnect();}).catch(()=>{});return;}
  if(w===TBH.k){TBH.h=0;return;}if(w<TBH.k&&w>0&&(TBH.h+=dt)<3.5)return;TBH.h=0;TBH.k=w;if(w)TBH.t.start().level(w);else TBH.t.stop(1.5);}
/* dipanggil setiap bingkai oleh musicTick */
function mldTick(dt){if(!AC||!master||AC.state!=='running')return;tbStep(dt);
  const on=SET.music!==false,sa=on&&saRadio(),rl=on&&LBR&&RM.on&&!!RM.sap,md=!on?'':rl?'rumah':state==='menu'?'menu':state==='end'?'after':sa?'sa':'';
  if(md!==MLD.md){const was=MLD.md;MLD.md=md;MLD.ph=0;MLD.t=md==='rumah'?2.5:md==='menu'?.4:md==='after'?1.2:0;if(!(was==='after'&&md==='menu'&&MLD.cur&&!MLD.cur.rad))mldStop(md?1.4:2.2);else{MLD.ph=1;MLD.t=8;}if(!md)mldFree([]);}
  if(!md){rdTick(0);return;}
  const c=MLD.cur,th=mldN(md==='rumah'?'rumah':md==='after'?(MLD.sad?'sedih':'baik'):'menu'),ra=mldN('radio');
  const seq=md==='sa'?[ra,3]:md==='rumah'?[th,7]:[th,md==='after'?5:3.5,ra,md==='after'?14:9];   /* lagu, senyap, radio, senyap */
  if(c&&c.done){MLD.cur=null;MLD.ph=(MLD.ph+1)%seq.length;MLD.t=typeof seq[MLD.ph]==='number'?seq[MLD.ph]:0;}
  /* garaj tiada radio: terus balik ke lagu tema */
  const noR=md==='menu'&&(garageOn||PB.md==='sad');if(noR&&seq[MLD.ph]===ra){mldStop(1);MLD.ph=0;MLD.t=1;}
  if(!MLD.cur){MLD.t-=dt;if(typeof seq[MLD.ph]==='number'){const nx=seq[(MLD.ph+1)%seq.length];if(!(noR&&nx===ra))mldLoad(nx);if(MLD.t<=0)MLD.ph=(MLD.ph+1)%seq.length;}
    else if(MLD.t<=0){const n=seq[MLD.ph],r=n===ra;if(!mldPlay(n,r,r?1:md==='rumah'?.34:md==='after'?.95:1.15))MLD.t=.25;else mldFree([th,ra]);}}
  /* aras radio: ikut suasana pangkalan dan jarak kamera */
  const k=MLD.cur&&MLD.cur.rad?(md==='sa'?sa*.9:md==='after'?.30:garageOn?0:(PBM[PB.md]||PBM.norm).r*1.7*(PB.on&&PB.sh!==0?.62:1)):0;rdTick(k);}
