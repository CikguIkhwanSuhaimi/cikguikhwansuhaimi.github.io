import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8826),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8826/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1500);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(2500)
        for i,n in [(0,"top"),(5,"chin"),(4,"tail"),(6,"chk"),(2,"wl"),(3,"wr")]:
            await pg.evaluate("(i)=>{document.querySelector('[data-i=\"'+i+'\"]').click()}",i);await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'/tmp/t_{n}.png')

        await pg.evaluate("()=>{document.querySelector('[data-i=\"6\"]').click()}");await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{__t.sv(1.2,0.1)}");await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/t_side.png')
        await pg.evaluate("()=>{document.querySelector('[data-i=\"1\"]').click()}");await pg.wait_for_timeout(700)
        await pg.evaluate("()=>{__t.sv(0.5,0.3)}");await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/t_ball.png')
        await pg.evaluate("()=>{__t.sv(-1.4,0.05)}");await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/t_ball2.png')
        await pg.keyboard.down(' ')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
