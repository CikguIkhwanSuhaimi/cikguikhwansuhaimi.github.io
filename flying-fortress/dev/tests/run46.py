import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8812),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8812/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<30;i++)__t.update(1/30)}")
        await pg.click('#extbtn');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{__t.setR('bomb');for(let i=0;i<120;i++)__t.update(1/30)}");await pg.wait_for_timeout(300)
        await pg.mouse.move(100,700);await pg.mouse.down();await pg.mouse.move(100,100,steps=12);await pg.mouse.up()
        await pg.evaluate("()=>{for(let i=0;i<3;i++)__t.update(1/30)}");await pg.wait_for_timeout(300)
        await pg.screenshot(path='bay.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
