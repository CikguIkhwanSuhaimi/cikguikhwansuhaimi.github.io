import json,sys;sys.path.insert(0,'/tmp');from cv import *
from fl import FL
b=SET[:];b.append(['fl',FL('[-.56,-.52,-.48,-.44,-.40]',1.5,2.0,.06,-.95,-.4)])
b.append(['s',open('/tmp/tembus.js').read()+";"+PIL+"window.TK=[2];window.Z=(y,p)=>{for(let i=0;i<45;i++){fighters.length=0;queue.length=0;flakRate=0;climbV=0;DK.T[2]=null;(WS.k[2]=WS.k[2]||{}).on=true;WS.k[2].t=99;CREW[2].aimT=9;CREW[2].aimV=new THREE.Vector3(-Math.cos(y)*Math.cos(p),Math.sin(p),Math.sin(y)*Math.cos(p));aimGuns(P.m,CREW,1/30);krStep(1/30);}};return JSON.stringify(DK.C[2].h)"])
for y in(-.6,-.3,0,.3,.6):
  for p in(-.4,0,.4):b.append([f'z{y}{p}',f"Z({y},{p});window.__n=1;return TMB()"])
b.append(['k',cam([.35,.1,1.3],[-.45,-.75,1.9],75)+"Z(.6,0);window.__n=1;return 1"])
json.dump(b,open('/tmp/tm.json','w'))
