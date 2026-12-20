import asyncio, http.server, threading, functools, base64, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8883),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='warning' else None)
        await pg.goto('http://127.0.0.1:8883/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        for k,(sl,po) in enumerate([('lead','lead'),('low','tail'),('high','second')]):
            await pg.evaluate(f"__t.mis.slot='{sl}';__t.mis.pos='{po}';__t.setW('clear')")
            if k==0: await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
            else: await pg.evaluate("__t.beginForm(true)")
            await pg.evaluate("(()=>{for(let i=0;i<60;i++)__t.update(1/30);__t.fighters.slice().forEach(f=>f.m.visible=false);})()")
            d=await pg.evaluate("""(()=>{const T=__t.THREE,cam=new T.PerspectiveCamera(60,390/866,1,9000);cam.position.set(-260,140,520);cam.lookAt(0,0,40);__t.renderer.render(__t.scene,cam);return __t.renderer.domElement.toDataURL('image/png');})()""")
            open(f'/tmp/fm{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
