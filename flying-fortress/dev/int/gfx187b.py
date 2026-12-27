exec(open('/tmp/gfx.py').read().split("c=[[")[0])
import json
P="window.__cam=()=>{if(window.WXF&&weather!==WXF){weather=WXF;applyWeather(WXF);}GX.en=0;for(let i=0;i<60;i++)gxPre();"
F=lambda s:s.replace("window.__cam=()=>{",P,1)
hid="clouds.forEach(c=>c.position.y-=0);cloudIM.forEach(m=>m.visible=%s);"
c=[["mula","window.__n=2;$('tfade').style.display='none';startEndless();if(state==='takeoff')beginForm(true);"+L(150)+"window.WXF='clear';applyWeather('clear');weather='clear';extI=0;$('extbtn').click();"+L(10)],
["laut matahari",pre+"window.LS=LAND.splice(0,LAND.length);LAND.push([[9e5,9e5],[9e5+1,9e5],[9e5,9e5+1]]);landF=0;"+hid%"false"+F(sn(46,4,-70))],
["laut rendah",pre+"landF=0;"+F(sn(60,4,-40))+"window.oc=__cam;window.__cam=()=>{ground.position.y=-600;seaMesh.position.y=-600;GALT.value=0;oc();}"],
["bukit",pre+"LAND.splice(0,1,...LS);landF=1;GX.hp=[[nvAt().x,nvAt().y,470]];GXR.uRel.value=470;"+F(cam(-40,30,80,-30,-26,-20,50))],
["bukit biasa",pre+"GX.hp=[[nvAt().x,nvAt().y,110]];GXR.uRel.value=110;"+F(cam(-40,30,80,-30,-26,-20,50))],
["awan dekat",pre+hid%"true"+"clouds.slice(0,5).forEach((c,i)=>{c.position.set(-420+i*190,30-i*22,-420-i*70);c.scale.set(340,187,1);});cloudSync();"+F(cam(6,6,30,0,0,-200,60))],
["mendung",pre+"window.WXF='over';applyWeather('over');weather='over';"+F(cam(34,7,24,0,1,0))],
["kabus dalam",pre+"window.WXF='clear';applyWeather('clear');weather='clear';GX.vap.material.uniforms.d.value=.8;GX.vap.visible=true;CU.in=.8;"+F(cam(34,7,24,0,1,0))],
["sinar",pre+"GX.vap.visible=false;GX.vap.material.uniforms.d.value=0;CU.in=0;window.WXF='dawn';applyWeather('dawn');weather='dawn';"+F("window.__cam=()=>{const s=sunL.getWorldPosition(new THREE.Vector3()).normalize();camera.position.copy(s).multiplyScalar(-34);camera.position.y+=1.5;camera.lookAt(0,1.4,0);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};")],
["sinar siang",pre+"window.WXF='clear';applyWeather('clear');weather='clear';"+F("window.__cam=()=>{const s=sunL.getWorldPosition(new THREE.Vector3()).normalize();camera.position.copy(s).multiplyScalar(-30);camera.lookAt(6,2,0);camera.fov=70;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};")],
["basah","window.__n=2;$('hud').style.opacity=0;extOff();window.WXF='over';weather='over';applyWeather('over');P.hull=100;startTakeoff();"+L(500)+"$('tfade').style.display='none';for(let i=0;i<9000&&tkPh!=='roll'&&tkPh!=='runup';i++){const r=renderer.render;renderer.render=()=>{};update(1/30);renderer.render=r;}"+"window.__cam=()=>{if(weather!=='over'){weather='over';applyWeather('over');}camera.position.set(18,4.2,24);camera.lookAt(0,-1.5,-30);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);for(let i=0;i<3;i++){gxSsr();renderScn();gxCopy();}};return state+tkPh+' '+GXSS.uWt.value+' '+airfield.position.y"],
["basah2","window.__n=2;window.__cam=()=>{for(let i=0;i<60;i++)gxPre();camera.position.set(-26,1.2,-34);camera.lookAt(0,-2.0,-4);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);for(let i=0;i<3;i++){gxSsr();renderScn();gxCopy();}};"]]
c.append(['pokok',"window.__n=2;window.__cam=()=>{camera.position.set(-60,14,-150);camera.lookAt(-900,-2,-400);camera.fov=50;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};"])
c.append(['asap',"window.__n=2;beginForm(true);window.WXF='clear';weather='clear';applyWeather('clear');for(let i=0;i<2;i++)P.fire[i]=1;P.e[2]=0;$('hud').style.opacity=0;extI=0;"+L(200)+F(cam(40,12,60,0,2,40,55))])
json.dump(c,open('/tmp/gfx.json','w'))
