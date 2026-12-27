import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
hide="const st=document.createElement('style');st.textContent='#screen,#hud,#fade,#tfade,#btns{opacity:0!important}';document.head.appendChild(st);"
G="for(let i=0;i<30;i++)gxPre();scene.updateMatrixWorld();"
P=lambda w,p,t:"window.__n=3;if(!PB.on)pbOn();PB.wx='%s';weather='%s';applyWeather('%s');window.__cam=()=>{%sPB.g.localToWorld(camera.position.set(%s));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(%s)));camera.fov=55;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;BY.t=99;};"%(w,w,w,G,p,t)
W=lambda w:"mis.dl=null;weather='%s';applyWeather('%s');"%(w,w)
c=[["x",hide+"for(let i=0;i<60;i++)update(1/30);"],["menu clear",P('clear','-20,3,-34','0,2,-6')],["menu dawn",P('dawn','-20,3,-34','0,2,-6')],["menu dawn blkg",P('dawn','18,5,18','0,2,-4')],
["kokpit","startEndless();if(state==='takeoff')beginForm(true);"+L(100)+W('clear')+"$('tfade').style.display='none';extOff();$('tlview').click();window.__cam=null;window.__n=20;"],
["subuh dalam",W('dawn')+"rutStart(RUTA.findIndex(a=>a.k===2));window.__n=90;"],
["letup siang",W('clear')+"rutEnd();ext=false;extI=0;$('extbtn').click();"+L(10)+"flakBurst(14,6,-14,true);const r=renderer.render;renderer.render=()=>{};update(1/60);update(1/60);renderer.render=r;window.__cam=()=>{for(let i=0;i<20;i++)gxPre();camera.position.set(6,9,26);camera.lookAt(0,0,-4);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};window.__n='0';"],
["letup malam",W('night')+"flakBurst(14,6,-14,true);const r=renderer.render;renderer.render=()=>{};update(1/60);update(1/60);renderer.render=r;window.__n='0';"],
["bola","window.__cam=null;extOff();"+W('clear')+"setTurret(DE?1:1,false);window.__n=20;"]]
json.dump(c,open('/tmp/lg2.json','w'))
