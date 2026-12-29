import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
X="$('fade').style.opacity=0;renderer.render=_rr;"
O="""const v=[...document.querySelectorAll('button,.chip,#srbk')].filter(e=>e.offsetParent&&e.getClientRects().length&&getComputedStyle(e).opacity>.1&&getComputedStyle(e).visibility!='hidden').map(e=>[e.id||e.textContent.slice(0,12),e.getBoundingClientRect(),e]);const z=[];for(let i=0;i<v.length;i++){const a=v[i][1];if(a.right>innerWidth+1||a.bottom>innerHeight+1||a.left<-1||a.top<-1)z.push('OUT '+v[i][0]);for(let j=i+1;j<v.length;j++){const b=v[j][1];if(v[i][2].contains(v[j][2])||v[j][2].contains(v[i][2]))continue;if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3)z.push(v[i][0]+' x '+v[j][0])}}return JSON.stringify(z)"""
C=[["s",S],
["cockpit",B+"STPX(5,CLRX);$('tlview').click();STPX(2,CLRX);"+X+O],
["dan",  "renderer.render=()=>{};$('sgun').click();STPX(1,CLRX);rutStart(RUTA.findIndex(a=>a.k===RGK));STPX(3,CLRX);RG.j=null;rgNew('esc');if(!DE){RWT.pins=0;RWT.pd=1;}STPX(2,CLRX);"+X+O],
["set", "renderer.render=()=>{};rgOpen();STPX(5,CLRX);"+X+O],
["pin", "renderer.render=()=>{};rgOff();STPX(1,CLRX);utOpen();STPX(5,CLRX);"+X+"return UT.id+"+O[O.index("const v"):].replace("return JSON","return JSON") if False else "renderer.render=()=>{};rgOff();STPX(1,CLRX);utOpen();STPX(5,CLRX);"+X+O]]
json.dump(C,open('/tmp/ld.json','w'))
