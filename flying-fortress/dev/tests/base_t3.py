import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8990),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8990/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await pg.evaluate("__t.ev(\"weather='clear';applyWeather('clear')\")")
        await run(3)
        await pg.evaluate("__t.ev('window.requestAnimationFrame=()=>0')")
        for k,(si,dx,dy,dz) in enumerate([(1,40,25,45),(3,-40,14,30),(-1,80,50,80),(5,30,10,-35)]):
            await pg.evaluate("""__t.ev(`(()=>{const s=${si}<0?{x:-420,z:-560}:AFX.slots[(AFX.netSlots||[0,2,4,6,8,10])[${si}]];airfield.updateMatrixWorld(true);const p=new THREE.Vector3(s.x,2,s.z).applyMatrix4(airfield.matrixWorld);
              camera.position.set(p.x+${dx},p.y+${dy},p.z+${dz});camera.lookAt(p);camera.updateMatrixWorld();renderer.render(scene,camera);})()`)""".replace('${si}',str(si)).replace('${dx}',str(dx)).replace('${dy}',str(dy)).replace('${dz}',str(dz)))
            await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/bs%d.png'%k)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
