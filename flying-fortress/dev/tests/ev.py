import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8901),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8901/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear');__t.setTurret(2,false);const E=__t.EV;E.dir=1;E.t=0;E.dur=30;E.amp=11*Math.PI/180;")
        for k in range(2):
            await pg.evaluate("(()=>{for(let i=0;i<30*6;i++){__t.update(1/30);__t.EV.t=Math.min(__t.EV.t,5);}})()");await pg.wait_for_timeout(400)
            print(await pg.evaluate("[__t.EV.b*180/Math.PI]"))
            await pg.screenshot(path=f'/tmp/ev{k}.png')
        await pg.evaluate("document.getElementById('tlview').click()");await pg.evaluate("(()=>{for(let i=0;i<30*1;i++){__t.update(1/30);__t.EV.t=Math.min(__t.EV.t,5);}})()");await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/ev2.png')
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
