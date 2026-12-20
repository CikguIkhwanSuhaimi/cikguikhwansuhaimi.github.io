import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8772),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8772/index.html');await pg.wait_for_timeout(800)
        for w in ['dawn','night']:
            await pg.click(f'#wx button[data-w="{w}"]');await pg.click('#go');await pg.wait_for_timeout(300)
            await pg.click('#turrets button[data-i="2"]')
            await pg.evaluate("()=>{const t=window.__t;t.spawnFighter('side');t.spawnFighter('rear');for(let k=0;k<150;k++)t.update(1/30);}")
            await pg.wait_for_timeout(400);await pg.screenshot(path=f'wx_{w}.png')
            await pg.evaluate("()=>window.__t.endMission()");await pg.wait_for_timeout(200)
            await pg.click('#go2');await pg.wait_for_timeout(200)
        print('\n'.join(errs) or 'NO ERRORS');await b.close()
asyncio.run(main())
