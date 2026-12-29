# gambar menu: python3 mn.py us|de cases.json [w h]  (kes = [nama, js]); langkah = 30 update
import asyncio,http.server,threading,functools,sys,json
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
fac=sys.argv[1];CS=json.load(open(sys.argv[2]));W0,H0=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (412,860)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);PT=s.server_address[1];threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':W0,'height':H0});E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]));CN=set();g.on('console',lambda m:(m.type in('error','warning')) and CN.add(m.text[:900]))
        if fac=='de':await g.add_init_script("try{localStorage.setItem('kubuTerbangFac','de')}catch(e){}")
        if fac=='my':await g.add_init_script("try{localStorage.setItem('kubuFront1','mal')}catch(e){}")
        if fac=='td':await g.add_init_script("try{localStorage.setItem('kubuFront1','plo')}catch(e){}")
        if fac=='lb':await g.add_init_script("try{localStorage.setItem('kubuFront1','bor')}catch(e){}")
        await g.goto(f'http://127.0.0.1:{PT}/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de' and not await ev("DE"):
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(4000)
        await ev("window.requestAnimationFrame=()=>0;0")
        for _ in range(80):
            await g.wait_for_timeout(500)
            if await ev("(()=>{const r=renderer.render;renderer.render=()=>{};try{update(1/30);}finally{renderer.render=r;}return !!KRON.v&&(GLB.on||HE.on)})()"):break
        for _ in range(60):   # GXW8
            await g.wait_for_timeout(200)
            if await ev("typeof GX==='undefined'||!GX.ok||!!GX.rel"):break
        R=lambda:ev("(()=>{for(let i=0;i<5;i++)update(1/30);if(window.__cam)__cam();renderMain();return state+' '+renderer.getContext().isContextLost()+' '+renderer.info.memory.textures})()")
        print(await ev("camp=newCamp();applyTheatre(THID);camp.th=THID;ensureCamp();genOffers();camp.offers[0].wx='clear';launch(camp.offers[0],1,1);beginForm(true);for(let i=0;i<200;i++)update(1/30);1"));print(await R());await g.screenshot(path='/tmp/cx0.png')
        print(await ev("window.LX=renderer.getContext().getExtension('WEBGL_lose_context');LX.loseContext();1"));await g.wait_for_timeout(600);await g.screenshot(path='/tmp/cx1.png');print(await ev("renderer.getContext().isContextLost()"))
        print(await ev("LX.restoreContext();1"));await g.wait_for_timeout(1500)
        for _ in range(3):
            try:print(await R())
            except Exception as e:print('RALAT',str(e)[:400])
        await ev("setPause(false);ext=true;for(let i=0;i<60;i++)update(1/30);1")
        for _ in range(40):await R()
        await g.screenshot(path='/tmp/cx2.png');await ev("ext=false;ckView=true;1");await R();await R();await g.screenshot(path='/tmp/cx3.png');await ev("ckView=false;rutStart(4);for(let i=0;i<120;i++)update(1/30);1");await R();await R();await g.screenshot(path='/tmp/cx4.png');await ev("rutEnd();for(let i=0;i<90;i++)update(1/30);1");await R();await R();await g.screenshot(path='/tmp/cx5.png');print(E,list(CN)[:12])
asyncio.run(m())
