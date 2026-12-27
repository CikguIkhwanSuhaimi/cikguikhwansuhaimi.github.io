import json,sys
hide="const st=document.createElement('style');st.textContent='#screen,#hud,#fade,#btns{opacity:0!important}';document.head.appendChild(st);"
V={'atas':"PB.g.localToWorld(camera.position.set(-22,17,-34));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(-2,0,-8)));",
'dekat':"PB.g.localToWorld(camera.position.set(-9.5,1.9,-22.5));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(-4,.9,-13)));",
'belakang':"PB.g.localToWorld(camera.position.set(17,6,16));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(0,1.5,-2)));",
'bawah':"PB.g.localToWorld(camera.position.set(7,1.6,-13));camera.lookAt(PB.g.localToWorld(new THREE.Vector3(-1,2.2,-4)));"}
c=[["x",hide+"for(let i=0;i<60;i++)update(1/30);return state"]]
for w in sys.argv[1].split(','):
    for n in sys.argv[2].split(','):
        c.append([f'{w} {n}',"window.__n=4;if(!PB.on)pbOn();if(PB.wx!=='%s'){PB.wx='%s';weather='%s';applyWeather('%s');}window.__cam=()=>{document.body.classList.remove('menu');for(let i=0;i<40;i++)gxPre();scene.updateMatrixWorld();%scamera.fov=50;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);BY.f=0;};"%(w,w,w,w,V[n])])
json.dump(c,open('/tmp/by2.json','w'))
