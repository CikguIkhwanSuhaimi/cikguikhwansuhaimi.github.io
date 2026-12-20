import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8773),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        tot=[]
        for run in range(4):
            pg=await b.new_page(viewport={'width':390,'height':780})
            errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
            await pg.goto('http://127.0.0.1:8773/index.html');await pg.wait_for_timeout(700)
            await pg.click('#go');await pg.wait_for_timeout(200)
            r=await pg.evaluate("""()=>{
              const t=window.__t;const dt=1/30;let T=0;
              for(let i=0;i<24000;i++){t.update(dt);T+=dt;if(t.state==='end')break;}
              const gs=[...t.CREW,...t.wingmen.flatMap(w=>w.gunners)];
              const fired=gs.reduce((a,g)=>a+(g.fired||0),0),hit=gs.reduce((a,g)=>a+(g.hit||0),0);
              const claims=gs.reduce((a,g)=>a+(g.claims||0),0)+(t.YOU.claims||0)+(t.stats.ecl||0);
              const kills=t.stats.kills;
              return {T:Math.round(T),state:t.state,spawned:t.stats.spawned,kills,cs:t.stats.cs,esc:t.stats.esc,lost:t.stats.lost,elost:t.stats.elost||0,ek:t.stats.ek||0,
               ef:t.stats.efired,eh:t.stats.ehit,aiFired:fired,aiHit:hit,hitPct:+(100*hit/Math.max(1,fired)).toFixed(2),claims,ratio:+(claims/Math.max(1,kills)).toFixed(1),php:Math.round(t.P.hp),fort:t.fleet.filter(x=>x.ok).length};
            }""")
            r['errs']=errs[:3];tot.append(r);print(json.dumps(r));await pg.close()
        await b.close()
asyncio.run(main())
