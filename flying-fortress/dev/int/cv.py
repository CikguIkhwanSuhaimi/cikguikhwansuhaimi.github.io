import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
R="renderer.render=_rr;"
G="renderer.render=()=>{};"
P0="document.querySelectorAll('.gp,button').length;"
C=[["s",S],
["kokpit",B+"STPX(6,CLRX);const b=[...document.querySelectorAll('button')].find(b=>/^COCKPIT$/.test(b.textContent.trim()));b.click();STPX(2,CLRX);"+R+"return b.id+' ckOn '+ckOn+' '+RUTA.map((a,i)=>i+a.n+a.k).join()"],
["pilot kru",G+"const i=RUTA.findIndex(a=>/pilot/i.test(a.n));rutStart(i);STPX(4,CLRX);"+R+"return i"],
["dan",G+"rutStart(RUTA.findIndex(a=>a.k===RGK));STPX(3,CLRX);RG.j||rgNew('warn');rgOpen();STPX(4,CLRX);"+R+"return RG.on"],
["dan2",G+"STPX(3,CLRX);"+R+"return RG.st"],
["ray",G+"rgOff();rutStart(RUTA.findIndex(a=>a.k===NVK));STPX(3,CLRX);NV.due=1;nvOpen();STPX(4,CLRX);"+R+"return NV.on"],
["ray2",G+"NV.st=3;STPX(3,CLRX);"+R+"return NV.st"]]
json.dump(C,open('/tmp/cv.json','w'))
