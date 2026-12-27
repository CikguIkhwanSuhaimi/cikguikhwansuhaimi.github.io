import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
A="CU.in=.95;GX.vp.m.uniforms.d.value=.95;GX.vap.visible=true;window.__n='0';"
W=lambda w:"mis.dl=null;weather='%s';applyWeather('%s');"%(w,w)
c=[["x","startEndless();if(state==='takeoff')beginForm(true);"+L(100)+W('over')+"$('tfade').style.display='none';extOff();rutStart(RUTA.findIndex(a=>a.k===(DE?5:6)));"+L(260)],
["kru",A],["luar","rutEnd();ext=false;extI=0;$('extbtn').click();"+L(8)+A],["subuh",W('dawn')+L(3)+A],["cerah kru",W('clear')+"extOff();rutStart(RUTA.findIndex(a=>a.k===2));"+L(200)+A],["malam",W('night')+L(3)+A]]
json.dump(c,open('/tmp/vp1.json','w'))
