import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8997),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8997/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(2)
        await pg.evaluate("__t.ev(\"weather='clear';applyWeather('clear')\")")
        print(await pg.evaluate("__t.ev('[wingmen[0].m.userData.fol&&wingmen[0].m.userData.fol.length,P.m.userData.fol&&P.m.userData.fol.length]')"))
        for k,y in enumerate([1.57,-1.57]):
            await pg.evaluate("__t.ev('wingmen[0].gunners[2].aimV=new THREE.Vector3(-1,0,%s).normalize();wingmen[0].gunners[2].aimT=3;wingmen[0].gunners[3].aimV=new THREE.Vector3(1,0,%s).normalize();wingmen[0].gunners[3].aimT=3')"%( '-1' if k==0 else '1','-1' if k==0 else '1'))
            await run(1)
            await pg.evaluate("__t.setExt(1,%f,.15,.32,0)"%y);await run(.1);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/fol%d.png'%k)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
