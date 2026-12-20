import asyncio, http.server, threading, functools, base64, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8882),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8882/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        T=sys.argv[1] if len(sys.argv)>1 else '0'
        await pg.evaluate('window.__W='+repr(sys.argv[2] if len(sys.argv)>2 else 'clear'))
        await pg.evaluate(f"__t.setW(window.__W||'clear');__t.mis.t={T};__t.fighters.slice().forEach(f=>f.m.visible=false);__t.beginBomb();__t.setTurret(1,false)")
        await pg.mouse.move(200,150);await pg.mouse.down();await pg.mouse.move(200,800,steps=14);await pg.mouse.up()
        run=lambda s: pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        print(await pg.evaluate("[__t.tgtG&&__t.tgtG.userData.type,!!(__t.tgtG&&__t.tgtG.userData.smk)]"))
        for k,s in enumerate([30,12,6]):
            await run(s);await pg.evaluate("__t.fighters.slice().forEach(f=>f.m.visible=false)")
            await pg.evaluate("(()=>{const g=__t.tgtG;if(!g)return;})()");await pg.wait_for_timeout(400);await pg.screenshot(path=f'/tmp/bg{k}.png')
            print(k,await pg.evaluate("__t.tgtG&&[Math.round(__t.tgtG.position.z),__t.tgtG.userData.cols.length,__t.tgtG.userData.nImp||0]"))
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
