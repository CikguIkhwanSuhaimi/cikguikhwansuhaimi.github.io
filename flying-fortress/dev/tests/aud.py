import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8980),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});await pg.add_init_script(path='/home/claude/t/meter.js');errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8980/index.html');await pg.wait_for_timeout(1000)
        await pg.mouse.click(200,400);await pg.wait_for_timeout(500)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000);await pg.mouse.click(200,400)
        await pg.wait_for_timeout(8000);print('MENU');print(await pg.evaluate("__Mrep()"));await pg.evaluate("for(const k in __M){const c=__M[k];c.sum=0;c.n=0;c.act=0;c.pk=0;}")
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        await pg.wait_for_timeout(15000);print('TAKEOFF');print(await pg.evaluate("__Mrep()"));await pg.evaluate("for(const k in __M){const c=__M[k];c.sum=0;c.n=0;c.act=0;c.pk=0;}")
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(2000)
        fb=await pg.query_selector('#fire');bb=await fb.bounding_box()
        for k in range(10):
            await pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);await pg.mouse.down();await pg.wait_for_timeout(1500);await pg.mouse.up();await pg.wait_for_timeout(4500)
        print('PLAY',await pg.evaluate("[state,fighters.length]") if False else '');print(await pg.evaluate("__Mrep()"))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
