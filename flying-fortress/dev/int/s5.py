import json,sys;sys.path.insert(0,'/tmp');from cv import *
from fl import FL
f=sys.argv[1];TB=open('/tmp/tembus.js').read();b=SET[:]
b.append(['s',TB+";"+PIL+"window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;};window.JP=(k,L)=>{const R=krAct(k),v=new THREE.Vector3();return L.map(i=>{R.B[i].getWorldPosition(v);R.W.worldToLocal(v);return i+':'+v.toArray().map(x=>x.toFixed(2))}).join(' ')};window.__n=1;return 's'"])
if f=='us':
  b.append(['fl',FL('[-.51,-.40,-.29,.29,.40,.51]',-7.75,-6.9,.08,-.7,.3)])
  C=cam([-.05,.35,-7.75],[-.42,-.1,-7.3],88)
  b.append(['p8',C+"window.TK=[8,9];for(let i=0;i<60;i++){LW();krStep(1/30);}window.__n=1;return JP(8,[0,7,8,9,10,11,12])+' ry'+krAct(8).G.rotation.y.toFixed(2)+' '+krAct(8).st.po+' || '+JP(9,[0,8,10,11,12])+TMB()"])
  b.append(['p8b',cam([-.75,.15,-7.0],[-.35,-.15,-7.45],85)+"window.__n=1;return TMB()"])
else:
  b.append(['w0',"window.TK=[0];window.WIL=(y,p)=>{const R=krAct(0);for(let i=0;i<50;i++){LW();const B=hdBrain(0);DK.T[0]=null;(WS.k[0]=WS.k[0]||{}).on=true;WS.k[0].t=99;CREW[0].aimT=9;CREW[0].aimV=new THREE.Vector3(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p));aimGuns(P.m,CREW,1/30);krStep(1/30);B.rx&&0;}const u=P.m.userData.gunPiv[0].userData;return 'yw'+u.yw.toFixed(2)+' pt'+u.pt.toFixed(2)+' eye'+R.eye.toArray().map(v=>v.toFixed(2))+' dk'+R.rx.dk.toFixed(2)+' w'+R.w.toFixed(2)+TMB()};return 1"])
  for y in(-.66,-.4,-.2,0,.2,.4,.66):
    for p in(-.1,.2,.5):b.append([f'y{y}p{p}',f"window.__n=1;const o=WIL({y},{p});return o"])
  b.append(['dk',"window.__n=1;let o='';for(const d of[.3,.6,1]){for(let i=0;i<40;i++){krAct(0).rx.dT=.2*d;LW();DK.T[0]=null;WS.k[0].on=true;WS.k[0].t=99;krStep(1/30);}o+=' dk'+krAct(0).rx.dk.toFixed(2)+TMB();}return o"])
json.dump(b,open('/tmp/s5.json','w'))
