import json
INI="startEndless();if(state==='takeoff')beginForm(true);extOff();$('tfade').style.display='none';weather='haze';applyWeather('haze');rstate='in';window.UP=(n,f)=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++){if(f&&f(i))break;update(1/30);}renderer.render=r;};afs=[];queue=[];fighters.slice().forEach(removeFighter);UP(60);"
a=[["x",INI+"return HBI+' '+HBN"],
["hb mula","rutStart(RUTA.findIndex(q=>q.k===RGK));bombDropped=true;rstate='out';rs=sT+30;fighters.slice().forEach(removeFighter);BAY.hung={t:1e9};hbStart();UP(150);utOpen();UP(120);window.__n=20;return UT.on+' '+UT.id+' at '+hbAt()+' ph '+HB.ph+' door '+bayOpen"],
["hb pin","UP(200,()=>hbWin());utDn('pin');utUp();window.__n=8;return HB.ph+HB.pin"],
["hb pry","utDn('pry');UP(200,()=>HB.L>.74);window.__n=2;return HB.L+' '+HB.fr"],
["hb let","utUp();for(let q=0;q<5&&HB.ph==='free';q++){UP(20);utDn('pry');UP(200,()=>HB.L>.74);utUp();}UP(20);window.__n=5;return HB.ph+' '+HB.fr+' '+HB.bl"],
["hb jatuh","utDn('let');utUp();window.__n=14;return HB.on+' '+HB.res+' '+bombs.length"],
["ribut dekat","rs=sT+60;routeL=RB.rl=rs+400;RB.S={s:rs+38,w:14,p:.9,st:''};fighters.slice().forEach(removeFighter);UP(60);utOpen();UP(20);RB.fl=.0;window.__n=10;return UT.id+' need '+RB.need+' '+RB.an.u"],
["antena","utDn('reel');UP(50);window.__n=4;return RB.an.u+' '+RB.an.tn"],
["ribut luar","utUp();utOff();rutEnd(undefined,false,true);UP(5);$('extbtn').click();rs=RB.S.s-26;UP(10);window.__n=10;return JSON.stringify([RB.k,RB.g,RB.T&&RB.T.visible,RB.T&&RB.T.position.z])"],
["kilat","rbFar(900);rbFar(1500);window.__n=2;return RB.bl.length+' '+RB.fl"],
["dalam","rs=RB.S.s-4;UP(120);window.__n=6;return JSON.stringify([RB.k,CU.tb,RB.rn,scene.fog.density])"],
["sambar","rbHit();window.__n=2;return RB.rd+' '+RB.an.u+' '+RB.need"],
["pangkalan","extOff();UP(3);RB.S=null;RB.rd=false;endless=false;camp.date=camp.date||Date.UTC(1944,3,3);applyTheatre(DE?'bob':'eur');rs=routeL-40;fighters.slice().forEach(removeFighter);RB.k=0;rbShut(true);rutStart(RUTA.findIndex(q=>q.k===NVK));UP(60);utOpen();UP(8);window.__n=8;return UT.id+JSON.stringify(RB.C.F)"],
["tanya","utDn('ask0');utUp();UP(330);utDn('ask2');utUp();window.__n=8;return JSON.stringify(RB.C.F.map(f=>[f.n,f.kn,f.w]))"],
["pergi","const i=RB.C.F.findIndex(f=>f.w!=='shut');utDn('go'+i);utUp();window.__n=8;return RB.C.st+' '+routeL+' '+rs+' '+JSON.stringify(nvAt())+JSON.stringify(BASE)"]]
json.dump(a,open('/tmp/ut.json','w'))
