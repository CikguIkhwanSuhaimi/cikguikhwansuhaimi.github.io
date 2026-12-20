import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8788),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8788/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw')
        await pg.evaluate("()=>{const c=window.__t.camp;c.m=20;c.crew.forEach(r=>{r.xp=4});}")
        await pg.click('#go');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{const t=window.__t;let n=0,tot=0;for(let m=0;m<20;m++){const before=t.fighters.length;t.fighters.slice().forEach(f=>{});
          // count ace probability by spawning 40 per trial over 5 trials with aceOn reset via launch not possible; just spawn 40 once
        }
        for(let i=0;i<60;i++){t.spawnFighter('rear');}
        const a=t.fighters.filter(f=>f.ace);return {tot:t.fighters.length,aces:a.length,kids:a.map(f=>f.m.children.length)}}""")
        print(r)
        r=await pg.evaluate("""()=>{const t=window.__t;t.endMission('land');return t.camp.crew.map(c=>c.full+':'+c.xp)}""")
        print(r)
        await pg.wait_for_timeout(300)
        print((await pg.evaluate("document.getElementById('card').innerText")).count('naik pangkat'))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
