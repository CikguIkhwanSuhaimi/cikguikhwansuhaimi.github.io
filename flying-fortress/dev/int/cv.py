import json
SET=json.load(open('/tmp/bt.json'))[:2]
def cam(p,l,f=70):  # meter
    return "window.__cam=()=>{for(const A of ACT)if(A.k!==8)A.G.visible=!(LK&&LK.v===A.k)&&!(A.k===1&&DE);P.m.updateMatrixWorld(true);const q=(a)=>P.m.localToWorld(new THREE.Vector3(a[0],a[1],a[2]/BZ));camera.position.copy(q(%s));camera.fov=%s;camera.near=.02;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.lookAt(q(%s));};"%(json.dumps(p),f,json.dumps(l))
PIL="rutStart(RUTA.findIndex(a=>a.k===8));"
