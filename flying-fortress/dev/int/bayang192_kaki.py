import json
hide="const st=document.createElement('style');st.textContent='#screen,#hud,#fade,#btns{opacity:0!important}';document.head.appendChild(st);"
z=lambda p,t,f:"window.__cam=()=>{for(let i=0;i<20;i++)gxPre();scene.updateMatrixWorld();PB.g.localToWorld(camera.position.set(%s));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(%s)));camera.fov=%s;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;};"%(p,t,f)
A="const A=PB.A.find(a=>a.po==='stand')||PB.A[0],x=A.p.x,z=A.p.z;"
c=[["x",hide+"for(let i=0;i<60;i++)update(1/30);PB.wx='clear';weather='clear';applyWeather('clear');return state"],
["org",A+"window.__q=[x,z];const d=new THREE.Vector3().copy(sunL.position).normalize();"+"window.__cam=()=>{for(let i=0;i<20;i++)gxPre();scene.updateMatrixWorld();PB.g.localToWorld(camera.position.set(__q[0]-2.2,.8,__q[1]-2.2));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(__q[0],.25,__q[1])));camera.fov=34;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;};return 'el '+(Math.asin(d.y)*57.3).toFixed(0)"],
["org2","window.__cam=()=>{for(let i=0;i<20;i++)gxPre();scene.updateMatrixWorld();PB.g.localToWorld(camera.position.set(__q[0]+2.6,1.3,__q[1]-1.8));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(__q[0],.25,__q[1])));camera.fov=34;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;}"]]
json.dump(c,open('/tmp/by4.json','w'))
