# kunci suara: setiap baris x selepas deTx mesti ada dalam pek
import asyncio,http.server,threading,functools,json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8977),h);threading.Thread(target=s.serve_forever,daemon=True).start()
L=json.load(open('/home/claude/tts/x/lines.json'));ix=json.load(open('/home/claude/kubu/audio_de/idx.json'));iu=json.load(open('/home/claude/tts/pub/audio/idx.json'))
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page();await g.goto('http://127.0.0.1:8977/index.html');await g.wait_for_timeout(2500)
        for _ in range(2):
            await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
        await g.wait_for_timeout(3000)
        T=await g.evaluate("(a)=>{window.__a=a;return window.__t.ev('window.__a.map(t=>deTx(t))')}",[x[1] for x in L['de']])
        print('ubah',[(a[1],t) for a,t in zip(L['de'],T) if a[1]!=t]);print('DE tiada',[(a[0],t) for a,t in zip(L['de'],T) if t not in ix.get(a[0]+'_x',{})])
        print('peta',await g.evaluate("()=>window.__t.ev('JSON.stringify([\\'Hank: x\\',\\'Jack: x\\',\\'Walt: x\\'].map(deTx))')"));print('US tiada',[x for x in L['us'] if x[1] not in iu.get(x[0]+'_x',{})])
asyncio.run(m())
