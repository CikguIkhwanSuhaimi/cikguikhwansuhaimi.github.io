import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
fac=sys.argv[1]
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',8978),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':412,'height':860});E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        await g.goto('http://127.0.0.1:8978/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de':
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(4000)
        await ev("window.requestAnimationFrame=()=>0;startEndless();0");await g.wait_for_timeout(900)
        print(await ev("(()=>{const out=[];sqInit();out.push(sqShips.filter(f=>f.ok).length);sqShips.slice(0,8).forEach(f=>{f.gone=true;f.ok=false;f.state='gone';scene.remove(f.m);});endLeg=1;placeSquadrons();out.push([endless,sqShips.map(f=>f.sl+f.state[0])]);placeSquadrons();out.push(sqShips.filter(f=>f.ok).length);endLeg=0;placeSquadrons();out.push(sqShips.filter(f=>f.ok).length);return JSON.stringify(out)})()"));print(E or 'NO PAGE ERRORS')
asyncio.run(m())
