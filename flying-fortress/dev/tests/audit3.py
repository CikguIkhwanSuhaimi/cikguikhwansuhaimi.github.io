import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8977),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8977/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/m_de.png')
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(3)
        Y={0:[(0,10),(0,25)],1:[(60,-20),(-60,-20)]}
        for t,L in Y.items():
            await pg.evaluate("__t.setTurret(%d)"%t);await run(.5)
            for k,(y,p) in enumerate(L):
                await pg.evaluate("__t.look(%f*Math.PI/180,%f*Math.PI/180)"%(y,p));await run(.25);await pg.wait_for_timeout(250);await pg.screenshot(path='/tmp/av%d_%d.png'%(t,k))
                if t==1:
                    await pg.evaluate("bomber_hide=__t.ev('bomber').traverse(o=>{if(o.material&&!o.isSprite){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.transparent)m.visible=false;});}})");await pg.wait_for_timeout(250);await pg.screenshot(path='/tmp/av%d_%dn.png'%(t,k))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
