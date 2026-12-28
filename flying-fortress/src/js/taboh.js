/* Salinan kit/taboh/taboh.js (repo). Ubah di sana dahulu. */
/* TABOH hidup: empat lapisan yang sentiasa sepadan, ditambah atau dikurangkan ikut keadaan permainan. Tiada kebergantungan.
   const T=Taboh(audioCtx,destination,'kit/taboh/keluar/'); await T.load(); T.start(); T.level(0..4); T.stop();
   0 senyap | 1 gendang (tenang) | 2 + tawak (waspada) | 3 + bebendai (hampir) | 4 + engkerumong (bertempur / pesta). Pertukaran tepat pada awal bar. */
function Taboh(ac,out,dir){const N=['gendang','tawak','bebendai','engkerumong'],B={},G={},S=[];let J=null,t0=0,lv=0;const bus=ac.createGain();bus.gain.value=.8;bus.connect(out||ac.destination);
  for(const n of N){G[n]=ac.createGain();G[n].gain.value=0;G[n].connect(bus);}
  const T={bus,get lv(){return lv;},
    async load(){const g=async f=>{const r=await fetch(dir+f);if(!r.ok)throw new Error(f+' '+r.status);return r;};J=await(await g('taboh.json')).json();await Promise.all(N.map(async n=>{const b=await(await g(n+'.mp3')).arrayBuffer();B[n]=await new Promise((ok,no)=>ac.decodeAudioData(b,ok,no));}));return T;},
    start(){if(S.length||!J)return T;t0=ac.currentTime+.08;for(const n of N){const s=ac.createBufferSource();s.buffer=B[n];s.loop=true;s.loopStart=J.mula;s.loopEnd=J.mula+J.panjang[n];s.connect(G[n]);s.start(t0,J.mula);S.push(s);}lv=-1;T.level(1);return T;},
    level(k){k=Math.max(0,Math.min(4,Math.round(k)));if(k===lv||!S.length)return T;const up=k>lv,c=ac.currentTime,b=J.bar,w=c<t0+.02?t0:t0+Math.ceil((c-t0+.05)/b)*b;lv=k;N.forEach((n,i)=>{const g=G[n].gain,v=i<k?1:0;g.cancelScheduledValues(c);g.setValueAtTime(g.value,c);if(up){g.setValueAtTime(g.value,w-.01);g.linearRampToValueAtTime(v,w+.01);}else g.linearRampToValueAtTime(v,c+Math.min(b,2));});return T;},
    stop(f=1.2){const c=ac.currentTime;for(const n of N){G[n].gain.cancelScheduledValues(c);G[n].gain.setValueAtTime(G[n].gain.value,c);G[n].gain.linearRampToValueAtTime(0,c+f);}S.splice(0).forEach(s=>s.stop(c+f+.05));lv=0;return T;}};return T;}
