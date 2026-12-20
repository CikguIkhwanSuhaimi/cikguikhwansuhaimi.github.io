import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8865),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        await pg.goto('http://127.0.0.1:8865/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        await pg.evaluate("__t.setW('clear');__t.startLanding()")
        await pg.evaluate("(()=>{for(let i=0;i<50;i++)__t.update(1/30);})()")
        r=await pg.evaluate("__t.AFX.slots.map(s=>[Math.round(s.x),Math.round(s.z)])")
        print(len(r),json.dumps(r))
        print(await pg.evaluate("(()=>{const c=__t.AFX.crv;const o=[];for(let i=0;i<=20;i++){const p=c.getPointAt(i/20);o.push([Math.round(p.x),Math.round(p.z)])}return JSON.stringify(o)})()"))
        await b.close()
asyncio.run(main())
