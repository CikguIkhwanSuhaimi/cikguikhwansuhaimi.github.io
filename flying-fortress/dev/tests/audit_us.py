import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8981),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8981/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        pass
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(3);await pg.evaluate("__t.ev(\"weather='clear';applyWeather('clear')\")");await run(1)
        Y={0:[(0,10),(90,10),(180,15),(0,60)],1:[(0,-30),(90,-20),(180,-20),(0,-80)],2:[(0,0),(-40,10),(40,-15),(0,30)],3:[(0,0),(40,10),(-40,-15),(0,30)],4:[(0,0),(30,10),(-30,-15),(0,30)],5:[(0,-10),(40,0),(-40,-20),(0,10)],6:[(0,0),(30,0),(-20,-15),(0,15)],7:[(0,30),(30,40),(-30,40),(0,60)]}
        for t,L in Y.items():
            await pg.evaluate("__t.setTurret(%d)"%t);await run(.5)
            for k,(y,p) in enumerate(L):
                await pg.evaluate("__t.look(%f*Math.PI/180,%f*Math.PI/180)"%(y,p));await run(.25);await pg.wait_for_timeout(250);await pg.screenshot(path='/tmp/us%d_%d.png'%(t,k))
        await pg.evaluate("__t.setCkView(true)");await run(.5)
        for k,(y,p) in enumerate([(0,-5),(60,-10),(-60,-10),(0,20)]):
            await pg.evaluate("__t.look(%f*Math.PI/180,%f*Math.PI/180)"%(y,p));await run(.25);await pg.wait_for_timeout(250);await pg.screenshot(path='/tmp/us9_%d.png'%k)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
