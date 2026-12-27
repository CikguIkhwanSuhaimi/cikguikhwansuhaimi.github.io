import json,re
src=open('/tmp/gp.py').read();m=re.search(r'window\.RL=\[\].*?(?=gpStep\(1/60\);PR\(13\))',src,re.S).group(0)
exec(open('/tmp/pil.py').read().split('c=[["x"')[0])
NF="{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){fighters.slice().forEach(f=>f.kind!=='escort'&&removeFighter(f));update(1/30);}renderer.render=r;}"
exec(re.search(r'U="const S0.*',open('/tmp/wd1.py').read()).group(0))
c=[["x",st+U+m+"gpStep(1/60);P.e.fill(100);P.e[0]=P.e[1]=0;JU.ft.fill(1);AL=2600;rutStart(RUTA.findIndex(a=>a.k===2));"+NF%120+"window.__n=1;window.__dbg=1;return typeof PR"],
["lighten A","window.__n=1;if(WT.j)wtDrop();WT.ai=99;gpStep(1/60);PR(0);"+NF%10+"gpStep(1/60);const a=WT.on;PR(13);gpStep(1/60);PR(0);"+NF%5+"gpMarks();return a+' '+(WT.j&&WT.j.id)+' foc '+(GP.foc&&GP.foc.dataset.i)"],
["lighten heave","window.__n=1;let n=0;while(WT.j&&WT.j.ph!=='swing'&&n++<700)"+NF%1+"n=0;while(WT.j&&!wtGood()&&n++<90)"+NF%1+"gpStep(1/60);gpMarks();PR(0);const a=WT.j&&WT.j.ok;"+NF%6+"return 'heave '+a"],
["B tutup","window.__n=1;"+NF%30+"gpStep(1/60);PR(1);return JSON.stringify(WT.out)+' '+WT.on"],
["brace","window.__n=1;CREW[3].hurt=2;CREW[3].dead=true;loseP('ditch');UP(20);while(WD.on&&WD.t<8.75)UP(1);gpStep(1/60);PR(0);gpMarks();const a=WD.br+'';UP(1);return a"],
["out","window.__n=1;while(WD.on&&WD.ph!=='out')UP(1);UP(3);const o=[];for(let z=0;z<9;z++){gpStep(1/60);const f=GP.foc&&GP.foc.dataset.w;SB(0,1);let n=0;while(WD.ph==='out'&&f&&wdT(f)&&wdT(f).p<1&&n++<400){gpStep(1/60);UP(1);}SB(0,0);gpStep(1/60);UP(1);o.push(f+':'+n);if(WD.ph!=='out')break;}gpMarks();return o.join(' ')+' '+WD.ph"],
["flare","window.__n=1;userPitch=0;while(WD.on&&WD.ph!=='sea')UP(1);WD.sos='exact';while(WD.bd>WD.d0*1.05||WD.cp0>0)UP(1);gpStep(1/60);PR(0);gpMarks();const a=WD.fl;UP(16);userYaw=Math.atan2(-WD.b.position.x,-WD.b.position.z)-WD.ey;return a+' bola '+CDF.fl.length"],
["flare atas","window.__n=1;UP(14);userPitch=.30;userYaw=Math.atan2(-WD.b.position.x,-WD.b.position.z)-WD.ey;return CDF.fl.map(f=>f.s.position.y.toFixed(0))+''"]]
json.dump(c,open('/tmp/gpw.json','w'))
