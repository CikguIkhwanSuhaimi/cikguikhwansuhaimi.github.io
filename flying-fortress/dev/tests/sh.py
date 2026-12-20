import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8903),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8903/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.P.hull=55;__t.P.e[2]=0;__t.wingmen[1].ok=false;__t.wingmen[2].hull=30;__t.startLanding()")
        await pg.evaluate("(()=>{for(let i=0;i<30*50;i++)__t.update(1/30);})()");await pg.wait_for_timeout(800)
        await pg.screenshot(path='/tmp/sh1.png')
        print(await pg.evaluate("[__t.state,__t.endLeg,!!document.getElementById('shgo')]"))
        await pg.click('#shgo');await pg.wait_for_timeout(1500)
        print(await pg.evaluate("[__t.state,Math.round(__t.P.hull),__t.P.e.join(','),__t.wingmen.map(w=>w.ok+':'+Math.round(w.hull)).join(' ')]"))
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        print(await pg.evaluate("[__t.state,__t.rstate,Math.round(__t.P.hull)]"))
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
