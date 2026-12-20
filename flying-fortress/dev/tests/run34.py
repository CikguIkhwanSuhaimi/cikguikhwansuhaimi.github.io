import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8796),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
M=int(sys.argv[1]);TI=int(sys.argv[2]);N=int(sys.argv[3])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for k in range(N):
            pg=await b.new_page(viewport={'width':390,'height':780})
            errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
            await pg.goto('http://127.0.0.1:8796/index.html');await pg.wait_for_timeout(500)
            await pg.click('#nw');await pg.click('#th_eur')
            r=await pg.evaluate("""([m,ti])=>{const t=window.__t;t.camp.m=m;t.launch({t:ti,wx:'clear'},1,1);
              let T=0;for(let i=0;i<40000;i++){t.update(1/30);T+=1/30;if(t.state==='end')break;}
              const gs=[...t.CREW,...t.wingmen.flatMap(w=>w.gunners)];const f=gs.reduce((a,g)=>a+(g.fired||0),0),h=gs.reduce((a,g)=>a+(g.hit||0),0);
              return {T:Math.round(T),spawned:t.stats.spawned,kills:t.stats.kills,lost:t.stats.lost,php:Math.round(t.P.hp),Plost:t.P.state==='lost',enf:t.stats.enf,enh:t.stats.enh,enhP:t.stats.enhP,aiHit:+(100*h/Math.max(1,f)).toFixed(1),crew:t.CREW.map(g=>g.hurt||0).join('')};}""",[M,TI])
            print(M,TI,json.dumps(r),errs[:2]);await pg.close()
        await b.close()
asyncio.run(main())
