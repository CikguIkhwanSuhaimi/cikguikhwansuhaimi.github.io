# python3 ld1.py us|de mod  : ok | slow | flaky (gagal 2 kali pertama) | cut (terputus) | dead (b17geo/he111geo mati)
import asyncio,http.server,threading,functools,sys,time
from playwright.async_api import async_playwright
fac,mod=sys.argv[1:3];W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (412,860);C={}
class Hd(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):0
    def do_GET(s):
        f=s.path.split('?')[0].lstrip('/')
        if f.endswith(('.json','.png','.jpg','.webp')) and f!='ver.json':
            C[f]=C.get(f,0)+1
            if mod=='flaky' and C[f]<3:s.send_error(503);return
            if mod=='dead' and f in('b17geo.q.json','he111geo.q.json'):s.send_error(503);return
            if mod=='cut' and C[f]<2 and f.endswith('.json'):
                d=open('/home/claude/t/'+f,'rb').read();s.send_response(200);s.send_header('Content-Type','application/json');s.end_headers();s.wfile.write(d[:len(d)//2]);return
            if mod=='slow':time.sleep(1.5)
        super().do_GET()
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Hd,directory='/home/claude/t'));threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':W,'height':H});E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        if fac=='de':await g.add_init_script("try{localStorage.setItem('kubuFaction1','de');localStorage.setItem('kubuTerbangFac','de')}catch(e){}")
        t=time.time();await g.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html');ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de' and not await ev("DE"):
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_load_state();t=time.time()
        await g.evaluate("document.getElementById('ldg').style.display=''");await g.wait_for_timeout(700);await g.screenshot(path=f'/tmp/ld_{fac}_{mod}_0.png');u=0
        for _ in range(140):
            await g.wait_for_timeout(500)
            r=await ev("[LD.up,LD.done+'/'+LD.n,LD.b,LD.p.toFixed(2),LD.fail.join(),LD.err,$('ldg')&&$('ldg').dataset.f||'',DE?HE.on:GLB.on,INT.ok,PB.on].join(' ')")
            if r.startswith('false') or ' 1 ' in r:break
        await g.wait_for_timeout(900);await g.screenshot(path=f'/tmp/ld_{fac}_{mod}_1.png');print(fac,mod,'%.1fs'%(time.time()-t),r,'cuba maks',max(C.values()),E or 'NO PAGE ERRORS')
asyncio.run(m())
