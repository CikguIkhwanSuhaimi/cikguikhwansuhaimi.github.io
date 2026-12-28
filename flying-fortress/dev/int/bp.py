import json
exec(open('/tmp/nw.py').read().split("def go")[0].split("S=")[1].join(["S=",""])) if 0 else None
S=open('/tmp/nw.py').read().split('S="')[1].split('"\n')[0]
def cam(a,l,f): return "window.__cam=()=>{const A=PB.A[1],p=A.p;const c=new THREE.Vector3(%s),q=new THREE.Vector3(%s);const S=Math.sin(A.ry),C=Math.cos(A.ry),T=v=>PB.g.localToWorld(new THREE.Vector3(p.x+v.x*C+v.z*S,v.y,p.z-v.x*S+v.z*C));camera.clearViewOffset();camera.position.copy(T(c));camera.up.set(0,1,0);camera.lookAt(T(q));camera.fov=%d;camera.near=.05;camera.updateProjectionMatrix();};"%(a,l,f)
C=[["a",S+"wrS().news=[{m:1,date:camp.date,t:DE?'Dover Harbour':'Lorient U-boat Base',k:'port',b:85,dn:true,low:0,add:24,ls:0,sq:0,lp:0,kl:4,yk:0,rc:0,ev:'',gk:0,sd:51}];wrS().rd=1;SIM(60);if(PB.on)pbOff();pbOn();SIM(90);document.querySelectorAll('#screen,#menu').forEach(e=>e.style.visibility='hidden');const A=PB.A[1];return PB.on+' '+A.act.name+' '+A.po+JSON.stringify(A.p)"],
["front",cam("0,1.35,-1.9","0,.9,0",36)+"SIM(20)"],["behind",cam(".5,1.75,1.1","0,.9,-.4",44)+"SIM(1)"],["side",cam("-1.7,1.2,-.35","0,.9,-.2",36)+"SIM(1)"],["close",cam("-.7,1.25,-1.1","0,.95,-.25",34)+"SIM(1)"],["shot","window.__cam=null;pbShot(0);SIM(60)"]]
json.dump(C,open('/tmp/bp.json','w'))
