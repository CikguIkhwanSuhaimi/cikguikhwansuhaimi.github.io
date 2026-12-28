import json,sys
exec(open('/tmp/st.py').read().split("\nC=[")[0])
K2=K+"window.LDG=()=>{let n=0;while(state!=='landing'&&n++<900)SIM(1);return state+' '+landPh+' '+n;};0"
m=sys.argv[1]
C=[["k",K2],["fly",("const u0=0;window.setInterval;"+K.split("window.RUN=")[1].replace("SIM(1);n++;","SIM(1);n++;if(P.hp<70){P.hp=100;for(const k of['wl','wr','tail','nose','fus'])if(P[k]!==undefined)P[k]=100;P.e.fill(100);P.fire&&P.fire.fill(0);}").join if False else "window.R2="+K.split("window.RUN=")[1].replace("SIM(1);n++;","SIM(1);n++;for(const k of ['wl','wr','tail','nose','fus','hull'])if(P[k]!==undefined&&P[k]<60)P[k]=80;for(let i=0;i<4;i++){if(P.e[i]<60)P.e[i]=80;if(P.fire)P.fire[i]=0;}")+"return R2(%s,0)"%m)],["land","return LDG()"],
["l1","let n=0;while(state==='landing'&&landPh!=='approach'&&n++<2500)SIM(1);SIM(120);window.__cam=()=>{camera.position.set(26,7,40);camera.up.set(0,1,0);camera.lookAt(0,-2,-30);};SIM(1);return state+landPh+n"],
["l2","window.__cam=null;SIM(160);return state+landPh+AL"],
["end","let n=0;while(state==='landing'&&n++<2600)SIM(1);$('tkskip').click();SIM(60);return state+' '+n"],
["card","SIM(60);const c=$('card');c.scrollTop=0;return c.innerText.slice(0,3500).replace(/\\n/g,' | ')"],
["card2","const c=$('card');c.scrollTop=9999;return camp.m+' '+(camp.offers||[]).map(o=>TGT[o.t].n).join(',')+new Date(camp.date).toISOString()"]]
json.dump(C,open('/tmp/ld.json','w'))
