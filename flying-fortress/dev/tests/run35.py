import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8797),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8797/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.click('#th_eur');await pg.wait_for_timeout(300);await pg.click('#go');await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{const t=window.__t;t.applyWeather('clear');for(let k=0;k<200;k++)t.update(1/30);t.setTurret(2);for(let k=0;k<10;k++)t.update(1/30);}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='w_0.png')
        await pg.evaluate("()=>{const t=window.__t;t.setTurret(1);t.aim(new t.V3(0,-3000,-1500));for(let k=0;k<10;k++)t.update(1/30);}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='w_1.png')
        await pg.evaluate("()=>{const t=window.__t;t.rsSet(t.sT-4);for(let k=0;k<30*8;k++)t.update(1/30);t.aim(new t.V3(0,-5500,-2500));for(let k=0;k<10;k++)t.update(1/30);}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='w_2.png')
        await pg.evaluate("()=>{const t=window.__t;t.setTurret(0);t.aim(new t.V3(0,3000,-1200));for(let k=0;k<10;k++)t.update(1/30);}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='w_3.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
