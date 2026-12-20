import asyncio, http.server, threading, functools,sys,json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8883),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8883/index.html');await pg.wait_for_timeout(1000)
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(3500);await pg.mouse.click(10,10);await pg.wait_for_timeout(500)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        for i in range(60):
            await pg.wait_for_timeout(200)
            if await pg.evaluate("__t.VOX.st===2"):break
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(600)
        print('vox',await pg.evaluate("[__t.VOX.st,Object.keys(__t.VOX.buf).length]"))
        for k in range(int(sys.argv[1]) if len(sys.argv)>1 else 40):
            await pg.evaluate("(()=>{for(let i=0;i<90;i++)__t.update(1/30);})()");await pg.wait_for_timeout(120)
            if await pg.evaluate("__t.state")!='play':break
        r=await pg.evaluate("[__t.VOX.hit||0,__t.VOX.miss||[]]")
        print('hit',r[0],'miss',len(r[1]));print('\n'.join(sorted(set(r[1]))))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
