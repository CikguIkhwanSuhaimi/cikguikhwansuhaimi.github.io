import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8911),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8911/index.html');await pg.wait_for_timeout(1000)
        await pg.evaluate("""window.__L=[];new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.textContent)__L.push(n.textContent)}))}).observe(document.getElementById('radio'),{childList:true});""")
        await pg.evaluate("__t.camp.th='eur';__t.launch({t:10,wx:'clear'},2,2)");await pg.wait_for_timeout(800)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        run=lambda s: pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(20);await pg.evaluate("__t.P.e[0]=0;__t.P.e[1]=0;window.__rsSet=1;__t.rs=__t.rs+ (0);__t.fuel=.12")
        await run(40);await pg.evaluate("__t.SG.div={to:'Switzerland',fld:'Dubendorf',T:5};__t.SG.on=true")
        await run(70)
        for k in range(0):
            await pg.evaluate("if(__t.SG.on&&!__t.SG.div){__t.SG.decT=0;}");await run(15);print(await pg.evaluate("[Math.round(__t.P.v),__t.SG.on,__t.SG.sep,!!__t.SG.div,Math.round(__t.SG.cloudT),__t.rstate,__t.sgWhere(),Math.round(__t.AL)]"))
        await run(110)
        print(await pg.evaluate("[__t.state,__t.dnCause]"))
        await run(4);await pg.screenshot(path='/tmp/sg0.png')
        await run(5);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/sg1.png')
        await run(9);await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/sg2.png')
        print(await pg.evaluate("[__t.state,__t.camp.over&&__t.camp.over.f]"))
        print(await pg.evaluate("document.getElementById('card').innerText.slice(0,900)"))
        L=await pg.evaluate("__L");print([x for x in L][-25:])
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
