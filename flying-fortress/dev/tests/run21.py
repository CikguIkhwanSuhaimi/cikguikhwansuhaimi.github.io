import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8782),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8782/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.click('#go');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{const t=window.__t;t.setTurret(0,false);const w=t.wingmen[0];w.base.set(-30,8,-45);for(let i=0;i<30;i++)t.update(1/30);t.aim(w.m.position);for(let i=0;i<3;i++)t.update(1/30);}""")
        await pg.wait_for_timeout(300);await pg.screenshot(path='g_glass.png')
        await pg.evaluate("""()=>{const t=window.__t;const w=t.wingmen[0];w.base.set(-22,-6,-40);t.setTurret(1,false);for(let i=0;i<30;i++)t.update(1/30);t.aim(w.m.position);for(let i=0;i<3;i++)t.update(1/30);}""")
        await pg.wait_for_timeout(300);await pg.screenshot(path='g_glass2.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
