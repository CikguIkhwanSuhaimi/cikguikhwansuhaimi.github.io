import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8993),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        pg.on('console',lambda m: errs.append('C:'+m.text[:200]) if m.type=='warning' else None)
        await pg.goto('http://127.0.0.1:8993/index.html');await pg.wait_for_timeout(1000)
        await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(200)
        await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(4000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        await pg.evaluate("document.getElementById('th_bob').click()");await pg.wait_for_timeout(1500)
        print('DE',await pg.evaluate("[__t.DE,__t.HE.on,__t.CREW.map(c=>c.full).join(',')]"))
        await pg.wait_for_timeout(300)
        for i in range(3):
            print(await pg.evaluate("[...document.querySelectorAll('#card button')].map(b=>b.id+':'+b.textContent.slice(0,18)).join(' | ')"))
            await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|TARGET|PLAN|PICK/i.test(b.textContent)&&b.id!=='bk'){b.click();return}})()");await pg.wait_for_timeout(800)
            if await pg.evaluate("!!document.getElementById('mi')"):break
        await pg.wait_for_timeout(1500);await pg.evaluate("document.getElementById('mi').scrollIntoView()");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/de_brief.png',full_page=False);await pg.evaluate("document.querySelector('#mi svg').scrollIntoView()");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/de_brief2.png');print(await pg.evaluate("document.getElementById('mi').innerText.slice(0,400)"))
        await pg.click('#go');await pg.wait_for_timeout(1500)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(3);await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/de_tk.png')
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1200);await run(4)
        print('state',await pg.evaluate("[__t.state,__t.rstate,__t.cur,__t.STN[0].ammo]"))
        for i in (0,1,2,3,5):
            await pg.evaluate(f"__t.setTurret({i},false)");await run(.3);await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/de_t{i}.png')
        # tembak sampai dram kosong
        await pg.evaluate("__t.setTurret(0,false)")
        await pg.evaluate("()=>document.getElementById('fire').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1}))")
        await run(6);print('after 6s fire',await pg.evaluate("[__t.STN[0].ammo,__t.STN[0].rl,__t.stats.shots]"))
        await pg.evaluate("()=>document.getElementById('fire').dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}))")
        await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/de_empty.png')
        await pg.evaluate("document.getElementById('rld').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await run(1.2);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/de_rl.png')
        await run(2);print('after reload',await pg.evaluate("[__t.STN[0].ammo,__t.STN[0].rl]"))
        await pg.evaluate("__t.spawnFighter&&[0,1,2,3].forEach(()=>__t.spawnFighter())");await run(12)
        print('fighters',await pg.evaluate("__t.fighters.map(f=>f.m.userData.fm+':'+f.state).join(',')"),await pg.evaluate("__t.escorts.map(f=>f.m.userData.fm).join(',')"))
        await pg.evaluate("__t.setExt(0,.6,.25,1.4)");await run(.2);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/de_ext.png')
        print('ext',await pg.evaluate("__t.extList().map(x=>x.n).join(',')"))
        for k,nm in [(1,'de_x1'),(6,'de_x6'),(7,'de_x7')]:
            await pg.evaluate(f"__t.setExt({k},2.3,.15,1.0)");await run(.1);await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/{nm}.png')
        await run(30);print('later',await pg.evaluate("[__t.state,__t.rstate,__t.P.hp|0,__t.stats.kills,__t.fleet.map(t=>t.ok?1:0).join('')]"))
        print('\n'.join(errs[:8]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
