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
        await ev("rstate='out';bombDropped=true;rs=sT+20;P.e[0]=0;P.e[1]=0;wingmen.forEach(w=>{w.base.z-=800;});sqShips.slice(0,12).forEach(f=>{f.bz-=900;});P.fd=700;P.left=1;SG.t=4;VG.t=99;0")
        await adv(5);await ev("vgGroup();spawnEscorts(2,true);0");n=0
        for t in (25,25,25,30):
            print(await adv(t),await ev("JSON.stringify([VG.k,VG.in,Math.round(VG.z)])"));await ev("setTurret(DE?0:4,false);userYaw=0;userPitch=.05;update(1/60);renderer.render(scene,camera);0") if n<2 else await ev("setTurret(0,false);userYaw=.25;userPitch=.2;update(1/60);renderer.render(scene,camera);0");await g.screenshot(path=f'/tmp/p2_vg{fac}_{n}.png');n+=1
        await S(8,13,(120,60,160));await g.screenshot(path=f'/tmp/p2_vg{fac}_8.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
