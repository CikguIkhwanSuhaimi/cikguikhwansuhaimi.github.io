import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8818),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        await pg.goto('http://127.0.0.1:8818/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<30;i++)__t.update(1/30)}")
        await pg.click('#turrets button[data-i="5"]');await pg.evaluate("()=>{for(let i=0;i<100;i++)__t.update(1/30)}");await pg.wait_for_timeout(200)
        await pg.click('#turrets button[data-i="3"]');await pg.wait_for_timeout(50)
        r=await pg.evaluate("""()=>{const o=[];__t.interior.children.forEach((m,i)=>{if(i>=121)o.push([i,m.geometry&&m.geometry.type,m.material&&m.material.type,m.material&&m.material.color&&m.material.color.getHexString(),[m.position.x,m.position.y,m.position.z].map(v=>+v.toFixed(2)),m.geometry&&m.geometry.parameters?JSON.stringify(m.geometry.parameters).slice(0,60):''])});return o}""")
        for x in r:print(x)
        await b.close()
asyncio.run(main())
