import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8874),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8874/index.html');await pg.wait_for_timeout(1000)
        await pg.mouse.click(200,300);await pg.wait_for_timeout(500)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        q="(()=>{const E=__t.ENG;return [__t.state,__t.AC&&__t.AC.state,E.g&&+E.g.gain.value.toFixed(3),E.e.map(x=>Math.round(x.o.frequency.value)),__t.droneG&&+__t.droneG.gain.value.toFixed(3),__t.wGain&&+__t.wGain.gain.value.toFixed(3),Math.round(__t.P.v||0),__t.tkPh]})()"
        for k in range(6):
            await pg.evaluate("(()=>{for(let i=0;i<120;i++)__t.update(1/30);})()");await pg.wait_for_timeout(1200);print(await pg.evaluate(q))
        print(errs)
asyncio.run(main())
