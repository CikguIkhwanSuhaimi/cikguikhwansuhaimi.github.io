/* ---------- radio ---------- */
const radioEl=$('radio');
const TTS=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';let ttsV=null;
let ttsL=[];
function pickVoice(){if(!TTS)return;{const a=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));const rk=v=>/en[-_]GB/i.test(v.lang)?0:/en[-_]US/i.test(v.lang)?1:2;ttsL=a.slice().sort((x,y)=>rk(x)-rk(y)||x.name.localeCompare(y.name));}const vs=speechSynthesis.getVoices();ttsV=vs.find(v=>/^en[-_]GB/i.test(v.lang))||vs.find(v=>/^en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;}
if(TTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;let _vt=0;const _vp=setInterval(()=>{pickVoice();if(ttsV||++_vt>20)clearInterval(_vp);},500);
const _unlock=()=>{try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}catch(e){}removeEventListener('pointerdown',_unlock,true);removeEventListener('touchstart',_unlock,true);};
addEventListener('pointerdown',_unlock,true);addEventListener('touchstart',_unlock,true);}
let _vlast=0;
const sndSquelch=()=>{if(!AC)return;noiseBurst(.07,'bandpass',2200,1800,.1);tone(1300,1000,.025,.05,'square');};
const VP={Hank:[.62,.88,0],Jack:[.95,.98,1],Zeke:[1.1,1.12,2],Eddie:[1.5,1.22,3],Walt:[.7,.92,4],Frank:[1.0,1.05,5],Ray:[.85,1.0,6],Dan:[1.25,1.08,7],Pilot:[.7,.95,8],Navigator:[.9,1.0,6],Mustang:[1.15,1.2,9],Eagle:[.78,.95,10],Swallow:[1.05,1.1,11],Falcon:[.9,1.0,12],Hawk:[1.2,1.05,13]};
function voiceLineTTS(msg){
  if(!TTS||muted||!SET.voice)return;if(!ttsV)pickVoice();
  const m=msg.match(/^([^:]{1,24}):\s*(.+)$/);if(!m)return;
  if(speechSynthesis.speaking||speechSynthesis.pending){if(performance.now()-_vlast>9000)speechSynthesis.cancel();else return;}_vlast=performance.now();try{speechSynthesis.resume();}catch(e){}
  const nm=m[1].replace(/^(Sgt|Cpl|Pvt|Lt|Uffz|Fw|Ofw|Gefr|Oblt|Hptm)\.\s*/,'').split(' ')[0];
  let h=0;for(const c of nm)h=(h*31+c.charCodeAt(0))%97;
  const pr=VP[nm]||[.75+h/97*.7,.92+(h%7)/25,h];
  const tense=P.hp<60||CREW.some(g=>g.gugup>1);
  const u=new SpeechSynthesisUtterance(m[2].replace(/!\s/g,'! ... ').replace(/\.\.\.\s*$/,''));
  const v=ttsL.length?ttsL[pr[2]%ttsL.length]:ttsV;
  if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-GB';
  u.pitch=clamp(pr[0]+(tense?.12:0)+(Math.random()-.5)*.08,.3,2);u.rate=clamp(pr[1]+(tense?.18:0)+(P.hp<35?.08:0)+(Math.random()-.5)*.06,.7,1.6);u.volume=.9*Math.min(1,mxG('v')*mxG('all'));
  let st=null;
  u.onstart=()=>{sndSquelch();if(AC&&!muted)st=setInterval(()=>{noiseBurst(.12,'bandpass',1800+Math.random()*900,1800,.035);},110);};
  u.onend=u.onerror=()=>{if(st){clearInterval(st);st=null;sndSquelch();}};
  speechSynthesis.speak(u);
}
var VOX={st:0,idx:null,buf:{},busy:0};
/* suara kru disimpan sebagai PCM 16-bit pada 12 kHz: penapis radio memotong di 2.7 kHz, jadi tiada yang hilang. Dulu dua jam suara disimpan sebagai float 48 kHz (~1.4 GB, dan dua kali ganda semasa disambung).
   VOX.buf[penutur] = senarai pek; idx = [mula, lama, nombor pek]. Penimbal bunyi dibina hanya untuk ayat yang sedang disebut. */
const VXR=12000;
function loadVox(){if(VOX.st||!AC)return;VOX.st=1;const AD=DE?'audio_de/':'audio/',O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let cx=AC;try{if(O)cx=new O(1,1,VXR);}catch(e){}
  fetch(AD+'idx.json').then(r=>r.json()).then(j=>{VOX.idx={};const Q=Object.keys(j).filter(k=>TDW||!/_t$/.test(k)).sort((a,b)=>/_/.test(a)-/_/.test(b)),one=()=>{const k=Q.shift();if(!k)return Promise.resolve();return fetch(AD+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>cx.decodeAudioData(b,ok,no))).then(buf=>{const f=buf.getChannelData(0),d=new Int16Array(f.length);for(let i=0;i<f.length;i++){const v=f[i];d[i]=v>1?32767:v<-1?-32767:v*32767;}
      const b=k.replace(/_(x|c|n|t|w|k|b|r|m)$/,''),P=VOX.buf[b]||(VOX.buf[b]=[]),I=VOX.idx[b]||(VOX.idx[b]={}),n=P.push({d,r:buf.sampleRate})-1;for(const t in j[k])if(!I[t]||b!==k)I[t]=[j[k][t][0],j[k][t][1],n];}).catch(()=>{}).then(one);};return Promise.all([one(),one(),one()]);}).then(()=>{VOX.st=Object.keys(VOX.buf).length?2:-1;}).catch(()=>{VOX.st=-1;});}
/* satu ayat = satu penimbal kecil; pulangkan [penimbal, [[mula, lama]..]] */
function voxClip(sp,L){const P=VOX.buf[sp],r=P[0].r,S=[];let n=0;for(const[o,d,q]of L){const p=P[q||0],a=Math.max(0,Math.floor(o*p.r)),b=Math.min(p.d.length,Math.ceil((o+d)*p.r));S.push([p.d,a,b,n]);n+=b-a+60;}const B=AC.createBuffer(1,Math.max(1,n),r),D=B.getChannelData(0);for(const[d,a,b,m]of S)for(let i=a;i<b;i++)D[m+i-a]=d[i]/32767;return[B,S.map(q=>[q[3]/r,(q[2]-q[1])/r])];}
const VALIAS=DE?{'Anton':'Pilot','Air-Sea Rescue':'Messerschmitt','Observer':'Karl','Bombardier':'Karl','Navigator':'Karl','Intercom':'Willi','Escort':'Messerschmitt'}:{'Fortress 1':'Pilot','Liberator 1':'Pilot','Air-Sea Rescue':'Mustang','Bombardier':'Frank','Navigator':'Ray','Intercom':'Dan'};
function voxKeys(I,t){
  if(I[t])return[t];
  if(CHK[t])return CHK[t].every(x=>I[x])?CHK[t]:null;
  const t2=t.split(/(?<=[.!?])\s+/).filter(x=>!/\d/.test(x)).join(' ');if(t2&&I[t2])return[t2];
  let m,k=null;const oc=n=>n+" o'clock";
  if(m=t.match(/^Bandit, (\d+) o’clock (\w+)!$/))k=['Bandit,',oc(m[1]),m[2]+'!'];
  else if(m=t.match(/^Fighter (\d+) o’clock (\w+), coming in!$/))k=['Fighter',oc(m[1]),m[2]+',','coming in!'];
  else if(m=t.match(/^Bogey at (\d+) (\w+)!$/))k=['Bogey at',m[1],m[2]+'!'];
  else if(m=t.match(/^(\d+) o’clock (\w+)! Watch it!$/))k=[oc(m[1]),m[2]+'!','Watch it!'];
  else if(m=t.match(/^Enemy fighter, (\d+) (\w+)!$/))k=['Enemy fighter,',m[1],m[2]+'!'];
  else if(m=t.match(/^Got one on the (\d+), (\w+), closing fast!$/))k=['Got one on the',m[1],m[2]+',','closing fast!'];
  else if(m=t.match(/^Heads up, (\d+) o’clock (\w+)!$/))k=['Heads up,',oc(m[1]),m[2]+'!'];
  if(k&&k.every(x=>I[x]))return k;
  return voxSeg(I,t)||(t2&&t2!==t?voxSeg(I,t2):null);
}
/* sambung serpihan: pecah ayat ikut perkataan kepada kunci klip yang ada (nama, nombor, serpihan template) */
function voxSeg(I,t){const w=t.split(/\s+/).filter(Boolean),n=w.length;if(!n||n>60)return null;
  const best=new Array(n+1).fill(null);best[0]=[];
  for(let i=0;i<n;i++){if(!best[i])continue;for(let j=Math.min(n,i+32);j>i;j--){const k=w.slice(i,j).join(' ');if(I[k]&&(!best[j]||best[j].length>best[i].length+1))best[j]=best[i].concat([k]);}}
  return best[n]&&best[n].length<=6?best[n]:null;}
function voxSay(sp,t){
  const I=VOX.idx&&VOX.idx[sp],B0=VOX.buf[sp];if(!I||!B0){(VOX.miss=VOX.miss||[]).push(sp+'|'+t);return false;}
  const ks=voxKeys(I,t);if(!ks){(VOX.miss=VOX.miss||[]).push(sp+'|'+t);return false;}VOX.hit=(VOX.hit||0)+1;
  const now=AC.currentTime;if(now<VOX.busy-6)return true;
  const tense=P.hp<60||CREW.some(g=>g.gugup>1),rate=tense?1.07:1;
  let at=Math.max(now+.08,VOX.busy+.05),tot=0;
  for(const k of ks)tot+=I[k][1]/rate+.02;
  if(!VOX.ws){const c=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;c[i]=Math.tanh(x*3.2)/Math.tanh(3.2);}VOX.ws=c;}
  const vg=AC.createGain();vg.gain.value=1.25;const vo=AC.createGain();vo.gain.value=.6;
  const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=480;
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=(state==='play'&&AL>3000)?2250:2700;   /* topeng oksigen: suara lebih tersekat */
  const sh=AC.createWaveShaper();sh.curve=VOX.ws;
  vg.connect(hp);hp.connect(lp);lp.connect(sh);sh.connect(vo);vo.connect(MXB.v);
  // dropout / fading seperti sinyal lemah
  const T0=at,T1=at+tot;const dly=Math.max(0,at-now);for(let t=T0+.15+Math.random()*.2;t<T1;t+=.18+Math.random()*.5){vg.gain.setValueAtTime(1.25,t);vg.gain.linearRampToValueAtTime(.55+Math.random()*.25,t+.02);vg.gain.linearRampToValueAtTime(1.25,t+.05+Math.random()*.06);}
  const[B,SG0]=voxClip(sp,ks.map(k=>I[k]));for(const[o,d]of SG0){const src=AC.createBufferSource();src.buffer=B;src.playbackRate.value=rate;src.connect(vg);src.start(at,o,d);at+=d/rate+.02;}
  fcTalk(sp,T0,T1,B,SG0,rate);
  VOX.busy=at+.3;
  // statik: hiss berterusan + retak
  if(noiseBuf){const ns=AC.createBufferSource();ns.buffer=noiseBuf;ns.loop=true;const nb=AC.createBiquadFilter();nb.type='bandpass';nb.frequency.value=2000;nb.Q.value=.6;const ng=AC.createGain();ng.gain.value=.085;
    ns.connect(nb);nb.connect(ng);ng.connect(MXB.v);ns.start(T0-.06);ns.stop(T1+.12);
    for(let t=T0;t<T1;t+=.03+Math.random()*.09){ng.gain.setValueAtTime(.05+Math.random()*.09+(Math.random()<.12?.22:0),t);}
    ng.gain.setValueAtTime(.2,T0-.06);ng.gain.setValueAtTime(.2,T1);ng.gain.linearRampToValueAtTime(0,T1+.1);}
  setTimeout(sndSquelch,dly*1000);setTimeout(sndSquelch,(dly+tot)*1000+120);
  return true;
}
function voiceLine(msg){
  if(muted||!SET.voice)return;
  const m=msg.match(/^([^:]{1,24}):\s*(.+)$/);if(!m)return;
  if(VOX.st===-1||!AC)return DE?undefined:voiceLineTTS(msg);
  if(VOX.st!==2)return;
  let sp=m[1].replace(/^(Sgt|Cpl|Pvt|Lt|Uffz|Fw|Ofw|Gefr|Oblt|Hptm)\.\s*/,'').trim();sp=VALIAS[sp]||sp.split(' ')[0];
  if(!(VOX.idx&&VOX.idx[sp])){const gi=CREW.findIndex(x=>x.name===sp);if(gi>=0)sp=(DE?['Willi','Otto','Hans','Heinz','Willi','Karl','Karl','Willi']:['Hank','Jack','Zeke','Eddie','Walt','Frank','Ray','Dan'])[gi];}
  voxSay(sp,m[2]);
}
const _said=new Map();
const pick=a=>{const n=a.length;if(n<3||typeof a[0]!=='string'||a[0].length<14)return a[(Math.random()*n)|0];
  const now=performance.now(),c=(typeof vmFresh==='function'?vmFresh(a):a).filter(x=>now-(_said.get(x)||-1e9)>420000);
  const L=c.length?c:a.slice().sort((x,y)=>(_said.get(x)||-1e9)-(_said.get(y)||-1e9)).slice(0,Math.max(2,n>>2));
  const r=L[(Math.random()*L.length)|0];_said.set(r,now);if(typeof vmMark==='function')vmMark(r);return r;};
/*VOC*/const VOC={"op": ["Bandit,", "Fighter,", "Bogey,", "Contact,", "Enemy fighter,", "Heads up,", "Messerschmitt,", "Jerry,", "Hostile,", "Trouble,", "Unfriendly,", "One-oh-nine,"], "fm": {"single": ["lone fighter,", "single bandit,", "just one,", "one on his own,"], "abreast": ["line abreast,", "two abreast,", "three abreast,", "four abreast,"], "string": ["in a string,", "line astern,", "one behind the other,"], "pincer": ["from both sides,", "pincer move,", "splitting left and right,"], "dive": ["diving out of the sun,", "diving from above,", "dropping on us,"], "low": ["climbing from below,", "coming up under us,", "low and rising,"]}, "tl": ["coming in!", "closing fast!", "watch it!", "stay sharp!", "here they come!", "get ready!", "he is turning in!", "eyes open!", "lining up on us!", "about to open fire!", "approaching fast!", "do not let him through!"]};/*ENDVOC*/
const CHK={};
let GCALL={},gidN=0;
function composeCall(hr,hE,f){
  const tac=f.tac||'single',ch=[pick(VOC.op)];let fm=null;
  if(tac==='abreast'){const nm=['','','two abreast,','three abreast,','four abreast,'][Math.min(f.gk||1,4)];fm=nm&&Math.random()<.7?nm:pick(VOC.fm.abreast);}
  else if(tac!=='single')fm=pick(VOC.fm[tac]);else if(Math.random()<.35)fm=pick(VOC.fm.single);
  if(fm)ch.push(fm);ch.push(hr+" o'clock");const tl=Math.random()<.75?pick(VOC.tl):null;ch.push(hE+(tl?',':'!'));if(tl)ch.push(tl);
  const txt=ch.join(' ');CHK[txt]=ch;return txt;
}
function pickTac(type,k){const r=Math.random();
  if(k===1)return r<.5?'single':(r<.75?'dive':'low');
  if(type==='head')return r<.45?'abreast':(r<.75?'string':'pincer');
  if(type==='side')return r<.45?'pincer':(r<.7?'string':'dive');
  return r<.35?'string':(r<.6?'abreast':(r<.85?'dive':'low'));}
/* era P-47: nama escort dalam paparan ikut pesawat sebenar */
const escP38=()=>LBR&&lbLit();
function escW(s){s=String(s);if(LBR)return s.replace(/\bMustangs\b/g,'Lightnings').replace(/\bMustang\b/g,'Lightning');if(typeof escP47!=='function'||!escP47())return s;return s.replace(/\bMustangs\b/g,'Thunderbolts').replace(/\bMustang\b/g,'Thunderbolt');}
/* subtitle sahaja (suara guna teks asal): huruf kecil selepas pembuka berkoma, cth "By my figures, look at that sky." */
const SUBPROP=/^(I|I’[a-z]+|I'[a-z]+|Berlin|Biggin|Bremen|Cologne|Dover|Emden|England|Filton|Gelsenkirchen|Hamburg|Hawkinge|Hornchurch|Kenley|Kiel|Leuna|London|Lorient|Manston|Normandy|North|Portland|Regensburg|Saint-Nazaire|Schweinfurt|Thames|Willi|Karl|Woolston|Wilhelmshaven|Control|Pilot|Navigator|Fortress|Mustang|Spitfire|Hurricane|Germany|American|British|English|God|Lord|Heinz)$/;
function subFix(t){if(DE)return t;return t.replace(/\b(By my figures|Just so you know|So I was thinking|According to my map|Down here in the bathtub|For the record|If you ask me|In Spain we used to say|Get this|Hey, fellas|Gentlemen|Listen up|Alright, boys),\s+([A-Z][A-Za-z’']*)/g,(m,a,w)=>SUBPROP.test(w)?m:a+', '+w[0].toLowerCase()+w.slice(1));}
function radio(msg){
  if(TRN.on&&!TRN.say&&!WD.on)return;
  if(state==='play'&&Math.abs(NV.off)*KMU>12&&/(You are|exactly|:) on course/i.test(msg))return;   /* jangan kata di laluan bila sebenarnya tersasar */
  if(state==='menu'||SQ.mute||(NY.mute>0&&state==='play')||lpMute(String(msg)))return;
  if(!plnTrue(String(msg)))return;
  if(typeof paused!=='undefined'&&paused){if(pQ.length<3)pQ.push(msg);return;}
  {const k=String(msg),now=performance.now();if(!radio._m)radio._m=new Map();const lt=radio._m.get(k);if(lt&&now-lt<150000&&k.length>14&&!/xygen|, okay\.|, check\.|Call in|check in/i.test(k))return;radio._m.set(k,now);}
  if(!plnSaid(String(msg)))return;
  if((JV||TDW)&&!(JV?jvTx:tdTx)(String(msg)))return;
  if(NET.role==='host'&&!/^You:/.test(msg)){NET.rdq.push([++NET.rdSeq,String(msg).slice(0,120)]);if(NET.rdq.length>5)NET.rdq.shift();}
  msg=deTx(msg);const d=document.createElement('div');{const t=escW(subFix(msg)),q=t.match(/^([^:]{2,22}): (.*)$/);if(q){const b=document.createElement('b');b.textContent=q[1];d.append(b,q[2]);}else d.textContent=t;}radioEl.appendChild(d);
  while(radioEl.children.length>3)radioEl.removeChild(radioEl.firstChild);
  setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),700);},5200);sndRadio();voiceLine(msg);
}
let coT=0;
function show(msg){if(state==='menu'||TRN.on&&!/^YOUR BOMBS|^Bombs away|OVERHEAT/.test(msg))return;msg=deTx(msg);const c=$('callout');c.textContent=escW(msg);c.classList.add('on');clearTimeout(coT);coT=setTimeout(()=>c.classList.remove('on'),2300);}

