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
        w,h=int(sys.argv[2]),int(sys.argv[3]);await adv(2);await g.set_viewport_size({'width':w,'height':h});await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        run=lambda k,x='':ev("(()=>{for(let i=0;i<%d;i++){%s;update(1/30);}updateHud();drawRadar();return 0})()"%(k,x))
        R="radio('Pilot: We are over the Crow Field sector now. They know we are here.');radio('Zeke: My feet went numb an hour ago. I am pretty sure they are still attached.');radio('Hank: Top, ready.');radio('Navigator: Passing Black Rock Field. Last time they came up fast here.')"
        li="RUTA.findIndex(a=>a.k===2)"
        ST=[('pilot',"rutStart(5)"),('ck6',"$('tlview').click()"),('ck30',"0"),('ck110',"0"),('gun',"$('extbtn').click()"),('gx',"$('sgun').click()"),('ckB',"$('tlview').click()"),('gunC',"$('sgun').click();rutStart(%s)"%li),('ckC6',"$('tlview').click()"),('ckC110',"0")]
        n=0
        for nm,x in ST:
            if nm=='jam' and fac=='de':x+=";STN[cur].ammo=20"
            await ev("(()=>{"+x+";return 0})()");await run({'ck30':24,'ck110':80,'ckC110':104,'pilot':110,'gunC':110}.get(nm,6))
            await ev("(()=>{radio._m&&radio._m.clear();"+("" if nm=='senyap' else R)+";updateHud();drawCompass();hudStep();hfUI();return 0})()")
            await ev("renderMain();0");await g.wait_for_timeout(420);await g.screenshot(path=f'/tmp/hu_{n}.png');n+=1
            print(nm,await ev("[!!walk,ckOn,ckView,RUT.on].join()"),await g.evaluate("""()=>{const o=[],vis=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>.05&&r.width>2&&r.height>2;};
              const L=['wave','tname','cmp','hicons','hbtn','hctx','radar','dmg','gname','bombinfo','tl','radio','fire','heatw','hfaim','hftake','clr','rld','wipe','ruttask','turrets','rutbar'].map(i=>document.getElementById(i)).filter(e=>e&&vis(e)&&(e.id!=='callout'));
              const box=e=>{if(e.id==='hctx'||e.id==='wave'||e.id==='gname'||e.id==='ruttask'||e.id==='radio'||e.id==='tl'||e.id==='bombinfo'){const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect();}return e.getBoundingClientRect();};
              const B=L.map(e=>[e.id,box(e)]).filter(b=>b[1].width>1);for(const [i,r] of B)if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)o.push('LUAR '+i);
              for(let a=0;a<B.length;a++)for(let b=a+1;b<B.length;b++){const p=B[a][1],q=B[b][1];const x=Math.min(p.right,q.right)-Math.max(p.left,q.left),y=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(x>1&&y>1)o.push(B[a][0]+'/'+B[b][0]+' '+x.toFixed(0)+'x'+y.toFixed(0));}
              document.querySelectorAll('#hud button').forEach(e=>{if(vis(e)&&e.scrollWidth>e.clientWidth+1)o.push('LIMPAH '+(e.id||e.textContent));});return o.join(' | ')||'ok';}"""))
        from PIL import Image
        c=7;W=Image.new('RGB',(c*270,-(-n//c)*int(270*h/w)))
        for k in range(n):W.paste(Image.open(f'/tmp/hu_{k}.png').convert('RGB').resize((270,int(270*h/w))),(k%c*270,k//c*int(270*h/w)))
        W.save(f'/tmp/hr_{fac}_{w}.png')
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
