import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type in('error','warning') else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8765/index.html')
        await pg.wait_for_timeout(1500)
        await pg.screenshot(path='s1.png')
        await pg.click('#go')
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='v0.png')
        await pg.wait_for_timeout(14000)
        for i in range(4):
            await pg.click('#turrets button[data-i="%d"]'%i)
            await pg.evaluate("document.getElementById('fire').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:5}))")
            await pg.wait_for_timeout(1500)
            await pg.screenshot(path='v%d.png'%(i+1))
        await pg.wait_for_timeout(8000)
        await pg.screenshot(path='v5.png')
        print('\n'.join(errs[:20]) or 'NO CONSOLE ERRORS')
        await b.close()
asyncio.run(main())
