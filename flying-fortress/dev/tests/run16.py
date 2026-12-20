import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8777),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8777/index.html');await pg.wait_for_timeout(600)
        await pg.click('#nw');await pg.wait_for_timeout(200);await pg.screenshot(path='d_map.png')
        await pg.click('#go');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{const t=window.__t;t.setTurret(3,false);for(let i=0;i<40;i++)t.update(1/30);t.STN[3].jam=3;t.hurtY=1;for(let i=0;i<5;i++)t.update(1/30);}""")
        await pg.wait_for_timeout(300);await pg.screenshot(path='d_jam.png')
        print('clr',await pg.evaluate("getComputedStyle(document.getElementById('clr')).display"))
        for i in range(3):await pg.dispatch_event('#clr','pointerdown')
        await pg.evaluate("for(let i=0;i<5;i++)window.__t.update(1/30)")
        print('jam',await pg.evaluate("window.__t.STN[3].jam"),'clr',await pg.evaluate("getComputedStyle(document.getElementById('clr')).display"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
