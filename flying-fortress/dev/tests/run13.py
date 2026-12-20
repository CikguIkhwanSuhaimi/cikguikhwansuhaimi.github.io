import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8774),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
tgts=[int(x) for x in sys.argv[1:]] or [0,3]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for ti in tgts:
            pg=await b.new_page(viewport={'width':390,'height':780})
            errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)));pg.on('console',lambda m: errs.append('CON '+m.text) if m.type=='error' else None)
            await pg.goto('http://127.0.0.1:8774/index.html');await pg.wait_for_timeout(700)
            r=await pg.evaluate("""(ti)=>{
              const t=window.__t;t.launch({t:ti,wx:'clear'},1,1);
              const dt=1/30;let T=0,maxf=0,esc0=0,tr=[];
              for(let i=0;i<30000;i++){t.update(dt);T+=dt;if(i%900===0)tr.push([Math.round(T),t.rstate,Math.round(t.rs),t.fighters.filter(f=>f.state==='fly').length,t.escorts.length,Math.round(t.AL)]);
                if(t.state==='end')break;}
              const gs=[...t.CREW,...t.wingmen.flatMap(w=>w.gunners)];
              const fired=gs.reduce((a,g)=>a+(g.fired||0),0),hit=gs.reduce((a,g)=>a+(g.hit||0),0);
              return {T:Math.round(T),state:t.state,rstate:t.rstate,routeL:Math.round(t.routeL),spawned:t.stats.spawned,kills:t.stats.kills,lost:t.stats.lost,enf:t.stats.enf,enh:t.stats.enh,enhP:t.stats.enhP,elost:t.stats.elost||0,ek:t.stats.ek||0,
                hitPct:+(100*hit/Math.max(1,fired)).toFixed(2),bomb:t.bombPct,php:Math.round(t.P.hp),crew:t.CREW.map(g=>g.hurt||0),m:t.camp.m,cr:t.camp.cr,AL:Math.round(t.AL),
                afn:t.afs.map(a=>a.n).join(','),tr};
            }""",ti)
            r['errs']=errs[:4];print(ti,json.dumps(r));
            await pg.screenshot(path=f'e13_{ti}.png');await pg.close()
        await b.close()
asyncio.run(main())
