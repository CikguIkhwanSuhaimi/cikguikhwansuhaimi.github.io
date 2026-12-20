import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8787),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        pg.on('console',lambda m:print('C',m.text[:200]));pg.on('pageerror',lambda e:print('E',e))
        await pg.goto('http://127.0.0.1:8787/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.click('#go');await pg.wait_for_timeout(300)
        r=await pg.evaluate("()=>{const t=window.__t;t.setExt(0,1.57,.12,.55);t.update(1/30);return [document.body.className,Object.keys(t).join(',').slice(0,300),t.extList().length]}")
        print(r)
        await b.close()
asyncio.run(main())
