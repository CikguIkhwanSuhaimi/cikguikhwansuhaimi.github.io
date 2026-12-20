import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8848),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8848/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,20)).join(' | ')"))
        await pg.evaluate("document.getElementById('th_eur').click()");await pg.wait_for_timeout(800)
        print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,20)).join(' | ')"))
        for i in range(3):
            print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,18)).join(' | ')"))
            await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|TARGET|PLAN/i.test(b.textContent)&&b.id!=='bk'){b.click();return}})()");await pg.wait_for_timeout(800)
            if await pg.evaluate("!!document.getElementById('mi')"):break
        await pg.wait_for_timeout(1600);await pg.screenshot(path='/tmp/brief.png');print(await pg.evaluate("document.getElementById('mi').innerText.slice(0,300)"))
        await pg.click('#go');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1200)
        await pg.evaluate("(()=>{for(let i=0;i<30*240;i++){__t.update(1/30);if(__t.state!=='play')break;}})()")
        await pg.evaluate("__t.startLanding()");await pg.evaluate("(()=>{for(let i=0;i<30*60;i++){__t.update(1/30);if(__t.state==='end')break;}})()");await pg.wait_for_timeout(500)
        t=await pg.evaluate("document.getElementById('card').innerText");import re
        await pg.evaluate("document.getElementById('go2').click()");await pg.wait_for_timeout(600)
        print(await pg.evaluate("document.getElementById('card').innerText.slice(0,120)"))
        await pg.evaluate("document.getElementById('book').click()");await pg.wait_for_timeout(600);await pg.screenshot(path='/tmp/book.png')
        print(await pg.evaluate("document.getElementById('card').innerText"))

        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
