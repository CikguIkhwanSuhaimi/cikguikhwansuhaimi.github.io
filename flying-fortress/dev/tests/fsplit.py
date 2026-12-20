import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8956),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8956/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500);await pg.evaluate("__t.setW('clear')")
        n=await pg.evaluate("(()=>{for(let i=0;i<30*90&&__t.fighters.length<2;i++)__t.update(1/30);return __t.fighters.length})()")
        print('fighters',n)
        await pg.evaluate("(()=>{const F=__t.fighters;const f=F[0];f.brk='wr';__t.killFighter(f,null,'wing');if(F[1])__t.killFighter(F[1],null,'tail');for(let i=0;i<20;i++)__t.update(1/30);window._f=f;})()")
        for k in range(2):
            d=await pg.evaluate(f"""(()=>{{const T=__t.THREE;const F=__t.fighters;const f=F.filter(x=>x.state==='dead')[{k}]||F[0];const q=f.m.position;const cam=new T.PerspectiveCamera(45,390/866,.5,9000);cam.position.set(q.x+14,q.y+6,q.z+14);cam.lookAt(q);__t.renderer.render(__t.scene,cam);return [__t.renderer.domElement.toDataURL('image/png'),f.m.userData.split];}})()""")
            print(d[1]);open(f'/tmp/f{k}.png','wb').write(base64.b64decode(d[0].split(',')[1]))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
