import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8952),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""(()=>{const T=__t.THREE;const w=__t.wingmen[%d].m;const cam=new T.PerspectiveCamera(45,390/866,.5,9000);const q=w.position;cam.position.set(q.x+%s);cam.lookAt(q.x,q.y-8,q.z);__t.renderer.render(__t.scene,cam);return __t.renderer.domElement.toDataURL('image/png');})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8952/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500);await pg.evaluate("__t.setW('clear')")
        await pg.evaluate("(()=>{const W=__t.wingmen;W[0].wl=0;W[0].brk='wl';__t.loseWingman(W[0],'sayap');W[1].brk='tail';__t.loseWingman(W[1],'ekor');for(let i=0;i<30*2;i++)__t.update(1/30);})()")
        for k,(i,c) in enumerate([(0,'40,20,40'),(1,'-40,15,40')]):
            d=await pg.evaluate(JS%(i,c));open(f'/tmp/s{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
