import json,sys;sys.path.insert(0,'/tmp');from cv import *
b=SET[:]
b.append(['s',"window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;KB.sg=99;TH.near=0;if(window.RS0===undefined)window.RS0=rs;rs=RS0;};window.RUNS=n=>{const q=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++){LW();DK.T[1]=null;const R=hdBrain(1);if(!R.cur||R.cur[0]!=='gon')rutTask(krGt(1),R);update(1/30);}renderer.render=q;};window.I=()=>'on'+GJ.on+' ph'+GJ.ph+' t'+GJ.t.toFixed(1)+' cu'+PJ.cu.toFixed(2)+' k'+(BB.gj?BB.gj.k:0)+' '+$('ruttask').textContent;window.__n=1;rutStart(RUTA.findIndex(a=>a.k===1));for(let i=0;i<14&&PJ.cu<1;i++)RUNS(30);return I()"])
b.append(['o0',"window.__n=1;const r=gjStart();RUNS(45);return r+I()"])
for i,n in enumerate([60,60,30,15,15,15,45,60]):b.append(['o%d'%(i+1),f"window.__n=1;RUNS({n});return I()"])
b.append(['h0',"window.__n=1;RUNS(500);if(GJ.on)gjEnd(1);gjStart();for(let i=0;i<20&&!(BB.gj&&bbAt(BB.gj));i++)RUNS(15);rutStart(RUTA.findIndex(a=>a.k===(BB.gj?BB.gj.k:2)));RUNS(5);return I()"])
for i,n in enumerate([30,22,20,60,140,45]):b.append(['h%d'%(i+1),f"window.__n=1;RUNS({n});return I()"])
json.dump(b,open('/tmp/pg.json','w'))
