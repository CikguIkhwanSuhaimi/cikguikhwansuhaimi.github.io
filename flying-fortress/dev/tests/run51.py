import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8817),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
route=[int(x) for x in sys.argv[1].split(',')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8817/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<30;i++)__t.update(1/30)}")
        await pg.click(f'#turrets button[data-i="{route[0]}"]');await pg.evaluate("()=>{for(let i=0;i<100;i++)__t.update(1/30)}");await pg.wait_for_timeout(200)
        await pg.click(f'#turrets button[data-i="{route[1]}"]');await pg.wait_for_timeout(50)
        for k,f in enumerate([.12,.3,.5,.7,.85,.97]):
            await pg.evaluate(f"()=>{{__t.wfz({f});for(let i=0;i<3;i++)__t.update(1/30)}}");await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'rt_{k}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
