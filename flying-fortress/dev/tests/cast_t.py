import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8998),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8998/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await pg.evaluate("__t.ev(\"weather='clear';applyWeather('clear')\")")
        info="__t.ev('[tkPh,CAST.L.map(w=>w.cst&&(w.cst.ph||w.cst.mode)+\\\":\\\"+Math.round(w.m.position.z)+\\\"/\\\"+Math.round(w.m.position.y)).join(\\\" \\\")]')"
        k=0
        for t,view in [(1,'ck'),(6,'ext1'),(9,'tail'),(16,'ck'),(22,'tail'),(28,'ext2')]:
            await run(t-(0 if k==0 else prev));prev=t
            if view=='ck':await pg.evaluate("__t.setCkView(true)")
            elif view=='tail':await pg.evaluate("__t.setCkView(false);__t.setTurret(%d)"%(4 if sys.argv[1]=='us' else 0));await pg.evaluate("__t.look(Math.PI*(%s),-.12)"%('0' if sys.argv[1]=='us' else '1'))
            elif view=='ext1':await pg.evaluate("__t.setExt(0,2.9,.25,1.6,0)")
            else:await pg.evaluate("__t.setExt(0,0.4,.35,2.2,0)")
            await run(.1);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/cs%d.png'%k);print(t,await pg.evaluate(info));k+=1
            await pg.evaluate("__t.ev('ext=false;document.body.classList.remove(\"ext\")')")
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
