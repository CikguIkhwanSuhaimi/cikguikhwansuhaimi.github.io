import json,sys
n=int(sys.argv[1]) if len(sys.argv)>1 else 3
u=sys.argv[2] if len(sys.argv)>2 else '64'
S="window.__n='0';window.RR=[];const _r=radio;window._rr=renderer.render.bind(renderer);renderer.render=()=>{};window.setTimeout0=setTimeout;window.TQQ=[];window.SIMTT=0;window.setTimeout=(f,t,...a)=>{if(typeof f!=='function')return 0;TQQ.push([SIMTT+(t||0)/1000,f]);return 0;};try{const p0=performance.now.bind(performance);performance.now=()=>p00+SIMTT*1000;window.p00=p0();}catch(e){}return 1"
R="""camp=newCamp();applyTheatre(THID);camp.th=THID;if(typeof FAC0==='function')0;%s ensureCamp();if(!camp.offers)genOffers();launch(camp.offers[0],1,1);beginForm(true);if(typeof TC!=="undefined")SET.tc=%s;
let T=0,rad=0,fT=0,flT=0,wv=0,pf=0,mhp=100,maxF=0,oneT=0;const seen=new WeakSet();const t1=Date.now();
while(T<30*3600*3&&Date.now()-t1<%d000){T++;SIMTT+=1/30;update(1/30);for(let k=TQQ.length-1;k>=0;k--)if(TQQ[k][0]<=SIMTT){const f=TQQ.splice(k,1)[0][1];try{f();}catch(e){}}
 const n=fighters.filter(f=>f.state==='fly'&&f.kind!=='escort').length;if(n){fT++;if(!pf)wv++;}pf=n;maxF=Math.max(maxF,n);if(flakRate>.35)flT++;for(const e of radioEl.children)if(!seen.has(e)){seen.add(e);rad++;}
 if(state!=='play')break;}
return JSON.stringify({t:TGT[mis.t].n,km:Math.round(routeL*KMU),st:state,rst:rstate,min:+(T/1800).toFixed(1),pos:+(rs/routeL).toFixed(2),fight:+(fT/1800).toFixed(1),flak:+(flT/1800).toFixed(1),wv,maxF,spawn:stats.spawned,kill:stats.kills,lost:stats.lost,hull:P.hull|0,hp:P.hp|0,sq:SQ.lost,fuel:+fuel.toFixed(2),rad,bomb:bombPct,clk:typeof TC!=="undefined"?TC.T0.toFixed(1)+">"+TC.h.toFixed(1):0,tl:(stats.tl||[]).map(q=>q.join(' '))})"""
yr="camp.date=Date.UTC(1943,9,14);camp.m=8;" if len(sys.argv)>3 else ""
json.dump([["s",S]]+[["m%d"%i,R%(yr,u,int(sys.argv[4]) if len(sys.argv)>4 else 80)] for i in range(n)],open('/tmp/ms.json','w'))
