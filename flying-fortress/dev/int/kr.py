import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
C=[["s",S],["a",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===5));rs=sT*.5;STPX(3,CLRX);utOpen();STPX(3,CLRX);return 1"]]
for i,(q,h) in enumerate([([-.24,-.22,-7.47],0),([-.16,-.21,-7.40],0),([-.30,-.25,-7.40],0),([-.16,-.18,-7.47],1),([-.22,-.24,-7.52],1)]):
  C.append(["v%d"%i,"renderer.render=()=>{};{const q=RWT.ts[2][0];q[0]=%s;%s}RWT.lv=0;STPX(3,CLRX);$('fade').style.opacity=0;renderer.render=_rr;const A=krAct(5);return JSON.stringify([RWT.ts[2][0],A.eye.toArray().map(v=>+v.toFixed(2)),A.tR.toArray().map(v=>+v.toFixed(2)),A.tL.toArray().map(v=>+v.toFixed(2))])"%(json.dumps(q),"q[2]='knob';q[3]=[-.215,-.30,-7.42];q[4]=0;" if h else "")])
json.dump(C,open('/tmp/kr.json','w'))
