import json
t=open('/tmp/gfx.py').read().split('\nc=[[')[0];exec(t)
fx="window.TM=()=>{const g=renderer.getContext(),px=new Uint8Array(4),f=()=>{g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);};renderMain();f();let t=performance.now();for(let i=0;i<12;i++){renderMain();f();}const a=(performance.now()-t)/12;const I=renderer.info;I.autoReset=false;I.reset();renderMain();const r=a.toFixed(0)+' ms, '+I.render.calls+' panggilan, '+(I.render.triangles/1000|0)+'k';I.autoReset=true;return r;};"
c=[["mula","window.__n=2;$('tfade').style.display='none';"+fx+"startEndless();if(state==='takeoff')beginForm(true);"+L(200)+"weather='clear';applyWeather('clear');"+"if(window.GXT1===undefined&&typeof gxPre!=='undefined')for(let i=0;i<60;i++)gxPre();return 1"],
["radio lalu kokpit","window.__n=6;setTurret(DE?0:7,false);"+L(5)+"$('tlview').click();"+L(10)+"return userPitch.toFixed(2)+' '+userYaw.toFixed(2)"],
["luar",("window.__n=1;$('extbtn').click();"+L(4)+"weather='clear';applyWeather('clear');return TM()")],
["gunner","window.__n=1;$('sgun').click();setTurret(DE?3:2,false);"+L(8)+"return TM()"],
["kru","window.__n=1;rutStart(DE?0:0);"+L(200)+"return TM()"]]+[["occ%d"%i,"window.__n=1;const o=typeof GX==='undefined'?0:GX.occ.filter(x=>x.off).length;renderMain();return o"] for i in range(9)]+[["kru2","window.__n=0;return TM()"]]
json.dump(c,open('/tmp/gfx.json','w'))
