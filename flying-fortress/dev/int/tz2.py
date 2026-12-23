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
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();SET.walk=false;0");n=0
        chk=lambda:ev("JSON.stringify([state,cur,single,gunGroups.map(g=>g.visible),barrels.visible,ringS.visible,camera.fov,(single===RINGS.includes(cur))&&gunGroups[0].visible===!single&&gunGroups[1].visible])")
        import random;random.seed(4);bad=0
        ops=["goTurret(%d)","rutStart(%d)","rutEnd()","$('extbtn').click()","$('tlview').click()","$('crewbtn').click()","document.querySelectorAll('#turrets button')[%d].click()"]
        await ev("SET.walk=true;0")
        for q in range(120):
            o=random.choice(ops)
            if '%d' in o:o=o%(random.randrange(3) if 'rut' in o else random.randrange(8))
            await ev(o+";0");await adv(random.choice([.1,.5,3]))
            r=await chk()
            if not r.endswith('true]'):bad+=1;print(o,r)
        print('rawak',bad)
        await ev("RUT.on&&rutEnd();ext=false;ckView=false;walk&&endWalk();goTurret(2);0");await adv(5)
        await ev("startTakeoff();0");await adv(2);await ev("SET.tlv='turret';0");await adv(1);print('takeoff turret',await chk());await ev("renderMain();0");await g.screenshot(path='/tmp/tk0.png')
        await ev("SET.tlv='cockpit';0");await ev("rutStart(1);0");await adv(2);await ev("rutEnd();0");await adv(1);print(await chk())
        await ev("beginForm();0");await adv(2);print('form',await chk());await ev("renderMain();0");await g.screenshot(path='/tmp/tk1.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
