import json
a=json.load(open('/tmp/ut.json'))[:1]
H="fighters.slice().forEach(removeFighter);"
a+=[["kokpit jauh","rs=sT+60;rstate='out';bombDropped=true;routeL=RB.rl=rs+400;RB.S={s:rs+44,w:14,p:.9,st:''};"+H+"UP(20);CDF.done=true;$('tlview').click();UP(40);window.__n=8;return RB.T.position.z+' g '+RB.g"],
["kokpit dekat","rs=RB.S.s-24;"+H+"UP(30);RB.need=false;window.__n=8;return RB.T.position.z+' g '+RB.g"],
["kilat depan","rbFar(1800);rbFar(2300);window.__n=2;return RB.fl"],
["kokpit dalam","rs=RB.S.s-3;"+H+"UP(100);window.__n=6;return RB.k"],
["top depan","$('sgun').click();UP(5);setTurret(0,false);userYaw=0;UP(3);window.__n=6;return cur"],
["waist","rutStart(RUTA.findIndex(q=>q.k===2));UP(60);window.__n=6;"],
["waist kilat","rbHit();window.__n=1;"],
["belakang","rs=RB.S.s+24;"+H+"UP(40);$('extbtn').click();UP(5);window.__n=6;return RB.S&&RB.S.st+' '+RB.T.position.z"]]
json.dump(a,open('/tmp/ut2.json','w'))
