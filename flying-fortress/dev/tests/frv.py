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
        await ev("launch({t:3,wx:'clear',ty:'std'},0,0);0");await g.wait_for_timeout(900)
        await ev("window.__raf=requestAnimationFrame;window.requestAnimationFrame=()=>0;mis.rcl=0;mis.fr=[];mis.pos='second';beginForm(true);0")
        adv=lambda t:ev("(()=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){fighters.slice().forEach(removeFighter);update(1/30);}renderer.render=r;return [P.sl,mis.pos,wingmen.map(w=>w.sl+':'+(w.mv?1:0)+w.state)].join()})()"%int(t*30))
        await adv(2);await ev("loseWingman(wingmen.find(w=>w.sl===0),'badan');P.sl;for(const w of wingmen)if(w.sl===1||w.sl===2)w.e[0]=0;0")
        for i,t in enumerate((1,11,5,15,8)):
            print(await adv(t))
            for v,(y,pp,z) in enumerate(((0.5,.35,1.0),(3.4,.25,1.0))):
                if i in(0,2,4):
                    await ev(f"window.__t.setExt(0,{y},{pp},2.6);update(1/60);renderer.render(scene,camera);0");await g.screenshot(path=f'/tmp/p2_fr{fac}_{i}{v}.png')
        await ev("ext=false;document.body.classList.remove('ext');update(1/60);0");await g.screenshot(path=f'/tmp/p2_fr{fac}_9.png');print(E or 'NO PAGE ERRORS')
asyncio.run(m())
