import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8780),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8780/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw');await pg.wait_for_timeout(200)
        r=await pg.evaluate("""()=>{const t=window.__t;t.launch({t:3,wx:'over'},1,1);t.P.e[0]=t.P.e[1]=t.P.e[2]=t.P.e[3]=0;
          const log=[];let T=0;for(let i=0;i<30*400;i++){t.update(1/30);T+=1/30;if(i%900===0)log.push([Math.round(T),Math.round(t.AL),t.state]);if(t.state==='end')break;}
          return {T:Math.round(T),log,m:t.camp.m,P:t.camp.P,crew:t.camp.crew.map(c=>c.full+':'+c.out)};}""")
        print(json.dumps(r));await pg.wait_for_timeout(300);await pg.screenshot(path='f_ditch.png')
        await pg.click('#go2');await pg.wait_for_timeout(200)
        await pg.reload();await pg.wait_for_timeout(600);await pg.screenshot(path='f_intro2.png')
        print('cont btn',await pg.evaluate("!!document.getElementById('cont')"))
        await pg.click('#cont');await pg.wait_for_timeout(200)
        print(await pg.evaluate("document.querySelector('.sub').textContent"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
