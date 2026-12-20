import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8944),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""(()=>{const T=__t.THREE,w=__t.bomber;w.userData.gunGrp.visible=true;w.userData.gunPiv[5].visible=window._h5||false;const cam=new T.PerspectiveCamera(40,390/866,.5,9000);cam.position.set(%s);cam.lookAt(%s);__t.renderer.render(__t.scene,cam);return __t.renderer.domElement.toDataURL('image/png');})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8944/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        await pg.evaluate("__t.setW('clear');(()=>{for(let i=0;i<30*3;i++)__t.update(1/30);})()")
        shots=[('a','-30,0,0','0,-1,0')]
        d=await pg.evaluate(JS%shots[0][1:]);open('/tmp/k_a.png','wb').write(base64.b64decode(d.split(',')[1]))
        await pg.evaluate("(()=>{for(let i=0;i<30*14;i++)__t.update(1/30);})()")
        print(await pg.evaluate("[__t.tkPh]"))
        d=await pg.evaluate(JS%('-30,0,0','0,-1,0'));open('/tmp/k_b.png','wb').write(base64.b64decode(d.split(',')[1]))
        d=await pg.evaluate(JS%('2,-.5,-16','0,-.6,-9'));open('/tmp/k_c.png','wb').write(base64.b64decode(d.split(',')[1]))
        await pg.evaluate("window._h5=true");d=await pg.evaluate(JS%('2,-.5,-16','0,-.6,-9'));open('/tmp/k_d.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:4] or 'NO PAGE ERRORS')
asyncio.run(main())
