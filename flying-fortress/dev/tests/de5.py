import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8885),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8885/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/m_de.png')
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/ck1.png');print('ck',await pg.evaluate("__t.ckOn"))
        await run(9);await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/ck2.png')
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(3)
        await pg.evaluate("__t.setCkView(true)");await run(.5);await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/ck3.png');print('ck3',await pg.evaluate("__t.ckOn"))
        await pg.evaluate("__t.setCkView(false)");await run(.3)
        await pg.evaluate("__t.setExt(0,.35,.1,.55)");await run(.2);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/cr1.png')
        await pg.evaluate("__t.setExt(0,1.8,.25,.45)");await run(.2);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/cr2.png')
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
