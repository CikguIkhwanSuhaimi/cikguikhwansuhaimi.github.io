import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8902),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8902/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear');__t.setTurret(2,false);const E=__t.EV;E.dir=1;window.__k=0;E.t=0;E.dur=30;E.amp=11*Math.PI/180;")
        for k in range(2):
            await pg.evaluate("(()=>{for(let i=0;i<30*6;i++){__t.update(1/30);__t.EV.t=Math.min(__t.EV.t,5);}})()");await pg.wait_for_timeout(400)
            print(await pg.evaluate("[__t.EV.b*180/Math.PI]"))
            import base64
            d=await pg.evaluate("""(()=>{const T=__t.THREE,cam=new T.PerspectiveCamera(60,390/866,1,40000);cam.position.set(0,2,-12);cam.lookAt(0,-900,-4000);const hid=[];__t.scene.traverse(o=>{if(o.isSprite&&o.visible){o.visible=false;hid.push(o);}});__t.renderer.render(__t.scene,cam);hid.forEach(o=>o.visible=true);return __t.renderer.domElement.toDataURL('image/png');})()""")
            open(f'/tmp/ev{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        await pg.evaluate("document.getElementById('tlview').click()");await pg.evaluate("(()=>{for(let i=0;i<30*1;i++){__t.update(1/30);__t.EV.t=Math.min(__t.EV.t,5);}})()");await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/ev2.png')
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
