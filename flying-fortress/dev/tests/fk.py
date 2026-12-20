import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8881),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8881/index.html');await pg.wait_for_timeout(1200)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(500)
        print(await pg.evaluate("[__t.FLK.tr.length,__t.FLK.tgH,__t.curTh]"))
        for i in range(70):
            r=await pg.evaluate("(()=>{for(let i=0;i<60;i++)__t.update(1/30);const P=__t.P;return [__t.rstate,+__t.rs.toFixed(0),__t.FLK.eng,+__t.flakRate.toFixed(2),__t.FLK.sh.length,__t.FLK.nb||0,__t.FLK.nh||0,P.hp|0,__t.fleet.map(t=>t.ok?1:0).join(''),__t.state]})()")
            if i%3==0 or r[2]>0:print(i*2,r)
            if r[9]!='play':break
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
