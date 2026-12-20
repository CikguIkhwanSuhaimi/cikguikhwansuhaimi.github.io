import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8790),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8790/index.html');await pg.wait_for_timeout(1500)
        await pg.screenshot(path='y_menu.png')
        await pg.click('#gar');await pg.wait_for_timeout(1500);await pg.screenshot(path='y_gar.png')
        await pg.click('#card [data-t="0"]');await pg.wait_for_timeout(400)
        await pg.click('#card [data-e="6"]');await pg.wait_for_timeout(1200);await pg.screenshot(path='y_gar2.png')
        await pg.click('#card [data-t="5"]');await pg.wait_for_timeout(1200);await pg.screenshot(path='y_gar3.png')
        await pg.click('#bk');await pg.wait_for_timeout(300)
        await pg.click('#set');await pg.wait_for_timeout(300);await pg.click('[data-k="killcam"][data-v="true"]');await pg.click('#bk')
        await pg.click('#endl');await pg.wait_for_timeout(500)
        r=[]
        print('endless start',r)
        # force leg transition
        r=await pg.evaluate("""()=>{const t=window.__t;t.skipToOut&&t.skipToOut();return 1}""")
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
