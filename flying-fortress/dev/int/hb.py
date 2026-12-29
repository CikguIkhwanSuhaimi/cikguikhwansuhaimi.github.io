import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
R="$('fade').style.opacity=0;renderer.render=_rr;"
J="return JSON.stringify([RUT.cur[1],RUT.gun,'R',krAct(RUT.k).tR.toArray().map(v=>+v.toFixed(2)),'L',krAct(RUT.k).tL.toArray().map(v=>+v.toFixed(2)),'eye',krAct(RUT.k).eye.toArray().map(v=>+v.toFixed(2)),RUT.cur[2][0]])"
def st(k): return "renderer.render=()=>{};utOff();rutStart(RUTA.findIndex(a=>a.k===%d));STPX(3,CLRX);RWT.lk.fill(0);RWT.gf[%d]=.9;STPX(.3,CLRX);utOpen();STPX(9,CLRX);utUi();RWT.tg=.7;UT.g={};STPX(1,CLRX);"%(k,k)
import sys
KS=[int(v) for v in sys.argv[1].split(',')]
C=[["s",S+""],["b",B+"STPX(6,CLRX);return 1"]]+[["k%d"%k,"if(GOFF.has(%d))return 'x';"%k+st(k)+R+J] for k in KS]
json.dump(C,open('/tmp/hb.json','w'))
