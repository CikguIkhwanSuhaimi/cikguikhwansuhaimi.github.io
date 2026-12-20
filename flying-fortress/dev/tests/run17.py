import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8778),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
tg=[int(x) for x in sys.argv[1:]] or [0,1,3]
BOT="""(ti)=>{
  const t=window.__t;t.camp.offers=[{t:ti,wx:'clear'}];t.launch({t:ti,wx:'clear'},1,1);
  const dt=1/30;let T=0,sw=0,shots0=t.stats.shots,tfire=0,jams=0;
  for(let i=0;i<40000;i++){
    if(t.state==='play'){
      const cs=t.camp;let best=null,bd=520;
      for(const f of t.fighters){if(f.state!=='fly'||f.kind==='escort')continue;const d=f.m.position.length();if(d<bd){bd=d;best=f;}}
      sw-=dt;
      if(best){
        // pilih turret yang boleh nampak
        let ok=false;for(let k=0;k<6;k++){ if(t.inArc(k,best.m.position)&&t.STN[k].ammo>0){ if(k===t.cur){ok=true;break;} }}
        if(!ok&&sw<=0){let bi=-1,bs=1e9;for(let k=0;k<6;k++){if(t.inArc(k,best.m.position)&&t.STN[k].ammo>0){const sc=k===t.cur?0:1;if(sc<bs){bs=sc;bi=k;}}}if(bi>=0){t.setTurret(bi,true);sw=2.5;}}
        const d=best.m.position.distanceTo(t.camera.position);
        const lead=best.m.position.clone().addScaledVector(best.vel,d/720*0.55);
        lead.x+=(Math.random()-.5)*d*0.06;lead.y+=(Math.random()-.5)*d*0.06;
        t.aim(lead);
        t.firing=d<430&&t.inArc(t.cur,best.m.position);
      }else t.firing=false;
      if(t.STN[t.cur].jam>0){t.STN[t.cur].jam=Math.max(0,t.STN[t.cur].jam-1);jams++;}
    }
    t.update(dt);T+=dt;if(t.state==='end')break;
  }
  const r={T:Math.round(T),end:t.state,rstate:t.rstate,spawned:t.stats.spawned,kills:t.stats.kills,you:t.YOU.kills,youClaims:t.YOU.claims,shots:t.stats.shots,acc:+(100*t.stats.hits/Math.max(1,t.stats.shots)).toFixed(1),
   lost:t.stats.lost,php:Math.round(t.P.hp),crew:t.CREW.map(g=>g.hurt||0),ammo:t.STN.map(s=>s.ammo),jams,bomb:t.bombPct,m:t.camp.m,cr:t.camp.cr,AL:Math.round(t.AL),medals:t.camp.med.length};
  return r;}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8778/index.html');await pg.wait_for_timeout(600)
        await pg.click('#nw');await pg.wait_for_timeout(200)
        for ti in tg:
            r=await pg.evaluate(BOT,ti);print(ti,json.dumps(r))
            await pg.evaluate("window.__t.showBase()")
        print(errs[:3] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
