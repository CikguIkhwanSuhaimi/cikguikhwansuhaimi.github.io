import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8783),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8783/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.click('#go');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{const t=window.__t;t.setTurret(0,false);
          for(let i=0;i<60;i++){const x=(Math.random()<.5?-1:1)*(3+Math.random()*9);t.hitFleet(t.P,new t.V3(x,(Math.random()<.5?.4:-.4),-2.5+Math.random()*5),1);}
          for(let i=0;i<150;i++)t.update(1/30);
          return {holes:t.camp.holes.length}}""")
        print(r);await pg.wait_for_timeout(300);await pg.screenshot(path='h_top.png')
        r=await pg.evaluate("""()=>{const t=window.__t;t.setTurret(2,false);for(let i=0;i<5;i++)t.update(1/30);return 1}""")
        await pg.wait_for_timeout(300);await pg.screenshot(path='h_waist.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
