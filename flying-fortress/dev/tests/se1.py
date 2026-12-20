import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8864),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8864/index.html');await pg.wait_for_timeout(2200);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        for nm,d in [('jan',"Date.UTC(1943,0,20)"),('jul',"Date.UTC(1943,6,10)"),('oct',"Date.UTC(1943,9,10)")]:
            await pg.evaluate(f"__t.ev(\"endless=false;camp=camp||{{}};camp.date={d};curTh='eur'\")")
            await pg.evaluate("__t.setW('clear');__t.ev(\"SET.tlv='turret'\");__t.startLanding()")
            await pg.evaluate("(()=>{for(let i=0;i<30*40;i++)__t.update(1/30);})()")
            await pg.wait_for_timeout(500);await pg.screenshot(path=f'/tmp/se_{nm}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
