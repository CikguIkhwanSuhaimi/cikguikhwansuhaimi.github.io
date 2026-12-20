import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8786),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
shots=[('n_side',0,1.57,.12,.85,0),('n_q',0,2.5,.3,.8,0),('n_top',0,.4,1.0,.8,0),('n_front',0,3.14,.15,.9,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8786/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.click('#go');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{const t=window.__t;t.applyWeather('clear');for(let i=0;i<10;i++)t.update(1/30);}")
        for n,i,y,pi,z,oz in shots:
            await pg.evaluate(f"()=>{{const t=window.__t;t.setExt({i},{y},{pi},{z},{oz});for(let k=0;k<3;k++)t.update(1/30);}}")
            await pg.wait_for_timeout(250);await pg.screenshot(path=f'x_{n}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
