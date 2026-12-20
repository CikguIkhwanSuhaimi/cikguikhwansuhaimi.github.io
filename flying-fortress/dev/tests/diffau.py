import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8976),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8976/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/m_de.png')
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(3)
        import io
        from PIL import Image, ImageChops
        await pg.evaluate("__t.setTurret(1)");await run(.3);await pg.evaluate("__t.look(60*Math.PI/180,-20*Math.PI/180)");await run(.3)
        await pg.evaluate("__t.ev('paused=true')") if False else None
        async def shot():
            await pg.wait_for_timeout(200);b=await pg.screenshot(clip={'x':0,'y':80,'width':390,'height':250});return Image.open(io.BytesIO(b)).convert('L')
        base=await shot()
        for grp in ["scene","bomber","bomber.userData.gunGrp","WORLD"]:
            n=await pg.evaluate("__t.ev('%s.children.length')"%grp)
            for k in range(n):
                nm=await pg.evaluate("(()=>{const o=__t.ev('%s').children[%d];const v=o.visible;o.visible=false;return (o.name||o.type)+':'+(o.geometry?o.geometry.type+o.geometry.attributes.position.count:'grp'+o.children.length)+':'+v})()"%(grp,k))
                im=await shot()
                d=sum(ImageChops.difference(base,im).point(lambda x:255 if x>40 else 0).histogram()[255:])
                await pg.evaluate("__t.ev('%s').children[%d].visible=%s"%(grp,k,'true' if nm.endswith('true') else 'false'))
                if d>800:print(grp,k,nm,d)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
