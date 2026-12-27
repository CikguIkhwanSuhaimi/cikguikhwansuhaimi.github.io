import json,sys
L=lambda n:"{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++)update(1/30);renderer.render=r;}"%n
FO="window.__fo=(x,y,z)=>{let f=fighters.find(f=>f.kind!=='escort'&&f.state==='fly');if(!f){spawnFighter('rear');f=fighters.find(f=>f.kind!=='escort');}fighters.slice().forEach(g=>{if(g!==f&&g.kind!=='escort')removeFighter(g);});f.state='fly';f.m.position.set(x,y,z);window.__ff=f;const o=f.m.position;Object.defineProperty(window,'__p',{value:[x,y,z],configurable:true,writable:true});return f.kind;};const _u=update;"
hold=lambda n:"{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){if(window.__ff&&__p)__ff.m.position.set(...__p);update(1/30);}renderer.render=r;}"%n
st="startEndless();if(state==='takeoff')beginForm(true);extOff();$('tfade').style.display='none';weather='clear';applyWeather('clear');rstate='in';fighters.slice().forEach(removeFighter);"+L(60)+FO
clr="window.__p=null;fighters.slice().forEach(removeFighter);if(PIL.on)pilEnd();PIL.sv=false;PIL.a={};RUT.tk=false;rgOff();nvOff();juOff();mdOff();obOff();cdOff();"
J="return JSON.stringify({pil:PIL.on,dec:PIL.dec,id:pilId(),gun:RUT.gun,tk:RUT.tk,k:RUT.k,teks:$('ftg').innerText.replace(/\\n/g,' | '),away:krAway(RUT.k)})"
go=lambda k:"window.__n=1;"+clr+"rutStart(RUTA.findIndex(a=>a.k===%s));"%k+L(50)
c=[["x",st+"return typeof removeFighter"],
["radio",go('RGK')+"RG.j=null;rgNew('warn');rgOpen();"+L(20)+"rgStage(2);RG.pos=1;rgLetter();rgTxt();__fo(-300,60,1500);TH.k[RGK]&&(TH.k[RGK].kn=5);"+hold(8)+J],
["radio finish","window.__n=1;pilFin();"+hold(8)+J],
["radio siap","window.__n=1;RG.j=null;rgStage(0);"+hold(20)+J],
["radio ke gun","window.__n=1;"+hold(75)+J],
["carta",go('NVK')+"NV.due=true;nvOpen();"+L(20)+"__fo(-1200,100,-900);TH.k[NVK]&&(TH.k[NVK].kn=5);"+hold(8)+J],
["carta to guns","window.__n=1;document.getElementById('fgG').click();"+hold(60)+J],
["enjin",go('EGK')+"P.e[2]=60;JU.lk[DE?0:2]=.02;JU.ol[DE?0:2]=.3;JU.h[DE?0:2]=.9;"+L(20)+"juOpen();"+L(20)+"__fo(700,100,1000);TH.k[EGK]&&(TH.k[EGK].kn=5);"+hold(8)+J],
["perawat",go('EGK')+"CREW[DE?2:2].hurt=1;"+L(200)+"rutEnd(undefined,false,true);rutStart(RUTA.findIndex(a=>a.k===HDW[2][0]));"+L(260)+"mdOpen();"+L(10)+"__fo(-900,0,700);TH.k[RUT.k]&&(TH.k[RUT.k].kn=5);"+hold(8)+J],
["perawat to guns","window.__n=1;pilGo();"+hold(60)+"const a=JSON.stringify([!!HELP,CREW[2].wt]);"+J.replace("return ","return a+")],
["suar",go('RGK')+"CREW[2].hurt=0;HELP=null;RG.j=null;cdReset();cdMake();CDF.sC=rs+99;rstate='out';CDF.due=true;CDF.ai=99;"+L(4)+"cdOpen();"+L(120)+"__fo(0,300,-1300);TH.k[RGK]&&(TH.k[RGK].kn=5);"+hold(8)+J],
["lapor",go('DE?1:4')+"rstate='in';wingmen[1].e[0]=0;if(DE)wingmen[1].e[1]=0;"+L(60)+"OV.nw&&obOpen();"+L(10)+"__fo(400,100,1400);TH.k[RUT.k]&&(TH.k[RUT.k].kn=5);"+hold(8)+J]]
json.dump(c,open('/tmp/pil.json','w'))
