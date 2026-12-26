import json,sys;sys.path.insert(0,'/tmp');from cv import *
f=sys.argv[1];lead=sys.argv[2]=='lead';b=SET[:]
b.append(['s',PIL+f"""window.RUNS=n=>{{const q=renderer.render;renderer.render=()=>{{}};for(let i=0;i<n;i++)update(1/30);renderer.render=q;}};
window.MODE=(l)=>{{mis.slot=l?'lead':'low';mis.pos=l?'lead':'tail';mis.obs=1;mis.radar=0;mis.sec=0;mis.home=0;mis.ty='std';}};MODE({str(lead).lower()});weather='clear';fighters.length=0;queue.length=0;
/* pemain tiruan: betulkan setiap 'p' saat, dengan ralat tangan 'e' meter */
window.PL=(n,p,e)=>{{let t=0;for(let i=0;i<n;i++){{fighters.length=0;queue.length=0;t-=1/30;if(BS.on&&!bombDropped&&t<=0){{t=p;const F=bsRad(),dep=Math.hypot(BS.A.x,ground.position.y,BS.A.z),mp=2*dep*Math.tan(BSF/2*Math.PI/180)/(2*F),ex=tgtG.position.x-BS.A.x+rnd(-1,1)*e,ez=tgtG.position.z-BS.A.z+rnd(-1,1)*e;userYaw+=ex/mp*SENS();userPitch+=ez/mp*Math.max(.35,Math.cos(BS.ang))*SENS();}}update(1/30);}}}};
window.IS=()=>'t'+bombT.toFixed(1)+' on'+BS.on+' w'+BS.wait+' T'+(tgtG?tgtG.position.x.toFixed(0)+','+tgtG.position.z.toFixed(0):'-')+' A'+BS.A.x.toFixed(0)+','+BS.A.z.toFixed(0)+' R'+BS.R.x.toFixed(1)+','+BS.R.z.toFixed(1)+' vx'+BS.vx.toFixed(1)+' L'+(BS.left||0).toFixed(1)+' ang'+(BS.ang*57.3).toFixed(1)+'/'+(BS.drop*57.3).toFixed(1)+' bc'+BC.on+BC.sh+' pct'+bombPct+' res'+JSON.stringify(BS.res)+' txt'+(BS.txt||'')+' hit'+BS.hit.length;
climbV=0;AL=5500;camp.date=Date.UTC({'1940' if f=='de' else '1943'},6,20);ground.position.y=-5500;P.sink=0;applyWeather('clear');beginBomb();return IS()"""])
def st(n,js):b.append([n,"window.__n=1;"+js+"return IS()"])
st('btn',"RUNS(150);")
st('in',"bsOpen();RUNS(110);")
st('a',"PL(60,1.0,12);")
st('b',"PL(150,.9,10);")
st('c',"PL(60,.9,10);")
st('d',"PL(40,.9,10);")
for i in range(14):st('e%d'%i,"PL(%d,9,0);"%(45 if i<12 else 90))
json.dump(b,open('/tmp/bs.json','w'))
