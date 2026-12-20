import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8832),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8832/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(2500)
        r=await pg.evaluate("""async()=>{const T=__t;for(let i=0;i<6;i++)T.spawnFighter(['head','rear','side'][i%3]);
          const sk=T.fighters.map(f=>+(f.sk||0).toFixed(2));await new Promise(r=>setTimeout(r,45000));
          return {sk,P:[T.P.hp|0],w:T.wingmen.map(w=>w.hp|0),f:T.fighters.map(f=>f.state+':'+f.mode+':'+(f.hp|0))}}""")
        print(r);print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
