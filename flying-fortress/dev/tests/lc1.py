import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8861),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
VIEW=sys.argv[1] if len(sys.argv)>1 else 'turret'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8861/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        await pg.evaluate("__t.setW('clear');__t.ev(\"SET.tlv='%s'\");__t.startLanding()"%('turret' if VIEW=='turret' else 'cockpit'))
        await pg.evaluate("(()=>{for(let i=0;i<50;i++)__t.update(1/30);})()")
        print('after fadeout',await pg.evaluate("[__t.state,__t.landPh,__t.LC.peel,+__t.LC.Dp.toFixed(1),+__t.LC.eMe.toFixed(1),__t.wingmen.length]"))
        T=0;shots=[2,8,14,20,26,32,45,60,75,85]
        dp=await pg.evaluate("__t.LC.Dp")
        while True:
            ph=await pg.evaluate("__t.landPh")
            if ph!='peel' and ph!='fadeout': break
            await pg.evaluate("(()=>{for(let i=0;i<30;i++)__t.update(1/30);})()");T+=1
            if T in shots:
                await pg.wait_for_timeout(500)
                info=await pg.evaluate("(()=>{const p=__t.lcMe();return [__t.LCK.toFixed(1),p.sec,Math.round(p.x),Math.round(p.z),Math.round(p.y),+p.psi.toFixed(2),+p.bank.toFixed(2),__t.CAST.L.map(w=>w.m.visible?1:0).join('')]})()")
                print(T,info)
                await pg.screenshot(path=f'/tmp/lc_{VIEW}_{T:03d}.png')
            if T>400: print('TIMEOUT');break
        print('peel total',T,'Dp',dp)
        print('approach',await pg.evaluate("[__t.landPh,__t.LB.b,Math.round(__t.AL)]"))
        await pg.evaluate("(()=>{for(let i=0;i<30*6;i++)__t.update(1/30);})()");await pg.wait_for_timeout(500);await pg.screenshot(path=f'/tmp/lc_{VIEW}_final.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
