import json
exec(open('/tmp/pil.py').read().split('c=[["x"')[0])
OV="const vis=e=>{if(!e||!e.offsetWidth)return 0;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity<.05||s.display==='none')return 0;return 1;};const Q=['cdbtn','rgbtn','nvbtn','ftg','callout','cdui','rgui','jobc','fire','radio','cmp','radar','dmg','lx','release'].map(i=>[i,$(i)]).filter(q=>vis(q[1])&&(q[0]!=='callout'||q[1].textContent)).map(([i,e])=>[i,e.getBoundingClientRect()]);const w=[];for(const[i,a]of Q){if(a.left<-1||a.right>innerWidth+1||a.top<-1||a.bottom>innerHeight+1)w.push('KELUAR '+i+' '+[a.left,a.top,a.right,a.bottom].map(Math.round));for(const[j,b]of Q)if(i<j){const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>2&&y>2)w.push(i+'x'+j+' '+Math.round(x)+','+Math.round(y));}}for(const id of['cdui','ftg','rgui']){const u=$(id);if(vis(u)){for(const e of u.querySelectorAll('*'))if(vis(e)&&(e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&getComputedStyle(e).display!=='inline'))w.push('TEKS '+id+' '+(e.id||e.tagName)+' '+e.scrollWidth+'>'+e.clientWidth);const p=u.getBoundingClientRect();for(const e of u.querySelectorAll('button,canvas,b,div'))if(vis(e)){const r=e.getBoundingClientRect();if(r.bottom>p.bottom+2||r.right>p.right+2)w.push('POTONG '+id+' '+(e.id||e.textContent.slice(0,12)));}}}return JSON.stringify(w);"
c=[["x",st+"return typeof removeFighter"],
["flak",go('RGK')+"RG.j=null;cdReset();cdMake();CDF.sC=rs+99;rstate='out';CDF.due=true;CDF.ai=99;"+L(4)+"$('callout').textContent='OWN FLAK · FIRE THE FLARES';$('callout').style.opacity=1;"+L(14)+OV],
["suar","window.__n=1;cdOpen();"+L(130)+OV],
["suar bar","window.__n=1;__fo(0,300,-1300);TH.k[RGK]&&(TH.k[RGK].kn=5);"+hold(8)+OV],
["sos",go('RGK')+"RG.j=null;const w=wingmen[2];ditchWingman(w);w.endk='ditch';if(!SOS.q)ssNew(w);"+L(200)+"rgOpen();"+L(30)+"return (RG.j&&RG.j.k)+(()=>{"+OV+"})()"],
["sos2","window.__n=1;rgStage(2);"+L(10)+OV],
["sos bar","window.__n=1;__fo(-300,60,1500);TH.k[RGK]&&(TH.k[RGK].kn=5);"+hold(8)+OV],
["ganti",go('RGK')+"RG.j=null;const c=CREW[NVK0];c.hurt=2;c.dead=true;"+L(30)+"NV.due=true;rstate='out';rutStart(RUTA.findIndex(a=>a.k===NVK));"+L(60)+"nvOpen();"+L(40)+"return NVN+' '+NV.on+' '+nvCan()+' '+nvView()+' '+rstate"]]
json.dump(c,open('/tmp/ui8.json','w'))
