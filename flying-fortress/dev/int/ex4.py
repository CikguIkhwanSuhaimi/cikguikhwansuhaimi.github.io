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
        await ev("resize();document.getElementById('tfade').style.display='none';ext=true;for(let i=0;i<20;i++)update(1/30);0")
        from PIL import Image
        W=Image.new('RGB',(4*412,600))
        for n,(p,ex,ey,ez) in enumerate([(0,1.6,-2.2,-2.0),(-.8,1.6,-2.6,-2.0),(-1.4,1.2,-3.0,-1.6),(-.8,-.3,-3.2,1.9)]):
            await ev(f"(()=>{{const pv=P.m.userData.gunPiv[1],u=pv.userData;u.yw=0;u.pt={p};pv.quaternion.setFromEuler(new THREE.Euler({p},0,0,'YXZ'));u.hs.quaternion.copy(pv.quaternion);const a=new THREE.Vector3({ex},{ey},{ez}).applyMatrix4(P.m.matrixWorld),b=new THREE.Vector3(0,-1.5,-.2).applyMatrix4(P.m.matrixWorld);camera.fov=42;camera.near=.05;camera.updateProjectionMatrix();camera.position.copy(a);camera.up.set(0,1,0);camera.lookAt(b);scene.updateMatrixWorld(true);renderer.render(scene,camera);}})();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').crop((0,130,412,730)),(n*412,0))
        W.save('/tmp/ex3.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
