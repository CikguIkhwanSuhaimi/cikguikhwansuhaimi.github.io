import json,sys;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de';TB=open('/tmp/tembus.js').read();b=SET[:1]
W=([-.25,.55,.7],[.05,-.45,2.3]) if de else ([.15,.6,3.7],[.15,-.5,1.6])
W2=([.2,.6,3.6],[0,-.5,1.3]) if not de else ([-.25,.5,.9],[0,-.5,2.1])
b.append(['s',TB+";"+PIL.replace('===8','===7' if not de else '===5')+"window.adv=window.adv||(n=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++)update(1/30);renderer.render=r;});DK.kr=.1;tkT=.3;window.__n=1;if(DK.K&&DK.K.ph==="home"&&!(DK.T[2]&&DK.T[2].g==="kad")){for(const k of[2,3]){dkEnd(k);rutNext(krAct(k));}}return tkT+' '+DK.K.ph"])
for i,n in enumerate([1,60,90,150,100,60,45,45,60]):
  w=W2 if i in(3,) else W
  b.append([f't{i}',f"for(let i=0;i<{n};i++)adv(1);"+cam(*w,88)+"window.__n=1;return state+' '+tkPh+' '+tkT.toFixed(1)+' K '+DK.K.ph+' '+[1,2,3].map(k=>krAct(k).cur&&krAct(k).cur[1]+' '+krAct(k).s.toFixed(2)).join(' | ')+TMB()"])
json.dump(b,open('/tmp/pk.json','w'))
