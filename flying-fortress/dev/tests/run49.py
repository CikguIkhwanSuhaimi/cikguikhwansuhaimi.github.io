import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8815),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8815/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<30;i++)__t.update(1/30)}")
        # top -> tail
        await pg.click('#turrets button[data-i="4"]');await pg.wait_for_timeout(150)
        for k in range(8):
            await pg.evaluate("()=>{for(let i=0;i<4;i++)__t.update(1/30)}");await pg.wait_for_timeout(80)
            await pg.screenshot(path=f'ww_{k}.png')
        await pg.evaluate("()=>{for(let i=0;i<60;i++)__t.update(1/30)}")
        # tail -> chin
        await pg.click('#turrets button[data-i="5"]');await pg.wait_for_timeout(150)
        for k in range(8,14):
            await pg.evaluate("()=>{for(let i=0;i<6;i++)__t.update(1/30)}");await pg.wait_for_timeout(80)
            await pg.screenshot(path=f'ww_{k}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
