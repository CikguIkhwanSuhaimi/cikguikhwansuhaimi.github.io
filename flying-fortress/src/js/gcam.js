/* ---------- filem tempur: jurukamera di atas kapal merakam (penimbal 3 s), klip disimpan bila kau dapat kill.
   Debrief: kad klip (sentuh untuk tonton). Penonton skrin penuh: main/jeda, langkah bingkai, laju, penggelangsar,
   SAVE VIDEO (webm/mp4 melalui MediaRecorder, jatuh balik ke helaian bingkai PNG) dan KEEP (arkib IndexedDB, menu RECORDS). ---------- */
const GC={W:220,H:0,ring:[],ri:0,acc:0,rec:null,clips:[]};
const GCMSG={pilot:'pilot hit',wing:'wing off',tail:'tail gone',struct:'destroyed',fire:'burning',bail:'he bailed out',explode:'exploded'};
function gcReset(){GC.clips.length=0;GC.rec=null;GC.ri=0;GC.ring.forEach(r=>r.ok=0);}
function gcTick(dt){
  if(state!=='play'||ext||ckOn||RUT.on||paused||(typeof photo!=='undefined'&&photo))return;
  GC.acc+=dt;if(GC.acc<.1)return;GC.acc=0;
  const src=renderer.domElement;if(!src.width)return;
  if(!GC.H){GC.H=Math.round(GC.W*src.height/src.width/2)*2;for(let i=0;i<30;i++){const c=document.createElement('canvas');c.width=GC.W;c.height=GC.H;GC.ring.push({c,g:c.getContext('2d'),ok:0});}}
  const r=GC.ring[GC.ri];GC.ri=(GC.ri+1)%GC.ring.length;
  try{r.g.drawImage(src,0,0,GC.W,GC.H);r.ok=1;}catch(e){return;}
  if(GC.rec){const c=document.createElement('canvas');c.width=GC.W;c.height=GC.H;c.getContext('2d').drawImage(r.c,0,0);GC.rec.f.push(c);if(--GC.rec.post<=0){GC.clips.push(GC.rec);GC.rec=null;}}
}
function gcKill(what){
  if(GC.rec||GC.clips.length>=4||!GC.H)return;
  const f=[];for(let k=0;k<GC.ring.length;k++){const r=GC.ring[(GC.ri+k)%GC.ring.length];if(!r.ok)continue;const c=document.createElement('canvas');c.width=GC.W;c.height=GC.H;c.getContext('2d').drawImage(r.c,0,0);f.push(c);}
  if(f.length<6)return;
  const tg=(typeof mis!=='undefined'&&mis&&TGT[mis.t])?TGT[mis.t].n:'';
  GC.rec={f,post:14,t:tlClock(),tn:TNE[cur]||'',what:String(what||''),tg,m:camp?(camp.m||0)+1:0,date:camp&&camp.date?fmtDate(camp.date):'',fac:DE?'Luftwaffe':'USAAF',gun:CREW[cur]?CREW[cur].full:''};
}
function gcCap(c){return `${c.t}${c.tn?' · '+c.tn:''}${c.what?' · '+(GCMSG[c.what]||c.what):''}`;}
/* satu bingkai filem dengan kesan (sproket, kelip, bintik, calar, nombor) */
function gcDraw(g,c,k,W,H,sc){
  const fw=W-20*sc,fh=H-16*sc;g.fillStyle='#0c0c0c';g.fillRect(0,0,W,H);
  for(let y=4*sc;y<H;y+=14*sc){g.fillStyle='#2a2a2a';g.fillRect(3*sc,y,5*sc,7*sc);g.fillRect(W-8*sc,y,5*sc,7*sc);}
  const jx=(Math.random()-.5)*1.4*sc,jy=(Math.random()-.5)*1.4*sc;
  g.save();g.filter='grayscale(1) sepia(.35) contrast(1.25) brightness(.95)';g.drawImage(c.f[k],10*sc+jx,8*sc+jy,fw,fh);g.restore();
  g.fillStyle=`rgba(255,255,255,${.03+Math.random()*.05})`;g.fillRect(10*sc,8*sc,fw,fh);
  for(let n=0;n<14;n++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.5)':'rgba(255,255,255,.35)';g.fillRect(10*sc+Math.random()*fw,8*sc+Math.random()*fh,sc,sc*(1+Math.random()*2));}
  if(Math.random()<.08){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(10*sc+Math.random()*fw,8*sc,sc,fh);}
  g.fillStyle='rgba(255,255,255,.8)';g.font=`${9*sc}px monospace`;g.fillText(String(k).padStart(3,'0'),14*sc,H-12*sc);
}
function gcHTML(){if(!GC.clips.length)return'';
  return `<div style="margin:10px 0 4px;text-align:left;font-size:11.5px;letter-spacing:.08em">COMBAT FILM · ${GC.clips.length} CLIP${GC.clips.length>1?'S':''} · tap to watch, save or keep</div>
  <div id="gcwrap" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${GC.clips.map((c,i)=>`<div class="gcc" data-gi="${i}" style="text-align:center;cursor:pointer;position:relative"><canvas data-gc="${i}" width="${GC.W+20}" height="${GC.H+16}" style="width:${Math.round((GC.W+20)*.55)}px;border-radius:3px;background:#111"></canvas>
  <div style="position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,.55);border:1px solid #e8c25a;color:#ffd27a;line-height:28px;font-size:13px">▶</div><div style="font-size:9.5px;opacity:.8;max-width:${Math.round((GC.W+20)*.55)}px">${gcCap(c)}</div></div>`).join('')}</div>`;}
function gcPlay(){
  document.querySelectorAll('canvas[data-gc]').forEach(cv=>{const c=GC.clips[+cv.dataset.gc];if(!c)return;const g=cv.getContext('2d');let k=0;
    const step=()=>{if(!cv.isConnected)return;gcDraw(g,c,k,cv.width,cv.height,1);k=(k+1)%c.f.length;setTimeout(step,100);};step();});
  document.querySelectorAll('.gcc').forEach(d=>d.addEventListener('click',()=>gcView(GC.clips[+d.dataset.gi],false)));
}
/* ---- penonton skrin penuh ---- */
function gcView(c,fromArc,arcId){if(!c)return;
  let v=$('gcv');if(v)v.remove();v=document.createElement('div');v.id='gcv';
  v.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;font-family:"Courier New",monospace;color:#e9dfc0;pointer-events:auto';
  const sc=2,W=(GC.W||c.f[0].width)+20,H=c.f[0].height+16;
  v.innerHTML=`<style>#gcv button{pointer-events:auto;margin:0;padding:9px 12px;border:1px solid #6d5a2a;background:rgba(40,32,12,.88);color:#ffd27a;font:bold 12px "Courier New",monospace;letter-spacing:1px;border-radius:3px}#gcv button.pri{background:#e8c25a;color:#1a1408;border-color:#e8c25a}#gcv button.ghost{background:transparent}#gcv button:disabled{opacity:.45}#gcv input[type=range]{accent-color:#e8c25a}</style><div style="font-size:11px;letter-spacing:.12em;opacity:.75;margin-bottom:4px">${c.fac==='Luftwaffe'?'BILDBERICHT · ':''}COMBAT FILM${c.m?' · MISSION '+c.m:''}${c.date?' · '+c.date:''}</div>
  <div style="font-size:12.5px;margin-bottom:8px;text-align:center">${gcCap(c)}${c.tg?'<br><small style="opacity:.7">'+c.tg+(c.gun?' · '+c.gun:'')+'</small>':''}</div>
  <canvas id="gcvc" width="${W*sc}" height="${H*sc}" style="max-width:94vw;max-height:58vh;border-radius:4px"></canvas>
  <input id="gcvs" type="range" min="0" max="${c.f.length-1}" value="0" style="width:min(94vw,420px);margin:10px 0 4px">
  <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
   <button id="gcvb" style="min-width:44px">◀</button><button id="gcvp" class="pri" style="min-width:64px">❚❚</button><button id="gcvf" style="min-width:44px">▶</button><button id="gcvr" style="min-width:52px">1×</button></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:8px">
   <button id="gcvsave" class="pri">SAVE VIDEO</button>${fromArc?`<button id="gcvdel">DELETE</button>`:`<button id="gcvkeep">KEEP IN ARCHIVE</button>`}<button id="gcvx" class="ghost">CLOSE</button></div>
  <p id="gcvn" style="font-size:11px;min-height:14px;margin:8px 0 0;color:#ffd27a;text-align:center"></p>`;
  document.body.appendChild(v);
  const cv=$('gcvc'),g=cv.getContext('2d'),sl=$('gcvs');let k=0,play=true,rate=1,tm=null;
  const draw=()=>{gcDraw(g,c,k,cv.width,cv.height,sc);sl.value=k;};
  const tick=()=>{if(!v.isConnected)return;if(play){k=(k+1)%c.f.length;draw();}tm=setTimeout(tick,100/rate);};
  draw();tick();
  $('gcvp').onclick=()=>{play=!play;$('gcvp').textContent=play?'❚❚':'▶ PLAY';};
  $('gcvb').onclick=()=>{play=false;$('gcvp').textContent='▶ PLAY';k=(k-1+c.f.length)%c.f.length;draw();};
  $('gcvf').onclick=()=>{play=false;$('gcvp').textContent='▶ PLAY';k=(k+1)%c.f.length;draw();};
  $('gcvr').onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;$('gcvr').textContent=rate===1?'1×':rate===.5?'½×':'¼×';};
  sl.oninput=()=>{play=false;$('gcvp').textContent='▶ PLAY';k=+sl.value;draw();};
  $('gcvx').onclick=()=>{clearTimeout(tm);v.remove();};
  $('gcvsave').onclick=()=>gcSaveVideo(c,$('gcvn'));
  if($('gcvkeep'))$('gcvkeep').onclick=()=>gcArcPut(c).then(()=>{$('gcvn').textContent='Kept. Find it under RECORDS · FILM ARCHIVE.';$('gcvkeep').disabled=true;}).catch(()=>{$('gcvn').textContent='Could not keep it (storage blocked or full).';});
  if($('gcvdel'))$('gcvdel').onclick=()=>gcArcDel(arcId).then(()=>{clearTimeout(tm);v.remove();if(typeof showFilmArc==='function')showFilmArc();});
}
/* ---- simpan ke peranti ---- */
async function gcSaveFile(blob,name,note){
  try{const dl=window.claude&&window.claude.use?await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),4000))]):null;
    if(dl){await dl.save({filename:name,data:blob});note.textContent='Saved: '+name;return;}}catch(e){if(e&&/declin|cancel|abort/i.test(String(e.message||e))){note.textContent='Save cancelled.';return;}}
  try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000);note.textContent='Saved: '+name;}
  catch(e){note.textContent='This viewer does not allow saving files.';}
}
function gcSaveVideo(c,note){
  const sc=3,W=((GC.W||c.f[0].width)+20)*sc,H=(c.f[0].height+16)*sc,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const base=`combat-film-${(c.fac||'').toLowerCase()}-m${c.m||0}-${(c.t||'').replace(/[^0-9]/g,'')}`;
  const mt=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
  if(!mt||!cv.captureStream){   /* tiada perakam video: simpan helaian bingkai */
    const cols=6,rows=Math.ceil(c.f.length/cols),s2=document.createElement('canvas'),fw=W/sc,fh=H/sc;s2.width=cols*fw;s2.height=rows*fh;const g2=s2.getContext('2d');
    for(let i=0;i<c.f.length;i++){const t=document.createElement('canvas');t.width=fw;t.height=fh;gcDraw(t.getContext('2d'),c,i,fw,fh,1);g2.drawImage(t,(i%cols)*fw,((i/cols)|0)*fh);}
    s2.toBlob(b=>gcSaveFile(b,base+'.png',note),'image/png');note.textContent='Video recording not supported here; saving a film strip image...';return;}
  note.textContent='Developing film...';
  const st=cv.captureStream(10),rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:1800000}),ch=[];
  rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data);};
  rec.onstop=()=>gcSaveFile(new Blob(ch,{type:mt.split(';')[0]}),base+(mt.includes('mp4')?'.mp4':'.webm'),note);
  rec.start();let k=0,loops=0;
  const step=()=>{gcDraw(g,c,k,W,H,sc);k++;if(k>=c.f.length){k=0;loops++;}if(loops>=2){setTimeout(()=>rec.stop(),150);return;}setTimeout(step,100);};step();
}
/* ---- arkib (IndexedDB) ---- */
function gcDB(){return new Promise((ok,no)=>{try{const r=indexedDB.open('kubuFilm1',1);r.onupgradeneeded=()=>r.result.createObjectStore('clips',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);}catch(e){no(e);}});}
function gcArcPut(c){return gcDB().then(db=>new Promise((ok,no)=>{const tx=db.transaction('clips','readwrite');
  tx.objectStore('clips').add({t:c.t,tn:c.tn,what:c.what,tg:c.tg,m:c.m,date:c.date,fac:c.fac,gun:c.gun,w:c.f[0].width,h:c.f[0].height,fr:c.f.map(f=>f.toDataURL('image/jpeg',.72)),at:Date.now()});
  tx.oncomplete=()=>ok();tx.onerror=()=>no(tx.error);}));}
function gcArcAll(){return gcDB().then(db=>new Promise((ok,no)=>{const q=db.transaction('clips').objectStore('clips').getAll();q.onsuccess=()=>ok(q.result||[]);q.onerror=()=>no(q.error);}));}
function gcArcDel(id){return gcDB().then(db=>new Promise(ok=>{const tx=db.transaction('clips','readwrite');tx.objectStore('clips').delete(id);tx.oncomplete=()=>ok();}));}
function gcFromArc(r){return new Promise(ok=>{const f=[];let n=0;r.fr.forEach((u,i)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=r.w;c.height=r.h;c.getContext('2d').drawImage(im,0,0);f[i]=c;if(++n===r.fr.length)ok(Object.assign({},r,{f}));};im.src=u;});});}
function showFilmArc(){
  $('card').innerHTML=`<div class="mtitle" style="font-size:24px">FILM ARCHIVE</div><p style="font-size:11.5px;margin:6px 0">Clips you kept from debriefs. Tap one to watch, save it as a video, or delete it.</p><div id="arcl" style="text-align:left;font-size:12px">Loading...</div><button id="bk" class="pri">BACK</button>`;
  $('bk').addEventListener('click',showRecords);
  gcArcAll().then(L=>{const el=$('arcl');if(!el)return;if(!L.length){el.textContent='No clips kept yet. Get a kill, then press KEEP IN ARCHIVE on the debrief film.';return;}
    el.innerHTML=L.slice().reverse().map(r=>`<div class="arc" data-id="${r.id}" style="display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #3a3420;cursor:pointer"><img src="${r.fr[Math.min(r.fr.length-1,24)]}" style="width:54px;filter:grayscale(1) sepia(.35);border-radius:2px"><div><b style="color:#ffc24a">${r.fac||''} · mission ${r.m||'?'}${r.date?' · '+r.date:''}</b><br>${gcCap(r)}<br><small style="opacity:.7">${r.tg||''}</small></div></div>`).join('');
    el.querySelectorAll('.arc').forEach(d=>d.addEventListener('click',()=>{const r=L.find(x=>x.id===+d.dataset.id);gcFromArc(r).then(c=>gcView(c,true,r.id));}));
  }).catch(()=>{const el=$('arcl');if(el)el.textContent='Archive unavailable in this viewer.';});
}
