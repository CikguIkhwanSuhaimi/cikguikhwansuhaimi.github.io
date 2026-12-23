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
        for _ in range(12):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;0")
        n=0
        async def sh(t=''):
            nonlocal n
            await ev("renderMain();0");await g.screenshot(path=f'/tmp/rt_{fac}_{n}.png');print(n,t,await ev("JSON.stringify([RUT.on&&RUT.a.nm,RUT.cur&&RUT.cur[1],RUT.s.toFixed(2),+bayOpen.toFixed(2),BAY.left,bombs.length,BAY.close.toFixed(1),rstate])"));n+=1
        J=lambda:ev("JSON.stringify([ACT.map(A=>[A.k,A.cur[0]+':'+A.cur[1].slice(0,14),A.s.toFixed(1),A.w.toFixed(1),A.gun]),[0,1,5,7].map(krAway),RUT.on,RUT.gun,cur])")
        seen=set();mn=9
        for q in range(12):
            await adv(2)
            for a in await ev("ACT.map(A=>A.k+A.cur[0])"):seen.add(a)
            mn=min(mn,await ev("(()=>{let m=9;for(const A of ACT)for(const B of ACT)if(A!==B&&A.k!==B.k)m=Math.min(m,A.G.position.distanceTo(B.G.position));return m;})()"))
        print(sorted(seen),'jarak min',round(mn,2));print(await J())
        await ev("window.__f={state:'fly',kind:'bf109',m:new THREE.Object3D(),vel:new V3(),hp:9};__f.m.position.set(200,50,-700);0")
        run=lambda t:ev("(()=>{fighters.push(window.__f);for(let i=0;i<%d;i++){krStep(1/30);if(RUT.on)rutStep(1/30);}fighters.splice(fighters.indexOf(window.__f),1);})();0"%int(t*30))
        await run(8);print('pejuang',await J());await adv(3);print('tenang',await J())
        if fac=='us':print(await ev("""(()=>{const R=new THREE.Raycaster(),o=[];P.m.updateMatrixWorld(true);const b=P.m.children[0];for(let z=-2.0;z<1;z+=.2){const row=[];for(const x of[-.6,-.3,0,.3,.6]){R.set(P.m.localToWorld(new THREE.Vector3(x,.4,z/BZ)),new THREE.Vector3(0,1,0));const h=R.intersectObject(b,false)[0],i=new THREE.Mesh(INT.g,INT.m);i.applyMatrix4(P.m.matrixWorld);i.updateMatrixWorld(true);const k=R.intersectObject(i,false)[0];row.push((h?h.face.materialIndex:'-')+(k?'i':'.'));}o.push(z.toFixed(1)+':'+row.join(' '));}return o.join(' | ')+' '+b.material.map(m=>m.transparent);})()"""))
        await ev("SET.crewg='watch';rutStart(1);0");await adv(3);await run(9);print('watch',await J());await sh('watch');await adv(1);print(await J())
        await ev("SET.crewg='gun';0");await run(2);print('gun',await J())
        await ev("rs=sT-.01;beginBomb();0");await adv(8);print('bomb',await J())
        for st in('landing',):
            await ev("startLanding();0");await adv(4);print(st,await J(),await ev("[P.m.userData.intM.visible,P.m.userData.crew.visible].join()"))
        t=await ev("(()=>{const a=performance.now();for(let i=0;i<300;i++)krStep(1/30);return ((performance.now()-a)/300).toFixed(3)})()");print('ms',t)
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
