import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8792),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        await pg.goto('http://127.0.0.1:8792/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#gar');await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.__t.setGar&&0}")
        for n,(y,pt,z) in {'a':(0.0,.4,.55),'b':(0.0,.12,.45),'c':(3.1,.3,.5)}.items():
            await pg.evaluate("([y,pt,z])=>{const t=window.__t;t.gset(y,pt,z)}",[y,pt,z])
            await pg.wait_for_timeout(500);await pg.screenshot(path='z_'+n+'.png')
        await b.close()
asyncio.run(main())
