import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8898),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8898/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear');__t.setTurret(2,false);for(let i=0;i<4;i++)__t.spawnFighter('high')")
        for k in range(3):
            await pg.evaluate("(()=>{for(let i=0;i<30*1;i++){const f=__t.fighters[0];if(f){f.state='fly';f.m.position.set(-550,30,-150+i*4);f.vel.set(0,0,120);}__t.update(1/30);}})()");await pg.wait_for_timeout(500)
            print(await pg.evaluate("[document.getElementById('k13').style.display,document.getElementById('k13').style.transform,document.getElementById('k13r').textContent]"))
            await pg.screenshot(path=f'/tmp/k{k}.png')
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
