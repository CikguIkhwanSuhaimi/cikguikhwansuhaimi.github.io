import json,sys
C=json.load(open('/tmp/in4.json'))[:1]
k=sys.argv[1]
C+=[["go","setTurret(%s,true);SIM(60);document.querySelectorAll('body>*:not(#view):not(canvas)').forEach(e=>{if(!e.querySelector('canvas'))e.style.opacity=0});return cur+' '+REAL.on"%k],["b0","firing=true;for(let i=0;i<40;i++)update(1/60);return 1"]]
for i in range(1,8): C+=[["b%d"%i,"update(1/60);return LTP.F.map(e=>e.g.visible+' '+e.t.toFixed(3)+' '+e.b.toFixed(2)).join('|')+' S'+LTP.S.filter(e=>e.t<e.T).length+' m'+LTP.F[0].A.material.color.r.toFixed(2)+','+LTP.F[1].A.material.color.r.toFixed(2)+' op'+LTP.F[0].A.material.opacity.toFixed(2)+' '+(()=>{const v=new THREE.Vector3();LTP.F[0].g.getWorldPosition(v);v.project(camera);return v.toArray().map(q=>q.toFixed(2));})()+' mz'+(LTP.pv&&LTP.pv.userData.mz)"]]
C+=[["e%d"%i,"firing=false;for(let i=0;i<9;i++)update(1/60);return LTP.S.filter(e=>e.t<e.T).length"] for i in range(3)]
json.dump(C,open('/tmp/b2.json','w'))
