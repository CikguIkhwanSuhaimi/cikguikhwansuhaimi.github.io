import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8879),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8879/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(300)
        await pg.evaluate("__t.P.hull=40;__t.startLanding()")
        run=lambda s: pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(10.5);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/ldd1.png');print(await pg.evaluate("[__t.AFX.fired,__t.AFX.flares.length]"))
        await run(29);await run(3);print(await pg.evaluate("[__t.AFX.emerg,__t.AFX.amb.visible]"))
        await run(4);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/ldd2.png')
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
