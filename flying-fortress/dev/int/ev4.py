import json
L=lambda n:"{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++)update(1/30);renderer.render=r;}"%n
st="startEndless();if(state==='takeoff')beginForm(true);extOff();$('tfade').style.display='none';weather='clear';applyWeather('clear');rstate='in';window.__R=[];const _r=radioEl;const o=radio;"+L(60)+"window.__log=()=>(stats.tl||[]).slice(-6).map(t=>t.join(' ')).join(' ; ');"
RUN=lambda n,cond="false":"{const r=renderer.render;renderer.render=()=>{};let i=0;for(;i<%d&&!(%s);i++){fighters.slice().forEach(f=>f.kind!=='escort'&&removeFighter(f));update(1/30);}renderer.render=r;window.__i=i;}"%(n,cond)
c=[["x",st+"return 1"],
["laut baik AI","window.__n=1;RG.j=null;NV.off=2;NV.oe=2.2;NV.sf=rs;NV.c=0;NV.de=0;const w=wingmen[2];ditchWingman(w);w.endk='ditch';if(!SOS.q)ssNew(w);window.__w=w;const a=w.sv;"+RUN(1500,"!SOS.q")+"return JSON.stringify([a.toFixed(2),w.sv.toFixed(2),w.ss,w.er,__i/30,__log()])"],
["laut salah kedudukan","window.__n=1;const w=wingmen[1];NV.off=14;NV.oe=0;NV.sf=rs;NV.nf=rs+99;ssNew(w);const a=w.sv;"+RUN(60)+"RG.j&&(RG.j=null);ssSent(1);return JSON.stringify([a.toFixed(2),w.sv.toFixed(2),w.ss,w.er])"],
["Ray cedera","window.__n=1;RG.j=null;SOS.q=null;NV.off=3;const c=CREW[NVK0];c.hurt=2;c.dead=true;"+RUN(400)+"return JSON.stringify([NVK,NVN,wsHold(NVK),(__log())])"],
["ganti buka carta","window.__n=1;NV.due=true;rutStart(RUTA.findIndex(a=>a.k===NVK));"+RUN(90)+"const b=[nvCan(),$('rgbtn').offsetTop,$('nvbtn').offsetTop,$('rgbtn').style.display];nvOpen();"+RUN(60)+"return JSON.stringify([b,NV.on,RUT.cur[1],nvLead()])"],
["flare DE/US","window.__n=1;nvOff();CREW[NVK0].hurt=0;CREW[NVK0].dead=false;"+RUN(5)+"const n=NVK;rstate='out';rutStart(RUTA.findIndex(a=>a.k===RGK));cdReset();CDF.done=false;SG.sep=true;CDF.sC=0;rs=cdCoast()-16;"+RUN(200,"CDF.due")+"const s=[rs,CDF.sC,routeL,CDF.due,CDF.ld,CDF.ai];CDF.ai=99;cdOpen();"+RUN(150)+"return JSON.stringify([n,s,rs])"],
["flak sendiri","window.__n=1;cdOff();CDF.ai=99;"+RUN(1400,"CDF.fk>0")+"const t=__i/30,h=P.hull;"+RUN(560)+"return JSON.stringify([t,CDF.fT,h,P.hull,rs,CDF.sC,__log()])"],
["AI tembak","window.__n='0';CDF.fT=4;CDF.fk=1;CDF.due=true;CDF.ok=false;CDF.done=false;CDF.ai=6;rutEnd(undefined,false,true);"+RUN(900,"CDF.ok")+RUN(12)+"return JSON.stringify([__i/30,CDF.ok,CDF.fl.length,CDF.bad,__log()])"]]
json.dump(c,open('/tmp/ev4.json','w'))
