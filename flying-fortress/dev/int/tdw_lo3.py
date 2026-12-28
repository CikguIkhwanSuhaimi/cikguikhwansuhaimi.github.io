import json
exec(open('/tmp/lo2.py').read().split("C+=[")[0].split('json.dump')[0])
C=C[:1]
CAM="window.LKK=(T,dx,dy,dz)=>{window.__cam=()=>{const p=T.m?T.m.position:T;camera.clearViewOffset&&camera.clearViewOffset();camera.position.set(p.x+dx,p.y+dy,p.z+dz);camera.up.set(0,1,0);camera.lookAt(p.x,p.y,p.z);camera.fov=45;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);bomber.visible=true;};};"
C+=[["sh",CAM+"window.GD=()=>{P.hull=P.wl=P.wr=P.tail=100;P.e=[100,100,100,100];P.fire=[false,false,false,false];P.spread=[false,false,false,false];applyP&&0;recomputeHp(P);};setInterval;const u0=updateBombs;ext=true;SIM(300);extYaw=.2;extPitch=.9;update(1/30);return RD.sh.ok+' '+RD.sh.q.count+' '+RD.sh.q.visible+INF()"],
["gun","ext=false;const o=rdHit;let n=0;while(GD(),!RD.A.some(T=>T.K.g===1&&!T.tow&&!T.hay&&T.al&&T.m.position.z>-260)&&n++<2600)SIM(1);const T=RD.A.find(T=>T.K.g===1&&!T.tow&&!T.hay&&T.al&&T.m.position.z>-260);window.TT=T;LKK(T,5,3,6);return n+INF()"],
["gun88","window.__cam=null;let n=0;while(GD(),!RD.A.some(T=>T.K.g===2&&T.al&&T.m.position.z>-700)&&n++<2600)SIM(1);const T=RD.A.find(T=>T.K.g===2&&T.al);if(T)LKK(T,10,6,12);return n+INF()"],
["train","window.__cam=null;let n=0;while(GD(),!(RD.tn&&RD.S-RD.tn.s>-160)&&n++<2600)SIM(1);const T=RD.tn.W[2].T;LKK(T,-22,10,26);return n+INF()"],
["ref","window.__cam=null;let n=0;while(GD(),!(RD.S>RD.aim.s-520)&&n++<2600)SIM(1);const p=WORLD.localToWorld(new THREE.Vector3(RD.aim.x,-AL+14,-(RD.aim.s-RD.S)));LKK(p,130,75,190);return n+INF()"],
["over","window.__cam=null;ext=true;extYaw=2.7;extPitch=.25;SIM(170);return INF()+' '+bombDropped+' '+bombPct"],["after","ext=false;setTurret(4,false);SIM(330);return INF()+' '+rstate"],["after2","SIM(300);return INF()"],["low out","SIM(1500);return INF()+JSON.stringify(RD.last)"],["home","SIM(2400);return INF()+' '+RD.on+' '+state"]]
json.dump(C,open('/tmp/lo3.json','w'))
