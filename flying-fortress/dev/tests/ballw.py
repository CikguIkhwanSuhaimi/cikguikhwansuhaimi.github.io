import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8886),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8886/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear');__t.setTurret(1,false);__t.fighters.slice().forEach(f=>f.m.visible=false)")
        for k,(dx,dy) in enumerate([(-260,-500),(-60,-300),(260,-500)]):
            await pg.mouse.move(200,700);await pg.mouse.down();await pg.mouse.move(200+dx,700+dy,steps=14);await pg.mouse.up()
            await pg.evaluate("(()=>{for(let i=0;i<10;i++)__t.update(1/30);__t.fighters.slice().forEach(f=>f.m.visible=false);})()");await pg.wait_for_timeout(400)
            await pg.screenshot(path=f'/tmp/bw{k}.png')
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
