import json,sys;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de';TB=open('/tmp/tembus.js').read();b=SET[:]
b.append(['s',"window.LW=l=>{rstate='out';AL=l?2200:5500;climbV=0;fighters.length=0;queue.length=0;rs=sT+(routeL-sT)*.8;flakRate=0;SA.ft=99;};window.VW=(k,g,t,l)=>{if(RUT.k!==k){rutStart(RUTA.findIndex(a=>a.k===k));}LW(l);SA.fly=k===8?9:8;for(let i=0;i<30;i++){LW(l);adv(1);}DK.T[k]=null;const q=saPick(k,g);DK.T[k]=q;rutTask(q.T,RUT);for(let i=0;i<600;i++){LW(l);adv(1);if(RUT.cur===q.T&&RUT.lt>=t)break;}return RUT.cur[1]+' '+RUT.lt.toFixed(1);};return 's'"])
L=[(4,'foto',5,1),(4,'roti',5,1),(8,'regang',3,0),(8,'tunjuk',3,0),(8,'gosok',3,0),(9,'tunjuk',3,0),(9,'urut',4,0),(0,'oksi',4,0),(7,'kopi',4.5,1)]
for k,g,t,l in L:b.append([f'{k}{g}{t}',f"window.__n=1;return VW({k},'{g}',{t},{l})"])
json.dump(b,open('/tmp/pv.json','w'))
