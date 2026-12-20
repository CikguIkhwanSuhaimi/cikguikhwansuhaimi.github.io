import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8851),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8851/index.html');await pg.wait_for_timeout(1200)
        await pg.mouse.click(300,820);await pg.wait_for_timeout(4000)
        print(await pg.evaluate("[__t.state, __t.AC&&__t.AC.state, __t.SC.step, +__t.SC.L.toFixed(2)]"))
        r=await pg.evaluate('''async()=>{const A=__t.AC,an=A.createAnalyser();an.fftSize=2048;__t.master.connect(an);const d=new Float32Array(2048);let pk=0,rs=0,n=0;
          for(let i=0;i<80;i++){await new Promise(r=>setTimeout(r,100));an.getFloatTimeDomainData(d);for(const v of d){pk=Math.max(pk,Math.abs(v));rs+=v*v;n++;}}return [pk.toFixed(3),Math.sqrt(rs/n).toFixed(4)]}''')
        print('menu peak/rms',r)
        for i in range(0):
            await pg.evaluate("(()=>{for(let i=0;i<30*5;i++)__t.update(1/30);})()");await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'/tmp/menu{i}.png')
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
