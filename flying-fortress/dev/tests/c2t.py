import asyncio, http.server, threading, functools,sys,json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8996),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8996/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        if sys.argv[1]!='de':pass
        await pg.wait_for_timeout(3500);await pg.mouse.click(10,10);await pg.wait_for_timeout(500)
        for k in range(60):
            if await pg.evaluate("__t.VOX.st===2"):break
            await pg.wait_for_timeout(500)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(2)
        r=await pg.evaluate("""__t.ev(`(()=>{let ok=0,bad=[],seen=new Set();for(let i=0;i<500;i++){const l=c2Line();if(!l)continue;seen.add(l);const m=l.match(/^([^:]+): (.+)$/);const sp=m[1],t=m[2];if(voxKeys(VOX.idx[sp]||{},t))ok++;else bad.push(l);}return [ok,seen.size,bad.slice(0,5),[...seen].slice(0,6)];})()`)""")
        print(r)
        r=await pg.evaluate("""__t.ev(`['Pilot: Night raid. We fly the Knickebein beam to the target.','Control: Seenotdienst informed. A He 59 is landing beside the dinghy.','Karl: London is burning ahead. You can see the fires from the coast.'].map(l=>{const m=l.match(/^([^:]+): (.+)$/);return !!voxKeys(VOX.idx[m[1]]||{},m[2]);})`)""")
        print('fix',r)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
