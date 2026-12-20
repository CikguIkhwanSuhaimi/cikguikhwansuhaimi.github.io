import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8795),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8795/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.screenshot(path='m_0.png')
        await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.screenshot(path='m_1.png')
        print((await pg.evaluate("document.getElementById('mi').innerText")).replace(chr(10),' | '))
        await pg.click('#go');await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{const t=window.__t;for(let i=0;i<30*40;i++)t.update(1/30);}")
        await pg.click('#mapbtn');await pg.wait_for_timeout(700);await pg.screenshot(path='m_2.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
