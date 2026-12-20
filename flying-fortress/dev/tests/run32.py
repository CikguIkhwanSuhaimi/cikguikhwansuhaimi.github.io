import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8794),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8794/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{const t=window.__t;t.setTurret(1);for(let k=0;k<12;k++)t.update(1/30);}")
        await pg.wait_for_timeout(400);await pg.screenshot(path='b_0.png')
        await pg.evaluate("()=>{const t=window.__t;t.aim(new t.V3(0,-3000,-200));for(let k=0;k<6;k++)t.update(1/30);}")
        await pg.wait_for_timeout(400);await pg.screenshot(path='b_1.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
