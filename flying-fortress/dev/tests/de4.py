import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8874),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8874/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        await pg.evaluate("document.getElementById('th_bob').click()");await pg.wait_for_timeout(5000)
        await pg.click('#cont');await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/db0.png',full_page=True)
        print(await pg.evaluate("document.getElementById('card').innerText.slice(0,1500)"))
        await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/PICK/i.test(b.textContent)){b.click();return}})()");await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/db1.png')
        await pg.reload();await pg.wait_for_timeout(4000)
        await pg.click('#gar');await pg.wait_for_timeout(1500)
        for t in (0,5,6,7):
            await pg.evaluate(f"document.querySelector('#card [data-t=\"{t}\"]').click()");await pg.wait_for_timeout(1800);await pg.screenshot(path=f'/tmp/dg{t}.png')
        print(await pg.evaluate("document.getElementById('card').innerText.slice(0,300)"))
        print(errs[:3] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
