import json,sys;sys.path.insert(0,'/tmp');from cv import *
b=SET[:];b.append(['s',open('/tmp/tembus.js').read()+";"+PIL+"window.TK=[5];return 's'"])
C1=cam([-.45,.30,-6.0],[.2,-.2,-7.0],85);C2=cam([.75,.1,-6.4],[.17,-.2,-7.1],85)
for i,c in enumerate([C1,C2,C1]):b.append(['K%d'%i,c+"const R=hdBrain(5),T=['seat','Studying the ground',[[[.1,-.3,-10],99]],''];for(let i=0;i<150;i++){fighters.length=0;queue.length=0;flakRate=0;DK.T[5]=null;R.gun=false;if(R.cur!==window.__T)rutTask(window.__T=window.__T||T,R);krStep(1/30);}window.__n=1;return 's'+R.s.toFixed(2)+TMB()"])
json.dump(b,open('/tmp/kb.json','w'))
