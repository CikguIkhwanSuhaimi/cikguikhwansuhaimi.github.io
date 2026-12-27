import json
a=json.load(open('/tmp/ut3.json'));T=open('/home/claude/t/tembus.js').read()
cam="window.__cam=()=>{const v=new THREE.Vector3(...(DE?[%s]:[%s])),t=new THREE.Vector3(...(DE?[%s]:[%s]));for(const q of[v,t])ACT[0].W.localToWorld(q);camera.position.copy(v);camera.up.set(0,1,0);camera.lookAt(t);camera.fov=62;camera.near=.04;camera.updateProjectionMatrix();P.m.userData.intM.visible=true;NEARU.value=0;};"
c1=cam%("-.25,.45,-2.35","-.35,.55,-1.15","-.02,.05,-3.7",".2,-.1,-2.6"); c2=cam%("-.10,.65,-4.75","-.22,.45,-3.75",".05,.05,-3.4",".1,.0,-2.1")
AI="UP(260,()=>{HB.ai=0;HB.at=-20;return false;});"
k="window.TK=[RGK];window.__TR=null;"
def S(cc,js): return "window.__n=2;"+js+cc+"const R=hdBrain(RGK);return hbAt()+' far '+R.far+' '+("+T.strip().rstrip(';')+")()"
c=[a[0],["mata pin","RB.S=null;RB.need=false;RB.cl=false;"+a[1][1]],
["luar pin","utOff();rutEnd(undefined,false,true);setTurret(DE?2:4,false);UP(5);$('extbtn').click();"+AI+k+S(c1,"")],["luar pin 2",S(c2,k)],
["luar pry",S(c1,"HB.ph='free';HB.pin=true;UP(40,()=>{HB.at=-20;});HB.L=.0;hbPose();"+k)],["luar pry 2",S(c2,"HB.L=.7;hbPose();UP(3,()=>{HB.at=-9;HB.L=.75;});"+k)]]
json.dump(c,open('/tmp/ut4.json','w'))
