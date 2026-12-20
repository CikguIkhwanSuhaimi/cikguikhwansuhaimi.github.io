import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8791),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8791/index.html');await pg.wait_for_timeout(1200)
        await pg.screenshot(path='y_menu2.png')
        await pg.click('#endl');await pg.wait_for_timeout(500)
        r=await pg.evaluate("""()=>{const t=window.__t;for(let i=0;i<30*10;i++)t.update(1/30);t.nextLeg();for(let i=0;i<30*20;i++)t.update(1/30);return [t.endLeg,t.rstate,t.state,t.camp.m]}""")
        print('leg',r)
        await pg.evaluate("()=>window.__t.endMission('down')");await pg.wait_for_timeout(400)
        print((await pg.evaluate("document.getElementById('card').innerText")).replace(chr(10),' | ')[:260])
        await pg.click('#bk');await pg.wait_for_timeout(500)
        print('after menu', await pg.evaluate("[window.__t.state, window.__t.camp.m]"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
