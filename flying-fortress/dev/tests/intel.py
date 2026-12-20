import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8844),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8844/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,20)).join(' | ')"))
        await pg.evaluate("document.getElementById('th_eur').click()");await pg.wait_for_timeout(800)
        print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,20)).join(' | ')"))
        for i in range(3):
            print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,18)).join(' | ')"))
            await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|TARGET|PLAN/i.test(b.textContent)&&b.id!=='bk'){b.click();return}})()");await pg.wait_for_timeout(800)
            if await pg.evaluate("!!document.getElementById('mi')"):break
        print(await pg.evaluate("document.getElementById('mi')?document.getElementById('mi').innerText:'no mi'"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
