import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8809),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8809/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<60;i++)__t.update(1/30)}")
        for t,(y,pt) in [(5,(0,-10)),(5,(30,-20)),(6,(0,0)),(2,(20,0))]:
            await pg.click(f'#turrets button[data-i="{t}"]');await pg.wait_for_timeout(300)
            await pg.evaluate(f"()=>{{__t.crack();__t.crack();__t.crack();__t.sv({y},{pt});for(let i=0;i<6;i++)__t.update(1/30)}}");await pg.wait_for_timeout(150)
            await pg.screenshot(path=f'q_{t}_{y}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
