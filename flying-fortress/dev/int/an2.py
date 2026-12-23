import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
fac=sys.argv[1]
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',8981),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':412,'height':860});E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]));g.on('console',lambda m:E.append(m.text[:600]) if m.type=='error' and '404' not in m.text else None)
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
        await adv(1);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;0")
        n=0
        async def sh(t=''):
            nonlocal n
            await ev("renderMain();0");await g.screenshot(path=f'/tmp/rt_{fac}_{n}.png');print(n,t,await ev("JSON.stringify([RUT.on&&RUT.a.nm,RUT.cur&&RUT.cur[1],RUT.s.toFixed(2),+bayOpen.toFixed(2),BAY.left,bombs.length,BAY.close.toFixed(1),rstate])"));n+=1
        await g.set_viewport_size({'width':360,'height':740});await ev("resize();0")
        P=lambda t='':ev("JSON.stringify([state,tkPh,landPh,RUT.on&&RUT.a.nm,RUT.cur&&RUT.cur[1],camera.near,camera.fov,document.body.className,ACT.map(A=>A.k+A.cur[0])])")
        await ev("startTakeoff();0");await adv(2);await ev("$('crewbtn').click();0");await adv(5);print(await P());await sh('park')
        await ev("rutStart(1);0");await adv(12);print(await P());await sh('taxi');await ev("rutStart(2);0");await adv(6);await sh('taxi')
        for q in range(200):
            await adv(2)
            if await ev("tkPh")=='roll':break
        await ev("rutStart(1);0");await adv(4);print(await P());await sh('roll');await ev("rutStart(0);0");await adv(5);print(await P());await sh('roll')
        for q in range(60):
            await adv(1)
            if await ev("state")=='play':break
        await adv(3);print(await P());await sh('form')
        await ev("startLanding();0");await adv(6);print(await P());await sh('peel');await ev("rutStart(1);0")
        lp=''
        for q in range(400):
            await adv(1);p=await ev("state+landPh")
            if p!=lp:
                await adv(2);print(p,await P());await sh(p);lp=p
            if p.startswith('end') or 'landingtaxi' in p:break
        await adv(6);await sh('taxi in');await ev("$('tlview').click();0");await adv(.5);print(await P());await sh('kokpit');await ev("$('crewbtn').click();$('extbtn').click();0");await adv(.3);print(await P())
        await ev("$('extbtn').click();0");
        for q in range(200):
            await adv(2)
            if await ev("state")=='end':break
        await adv(1);print(await P());open(f'/tmp/rt_{fac}.n','w').write(str(n))
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
