import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
R="$('fade').style.opacity=0;renderer.render=_rr;"
C=[["s",S],["a",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===1));STPX(10,CLRX);"+R+"return [RUT.cur[1],RUT.s,BXL.e]"]]
for i in range(5):C.append(["b","renderer.render=()=>{};STPX(%d,CLRX);if(!RUT.on||RUT.k!==1)rutStart(RUTA.findIndex(a=>a.k===1));STPX(1,CLRX);"%(7+i*3)+R+"return [RUT.cur[1],RUT.s.toFixed(2),BXL.e]"])
json.dump(C,open('/tmp/id.json','w'))
