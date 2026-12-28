import json,sys
exec(open('/tmp/st.py').read().split("\nC=[")[0])
K2=K+"window.LDG=()=>{let n=0;while(state!=='landing'&&n++<900)SIM(1);return state+' '+landPh+' '+n;};0"
m=sys.argv[1]
C=[["k",K2],["fly","return RUN(%s,0)"%m],["land","return LDG()"],
["l1","let n=0;while(state==='landing'&&landPh!=='approach'&&n++<2500)SIM(1);SIM(120);window.__cam=()=>{camera.position.set(26,7,40);camera.up.set(0,1,0);camera.lookAt(0,-2,-30);};SIM(1);return state+landPh+n"],
["l2","window.__cam=null;SIM(160);return state+landPh+AL"],
["end","let n=0;while(state==='landing'&&n++<5000)SIM(1);SIM(60);return state+' '+n"],
["card","SIM(60);const c=$('card');c.scrollTop=0;return c.innerText.slice(0,1500).replace(/\\n/g,' | ')"],
["card2","const c=$('card');c.scrollTop=9999;return camp.m+' '+(camp.offers||[]).map(o=>TGT[o.t].n).join(',')+new Date(camp.date).toISOString()"]]
json.dump(C,open('/tmp/ld.json','w'))
