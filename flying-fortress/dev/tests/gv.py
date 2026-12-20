import asyncio, http.server, threading, functools, base64, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8885),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8885/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        for k,W in enumerate(sys.argv[1].split(',')):
            await pg.evaluate(f"__t.setW('{W}');(()=>{{for(let i=0;i<20;i++)__t.update(1/30);}})()")
            d=await pg.evaluate("""(()=>{const T=__t.THREE,cam=new T.PerspectiveCamera(52,390/866,1,40000);cam.position.set(0,-25,0);cam.lookAt(0,-5000,-2500);const hid=[];__t.scene.traverse(o=>{if(o.isSprite&&o.visible){o.visible=false;hid.push(o);}});__t.renderer.render(__t.scene,cam);hid.forEach(o=>o.visible=true);return __t.renderer.domElement.toDataURL('image/png');})()""")
            open(f'/tmp/gv{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(await pg.evaluate("[__t.AL]"),errs or 'NO PAGE ERRORS')
asyncio.run(main())
