import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8983),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8983/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800)
        tot=[0,0,0]
        for k in range(40):
            await run(3)
            r=await pg.evaluate("""__t.ev(`(()=>{let n=0,ok=0,fire=0;const q=new THREE.Vector3(),w=new THREE.Vector3();for(const W of wingmen){if(!W.m.visible)continue;W.gunners.forEach((g,k)=>{if(!g||!g.tgt||g.tgt.state!=='fly')return;const pv=W.m.userData.gunPiv[k];if(!pv)return;n++;pv.getWorldDirection(q);q.negate();const o=pv.getWorldPosition(w);const d=g.tgt.m.position.clone().sub(o).normalize();if(q.dot(d)>.94)ok++;if(g.burst>0)fire++;});}return [n,ok,fire];})()`)""")
            tot=[a+b for a,b in zip(tot,r)]
        print('tracking samples',tot)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
