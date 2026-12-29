import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
G="renderer.render=()=>{};"
def sh(js,t=4): return G+js+"STPX(%s,CLRX);"%t+"$('fade').style.opacity=0;renderer.render=_rr;const c=RUT.ce;return JSON.stringify([RUT.on&&RUT.cur&&RUT.cur[1],c&&[c.x,c.y,c.z].map(v=>+v.toFixed(2)),+RUT.pit.toFixed(2),+RUT.yaw.toFixed(2)])"
C=[["s",S],
["radio duduk",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===RGK));"+sh("",6)[len(G):]],
["tala",sh("rgNew('warn');rgOpen();")],
["tulis",sh("rgStage(2);",1.5)],
["kunci",sh("rgOff();rgNew('fix');rgOpen();rgStage(3);",2.5)],
["nav1",sh("rgOff();RG.j=null;rutStart(RUTA.findIndex(a=>a.k===NVK));STPX(5,CLRX);NV.off=8/KMU;NV.due=1;nvOpen();",5)],
["nav3",sh("nvMark();STPX(1,CLRX);nvMark();",5)],
["nav3b",sh("",9)]]
json.dump(C,open('/tmp/pn.json','w'))
