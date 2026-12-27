# gambar menu: python3 mn.py us|de cases.json [w h]  (kes = [nama, js]); langkah = 30 update
import asyncio,http.server,threading,functools,sys,json
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
fac=sys.argv[1];CS=json.load(open(sys.argv[2]));W0,H0=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (412,860)
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);PT=s.server_address[1];threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);X=await b.new_context(viewport={'width':W0,'height':H0},screen={'width':W0,'height':H0+48},has_touch=True,is_mobile=True);g=await X.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]))
        if fac=='de':await g.add_init_script("try{localStorage.setItem('kubuTerbangFac','de')}catch(e){}")
        await g.goto(f'http://127.0.0.1:{PT}/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de' and not await ev("DE"):
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(4000)
        await g.evaluate("window.FS=[];Object.defineProperty(window,'screen',{value:{width:860,height:428,orientation:null},configurable:true});Element.prototype.requestFullscreen=function(o){FS.push(JSON.stringify(o));return Promise.resolve();};Object.defineProperty(document,'fullscreenEnabled',{get:()=>true,configurable:true})")
        async def tap():
            await g.touchscreen.tap(W0/2,H0-3);await g.wait_for_timeout(300);print(await g.evaluate("innerWidth+'x'+innerHeight+' FS '+FS.length+' '+FS.join()"))
        await tap();await tap()
        await g.set_viewport_size({'width':H0,'height':W0});await g.wait_for_timeout(300);await tap()
        await g.set_viewport_size({'width':W0,'height':H0});await g.wait_for_timeout(300);await tap()
        await ev("SET.fsl=false;ORI.lt=false;0");await tap();print(E or 'NO PAGE ERRORS')
asyncio.run(m())
