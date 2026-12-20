import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8807),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8807/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<200;i++)__t.update(1/30)}")
        await pg.screenshot(path='v_hands.png')
        await pg.evaluate("()=>{__t.sf(.8);__t.hset(.9);__t.crack();__t.crack();for(let i=0;i<40;i++)__t.update(1/30)}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='v_frost.png')
        await pg.click('#turrets button[data-i="3"]');await pg.wait_for_timeout(500);await pg.evaluate("()=>{for(let i=0;i<10;i++)__t.update(1/30)}");await pg.screenshot(path='v_waist.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
