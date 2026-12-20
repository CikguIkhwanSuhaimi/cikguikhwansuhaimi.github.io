import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8837),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8837/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(500)
        await pg.evaluate("document.getElementById('eur')&&document.getElementById('eur').click()");await pg.wait_for_timeout(800)
        for tg in [0,4,8,12]:
          r=await pg.evaluate("""(tg)=>{const t=window.__t;t.launch({t:tg,wx:'clear',wd:{x:.15,y:0},fr:[{f:.3,wx:'over'}]},1,1);const s0=t.fuelG();
            let T=0,ev=[];for(let i=0;i<30*900;i++){t.update(1/30);T+=1/30;if(t.state!=='play')break;}const g=t.fuelG();return [tg,Math.round(T),t.state,+g[0].toFixed(2),Math.round(g[1]*g[2]),g[5],JSON.stringify(g[4])]}""",tg)
          print(r)
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
