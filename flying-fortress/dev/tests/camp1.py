import asyncio, http.server, threading, functools, sys, json
from playwright.async_api import async_playwright
fac=sys.argv[1];N=int(sys.argv[2]);port=8860+(fac=='de')
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:200]))
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(1000)
        if fac=='de':
            for _ in range(2):
                await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#nw');await pg.wait_for_timeout(600)
        await pg.evaluate("document.getElementById('th_%s').click()"%('bob' if fac=='de' else 'eur'));await pg.wait_for_timeout(1200)
        for m in range(N):
            for i in range(3):
                await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|TARGET|PLAN|PICK/i.test(b.textContent)&&b.id!=='bk'){b.click();return}})()");await pg.wait_for_timeout(800)
                if await pg.evaluate("!!document.getElementById('mi')"):break
            await pg.wait_for_timeout(1600)
            await pg.click('#go');await pg.wait_for_timeout(800)
            await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1000)
            await pg.evaluate("__t.setW('clear')")
            t0=await pg.evaluate("[__t.camp.m,__t.fleet.length]")
            await pg.evaluate("(()=>{for(let i=0;i<30*900;i++){__t.update(1/30);if(__t.state!=='play')break;}})()")
            st=await pg.evaluate("[__t.state,__t.rstate]")
            for k in range(8):
                if await pg.evaluate("__t.state")=='landing' or await pg.evaluate("__t.state")=='end':break
                await pg.evaluate("(()=>{for(let i=0;i<30*60;i++){__t.update(1/30);if(__t.state!=='play')break;}})()")
            await pg.evaluate("(()=>{for(let i=0;i<30*400;i++){__t.update(1/30);if(__t.state==='end')break;}})()")
            await pg.wait_for_timeout(500)
            s=await pg.evaluate("(()=>{const t=__t;return JSON.stringify({m:t.camp.m,state:t.state,kills:t.stats.kills,lost:t.stats.lost,hull:Math.round(t.P.hull),e:t.P.e.map(Math.round).join(','),wm:t.wingmen.filter(w=>w.ok).length,crewDead:(t.camp.fallen||[]).length,credits:t.camp.cr||t.camp.credits})})()")
            print('MISSION',m,st,s)
            txt=await pg.evaluate("document.getElementById('card').innerText.replace(/\\n+/g,' | ').slice(0,260)");print('  card:',txt)
            for i in range(4):
                clicked=await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/BASE|NEXT|CONT|DONE|RETURN|OK/i.test(b.textContent)){b.click();return b.textContent}return ''})()");await pg.wait_for_timeout(700)
                if not clicked:break
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
