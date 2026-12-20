import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8833),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8833/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        await pg.evaluate("document.getElementById('pausebtn').click()");await pg.wait_for_timeout(500)
        m1=await pg.evaluate("window.__t.stats? 0:0")
        t1=await pg.evaluate("document.getElementById('pause').className");mt1=await pg.evaluate('window.__t.stats.shots');await pg.wait_for_timeout(1500)
        alt=await pg.evaluate("document.getElementById('altl').textContent")
        await pg.evaluate("document.getElementById('pquit').click()");t2=await pg.evaluate("document.getElementById('pquit').textContent")
        await pg.evaluate("document.getElementById('presume').click()");t3=await pg.evaluate("document.getElementById('pause').className")
        r=[t1,alt,t2,t3,await pg.evaluate('window.__t.state')]
        print(r);print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
