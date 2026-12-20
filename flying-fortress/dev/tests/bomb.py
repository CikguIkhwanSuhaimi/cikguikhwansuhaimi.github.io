import asyncio, http.server, threading, functools, base64, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8881),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8881/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        T=sys.argv[1] if len(sys.argv)>1 else '0'
        await pg.evaluate('window.__fov='+(sys.argv[2] if len(sys.argv)>2 else '52'))
        await pg.evaluate(f"__t.setW('clear');__t.mis.t={T};__t.fighters.slice().forEach(f=>f.m.visible=false);__t.beginBomb();__t.setTurret(1,false)")
        run=lambda s: pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        print(await pg.evaluate("[__t.tgtG&&__t.tgtG.userData.type,!!(__t.tgtG&&__t.tgtG.userData.smk)]"))
        for k,s in enumerate([30,12,6]):
            await run(s);await pg.evaluate("__t.fighters.slice().forEach(f=>f.m.visible=false)")
            d=await pg.evaluate("""(()=>{const T=__t.THREE,g=__t.tgtG;if(!g)return null;const cam=new T.PerspectiveCamera(window.__fov||52,390/866,1,9000);cam.position.set(0,-25,0);cam.lookAt(0,g.position.y,g.position.z);__t.renderer.render(__t.scene,cam);return __t.renderer.domElement.toDataURL('image/png');})()""")
            if d:open(f'/tmp/bm{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
            print(k,await pg.evaluate("__t.tgtG&&[Math.round(__t.tgtG.position.z),__t.tgtG.userData.cols.length,__t.tgtG.userData.nImp||0]"))
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
