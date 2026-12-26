import json,sys;sys.path.insert(0,'/tmp');from cv import *
f=sys.argv[1];b=SET[:]
W={'us':[(0,['ck','aux','tur','bay']),(5,['seat','sight','map'])],'de':[(5,['sight','seat','up'])]}[f]
b.append(['s',open('/tmp/tembus.js').read()+";"+PIL+"""window.H={};window.LN=(k,a,z,gun)=>{const AA=RUTA.find(a=>a.k===k),T=n=>window['T'+k+n]||(window['T'+k+n]=(q=>[n,'T'+n,q?q[2].map(z=>[z[0],99,...z.slice(2)]).slice(0,1):[[[0,.2,n==='tur'?20:-20],99]],''])(AA.T.find(q=>q[0]===n)));const go=(st,n,rec)=>{for(let i=0;i<n;i++){fighters.length=0;queue.length=0;flakRate=0;climbV=0;DK.T[k]=null;TH.near=rec&&gun?1:0;TH.kn&&0;const R=hdBrain(k);R.gun=false;(WS.k[k]=WS.k[k]||{}).on=false;const t=T(st);if(R.cur!==t)rutTask(t,R);krStep(1/30);pjStep(1/30);if(rec&&i%2===0){TK=[k];for(const p of TMB().split(' | ')){const q=p.match(/(\\S+)>(\\S+) (\\d+)cm@(.*)$/);if(q&&+q[3]>5){const y=k+' '+a+'>'+z+(gun?'!':'')+' '+q[2];if(!H[y]||H[y][0]<+q[3])H[y]=[+q[3],q[4].trim(),'p'+R.p.x.toFixed(2)+','+R.p.z.toFixed(2)+' w'+krAct(k).w.toFixed(1)];}}}}};go(a,220,0);go(z,130,1);};window.TK=[];return JSON.stringify([PJ.fn,PJ.dn])+Object.keys(RUTA.find(a=>a.k===%d).s).join()""".replace("===%d)","===%d)"%W[0][0])])
for k,S in W:
  for a in S:
    for z in S:
      if a!=z:b.append([f'{k}{a}>{z}',f"H={{}};LN({k},'{a}','{z}');window.__n=1;return '\\n'+Object.entries(H).sort((a,b)=>b[1][0]-a[1][0]).slice(0,5).map(([k,v])=>'   '+v[0]+'cm '+k+' @'+v[1]+' '+v[2]).join('\\n')"])
json.dump(b,open('/tmp/ln.json','w'))
