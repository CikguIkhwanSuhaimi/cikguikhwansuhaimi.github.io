import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8865),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8865/index.html');await pg.wait_for_timeout(2200);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        await pg.evaluate("__t.ev(\"endless=false;camp=camp||{};ensureCamp();camp.date=camp.date||Date.UTC(1943,0,20)\")")
        await pg.evaluate("__t.setW('clear');__t.startLanding()")
        await pg.evaluate("__t.ev(\"wingmen[0].hull=60;wingmen[0].wl=70;wingmen[1].hull=20;wingmen[2].e[0]=0\")")
        await pg.evaluate("(()=>{for(let i=0;i<30*400&&__t.state==='landing';i++)__t.update(1/30);})()")
        print(await pg.evaluate("__t.ev(\"JSON.stringify(camp.fort.slice(0,4))\")"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
