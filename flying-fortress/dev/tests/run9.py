import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8770),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
belly=sys.argv[1]=='1'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type=='error' else None)
        await pg.goto('http://127.0.0.1:8770/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#go');await pg.wait_for_timeout(300)
        await pg.evaluate("""(belly)=>{const t=window.__t;
          if(belly){t.P.hull=20;t.P.e[0]=0;t.P.e[1]=0;}
          else{t.P.e[3]=0;}
          t.startLanding();}""",belly)
        async def step(sec,name):
            await pg.evaluate("(n)=>{const t=window.__t;for(let k=0;k<n;k++)t.update(1/30);}",int(sec*30))
            await pg.wait_for_timeout(350)
            await pg.screenshot(path=name)
            return await pg.evaluate("()=>JSON.stringify({st:window.__t.state,ph:window.__t.landPh,v:Math.round(window.__t.landV),q:window.__t.landQ,y:Math.round(window.__t.scene.children.length)})")
        pre='lb' if belly else 'ld'
        print(await step(0.6,pre+'0.png'))
        print(await step(3,pre+'1.png'))
        print(await step(12,pre+'2.png'))
        print(await step(17,pre+'3.png'))
        print(await step(2.5,pre+'4.png'))
        print(await step(6,pre+'5.png'))
        print(await step(10,pre+'6.png'))
        print('\n'.join(errs[:10]) or 'NO ERRORS');await b.close()
asyncio.run(main())
