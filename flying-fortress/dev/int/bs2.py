import json,sys;sys.path.insert(0,'/tmp');from cv import *
b=SET[:];TB=open('/tmp/tembus.js').read();m=sys.argv[1]
SH=json.load(open('/tmp/bo.json'))[2][1];SH=SH[SH.index('window.SH2='):SH.index('window.TK=[1]')]
b.append(['s',TB+";"+PIL.replace('===8','===2' if m!='pov' else '===1')+SH+"window.TK=[1];window.J=bolJ();window.HM=0;window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;if(HM){rstate='out';AL=2200;rs=sT+(routeL-sT)*.8;}else{rstate='in';AL=5500;rs=5;}};DK.T[1]=null;J.s=J.to=rutCv(J.a).d[4];J.v=0;window.J2=()=>bolJ();window.J=krAct(1);return ACT.length"])
C=cam([.33,.66,1.15],[0,-.70,-.1],72) if m!='pov' else 'window.__cam=null;'
N=14
for i in range(N):b.append([f'i{i}',C+f"let o='';for(let i=0;i<{26 if i else 40};i++){{LW();adv(1);}}window.__n=1;const q=bolJ();return q.cur[0]+' s'+q.s.toFixed(2)+' u'+bolU(q).toFixed(2)+' h'+(q.hold?1:0)+' dr'+BO.dr.toFixed(2)+' pt'+(P.m.userData.gunPiv[1].userData.pt||0).toFixed(2)+(q.s<.01?SH2():'')"])
b.append(['pulang',"HM=1;DK.T[1]=null;return ''"])
for i in range(9):b.append([f'k{i}',C+f"for(let i=0;i<{26 if i else 30};i++){{LW();{'if(i===0){const q=saPick(1,`gula`);const R=bolJ();DK.T[1]=q;rutTask(q.T,R);}' if i==0 else ''}adv(1);}}window.__n=1;const q=bolJ();return q.cur[1]+' s'+q.s.toFixed(2)+' u'+bolU(q).toFixed(2)+' h'+(q.hold?1:0)+' dr'+BO.dr.toFixed(2)+' pt'+(P.m.userData.gunPiv[1].userData.pt||0).toFixed(2)"])
json.dump(b,open('/tmp/bs2.json','w'))
