import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8814),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8814/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<30;i++)__t.update(1/30)}")
        for (a,bn) in [(1,5),(5,3),(3,1)]:
            await pg.click(f'#turrets button[data-i="{a-1}"]') if False else None
        for t in (3,):
            await pg.click(f'#turrets button[data-i="{t}"]');await pg.wait_for_timeout(200)
            for k,n in enumerate([6,12,12,12]):
                await pg.evaluate(f"()=>{{for(let i=0;i<{n};i++)__t.update(1/30)}}");await pg.wait_for_timeout(120)
                await pg.screenshot(path=f'wk_{t}_{k}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
