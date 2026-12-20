import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8785),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8785/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw')
        for n in range(3):
            if n==0:
                await pg.evaluate("()=>{const c=window.__t.camp;c.fort[0].out=2;c.fort[2].gen=2;}")
            await pg.click('#go');await pg.wait_for_timeout(300)
            r=await pg.evaluate("""()=>{const t=window.__t;for(let i=0;i<30*20;i++)t.update(1/30);
              t.applyWeather('fog');for(let i=0;i<30*5;i++)t.update(1/30);
              return {st:t.wingmen.map(w=>w.state+':'+w.name),fl:t.fleet.filter(x=>x.ok).length,fogd:document.getElementById('fort').textContent}}""")
            print(n,r)
            await pg.evaluate("()=>window.__t.endMission('land')");await pg.wait_for_timeout(400)
            t=await pg.evaluate("document.getElementById('card').innerText")
            print([l for l in t.split('\n') if 'ganti' in l or 'Helang' in l or 'Layang' in l][:4])
            await pg.evaluate("()=>{const b=[...document.querySelectorAll('#card button')];b[b.length-1].click()}");await pg.wait_for_timeout(300)
            txt=await pg.evaluate("document.getElementById('card').innerText.slice(0,500)")
            if n==0:print(txt)
            await pg.click('#tomap');await pg.wait_for_timeout(200)
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
