import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
d=sys.argv[1];h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=d);s=http.server.ThreadingHTTPServer(('127.0.0.1',8979),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':200,'height':300});await g.goto('http://127.0.0.1:8979/index.html');await g.wait_for_timeout(6000);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        await ev("window.requestAnimationFrame=()=>0;launch({t:3,wx:'clear',ty:'std'},0,0);0");await g.wait_for_timeout(900)
        await ev("mis.rcl=0;mis.fr=[];beginForm(true);0")
        print(d,await ev('''(()=>{const rr=renderer.render;renderer.render=()=>{};let A=[],B=0;for(let i=0;i<30*240&&state==='play';i++){const t=performance.now();update(1/30);const d=performance.now()-t;if(fighters.length>=4){A.push(d);}}A.sort((a,b)=>a-b);const n=A.length;const av=A.reduce((a,b)=>a+b,0)/n;renderer.render=rr;renderer.info.reset&&0;renderer.render(scene,camera);return JSON.stringify({n,av:av.toFixed(2),p50:A[n>>1],p95:A[n*.95|0],max:A[n-1],calls:renderer.info.render.calls,tri:renderer.info.render.triangles,parts:parts.length,bp:bpool.length})})()'''))
asyncio.run(m())
