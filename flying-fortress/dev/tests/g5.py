import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8811),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8811/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#gar');await pg.wait_for_timeout(1200)
        for nm in ['Mustang','Bf 109']:
            await pg.click(f'button:has-text("{nm}")');await pg.wait_for_timeout(600)
            for _ in range(0):pass
            for i,(dx,dy) in enumerate([(0,0),(-120,0),(-120,0),(-120,-70)]):
                if dx or dy:
                    await pg.mouse.move(195,500);await pg.mouse.down();await pg.mouse.move(195+dx,500+dy,steps=6);await pg.mouse.up()
                await pg.wait_for_timeout(500)
                await pg.screenshot(path=f'f_{nm[:2]}{i}.png',clip={'x':0,'y':150,'width':390,'height':330})
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
