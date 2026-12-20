import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8810),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866},device_scale_factor=3)
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8810/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#gar');await pg.wait_for_timeout(1500)
        await pg.screenshot(path='g0.png')
        for _ in range(4):
            await pg.click('text="-"')
        for _ in range(2):
            await pg.click('text="+"')
        await pg.wait_for_timeout(300)
        for i,(dx,dy) in enumerate([(-250,0),(-120,0),(-120,0)]):
            await pg.mouse.move(195,500);await pg.mouse.down();await pg.mouse.move(195+dx,500+dy,steps=6);await pg.mouse.up();await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'g{i+1}.png',clip={'x':0,'y':100,'width':390,'height':300})
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
