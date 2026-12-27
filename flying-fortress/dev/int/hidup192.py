import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
hide="const st=document.createElement('style');st.textContent='#screen,#hud,#fade,#tfade,#btns{opacity:0!important}';document.head.appendChild(st);"
G="for(let i=0;i<20;i++)gxPre();scene.updateMatrixWorld();"
pc=lambda p,t,f:"window.__cam=()=>{%sPB.g.localToWorld(camera.position.set(%s));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(%s)));camera.fov=%s;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;BY.t=99;};"%(G,p,t,f)
wc=lambda x,y,z,tx,ty,tz,f:"window.__cam=()=>{%scamera.position.set(%s,%s,%s);camera.lookAt(%s,%s,%s);camera.fov=%s;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;BY.t=99;};"%(G,x,y,z,tx,ty,tz,f)
c=[["x",hide+"for(let i=0;i<60;i++)update(1/30);PB.wx='clear';weather='clear';applyWeather('clear');return state"],
["burung",L(200)+"window.__cam=()=>{"+G+"const b=BRD.L[0],p=airfield.localToWorld(b.p.clone());camera.position.set(p.x*.72,p.y*.4,p.z*.72);camera.lookAt(p);camera.fov=45;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;};const mn=Math.min(...BRD.L.map(b=>airfield.localToWorld(b.p.clone()).length()));let nn=9e9;for(const a of BRD.L)for(const b of BRD.L)if(a!==b)nn=Math.min(nn,a.p.distanceTo(b.p));return 'vis '+BRD.m.visible+' kapal>'+mn.toFixed(1)+' antara>'+nn.toFixed(2)+' y '+Math.min(...BRD.L.map(b=>b.p.y)).toFixed(1)"],
["burung2",pc('-14,2,-26','-2,9,0',62)],
["anjing","const D=PB.dog;window.__cam=()=>{"+G+"PB.g.localToWorld(camera.position.set(D.p.x-Math.sin(D.ry)*1.3-.6,.75,D.p.z-Math.cos(D.ry)*1.3));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(D.p.x,.42,D.p.z)));camera.fov=45;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;};const E=D.er.map(e=>e.rotation.z.toFixed(2)+','+e.rotation.x.toFixed(2));let mx=0;for(let i=0;i<300;i++){D.to=[D.p.x+Math.sin(i*.05)*3,D.p.z+Math.cos(i*.05)*3];D.sp=3.4;dogStep(D,1/60);mx=Math.max(mx,...D.er.map(e=>Math.abs(e.rotation.z)));}D.to=null;return E.join(' ')+' maks lari '+mx.toFixed(2)"],
["takeoff","const s=$('go')||0;"+"startEndless();P.hull=100;if(state!=='takeoff')startTakeoff();weather='clear';applyWeather('clear');ext=false;extI=0;"+L(60)+"$('extbtn').click();"+wc(26,7,34,0,-1,-6,50)+"return [state,tkPh,BY.on,BY.g.visible,ext].join()"],
["takeoff lari",L(900)+wc(30,8,30,0,-1,-8,50)+"return [state,tkPh,AL.toFixed(0),BY.on,ext].join()"],
["udara luar","if(state==='takeoff')beginForm(true);"+L(200)+wc(20,12,24,0,0,-1,50)+"return [state,BY.on,ext,airfield.visible].join()"],
["udara luar2",wc(-24,5,-20,0,0,0,50)],
["dalam","extOff();"+L(20)+"rutStart(RUTA.findIndex(a=>a.k===2));window.__cam=null;window.__n=60;return [RUT.on,BY.on].join()"]]
json.dump(c,open('/tmp/hd1.json','w'))
