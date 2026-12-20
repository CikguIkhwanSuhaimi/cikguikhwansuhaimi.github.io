window.__ua=(tag)=>{const out=[];const vw=innerWidth,vh=innerHeight;
 const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return null;return r;};
 const roots=[...document.querySelectorAll('#card')].filter(e=>vis(e));
 for(const root of roots){const R=root.getBoundingClientRect(),cs=getComputedStyle(root),pl=parseFloat(cs.paddingLeft)||0,pr=parseFloat(cs.paddingRight)||0;
  if(root.scrollWidth>root.clientWidth+2)out.push('card scrolls horizontally '+root.scrollWidth+'>'+root.clientWidth);
  root.querySelectorAll('*').forEach(e=>{if(e.closest('svg')&&e.tagName!=='svg')return;const r=vis(e);if(!r)return;
   const t=(e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))?e.textContent.trim():'';
   if(r.right>Math.min(R.right,vw)+1.5||r.left<Math.max(R.left,0)-1.5)out.push('outside card: <'+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'> "'+(e.textContent||'').trim().slice(0,30)+'" x '+Math.round(r.left)+'..'+Math.round(r.right)+' card '+Math.round(R.left)+'..'+Math.round(R.right));
   if(t&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='visible')out.push('clipped text: "'+t.slice(0,30)+'"');
   if(t&&t.length<=22&&!e.querySelector('br')&&/^(TD|BUTTON|SPAN|B|SUMMARY|LABEL|SMALL)$/.test(e.tagName)){const lh=parseFloat(getComputedStyle(e).lineHeight)||parseFloat(getComputedStyle(e).fontSize)*1.25;const rr=document.createRange();rr.selectNodeContents(e);const lines=new Set([...rr.getClientRects()].map(q=>Math.round(q.top)));if(lines.size>1&&!/\n/.test(t))out.push('short text wraps: "'+t.replace(/\s+/g,' ').slice(0,26)+'" ('+lines.size+' lines)');}
  });
  const bs=[...root.querySelectorAll('button')].map(b=>[b,vis(b)]).filter(x=>x[1]);
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i][1],b=bs[j][1];const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left),oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(ox>2&&oy>2)out.push('buttons overlap: "'+bs[i][0].textContent.trim().slice(0,16)+'" / "'+bs[j][0].textContent.trim().slice(0,16)+'"');}
 }
 /* HUD: elemen kedudukan tetap bertindih */
 if(!roots.length||document.getElementById('screen').classList.contains('off')){const ids=['tl','hbtn','radar','dmg','gname','tname','cmp','bombinfo','callout','radio','heatw','fire','clr','o2btn','wipe','turrets','reload','rlbtn'];
  const H=ids.map(i=>document.getElementById(i)).filter(Boolean).map(e=>[e,vis(e)]).filter(x=>x[1]);
  for(let i=0;i<H.length;i++){const a=H[i][1];if(a.right>vw+1||a.left<-1||a.bottom>vh+1)out.push('HUD off-screen: #'+H[i][0].id);
   for(let j=i+1;j<H.length;j++){const b=H[j][1];const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left),oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(ox>3&&oy>3&&!H[i][0].contains(H[j][0])&&!H[j][0].contains(H[i][0]))out.push('HUD overlap: #'+H[i][0].id+' / #'+H[j][0].id);}}}
 return [...new Set(out)].map(x=>tag+': '+x);};
