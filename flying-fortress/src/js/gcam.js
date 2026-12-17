/* ---------- filem tempur: jurukamera Signal Corps di atas kapal merakam (penimbal 3 s), klip disimpan bila kau dapat kill; ditayang di debrief ---------- */
const GC={W:132,H:0,ring:[],ri:0,acc:0,rec:null,clips:[]};
function gcReset(){GC.clips.length=0;GC.rec=null;GC.ri=0;GC.ring.forEach(r=>r.ok=0);}
function gcTick(dt){
  if(state!=='play'||ext||ckOn||paused||(typeof photo!=='undefined'&&photo))return;
  GC.acc+=dt;if(GC.acc<.1)return;GC.acc=0;
  const src=renderer.domElement;if(!src.width)return;
  if(!GC.H){GC.H=Math.round(GC.W*src.height/src.width);for(let i=0;i<30;i++){const c=document.createElement('canvas');c.width=GC.W;c.height=GC.H;GC.ring.push({c,g:c.getContext('2d'),ok:0});}}
  const r=GC.ring[GC.ri];GC.ri=(GC.ri+1)%GC.ring.length;
  try{r.g.drawImage(src,0,0,GC.W,GC.H);r.ok=1;r.tn=TNE[cur]||'';}catch(e){return;}
  if(GC.rec){const c=document.createElement('canvas');c.width=GC.W;c.height=GC.H;c.getContext('2d').drawImage(r.c,0,0);GC.rec.f.push(c);if(--GC.rec.post<=0){GC.clips.push(GC.rec);GC.rec=null;}}
}
function gcKill(what){
  if(GC.rec||GC.clips.length>=3||!GC.H)return;
  const f=[];for(let k=0;k<GC.ring.length;k++){const r=GC.ring[(GC.ri+k)%GC.ring.length];if(!r.ok)continue;const c=document.createElement('canvas');c.width=GC.W;c.height=GC.H;c.getContext('2d').drawImage(r.c,0,0);f.push(c);}
  if(f.length<6)return;GC.rec={f,post:12,t:tlClock(),tn:TNE[cur]||'',what};
}
function gcHTML(){if(!GC.clips.length)return'';
  return `<div style="margin:10px 0 4px;text-align:left;font-size:11.5px;letter-spacing:.08em">COMBAT FILM · SIGNAL CORPS CAMERAMAN</div>
  <div id="gcwrap" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${GC.clips.map((c,i)=>`<div style="text-align:center"><canvas data-gc="${i}" width="${GC.W+20}" height="${GC.H+16}" style="width:${Math.round((GC.W+20)*1.05)}px;filter:grayscale(1) sepia(.35) contrast(1.25) brightness(.95);border-radius:3px;background:#111"></canvas><div style="font-size:10px;opacity:.75">${c.t} HRS · ${c.tn.toUpperCase()}</div></div>`).join('')}</div>`;}
function gcPlay(){
  document.querySelectorAll('canvas[data-gc]').forEach(cv=>{const c=GC.clips[+cv.dataset.gc];if(!c)return;const g=cv.getContext('2d');let k=0,hold=0;
    const step=()=>{if(!cv.isConnected)return;const W=cv.width,H=cv.height;g.fillStyle='#0c0c0c';g.fillRect(0,0,W,H);
      for(let y=4;y<H;y+=14){g.fillStyle='#2a2a2a';g.fillRect(3,y,5,7);g.fillRect(W-8,y,5,7);}   /* lubang sproket */
      const jx=(Math.random()-.5)*1.4,jy=(Math.random()-.5)*1.4;g.drawImage(c.f[k],10+jx,8+jy);
      g.fillStyle=`rgba(255,255,255,${.03+Math.random()*.05})`;g.fillRect(10,8,GC.W,GC.H);   /* kelip filem */
      for(let n=0;n<14;n++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.5)':'rgba(255,255,255,.35)';g.fillRect(10+Math.random()*GC.W,8+Math.random()*GC.H,1,1+Math.random()*2);}
      if(Math.random()<.08){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(10+Math.random()*GC.W,8,1,GC.H);}   /* calar */
      g.fillStyle='rgba(255,255,255,.8)';g.font='9px monospace';g.fillText(String(k).padStart(3,'0'),14,H-12);
      if(k>=c.f.length-1){if(++hold>8){k=0;hold=0;}}else k++;setTimeout(step,100);};
    step();});
}
