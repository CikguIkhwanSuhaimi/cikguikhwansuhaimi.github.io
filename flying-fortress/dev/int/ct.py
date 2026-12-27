import json
H="document.querySelectorAll('body>*').forEach(e=>{if(!e.querySelector('canvas#gl')&&e.id!=='gl')e.style.visibility='hidden'});"
S="document.querySelectorAll('body>*').forEach(e=>e.style.visibility='');"
UP="const UP=window.UP=(n,f)=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++){if(f&&f(i))break;update(1/30);}renderer.render=r;};"
c=[["mula",UP+"applyTheatre('mal');camp=newCamp();camp.th='mal';ensureCamp();launch({t:0,wx:'clear',wd:mkWind(),fr:[],ty:'std',slot:'lead',pos:'second'},1,1);if(state==='takeoff')beginForm(true);extOff();$('tfade').style.display='none';weather='clear';applyWeather('clear');rstate='out';bombDropped=true;fighters.slice().forEach(removeFighter);queue=[];afs=[];UP(60);AL=60;loseP('ditch');UP(200,()=>WD.on);UP(20);return state+' '+WD.on+WD.ph+' JVX '+JVX.on"],
["raft","UP(900,()=>WD.ph==='out');WD.hold='hatch';UP(80);WD.hold='raftR';UP(100);WD.hold='raftL';UP(100);WD.hold='kit';UP(600);WD.hold='cut';UP(60);WD.sos='exact';wdHunt(1);window.LKK=()=>{const b=WD.b.position;userYaw=Math.atan2(-b.x,-b.z);userPitch=Math.atan2(b.y-1,Math.hypot(b.x,b.z));};window.CC=(o,f)=>{window.__cam=()=>{"+H+"const G=WD.b;G.updateMatrixWorld(true);camera.clearViewOffset();const p=G.localToWorld(new THREE.Vector3(...o)),t=G.localToWorld(new THREE.Vector3(0,1.5,0));camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(t);camera.fov=f||45;camera.updateProjectionMatrix();camera.updateMatrixWorld()};};UP(900,()=>WD.b.position.x*WD.sd>-700);LKK();window.__n=1;return WD.ph+' d'+(WD.bd|0)"],
["dekat udara","CC([-22,6,-22]);window.__n=1"],["bawah udara","CC([16,-8,18]);window.__n=1"],
["flare","window.__cam=null;"+S+"WD.seen=0;UP(500,()=>WD.b.position.x*WD.sd>-60);LKK();wdFlare();WD.seen=1;WD.msg='They are turning!';const zz=[];let k=0;UP(3000,i=>{const f=WD.b.userData.fly;if(i%60===0)zz.push(f.st+' x'+(WD.b.position.x|0)+' z'+(WD.b.position.z|0)+' y'+WD.b.position.y.toFixed(1)+' v'+f.v.toFixed(0)+' b'+f.bk.toFixed(2));return f.st==='turun'&&WD.b.position.y<30;});LKK();window.__n=1;return zz.join(' | ')"],
["hampir","CC([-18,3,-24]);window.__n=1"],
["cecah","window.__cam=null;"+S+"UP(900,()=>WD.b.userData.fly.st==='air');UP(12);LKK();window.__n=1;return WD.b.position.toArray().map(x=>x.toFixed(0)).join()+' v'+WD.b.userData.fly.v.toFixed(0)"],
["air","CC([-20,4,-20]);window.__n=1"],
["sampai","window.__cam=null;"+S+"let n=0;UP(1500,i=>{n=i;return WD.end===1;});UP(40);LKK();window.__n=1;return n/30+'s d'+WD.bd.toFixed(1)+' v'+WD.b.userData.fly.v.toFixed(1)"],
["sebelah","CC([-13,3,-26],55);window.__n=1"],
["tamat","window.__cam=null;"+S+"window.__n=2;return WD.on+' '+JSON.stringify(WD.res||0).slice(0,200)"]]
json.dump(c,open('/tmp/ct.json','w'))
