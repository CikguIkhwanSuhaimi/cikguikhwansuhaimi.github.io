import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
fac=sys.argv[1]
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',8981),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':412,'height':860});E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        await g.goto('http://127.0.0.1:8981/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de':
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
        await g.wait_for_timeout(5000)
        await ev("launch({t:3,wx:'clear',ty:'std'},0,0);0");await g.wait_for_timeout(900)
        await ev("window.requestAnimationFrame=()=>0;mis.rcl=0;mis.fr=[];mis.slot='lead';mis.pos='lead';beginForm(true);spawnFighter=()=>{};0")
        adv=lambda t:ev("(()=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){update(1/30);}renderer.render=r;return JSON.stringify([SQ.lost,SQ.strag,sqShips.map(f=>f.sl+f.state[0]+Math.round(f.fd))])})()"%int(t*30))
        shot=lambda n,i,off:ev(f"(()=>{{const p=sqShips[{i}].m.position;camera.fov=55;camera.updateProjectionMatrix();camera.position.set(p.x+{off[0]},p.y+{off[1]},p.z+{off[2]});camera.up.set(0,1,0);camera.lookAt(p.x,p.y,p.z);const v=ext;scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);renderer.render(scene,camera);}})()")
        async def S(n,i,off):
            await shot(n,i,off);await g.screenshot(path=f'/tmp/p2_sq{fac}_{n}.png')
        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2)
        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;const _u=update;update=d=>{hyp=0;o2T=99;return _u(d);};0")
        L=[(0,0,.05),(0,2.2,.3),(1,.3,-.5),(1,2.5,-.2),(2,0,0),(2,.7,-.4),(3,-.6,.2),(4,0,0),(4,.6,-.3),(5,0,0),(5,.7,-.3),(6,0,0),(6,.6,-.2),(16,0,0),(7,0,.4),(7,.5,.9)] if fac=='us' else [(0,0,.1),(0,.6,.5),(0,-.6,0),(1,0,-.2),(1,.5,-.5),(1,-.4,.0),(2,0,0),(2,.5,-.3),(2,-.5,.3),(3,0,0),(3,.4,.2),(5,0,0),(5,.4,-.3),(5,-.4,.3)]
        from PIL import Image
        W=Image.new('RGB',(8*206,2*430))
        for n,(k,y,pp) in enumerate(L):
            r=await ev(f"(()=>{{setTurret({k%10},false);{'setCheek(1);cheekHold=true;' if k==16 else 'if(!DE)setCheek(-1);'}for(let i=0;i<25;i++){{userYaw={y};userPitch={pp};update(1/30);}}renderMain();return JSON.stringify([cur,REAL.on,HPF.ads,camera.fov,P.m.userData.gunPiv[6].position.x])}})()")
            await g.screenshot(path='/tmp/gv.png');W.paste(Image.open('/tmp/gv.png').convert('RGB').resize((206,430)),(n%8*206,n//8*430));print(k,y,pp,r)
        W.save(f'/tmp/gv_{fac}.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
