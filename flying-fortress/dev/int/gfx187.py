import json
L=lambda n:"{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++)update(1/30);renderer.render=r;}"%n
pre="window.__n=2;$('hud')&&($('hud').style.opacity=0);"
cam=lambda x,y,z,tx,ty,tz,f=55:"window.__cam=()=>{camera.position.set(%s,%s,%s);camera.lookAt(%s,%s,%s);camera.fov=%s;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);if(!ext){ext=true;}};"%(x,y,z,tx,ty,tz,f)
sun="window.__cam=()=>{const s=sunL.getWorldPosition(new THREE.Vector3()).normalize();const h=Math.hypot(s.x,s.z);camera.position.set(-s.x/h*#D,#H,-s.z/h*#D);camera.lookAt(camera.position.x+s.x/h*100,#H+#E,camera.position.z+s.z/h*100);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};"
sn=lambda d,h,e:sun.replace('#D',str(d)).replace('#H',str(h)).replace('#E',str(e))
sea=lambda v:"window.__lf=%s;if(!window.__gs){window.__gs=1;const o=LAND;}"%v
c=[["mula","window.__n=2;$('tfade').style.display='none';startEndless();if(state==='takeoff')beginForm(true);"+L(150)+"applyWeather('clear');weather='clear';extI=0;$('extbtn').click();"+L(10)],
["sisi",pre+cam(34,7,24,0,1,0)],
["matahari",pre+sn(46,4,14)],
["laut",pre+"mis.lsv=LAND.splice(0,LAND.length);LAND.push([[9e5,9e5],[9e5+1,9e5],[9e5,9e5+1]]);landF=0;"+sn(46,4,-45)],
["laut2",pre+"landF=0;"+cam(-60,14,60,-20,-40,-60)],
["mendung",pre+"applyWeather('over');weather='over';landF=0;"+cam(34,7,24,0,1,0)],
["subuh",pre+"applyWeather('dawn');weather='dawn';landF=0;"+sn(46,4,-4)],
["darat bawah",pre+"applyWeather('clear');weather='clear';LAND.splice(0,1,...mis.lsv);landF=1;"+cam(20,10,40,0,-30,-60,65)],
["darat jauh",pre+"landF=1;"+cam(-40,30,80,-10,-6,-60,50)],
["awan",pre+"clouds.slice(0,4).forEach((c,i)=>{c.position.set(-300+i*190,20-i*30,-420-i*60);c.scale.set(300,165,1);});cloudSync();"+cam(6,6,30,0,0,-200,60)],
["dalam","window.__cam=null;$('hud').style.opacity=1;extOff();rutStart(RUTA.findIndex(a=>a.k===2));window.__n=60"],
["wet land",pre+"rutEnd();weather='over';applyWeather('over');P.hull=100;startTakeoff();"+L(700)+"$('tfade').style.display='none';"+cam(26,5,34,0,-1,-20)+"return state+' '+tkPh+' '+AL.toFixed(0)"],
["wet land2",pre+L(900)+"extOff();window.__cam=()=>{};"+"return state+' '+tkPh+' '+AL.toFixed(0)+' '+tkV.toFixed(0)"]]

for x in c: x[1]=x[1].replace("window.__cam=()=>{","window.__cam=()=>{GX.en=0;for(let i=0;i<60;i++)gxPre();",1) if "__cam=()" in x[1] else x[1]
c[0][1]+="let w=0;while(!GX.rel&&w++<300){}"
c.insert(1,["tunggu","window.__n=1;return new Promise?String(GX.ok)+' rel '+GX.rel:''"])
json.dump(c,open('/tmp/gfx.json','w'))
