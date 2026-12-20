import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8971),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8971/index.html');await pg.wait_for_timeout(4000)
        await pg.click('#set');await pg.wait_for_timeout(600)
        await pg.evaluate("document.querySelector('#card button[data-k=gq][data-v=low]').click()");await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelector('#card button[data-k=fps][data-v=true]').click()");await pg.wait_for_timeout(1500)
        print(await pg.evaluate("[document.getElementById('fps').textContent,__t.ev('[pr,qual]')]"))
        await pg.screenshot(path='/tmp/set.png')
        await pg.evaluate("document.querySelector('#card button[data-k=gq][data-v=auto]').click()");await pg.wait_for_timeout(1200)
        print(await pg.evaluate("document.getElementById('fps').textContent"))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
