import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8799),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8799/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(600)
        print('crew',await pg.evaluate("window.__t.CREW.length"))
        res=[]
        for i in (1,5,6,7,0,2):
            await pg.evaluate("(i)=>{window.__t.setTurret(i)}",i)
            a=await pg.evaluate("window.__t.stats.shots")
            await pg.evaluate("()=>document.getElementById('fire').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}))")
            await pg.evaluate("()=>{const t=window.__t;for(let k=0;k<20;k++)t.update(1/30)}")
            await pg.evaluate("()=>document.getElementById('fire').dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}))")
            res.append((i,await pg.evaluate("window.__t.stats.shots")-a))
        print('shots per turret',res)
        # tukar sisi pipi
        await pg.evaluate("()=>{window.__t.setTurret(0)}")
        btn=pg.locator('#turrets button[data-i="6"]')
        await btn.click();t1=await btn.inner_text()
        await btn.click();t2=await btn.inner_text()
        print('pipi',t1,'->',t2)
        await pg.evaluate("()=>{const t=window.__t;for(let k=0;k<10;k++)t.update(1/30)}")
        await pg.screenshot(path='t_pipi_flip.png')
        # migrasi simpanan lama (6 kru)
        c=await pg.evaluate("()=>JSON.parse(JSON.stringify(window.__t.camp))")
        c['crew']=c['crew'][:6]
        await pg.evaluate("(c)=>localStorage.setItem('kubuTerbangKempen1',JSON.stringify(c))",c)
        await pg.reload();await pg.wait_for_timeout(1200)
        print('migrasi: menu ada butang sambung?',await pg.evaluate("()=>[...document.querySelectorAll('button')].map(b=>b.id).filter(Boolean).join(',')"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
