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
        from PIL import Image,ImageDraw
        KS=eval(sys.argv[2]);W=Image.new('RGB',(6*206,len(KS)*446))
        for r,k in enumerate(KS):
            for n in range(6):
                await ev(f"""(()=>{{const k={k},L=GLIM[k],b=L[0],w=L[1]>3?1.2:L[1],n={n},m=(L[2]+L[3])/2,A=[[b,L[1]>3?0:m],[b+w,L[2]],[b-w,L[3]]][n%3],i=RUTA.findIndex(a=>a.k===k);
                  if(n<3){{if(!RUT.on||RUT.k!==k)rutStart(i);hfTake(A);for(let q=0;q<80;q++){{HPF.y=A[0];HPF.p=A[1];update(1/30);}}}}
                  else{{if(RUT.on)rutEnd();if(walk)endWalk();cheekHold=true;setTurret(k,false);for(let q=0;q<25;q++){{userYaw=angD(A[0],TURRETS[k].b);userPitch=A[1];update(1/30);}}}}renderMain();}})();0""")
                await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').crop((0,0,412,892)).resize((206,446)),(n*206,r*446))
            ImageDraw.Draw(W).text((4,r*446+60),'k%d'%k,fill=(255,255,0))
        W.save(f'/tmp/tk_{fac}.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
