import json
L=json.load(open('/tmp/jl.json'));init=L[0]
fly="camp.date=Date.UTC(1942,0,28);camp.offers=null;applyTheatre('mal');genOffers();const i=TGT.findIndex(t=>t.n.startsWith('Kuala'));launch({t:i,wx:'clear',wd:mkWind(),fr:[],ty:'std',slot:'lead',pos:'second'},1,1);$('tfade').style.display='none';if(state==='takeoff')beginForm(true);rstate='in';afs=[];flakRate=0;CL();KB.sg=99;UP(200);window.pv=k=>rutStart(RUTA.findIndex(a=>a.k===k));window.go=n=>UP(n,()=>{fighters.length=0;queue.length=0;flakRate=0;});return state"
c=[init,["fly",fly]]
for i in range(8):c.append(["gun%d"%i,"if(RUT.on)rutEnd&&rutEnd();extOff();goTurret(%d,true);go(45);window.__n=1;return cur+' '+TN[%d]"%(i,i)])
for i in range(8):c.append(["pov%d"%i,"goTurret(%d,true);go(20);pv(%d);go(90);window.__n=1;return RUT.on+' '+RUT.k"%(i,i)])
json.dump(c,open('/tmp/iv.json','w'))
