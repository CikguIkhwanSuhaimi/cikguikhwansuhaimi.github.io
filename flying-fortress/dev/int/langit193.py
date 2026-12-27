import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
hide="const st=document.createElement('style');st.textContent='#screen,#hud,#fade,#tfade,#btns{opacity:0!important}';document.head.appendChild(st);"
G="for(let i=0;i<70;i++)gxPre();scene.updateMatrixWorld();"
sunc="window.__cam=()=>{%sconst s=sunL.position.clone().transformDirection(WORLD.matrixWorld),h=Math.hypot(s.x,s.z);camera.position.set(-s.x/h*%s,%s,-s.z/h*%s);camera.lookAt(camera.position.x+s.x/h*100,camera.position.y+%s,camera.position.z+s.z/h*100);camera.fov=62;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};"
away=lambda e:"window.__cam=()=>{%scamera.position.set(34,6,26);camera.lookAt(0,%s,-20);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};"%(G,e)
c=[["x",hide+"for(let i=0;i<60;i++)update(1/30);startEndless();if(state==='takeoff')beginForm(true);"+L(400)+"extI=0;$('extbtn').click();return [LGT.on,renderer.toneMapping,state,AL.toFixed(0)].join()"]]
for w in('clear','dawn','haze','over','night'):
    s="window.__n=2;mis.dl=null;weather='%s';applyWeather('%s');clouds.forEach(c=>placeCloud(c,false));cloudSync();"%(w,w)
    c.append([w+' matahari',s+sunc%(G,46,3,46,14)+"return [LGT.k,LGT.u.w.value.toFixed(2)].join(' ')"]);c.append([w+' lain',s+away(6)])
json.dump(c,open('/tmp/lg1.json','w'))
