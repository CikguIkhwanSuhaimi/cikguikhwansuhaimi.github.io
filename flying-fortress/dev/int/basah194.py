import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
hide="const st=document.createElement('style');st.textContent='#screen,#hud,#fade,#tfade,#btns{opacity:0!important}';document.head.appendChild(st);"
G="for(let i=0;i<20;i++)gxPre();scene.updateMatrixWorld();"
wc=lambda x,y,z,tx,ty,tz,f:"window.__cam=()=>{%scamera.position.set(%s,%s,%s);camera.lookAt(%s,%s,%s);camera.fov=%s;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);renderMain();BY.f=0;BY.t=99;};window.__n=2;"%(G,x,y,z,tx,ty,tz,f)
W=lambda w:"mis.dl=null;weather='%s';applyWeather('%s');afSetup&&(AFX.puddles.forEach(p=>p.visible=true));"%(w,w)
c=[["x",hide+"for(let i=0;i<60;i++)update(1/30);startEndless();P.hull=100;if(state!=='takeoff')startTakeoff();$('extbtn').click();"+L(1000)+W('over')+"return [state,tkPh,GX.sr,QL.lv,GXSS.uWt.value].join()"],
["depan",wc(0,8,-34,0,-1,20,62)],["belakang",wc(20,5,34,0,-2,-30,55)],["rendah",wc(-9,-1.6,-26,0,-1,4,55)],["atas",wc(12,45,40,0,-3,-10,55)],
["fog",W('fog')+wc(0,8,-34,0,-1,20,62)],["malam",W('night')+wc(0,8,-34,0,-1,20,62)],
["landasan","let g=0;while(tkPh!=='roll'&&g++<60){"+L(60)+"}"+W('over')+wc(14,5,26,0,-2,-60,55)+"return [state,tkPh,g].join()"],
["dari ekor",wc(3,3,16,0,0,60,60)]]
c.append(['kering',W('clear')+wc(0,8,-34,0,-1,20,62)])
c.append(['kering dekat',wc(-9,-1.6,-26,0,-1,4,55)])
json.dump(c,open('/tmp/wt1.json','w'))
