import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPClientHandler if False else http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8789),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8789/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.click('#go');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{const t=window.__t;t.applyWeather('clear');t.spawnFighter('rear');for(let i=0;i<10;i++)t.update(1/30);}")
        for n,i,y in [('f_enemy',5,.9),('f_enemy2',5,-2.3),('f_must',6,.9)]:
            await pg.evaluate(f"()=>{{const t=window.__t;const f=t.fighters[0];f.m.position.set(0,-60,-300);f.vel.set(0,0,0);t.setExt({i},{y},.25,.6,0);for(let k=0;k<2;k++)t.update(1/60);}}")
            await pg.wait_for_timeout(250);await pg.screenshot(path=f'x_{n}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
