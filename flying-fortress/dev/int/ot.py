import json,sys;sys.path.insert(0,'/tmp');from cv import *
b=SET[:];C=cam([-.55,.30,1.45],[.02,-.65,.1],78)
b.append(['s',open('/tmp/tembus.js').read()+";"+PIL+"window.TK=[1];window.H={};window.G=(st,n)=>{for(let i=0;i<n;i++){fighters.length=0;queue.length=0;flakRate=0;climbV=0;DK.T[1]=null;TH.near=0;const R=hdBrain(1);R.gun=false;(WS.k[1]=WS.k[1]||{}).on=false;const T=window['T'+st]||(window['T'+st]=[st,'T'+st,[[[0,-1.4,3],99]],'']);if(R.cur!==T)rutTask(T,R);krStep(1/30);pjStep(1/30);if(PJ.cu>0&&PJ.cu<1&&i%3===0)for(const p of TMB().split(' | ')){const q=p.match(/>(\\S+) (\\d+)cm@(.*)$/);if(q&&+q[2]>4){const k=st+' '+q[1]+' u'+PJ.cu.toFixed(1);if(!H[k]||H[k][0]<+q[2])H[k]=[+q[2],q[3]];}}}};G('aft',400);return PJ.cu"])
for i in range(16):b.append([f't{i}',C+"G('gon',14);window.__n=1;return PJ.cu.toFixed(2)"])
b.append(['naik',C+"G('gon',200);G('aft',400);window.__n=1;return PJ.cu.toFixed(2)+JSON.stringify(H)"])
json.dump(b,open('/tmp/ot.json','w'))
