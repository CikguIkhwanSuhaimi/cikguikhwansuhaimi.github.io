import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
A="CU.in=.95;GX.vp.m.uniforms.d.value=.95;GX.vap.visible=true;window.__n='0';"
W=lambda w:"mis.dl=null;weather='%s';applyWeather('%s');"%(w,w)
c=[["x","startEndless();if(state==='takeoff')beginForm(true);"+L(100)+W('over')+"$('tfade').style.display='none';extOff();rutStart(RUTA.findIndex(a=>a.k===(DE?5:6)));"+L(200)]]
c+=[["gun","var b=[...document.querySelectorAll('button')].find(e=>/TAKE GUN/.test(e.textContent)&&e.offsetParent);b&&b.click();"+L(120)+A],["gun gerak",L(12)+A],["luar","rutEnd();ext=false;extI=0;$('extbtn').click();"+L(8)+A]]
json.dump(c,open('/tmp/vp2.json','w'))
