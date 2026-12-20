import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8802),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8802/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{const t=window.__t;for(let k=0;k<30;k++)t.update(1/30)}")
        # kamera luar pada wingman 1 dekat, tengok senapang
        await pg.evaluate("()=>{const t=window.__t;t.setExt(1,2.4,.25,.32,0);for(let k=0;k<5;k++)t.update(1/30)}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='t_ext_a.png')
        await pg.evaluate("()=>{const t=window.__t;t.setExt(1,0.6,.12,.3,0);for(let k=0;k<5;k++)t.update(1/30)}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='t_ext_b.png')
        # latihan: tengok radio selepas roll call
        txt=await pg.evaluate("document.getElementById('radio').innerText")
        print(txt[:300])
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
