import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8951),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8951/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        await pg.evaluate("__t.setW('clear')");await pg.evaluate("document.getElementById('tlview').click()");await pg.wait_for_timeout(500)
        for k,(y,pt) in enumerate([(0,-.5),(1.4,-.5),(3.1,-.5)]):
            await pg.evaluate(f"__t.sv({y},{pt})");await pg.wait_for_timeout(600);await pg.screenshot(path=f'/tmp/tv{k}.png')
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("__t.sv(0,-.5)");await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/tv3.png')
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
