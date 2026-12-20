import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8856),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8856/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        await pg.evaluate("window.__RL=[];new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>__RL.push(n.textContent)))).observe(document.getElementById('radio'),{childList:true})")
        for k in range(14):
            await pg.evaluate("(()=>{for(let i=0;i<30*15;i++)__t.update(1/30);})()");await pg.wait_for_timeout(1200)
        t=await pg.evaluate("__RL")
        print([l for l in t if 'xygen' in l or 'okay' in l or 'heated' in l or 'mask' in l.lower()][:14]);print(await pg.evaluate("document.getElementById('altl').textContent"))
        await pg.screenshot(path='/tmp/o2.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
