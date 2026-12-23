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
        await ev("rutStart(1);0");await adv(1)
        await ev("(()=>{for(let i=0;i<6;i++){flakBurst(20,-15,-30,false);update(1/30);}})();0");await sh('flak');print(await ev("JSON.stringify([RUT.dk.toFixed(2),RUT.sr.toFixed(3),CGHD.map(h=>h.dk.toFixed(2)+'/'+h.s.toFixed(2))])"))
        await ev("hitFleet(P,new V3(1,0,1),2);update(1/30);update(1/30);0");await sh('hit');await adv(1)
        await ev("fighters.length?(fighters[0].state='fly',fighters[0].kind='bf109',fighters[0].m.position.set(200,50,-700)):0;0")
        print('fighters',await ev("fighters.length"));
        await ev("window.__f={state:'fly',kind:'bf109',m:new THREE.Object3D(),vel:new V3(),hp:9};__f.m.position.set(200,50,-700);const _u=rutNear;0")
        await ev("(()=>{const o=fighters.slice();fighters.push(window.__f);for(let i=0;i<40&&RUT.on;i++)rutStep(1/30);fighters.pop();})();0");print('alih',await ev("JSON.stringify([RUT.on,cur,camera.near,document.body.className,camera.fov])"));await sh('gun')
        await ev("mis.fr=[];rs=sT-.01;beginBomb();0");await adv(6);await ev("window.__r=Math.random;bombT=BOMB_DROP-.01;Math.random=()=>.01;0")
        await ev("update(1/30);Math.random=window.__r;0");await ev("rutStart(0);0");await adv(5);await sh('hang');print(await ev("JSON.stringify([BAY.hung,BAY.left,bayOpen])"));await adv(16);print(await ev("JSON.stringify([BAY.hung,BAY.left,bayOpen,BAY.close])"));await adv(20);print(await ev("JSON.stringify([BAY.hung,BAY.left,bayOpen,BAY.close,bombs.length,bombPct])"));await sh('after')
        await ev("goTurret(2);0");await adv(.3);await sh('w');await ev("$('crewbtn').click();0");await adv(.2);await ev("$('extbtn').click();0");await adv(.2);await sh('ext');print(await ev("JSON.stringify([RUT.on,ext,document.body.className])"))
        open(f'/tmp/rt_{fac}.n','w').write(str(n))
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
