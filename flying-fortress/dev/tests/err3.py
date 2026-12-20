import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8798),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)+' '+str(e.stack)[:600]));pg.on('console',lambda m: errs.append('C:'+m.text[:300]) if m.type in('error','warning') else None)
        await pg.goto('http://127.0.0.1:8798/index.html');await pg.wait_for_timeout(1500);await pg.click("#nw");await pg.wait_for_timeout(500);await pg.evaluate("document.getElementById('th_bob').click()");await pg.wait_for_timeout(3000)
        print('\n'.join(errs[:6]))
        await b.close()
asyncio.run(main())
