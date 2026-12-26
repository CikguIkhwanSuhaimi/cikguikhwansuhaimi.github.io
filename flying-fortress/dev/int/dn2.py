import json,sys;sys.path.insert(0,'/tmp');from cv import *
from fl import FL
TB=open('/tmp/tembus.js').read();b=SET[:];de=sys.argv[1]=='de'
if de:
  b.append(['fl',FL('[.04,.17,.30]',-7.6,-6.3,.1,-1.0,0)])
  b.append(['s',TB+";"+PIL+"window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;};return 's'"])
  C=cam([-.45,.15,-6.2],[.2,-.4,-7.0],80)
  b.append(['K',C+"window.TK=[5];const R=krAct(5);for(let i=0;i<120;i++){LW();DK.T[5]=null;if(R.cur!==krGt(5))rutTask(krGt(5),R);R.gun=false;krStep(1/30);pjStep(1/30);}window.__n=1;const v=new THREE.Vector3(),q=i=>{R.B[i].getWorldPosition(v);R.W.worldToLocal(v);return i+':'+v.toArray().map(x=>x.toFixed(2))};return [0,7,8,9,10,11,12].map(q).join(' ')+TMB()"])
else:
  b.append(['ch',"""const g=INT.g,p=g.attributes.position,I=g.index.array,id=new Map(),U=[],fd=a=>{while(U[a]!==a)a=U[a]=U[U[a]];return a},g1=i=>{const k=[Math.round(p.getX(i)*1e3),Math.round(p.getY(i)*1e3),Math.round(p.getZ(i)*1e3)].join();if(!id.has(k)){id.set(k,U.length);U.push(U.length);}return id.get(k)},T=[];for(let t=0;t<I.length;t+=3){if(I[t]===I[t+1])continue;const a=[I[t],I[t+1],I[t+2]],q=a.map(g1);U[fd(q[0])]=fd(q[1]);U[fd(q[1])]=fd(q[2]);T.push([a,q[0]]);}const B={};for(const [a,q] of T){const r=fd(q),b=B[r]=B[r]||{n:0,l:[9,9,99],h:[-9,-9,-99]};b.n++;for(const i of a){const c=[p.getX(i),p.getY(i),p.getZ(i)*BZ];for(let j=0;j<3;j++){b.l[j]=Math.min(b.l[j],c[j]);b.h[j]=Math.max(b.h[j],c[j]);}}}const o=[];for(const r in B){const b=B[r];if(b.h[2]>-1.7&&b.l[2]<-.8&&b.l[1]<.2&&b.h[2]-b.l[2]<.8&&b.l[0]<.35&&b.h[0]>-.4)o.push(b.n+' '+b.l.map(x=>x.toFixed(2))+' .. '+b.h.map(x=>x.toFixed(2)));}return '\\n'+o.join('\\n')"""])
  b.append(['s',TB+";"+PIL+"window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;};return 's'"])
  C=cam([.55,.45,-.95],[-.15,-.45,-1.25],85)
  b.append(['d',"window.TK=[7];const R=krAct(7);for(let i=0;i<150;i++){LW();DK.T[7]=null;if(R.cur!==KRR[7])rutTask(KRR[7],R);R.gun=false;krStep(1/30);pjStep(1/30);}window.__n=1;return TMB()"])
  for t,tt in(('win','Watching the sky'),('aft','x')):
    for i in range(8):b.append([t+str(i),C+f"const R=krAct(7);for(let i=0;i<10;i++){{LW();DK.T[7]=null;if(R.cur[1]!=='T{t}')rutTask(['{t}','T{t}',[[[0,-.4,3],99]],''],R);R.gun=false;krStep(1/30);pjStep(1/30);}}window.__n=1;return 's'+R.s.toFixed(2)+' w'+R.w.toFixed(2)+' x'+R.p.x.toFixed(2)+' n'+PJ.dn+' f'+PJ.df.toFixed(2)+TMB()"])
    b.append(['bk',"const R=krAct(7);for(let i=0;i<220;i++){LW();DK.T[7]=null;if(R.cur!==KRR[7])rutTask(KRR[7],R);R.gun=false;krStep(1/30);pjStep(1/30);}window.__n=1;return 's'+R.s.toFixed(2)+' w'+R.w.toFixed(2)"])
json.dump(b,open('/tmp/dn2.json','w'))
