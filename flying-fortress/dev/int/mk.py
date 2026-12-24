import json
pre="window.__cam=0;if(RUT.on)rutEnd(undefined,false,true);if(walk)endWalk();ckView=false;ext=false;"
def cam(x,y,z,f=55,w='P.m'): return "window.__cam=()=>{const p=%s.getWorldPosition(new THREE.Vector3());camera.fov=%d;camera.updateProjectionMatrix();camera.position.set(p.x+(%s),p.y+(%s),p.z+(%s));camera.up.set(0,1,0);camera.lookAt(p.x,p.y,p.z);camera.updateMatrixWorld();P.m.visible=true;lampStep(0);};"%(w,f,x,y,z)
adv=lambda n:"{const r=renderer.render;renderer.render=()=>{};for(let q=0;q<%d;q++)update(1/30);renderer.render=r;}"%n
C=[["park ext",pre+"bt={};dawnPlan();startTakeoff();"+adv(150)+cam(-26,8,-30)],
["taxi top",pre+"window.__cam=0;"+adv(500)+"setTurret(0,false);userYaw=.0"],
["taxi ext",adv(100)+cam(30,14,42)],
["roll",pre+"{const r=renderer.render;renderer.render=()=>{};for(let q=0;q<9000&&!(tkPh==='roll'&&tkV>25);q++)update(1/30);renderer.render=r;}"+cam(-22,5,-34)],
["roll cockpit",pre+"ckView=true"],
["form ext",pre+"beginForm(false);"+adv(700)+cam(-40,30,55)],
["form tail",pre+"setTurret(4,false);"+adv(30)],
["form top",pre+"setTurret(0,false);userYaw=%s"%"DE?0:3.0"],
["radio desk",pre+"rutStart(0);RUT.T&&0;for(let q=0;q<50;q++)update(1/30)"],
["final ext",pre+"{const r=renderer.render;renderer.render=()=>{};weather='night';if(DE)applyWeather('night');else if(mis.dl){mis.dl.done=1;applyWeather('night');}startLanding();for(let q=0;q<9000&&!(landPh==='approach'&&-ground.position.y<45);q++)update(1/30);renderer.render=r;}"+cam(-26,7,-34)],
["final cockpit",pre+"ckView=true"],
["rollout",pre+"{const r=renderer.render;renderer.render=()=>{};for(let q=0;q<3000&&landPh!=='rollout';q++)update(1/30);renderer.render=r;}"+cam(28,9,40)]]
json.dump(C,open('/tmp/c2.json','w'))
