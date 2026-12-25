import json,sys;sys.path.insert(0,'/tmp');from cv import *
TB=open('/tmp/tembus.js').read();b=SET[:]
b.append(['s',TB+";window.TK=[1];window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;rstate='in';AL=5500;rs=5;};return cur"])
# pandangan GUNNER bola, AIM, TAKE GUN
b.append(['bola gunner',"goTurret(1);for(let i=0;i<90;i++){LW();adv(1);}window.__n=1;return 'cur'+cur+' dn'+BO.dn+' dr'+BO.dr+' pt'+P.m.userData.gunPiv[1].userData.pt"])
b.append(['bola gunner bawah',"pitch=-1.2;for(let i=0;i<30;i++){LW();adv(1);}window.__n=1;return ''"])
b.append(['crew jack',"rutStart(RUTA.findIndex(a=>a.k===1));for(let i=0;i<90;i++){LW();adv(1);}window.__n=1;return RUT.cur[1]+RUT.s"])
b.append(['luar perut',PIL+"for(let i=0;i<60;i++){LW();adv(1);}"+cam([-2.6,-2.6,1.8],[0,-1.5,-.2],50)+"window.__n=1;return ''"])
b.append(['luar pusing',"const J=krAct(1);J.s=J.to=.6*bolS1(J);for(let i=0;i<60;i++){LW();J.s=.6*bolS1(J);J.v=0;adv(1);}window.__n=1;return BO.dn+' '+BO.dr"])
b.append(['serang',"const J=krAct(1);window.__cam=null;J.s=J.to=bolS1(J)*.98;J.v=0;let o='';rutTask(['rest','x',[[[0,0,0],9]],''],J);for(let i=0;i<270;i++){LW();TH.near=true;J.gun=true;if(J.to>0)rutTask(krGt(1),J);adv(1);if(i%30===29)o+=' '+(i/30).toFixed(0)+'s u'+bolU(J).toFixed(2)+'/pt'+P.m.userData.gunPiv[1].userData.pt.toFixed(2)+(krAway(1)?'x':'OK');}return o"])
b.append(['ambil masa panjat',"const J=krAct(1);DK.T[1]=null;J.s=.6*bolS1(J);J.to=2;goTurret(1);for(let i=0;i<20;i++){LW();adv(1);}window.__n=1;return J.s+' dn'+BO.dn+' dr'+BO.dr+' walk'+!!walk"])
b.append(['kapal kawan',PIL+"for(let i=0;i<30;i++){LW();adv(1);}window.__cam=()=>{const w=wingmen[0].m;w.updateMatrixWorld(true);camera.position.copy(w.localToWorld(new THREE.Vector3(-3.2,-3.2,2)));camera.fov=50;camera.updateProjectionMatrix();camera.lookAt(w.localToWorld(new THREE.Vector3(0,-1.4,-.2)));};window.__n=1;return ''"])
json.dump(b,open('/tmp/lt.json','w'))
