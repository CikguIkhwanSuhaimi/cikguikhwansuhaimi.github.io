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
        L=[(8,0,-.15),(8,.8,-.3),(8,2.5,-.8),(8,1.2,-1.3),('g',.5,-.1),('g',1.5,-1.2),('g',2.5,-.6)]
        W=Image.new('RGB',(7*265,574))
        for n,(k,y,pt) in enumerate(L):
            if k=='g': await ev(f"if(RUT.on)rutEnd();if(walk)endWalk();setTurret(1,false);for(let i=0;i<30;i++){{userYaw={y};userPitch={pt};update(1/30);}}renderMain();0")
            else: await ev(f"if(!RUT.on)rutStart({k});hfTake([{y},{pt}]);for(let i=0;i<60;i++){{HPF.y={y};HPF.p={pt};update(1/30);}}renderMain();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((265,574)),(n*265,0))
        W.save('/tmp/bl.png');print(await ev("(()=>{const pv=P.m.userData.gunPiv[1],r=[];const f=(o,d)=>{if(o.isMesh){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;r.push(o.name+' v'+o.geometry.attributes.position.count+' '+b.min.toArray().map(v=>v.toFixed(2))+' / '+b.max.toArray().map(v=>v.toFixed(2))+' vis'+o.visible+' tr'+(Array.isArray(o.material)?o.material.map(m=>m.transparent):o.material.transparent));}o.children.forEach(c=>f(c,d+1));};r.push('HS pos '+(pv.userData.hs?pv.userData.hs.position.toArray():'-'));if(pv.userData.hs)f(pv.userData.hs,0);r.push('PV');f(pv,0);return r.join(String.fromCharCode(10));})()"))
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
