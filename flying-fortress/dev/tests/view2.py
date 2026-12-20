import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8825),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8825/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        await pg.evaluate("()=>{document.querySelector('[data-i=\"0\"]').click()}");await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{__t.sv(0,25)}");await pg.wait_for_timeout(600)
        await pg.screenshot(path='/tmp/v_top.png')
        await pg.evaluate("()=>{document.querySelector('[data-i=\"5\"]').click()}");await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/v_chin.png')
        await pg.evaluate("()=>{document.querySelector('[data-i=\"6\"]').click()}");await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/v_chk.png')
        await pg.evaluate("()=>{document.querySelector('[data-i=\"4\"]').click()}");await pg.wait_for_timeout(600)
        await pg.screenshot(path='/tmp/v_tail.png')
        ctx=await b.new_context(viewport={'width':844,'height':390});q=await ctx.new_page();q.on('pageerror',lambda e:errs.append(str(e)))
        await q.goto('http://127.0.0.1:8825/index.html');await q.wait_for_timeout(1000);await q.click('#endl');await q.wait_for_timeout(3000)
        await q.evaluate("()=>{document.querySelector('[data-i=\"0\"]').click();__t.sv(60,20)}");await q.wait_for_timeout(700)
        await q.screenshot(path='/tmp/v_land.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
