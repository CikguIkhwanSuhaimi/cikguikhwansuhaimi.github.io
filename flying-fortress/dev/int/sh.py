import json,sys;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de';TB=open('/tmp/tembus.js').read();b=SET[:]
b.append(['s',TB+";"+PIL.replace('===8','===3')+"window.LW=()=>{rstate='out';AL=2200;climbV=0;fighters.length=0;queue.length=0;rs=sT+(routeL-sT)*.8;};window.ST=(i,t)=>{for(let j=0;j<60;j++){LW();adv(1);}if(SH)shEnd(false);const C=SAX[i];SA.fly=C.v===8?9:8;SA.ft=99;const r=shPair(C);let o=''+r,mx=0;for(let j=0;j<900;j++){LW();adv(1);if(SH&&SH.age>=0&&SH.t>=t)break;}window.TK=[C.k,C.v];const a=krAct(C.k),q=krAct(C.v);return SH?o+' t'+SH.t.toFixed(1)+' far '+[a,q].map(z=>(z.far||[]).map(v=>v.toFixed(2)).join(',')).join(' | ')+' act '+a.cur[1]+' / '+q.cur[1]+TMB():o+' tiada';};return 's'"])
C=[(0,([.35,1.1,-6.35],[-.2,.45,-7.0])),] if de else [(0,([.25,.95,-7.5],[-.15,.55,-6.95])),(1,([-.25,.95,-7.5],[.15,.55,-6.95])),(2,([-.45,.35,-9.5],[-.05,-.1,-8.95]))]
if de:C=[(0,([.45,.9,-6.7],[-.1,.35,-5.95]))]
for i,(p,l) in C:
  for t in(2.2,4.2,8):b.append([f'k{i}_{t}',cam(p,l,80)+f"window.__n=1;return ST({i},{t})"])
b.append(['fb',"window.TK=[5];if(SH)shEnd(false);const J=krAct(5);DK.T[5]=null;for(let i=0;i<200;i++){LW();if(i%5===0)rutTask(J.a.T.find(t=>t[0]==='map')||SH,J);adv(1);}return J.cur[1]+J.s.toFixed(2)+' by'+J.by.toFixed(2)+TMB()"])
if de:
  W=([-.25,.45,.7],[.1,-.35,2.1])
  b.append(['o0',"window.TK=[1];window.J=krAct(1);const q=saPick(1,'riba');DK.T[1]=q;rutTask(q.T,J);return J.s.toFixed(2)+' '+J.to.toFixed(2)"])
  for i in range(9):b.append([f'o{i+1}',"for(let i=0;i<14;i++){LW();adv(1);}"+cam(*W,85)+"window.__n=1;return J.cur[1]+' '+J.s.toFixed(2)+TMB()"])
json.dump(b,open('/tmp/shx.json','w'))
