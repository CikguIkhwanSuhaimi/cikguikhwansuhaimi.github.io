import json,sys;sys.path.insert(0,'/tmp');from cv import *
b=json.load(open('/tmp/jln.json'))[:3]
b.append(['duduk',"const R=krAct(7),L=rutCv(R.a);window.TK=[7];R.s=R.to=L.d[4];for(let i=0;i<90;i++){LW();DK.T[7]=null;rutTask(['desk','x',[[[-.75,.05,-1.30],99]],''],R);adv(1);}return L.d.map(x=>x.toFixed(2))+TMB()"])
C=cam([.35,.72,-2.0+.15],[-.15,-.1,-1.0],85)
for i in range(7):b.append([f'd{i}',C+f"const R=krAct(7);for(let i=0;i<{14 if i else 44};i++){{LW();DK.T[7]=null;if(!i)0;if(R.cur[1]!=='y')rutTask(['aft','y',[[[0,.3,3],99]],''],R);adv(1);}}window.__n=1;return R.s.toFixed(2)+' '+R.p.toArray().map(v=>v.toFixed(2))+TMB()"])
C=cam([-.45,.72,.75],[.15,-.25,-.6],85)
for i in range(4):b.append([f'e{i}',C+f"const R=krAct(7);for(let i=0;i<9;i++){{LW();DK.T[7]=null;adv(1);}}window.__n=1;return R.s.toFixed(2)+' '+R.p.toArray().map(v=>v.toFixed(2))+TMB()"])
json.dump(b,open('/tmp/dn.json','w'))
