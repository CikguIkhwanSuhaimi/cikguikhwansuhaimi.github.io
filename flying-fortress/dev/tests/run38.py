import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8803),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8803/index.html');await pg.wait_for_timeout(1200)
        await pg.screenshot(path='u_menu.png')
        await pg.click('#set');await pg.wait_for_timeout(400);await pg.screenshot(path='u_set.png');await pg.click('#bk')
        await pg.wait_for_timeout(300);await pg.click('#nw');await pg.wait_for_timeout(400);await pg.screenshot(path='u_th.png')
        await pg.click('#th_eur');await pg.wait_for_timeout(900);await pg.screenshot(path='u_map.png')
        await pg.click('#go');await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{const t=window.__t;for(let k=0;k<60;k++)t.update(1/30)}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='u_play.png')
        print(await pg.evaluate("document.getElementById('radio').innerText"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
