import json,sys;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de';b=SET[:]
b.append(['s',"window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;KB.sg=99;RY.q=99;};window.pv=(k)=>rutStart(RUTA.findIndex(a=>a.k===k));window.go=n=>{const q=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++){LW();update(1/30);}renderer.render=q;};window.__n=1;go(DE?120:420);return hdBrain(4)?hdBrain(4).p.z:PJ.cu"])
def st(n,js):b.append([n,js+";window.__n=1;window.__cam=null;return "+("'cu'+PJ.cu.toFixed(2)" if de else "'W'+hdBrain(4).p.z.toFixed(2)+' R'+RY.sd+RY.to+' J'+hdBrain(1).s.toFixed(2)+' cur'+cur+(RUT.on?' rut'+RUT.k:'')+' hp'+(BB.hp?BB.hp.k:0)+' cr'+!!BB.cr")])
if de:
  st('gunV',"goTurret(1,true);go(40)");st('cr',"pv(1);go(30);rutTask(['aft','u',[[[.66,.10,.6],99]],''])")
  for i in range(8):st(f'o{i}',"RUT.cur[1]!=='u'&&rutTask(['aft','u',[[[.66,.10,.6],99]],'']);go(25)")
  for i in range(10):st(f'i{i}',"if(RUT.cur[1]!=='v')rutTask(['gon','v',[[[0,-1.6,3],99]],'']);go(25)")
else:
  st('tailV',"goTurret(4,true);go(40)");st('cheekL',"goTurret(6,true);go(40)");st('cheekR',"document.querySelector('#turrets button[data-i=\"6\"]').click();go(20)")
  st('aimoff',"hfDrop&&0;pv(6);go(30)");st('take',"RUT.tk||hfTake();go(110)");

  for i in range(0):st(f'w{i+1}',"if(RUT.cur[1]!=='u')rutTask(['gun','u',[[[0,.4,30],99]],'']);go(55)")

  for i in range(0):st(f'j{i+1}',"if(RUT.cur[1]!=='u')rutTask(['gun','u',[[[0,-3,-4],99]],'']);go(60)")
  st('d0',"pv(7);bbJam();go(160)");st('d1',"go(40)");st('d2',"go(40)")
json.dump(b,open('/tmp/pv.json','w'))
