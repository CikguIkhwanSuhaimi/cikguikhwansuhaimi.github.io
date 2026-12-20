import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8863),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8863/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        await pg.evaluate("__t.setW('clear');__t.ev(\"SET.tlv='turret'\");__t.startLanding()")
        await pg.evaluate("(()=>{for(let i=0;i<50;i++)__t.update(1/30);})()")
        await pg.click('#extbtn');await pg.wait_for_timeout(300)
        for T in [6,14,22,34,50,70,80]:
            await pg.evaluate("(T)=>{const t=__t;while(t.LCK<T)t.update(1/30);}",T)
            await pg.wait_for_timeout(600);await pg.screenshot(path=f'/tmp/lx_{T:03d}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
