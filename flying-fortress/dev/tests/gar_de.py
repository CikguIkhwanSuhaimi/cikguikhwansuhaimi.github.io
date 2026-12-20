import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8966),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8966/index.html');await pg.wait_for_timeout(4000)
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(5000);await pg.click('#gar');await pg.wait_for_timeout(1500)
        for k,n in enumerate(['Berta','Bf 110','Spitfire','Hurricane']):
            await pg.evaluate("[...document.querySelectorAll('#card button')].find(b=>b.textContent.trim()==='%s').click()"%n);await pg.wait_for_timeout(1500)
            await pg.screenshot(path='/tmp/dg%d.png'%k)
        print(await pg.evaluate("document.querySelector('#card').innerText.slice(0,300)"))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
