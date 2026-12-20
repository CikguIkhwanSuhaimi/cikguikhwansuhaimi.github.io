import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8784),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8784/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.click('#go');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{const t=window.__t;const w=t.wingmen[0];
          w.e=[0,0,100,0];t.applyWeather&&0;
          for(let i=0;i<4;i++)w.e[i]=i===2?60:0;
          w.base.z=900;
          for(let i=0;i<30*40;i++)t.update(1/30);
          const w1=t.wingmen[1];
          return {st:w.state,endk:w.endk,cause:w.cause,ok:w.ok,w1:w1.state}}""")
        print('ditch',r)
        await pg.click('#mapbtn');await pg.wait_for_timeout(900);await pg.screenshot(path='m_live.png')
        r=await pg.evaluate("""()=>{const t=window.__t;t.endMission('land');return JSON.stringify({fort:t.camp.fort,mem:t.camp.mem,log:t.camp.log,tg:t.camp.tg})}""")
        print(r)
        await pg.wait_for_timeout(500)
        txt=await pg.evaluate("document.getElementById('card').innerText.slice(0,700)")
        print(txt)
        await pg.screenshot(path='m_deb.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
