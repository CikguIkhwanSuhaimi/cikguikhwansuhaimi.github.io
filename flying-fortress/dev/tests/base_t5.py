import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8992),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8992/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await pg.evaluate("__t.ev(\"weather='clear';applyWeather('clear')\")")
        await run(3)
        print(await pg.evaluate("__t.ev('[(()=>{const o=[];const b=new THREE.Box3();airfield.traverse(m=>{if(!m.isMesh||m.isInstancedMesh)return;b.setFromObject(m);const c=b.getCenter(new THREE.Vector3());airfield.worldToLocal(c);if(Math.abs(c.x+470)<120&&Math.abs(c.z+560)<120)o.push([m.geometry.type,Math.round(c.x),Math.round(c.y),Math.round(c.z),m.visible,m.parent.type]);});return o.slice(0,8);})()]')"))
        for k,v in enumerate([(0,1.35,60,-900),(1.0,.5,30,-500),(-1.0,.5,25,-400),(2.6,.35,20,-200)]):
            await pg.evaluate("__t.setExt(0,%f,%f,%f,%f)"%v);await run(1.5);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/bs%d.png'%k)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
