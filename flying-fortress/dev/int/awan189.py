import json
t=open('/tmp/gfx.py').read().split('\nc=[[')[0];exec(t)
W=lambda w:"window.__cam=()=>{if(weather!=='%s'){weather='%s';applyWeather('%s');cloudSync();}GX.en=0;for(let i=0;i<340;i++)gxPre();"%(w,w,w)
def sc(w,camjs,x=""):return "window.__n=1;$('hud').style.opacity=0;weather='%s';applyWeather('%s');"%(w,w)+x+camjs.replace("window.__cam=()=>{",W(w))
near="clouds.slice(0,4).forEach((c,i)=>{c.position.set(-430+i*300,-40-i*12,-470-i*60);c.scale.set(420,231,1);});cloudSync();"
c=[["mula","window.__n=2;$('tfade').style.display='none';startEndless();if(state==='takeoff')beginForm(true);"+L(150)+"extI=0;$('extbtn').click();"+L(8)],
["dekat",sc('clear',cam(0,0,40,0,-30,-300,62))+"const o=__cam;window.__cam=()=>{o();"+near+"};"],
["atas",sc('clear',cam(34,7,24,0,1,0))],
["laut awan",sc('clear',cam(0,16,60,0,-26,-60,70))],
["sisi",sc('clear',cam(30,6,0,-60,-4,-20,60))],
["belakang",sc('clear',cam(0,10,-50,0,-8,60,65))],
["subuh",sc('dawn',sn(46,6,-4))],["mendung",sc('over',cam(34,7,24,0,1,0))],["malam",sc('night',cam(34,7,24,0,1,0))]]
c.append(["gunner","window.__n=2;window.__cam=null;$('hud').style.opacity=1;$('sgun').click();setTurret(DE?3:2,false);weather='clear';applyWeather('clear');for(let i=0;i<340;i++)gxPre();"])
json.dump(c,open('/tmp/gfx.json','w'))
