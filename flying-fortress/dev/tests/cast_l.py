import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',9001),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:9001/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await pg.evaluate("__t.ev(\"weather='clear';applyWeather('clear')\")")
        info="__t.ev('[tkPh,CAST.L.map(w=>w.cst&&(w.cst.ph||w.cst.mode)+\\\":\\\"+Math.round(w.m.position.z)+\\\"/\\\"+Math.round(w.m.position.y)).join(\\\" \\\")]')"
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(2)
        await pg.evaluate("__t.ev('wingmen[1].hp=40;startLanding()')");await run(2)
        info="__t.ev('[landPh,Math.round(landT),CAST.L.map(w=>w.cst&&(w.cst.mode)+\\\":\\\"+Math.round(w.m.position.z)+\\\"/\\\"+Math.round(w.m.position.y)+\\\"/x\\\"+Math.round(w.m.position.x)).join(\\\" \\\")]')"
        prev=0;k=0
        for t,v in [(4,(3.1,.12,2.5,0)),(12,(0.0,.25,3.5,0)),(22,(2.6,.3,4,0)),(30,(1.7,.08,2,0)),(36,(3.1,.15,3,0)),(42,(2.0,.3,5,0))]:
            await run(t-prev);prev=t
            await pg.evaluate("__t.setExt(0,%f,%f,%f,%f)"%v);await run(.1);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/cs%d.png'%k);print(t,await pg.evaluate(info));k+=1
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
