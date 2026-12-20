import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8899),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':200,'height':400});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8899/index.html');await pg.wait_for_timeout(1000)
        await pg.evaluate("""window.__L=[];new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.textContent)__L.push(n.textContent)}))}).observe(document.getElementById('radio'),{childList:true});""")
        await pg.click('#endl');await pg.wait_for_timeout(1000)
        run=lambda s,sp=0: pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++){{__t.update(1/30);if({sp}&&__t.state==='play'&&__t.fighters.filter(f=>f.state==='fly').length<2&&Math.random()<.01)__t.spawnFighter(['head','tail','high','side'][(Math.random()*4)|0]);}}}})()")
        await run(40)
        for k in range(12): await run(60,1)
        await pg.evaluate("__t.beginBomb()");await run(60,1)
        await pg.evaluate("__t.P.hull=45;__t.startLanding()");await run(50)
        L=await pg.evaluate("__L")
        idx=json.load(open('audio/idx.json'))
        res=await pg.evaluate("""(async()=>{const I=await (await fetch('audio/idx.json')).json();const out=[];for(const msg of __L){const m=msg.match(/^([^:]{1,24}):\\s*(.+)$/);if(!m){out.push(['NOSPK',msg]);continue;}let sp=m[1].replace(/^(Sgt|Cpl|Pvt|Lt)\\.\\s*/,'').trim();sp=__t.VALIAS[sp]||sp.split(' ')[0];const II=I[sp];if(!II){out.push(['NOSP:'+sp,msg]);continue;}const k=__t.voxKeys(II,m[2]);out.push([k?'ok':'MISS',msg]);}return out;})()""")
        from collections import Counter
        print(Counter(r[0].split(':')[0] for r in res))
        for r in res:
            if r[0]!='ok':print(r)
        print(errs[:2])
asyncio.run(main())
