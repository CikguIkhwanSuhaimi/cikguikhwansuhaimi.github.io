import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8970),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8970/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/m_de.png')
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(2)
        await pg.evaluate("__t.ev(\"weather='night';applyWeather('night')\")")
        for k in range(4):
            await run(10)
            r=await pg.evaluate("__t.ev('[Math.round(rs),state,FLK.bl.length,FLKV?FLKV.bm.count:-1,FLKV?FLKV.sm.count:-1,FLK.cone,Math.round(AL),FLK.eng,P.hp|0,weather,FLK.tr.filter(q=>q.az!==undefined).length]')");print(k,r)
            if k in(1,2,3):
                await pg.evaluate("__t.setExt(0,2.6,-.25,1.2,0)");await run(.1);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/sl%d.png'%k)
        print(await pg.evaluate("__t.VOX.miss"))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
