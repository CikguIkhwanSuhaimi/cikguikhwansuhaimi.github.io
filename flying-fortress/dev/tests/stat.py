import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
port=int(sys.argv[1])
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':200,'height':400});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear');window.__k=0;")
        r=[]
        for k in range(10):
            await pg.evaluate("(()=>{for(let i=0;i<30*40;i++){__t.update(1/30);if(__t.fighters.filter(f=>f.state==='fly').length<3)__t.spawnFighter(['head','tail','high'][(Math.random()*3)|0]);}})()")
        print(await pg.evaluate("[__t.stats.kills,__t.stats.lost]"))
        print(errs[:2] or 'NO PAGE ERRORS')
asyncio.run(main())
