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
        await ev("window.requestAnimationFrame=()=>0;mis.rcl=0;mis.fr=[];mis.slot='lead';mis.pos='lead';beginForm(true);window._sf=spawnFighter;spawnFighter=()=>{};0")
        adv=lambda t:ev("(()=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){update(1/30);}renderer.render=r;return JSON.stringify([SQ.lost,SQ.strag,sqShips.map(f=>f.sl+f.state[0]+Math.round(f.fd))])})()"%int(t*30))
        shot=lambda n,i,off:ev(f"(()=>{{const p=sqShips[{i}].m.position;camera.fov=55;camera.updateProjectionMatrix();camera.position.set(p.x+{off[0]},p.y+{off[1]},p.z+{off[2]});camera.up.set(0,1,0);camera.lookAt(p.x,p.y,p.z);const v=ext;scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);renderer.render(scene,camera);}})()")
        async def S(n,i,off):
            await shot(n,i,off);await g.screenshot(path=f'/tmp/p2_sq{fac}_{n}.png')
        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();document.getElementById('tfade').style.display='none';window._sf();flakRate=0;SX.az=%s;EV.t=9;EV.b=0;0"%(sys.argv[3] if len(sys.argv)>3 else '0'))
        L=eval(sys.argv[2])
        for n,(r,t,lk,dn) in enumerate(L):
            await ev("window.__fp=%s;0"%(["[60,60,420]","[-120,90,380]","[150,170,-420]","[-200,120,200]","[120,-220,-200]","[60,160,420]","[-330,-20,-330]"][n%7]));
            q="KRG[RUT.k]" if t=='gun' else "RUT.a.T[%s]"%t
            await ev(f"RUT.on&&rutEnd();walk&&endWalk();rutStart({r});RUT.gun={'true' if t=='gun' else 'false'};rutTask({q},RUT);RUT.s=RUT.to;RUT.v=0;(()=>{{const T={q};for(let i=0;i<230;i++){{if(RUT.cur!==T)rutTask(T,RUT);RUT.lk={lk};RUT.lt=.3;fighters.length&&(fighters[0].hp=99,fighters[0].state='fly',fighters[0].m.position.set(...window.__fp));update(1/30);}}userPitch={dn};RUT.up=userPitch;RUT.ut=3;for(let i=0;i<3;i++){{fighters.length&&fighters[0].m.position.set(...window.__fp);RUT.lk={lk};RUT.lt=.3;update(1/30);}}}})();renderMain();0")
            await g.screenshot(path=f'/tmp/ab_{fac}_{n}.png')
        print(await ev("JSON.stringify(SUNU.uSun.value.toArray().map(v=>+v.toFixed(2)))"))
        n=len(L)
        from PIL import Image,ImageDraw
        c=7;W=Image.new('RGB',(c*270,-(-n//c)*564))
        for k in range(n):
            im=Image.open(f'/tmp/ab_{fac}_{k}.png').convert('RGB').resize((270,564));ImageDraw.Draw(im).text((5,60),str(L[k]),fill=(255,255,0));W.paste(im,(k%c*270,k//c*564))
        W.save(f'/tmp/ab_{fac}.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
