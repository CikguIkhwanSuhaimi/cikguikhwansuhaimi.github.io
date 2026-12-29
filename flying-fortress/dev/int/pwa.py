# ujian luar talian: muat turun semua, matikan pelayan, buka semula
import asyncio,http.server,threading,functools
from playwright.async_api import async_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
D='/home/claude/cikguikhwansuhaimi.github.io/flying-fortress'
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=D,**k)
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);PT=s.server_address[1];th=threading.Thread(target=s.serve_forever,daemon=True);th.start()
U=f'http://127.0.0.1:{PT}/'
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=await b.new_context(viewport={'width':360,'height':780},accept_downloads=True);g=await c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        await g.goto(U);await g.evaluate("navigator.serviceWorker.register('sw.js')");await g.wait_for_timeout(9000);await g.reload();await g.wait_for_selector('#set',timeout=90000);await g.wait_for_timeout(6000)
        for _ in range(60):
            if not await g.evaluate("!!document.querySelector('#ldg')"):break
            await g.wait_for_timeout(1000)
        await g.click('#set',force=True);await g.wait_for_timeout(2500);await g.evaluate("document.querySelector('#jgo').scrollIntoView({block:'center'})");await g.wait_for_timeout(300);await g.screenshot(path='/tmp/pw0.png');print(await g.inner_text('#jgo'))
        async with g.expect_download() as dl:await g.click('#jgx')
        d=await dl.value;await d.save_as('/tmp/sv_test.json');print('fail',d.suggested_filename,open('/tmp/sv_test.json').read()[:160])
        await g.set_input_files('#jgf',{'name':'x.json','mimeType':'application/json','buffer':b'{"a":1}'});await g.wait_for_timeout(300);print(await g.inner_text('#jgm'))
        import json as J;q=J.dumps({'app':'flying-fortress','v':1,'t':1767000000000,'d':{'kubuNick':'Ujian','kubuTerbangKempen1':'{}'}}).encode()
        await g.set_input_files('#jgf',{'name':'x.json','mimeType':'application/json','buffer':q});await g.wait_for_timeout(300);print(await g.inner_text('#jgm'));await g.screenshot(path='/tmp/pw1.png');await g.click('#jgn');await g.wait_for_timeout(1500)
        await g.evaluate("document.querySelector('#jgo').scrollIntoView({block:'center'})");await g.click('#jgd');await g.wait_for_timeout(700);await g.screenshot(path='/tmp/pw2.png')
        for _ in range(120):
            await g.wait_for_timeout(1000);t=await g.evaluate("(document.querySelector('#jgo')||{}).innerText")
            if t and 'Everything is' in t or t and 'did not' in t:break
        print(t);await g.screenshot(path='/tmp/pw3.png')
        s.shutdown();s.server_close();print('pelayan mati')
        await g.reload();await g.wait_for_selector('#set',timeout=90000);
        for _ in range(60):
            if not await g.evaluate("!!document.querySelector('#ldg')"):break
            await g.wait_for_timeout(1000)
        await g.wait_for_timeout(3000);await g.screenshot(path='/tmp/pw4.png');print('gagal muat:',await g.evaluate("document.querySelector('#ldg')?document.querySelector('#ldg').innerText:'tiada'"))
        for n,js in(('de',"localStorage.setItem('kubuFaction1','de')"),('lb',"localStorage.setItem('kubuFaction1','us');localStorage.setItem('kubuFront1','bor')"),('td',"localStorage.setItem('kubuFront1','plo')")):
            await g.evaluate(js);await g.reload();await g.wait_for_timeout(5000)
            for _ in range(60):
                if not await g.evaluate("!!document.querySelector('#ldg')"):break
                await g.wait_for_timeout(1000)
            await g.click('#set',force=True);t=''
            for _ in range(60):
                await g.mouse.click(180,760);await g.wait_for_timeout(1000)
                if not await g.query_selector('#vstat'):await g.evaluate("document.querySelector('#set')&&document.querySelector('#set').click()")
                t=await g.evaluate("(document.querySelector('#vstat')||{}).textContent")
                if t and('loaded' in t or 'failed' in t):break
            print(n,t,await g.evaluate("(document.querySelector('#jgo')||{}).innerText"));await g.click('#bk',force=True);await g.wait_for_timeout(1200);await g.screenshot(path=f'/tmp/pwf_{n}.png')
        await g.click('#set',force=True);await g.set_input_files('#jgf',{'name':'x.json','mimeType':'application/json','buffer':q});await g.wait_for_timeout(300);await g.click('#jgy');await g.wait_for_timeout(4000);print('selepas ganti',await g.evaluate("JSON.stringify(Object.keys(localStorage))+localStorage.kubuNick"));print(E or 'NO PAGE ERRORS')
asyncio.run(m())
