import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8798),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8798/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(600)
        for i in range(6):
            await pg.evaluate("(i)=>{const t=window.__t;t.setTurret(i);for(let k=0;k<12;k++)t.update(1/30);}",i)
            await pg.wait_for_timeout(350);await pg.screenshot(path=f't_{i}.png')
        for i in (2,0,5):
            await pg.evaluate("(i)=>{const t=window.__t;t.setTurret(i)}",i)
            await pg.evaluate("()=>document.getElementById('fire').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}))")
            await pg.evaluate("()=>{const t=window.__t;for(let k=0;k<20;k++)t.update(1/30)}")
            await pg.evaluate("()=>document.getElementById('fire').dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}))")
        print(await pg.evaluate("window.__t.stats.shots"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
