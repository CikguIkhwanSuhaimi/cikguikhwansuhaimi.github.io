import json
exec(open('/tmp/pil.py').read().split('c=[["x"')[0])
NF="{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){fighters.slice().forEach(f=>f.kind!=='escort'&&removeFighter(f));update(1/30);}renderer.render=r;}"
Q="const q=%s;"
c=[["x",st+"P.e.fill(100);for(const i of(DE?[0,1]:[0,1]))P.e[i]=0;JU.ft.fill(1);AL=2800;rutStart(RUTA.findIndex(a=>a.k===2));"+NF%120+"window.__n=1;return [WT.need,P.sink,wtHome(),wtReach(),RUT.k,wtCan(),krAway(2)]+''"],
["butang","window.__n=1;"+NF%60+"return $('wtbtn').style.display"],["panel","window.__n=1;if(WT.j)wtDrop();wtOpen();WT.ai=99;"+NF%20+"return WT.on"],
["ambil","window.__n=1;wtStart('ammo',2,0);let n=0;while(WT.j&&WT.j.ph==='go'&&n++<700)"+NF%1+NF%22+"return [n,WT.j&&WT.j.ph,RUT.s,RUT.to]+''"],["ayun","window.__n=1;"+NF%45+"return WT.j.ph+' '+WT.j.g"],
["campak","window.__n=1;let n=0;while(WT.j&&WT.j.ph==='swing'&&!wtGood()&&n++<90)"+NF%1+";wtHeave();"+NF%9+"return n+' '+(WT.j?WT.j.ph+WT.j.u:'siap')"],["siap","window.__n=1;"+NF%30+"return JSON.stringify([WT.out,WT.l,P.sink])"],
["senapang","window.__n=1;wtStart('gun',2,0);"+"let n=0;while(WT.j&&WT.j.ph==='go'&&n++<700)"+NF%1+NF%60+"return WT.j&&WT.j.ph+n"],["senapang2","window.__n=1;let n=0;while(WT.j&&WT.j.ph==='swing'&&!wtGood()&&n++<90)"+NF%1+";wtHeave();"+NF%40+"return [WT.gn,STN[2].ammo,STN[3].ammo,krAway(3)]+''"],
["AI","window.__n=1;wtOff();rutStart(RUTA.findIndex(a=>a.k===(DE?5:7)));WT.ai=.1;"+NF%150+"return WT.j?JSON.stringify([WT.j.id,WT.j.k,WT.j.ph]):'tiada '+WT.ai+JSON.stringify(WT.out)"],
["AI habis","window.__n=1;"+NF%1500+"return JSON.stringify([WT.out,WT.l,AL,P.sink,DTS.w&&DTS.w.ss])+(stats.tl||[]).slice(-6).map(t=>t.join(' ')).join(';')"]]
json.dump(c,open('/tmp/wt1.json','w'))
