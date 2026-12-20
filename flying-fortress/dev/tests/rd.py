import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8836),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8836/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        await pg.evaluate("(async()=>{const T=__t;for(let i=0;i<3;i++)T.spawnFighter(['head','rear','side'][i]);})()");await pg.wait_for_timeout(9000)
        r=0;await pg.locator('#radar').screenshot(path='/tmp/radar.png')
        print(r);print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
