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
        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        from PIL import Image
        W=Image.new('RGB',(7*300,650))
        for n,(k,y,pt) in enumerate([(1,.5,-.3),(1,.5,-1.3),(4,None,0)]):
            await ev(f"rutStart(RUTA.findIndex(a=>a.k==={k}));hfTake([{y if y is not None else 'Math.PI'},{pt}]);for(let i=0;i<70;i++)update(1/30);HPB.add('fire');for(let i=0;i<14;i++){{firing=true;gnFire({k});update(1/30);}}renderMain();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((300,626)),(n*300,0))
        await ev("firing=false;rutEnd();if(walk)endWalk();0")
        for n,(ex,ey,ez,k) in enumerate([(-3.2,.8,3.2,2),(-3,.3,-10.6,6),(1.6,.9,13.6,4),(1.8,-1.2,-12.4,5)]):
            await ev(f"(()=>{{ext=true;for(let i=0;i<10;i++)update(1/30);const pv=P.m.userData.gunPiv[{k}],a=new THREE.Vector3({ex},{ey},{ez}/BZ).applyMatrix4(P.m.matrixWorld),b=pv.getWorldPosition(new THREE.Vector3());camera.fov=45;camera.near=.05;camera.updateProjectionMatrix();camera.position.copy(a);camera.up.set(0,1,0);camera.lookAt(b);scene.updateMatrixWorld(true);renderer.render(scene,camera);}})();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((300,626)),((n+3)*300,0))
        W.save('/tmp/sh.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
