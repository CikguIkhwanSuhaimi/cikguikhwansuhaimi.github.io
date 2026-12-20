import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8873),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        pg.on('console',lambda m: errs.append('C:'+m.text[:200]) if m.type=='warning' else None)
        await pg.goto('http://127.0.0.1:8873/index.html');await pg.wait_for_timeout(1000)
        await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(200)
        await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(4000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        await pg.evaluate("document.getElementById('th_bob').click()");await pg.wait_for_timeout(1500)
        print('DE',await pg.evaluate("[__t.DE,__t.HE.on,__t.CREW.map(c=>c.full).join(',')]"))
        await pg.wait_for_timeout(300)
        for i in range(3):
            await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|TARGET|PLAN|PICK/i.test(b.textContent)&&b.id!=='bk'){b.click();return}})()");await pg.wait_for_timeout(800)
            if await pg.evaluate("!!document.getElementById('mi')"):break
        await pg.click('#go');await pg.wait_for_timeout(1500)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1200);await run(10)
        await pg.evaluate("__t.setW('clear');__t.startLanding()");await run(2)
        print('DE peel',await pg.evaluate("[__t.landPh,__t.LC.peel,__t.LC.Dp.toFixed(0),__t.wingmen.length]"))
        for T in (8,20,35,55,75):
            await pg.evaluate("(T)=>{const t=__t;while(t.LCK<T)t.update(1/30);}",T);await pg.wait_for_timeout(500);await pg.screenshot(path=f'/tmp/lcde_{T:03d}.png')
        while await pg.evaluate("__t.landPh")=='peel': await run(2)
        await run(20);print('end',await pg.evaluate("[__t.state,__t.landPh]"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
