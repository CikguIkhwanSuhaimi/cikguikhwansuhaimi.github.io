import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8827),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8827/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        await pg.evaluate("()=>{document.querySelector('[data-i=\"5\"]').click()}");await pg.wait_for_timeout(600)
        for n,(y,pt) in {'a':(.7,0),'b':(-.7,0),'c':(0,-.5),'d':(0,.5),'e':(1.1,-.2)}.items():
            await pg.evaluate("([y,p])=>__t.sv(y,p)",[y,pt]);await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'/tmp/c_{n}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
