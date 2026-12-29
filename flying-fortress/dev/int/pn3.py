import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
G="renderer.render=()=>{};"
def sh(js,t=4): return G+js+"STPX(%s,CLRX);"%t+"$('fade').style.opacity=0;renderer.render=_rr;const c=RUT.ce;return JSON.stringify([RUT.on&&RUT.cur&&RUT.cur[1],c&&[c.x,c.y,c.z].map(v=>+v.toFixed(2)),+RUT.pit.toFixed(2),+RUT.yaw.toFixed(2)])"
C=[["s",S],
["n3",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===NVK));STPX(5,CLRX);NV.off=8/KMU;NV.due=1;nvOpen();STPX(3,CLRX);nvGo();STPX(1);nvGo();"+sh("",1)[len(G):]],
["n3b",sh("",3)],["n3c",sh("",3)],["n3d",sh("",6)],["n3e",sh("",12)],["bebas",sh("nvOff();",4)],["bebas2",sh("",5)]]
json.dump(C,open('/tmp/pn3.json','w'))
