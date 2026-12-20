import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8955),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8955/index.html');await pg.wait_for_timeout(4000)
        await pg.click('#gar');await pg.wait_for_timeout(1200)
        await pg.evaluate("[...document.querySelectorAll('#card button')].find(b=>b.textContent.trim()==='Thunderbolt').click()");await pg.wait_for_timeout(1500)
        await pg.screenshot(path='/tmp/gar.png')
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
