import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8769),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type=='error' else None)
        await pg.goto('http://127.0.0.1:8769/index.html');await pg.wait_for_timeout(1200)
        await pg.screenshot(path='m0.png')
        await pg.click('#wx button[data-w="haze"]');await pg.wait_for_timeout(200)
        await pg.click('#wx button[data-w="over"]');await pg.wait_for_timeout(200)
        await pg.screenshot(path='m0b.png')
        await pg.click('#wx button[data-w="clear"]')
        await pg.click('#go');await pg.wait_for_timeout(800)
        # enam turret
        for i in range(6):
            await pg.click(f'#turrets button[data-i="{i}"]')
            await pg.evaluate("()=>{const t=window.__t;for(let k=0;k<30;k++)t.update(1/30);}")
            await pg.wait_for_timeout(250)
            await pg.screenshot(path=f'tu{i}.png')
        # kapal terbang musuh dalam pandangan: spawn dan lompat masa, screenshot atas
        await pg.click('#turrets button[data-i="4"]')
        await pg.evaluate("()=>{const t=window.__t;t.spawnFighter('rear');t.spawnFighter('rear');for(let k=0;k<200;k++)t.update(1/30);}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='en0.png')
        print(await pg.evaluate("()=>JSON.stringify(window.__t.fighters.map(f=>({m:f.mode,d:Math.round(f.m.position.length())})))"))
        print('\n'.join(errs[:10]) or 'NO ERRORS');await b.close()
asyncio.run(main())
