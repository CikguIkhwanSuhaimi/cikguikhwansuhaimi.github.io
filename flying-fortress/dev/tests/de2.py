import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8872),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]));pg.on('console',lambda m: errs.append('C:'+m.text[:300]) if m.type=='warning' else None)
        await pg.goto('http://127.0.0.1:8872/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        await pg.evaluate("document.getElementById('th_bob').click()");await pg.wait_for_timeout(3500)
        print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,18)).join(' | ')"),errs)
        await pg.click('#cont');await pg.wait_for_timeout(1000)
        for i in range(3):
            await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|TARGET|PLAN|PICK/i.test(b.textContent)&&b.id!=='bk'){b.click();return}})()");await pg.wait_for_timeout(800)
            if await pg.evaluate("!!document.getElementById('mi')"):break
        await pg.click('#go');await pg.wait_for_timeout(1500)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(500);await run(2)
        print(await pg.evaluate("[__t.HE.hull.g.attributes.position.count,__t.B17S.length,__t.B17S.indexOf(__t.bomber),__t.B17S.map(g=>g.children[0].geometry.attributes.position.count).join(),__t.bomber.children.map(c=>c.type+(c.geometry?c.geometry.attributes.position.count:'')).join()]"));print(await pg.evaluate("(()=>{const b=__t.bomber,c=b.children[0];return [b.visible,c.visible,c.geometry.attributes.position.count,Array.isArray(c.material)?c.material.length:0,__t.NEARU.value,__t.FPV,__t.camera.position.toArray().map(v=>+v.toFixed(2)),b.position.toArray(),b.scale.toArray(),c.geometry.groups.length]})()"))
        for i in [int(a) for a in sys.argv[1:]] or [0,2,5]:
            await pg.evaluate(f"__t.setTurret({i},false)");await run(.3);await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/dv{i}.png')
        print('\n'.join(errs[:8]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
