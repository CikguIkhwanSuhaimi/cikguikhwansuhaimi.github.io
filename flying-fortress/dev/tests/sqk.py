# setiap baris sqSay yang benar-benar keluar mesti ada klip pada penutur selepas deTx
import asyncio,http.server,threading,functools,sys,json
from playwright.async_api import async_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',8982),h);threading.Thread(target=s.serve_forever,daemon=True).start()
D={'us':'/home/claude/tts/pub/audio/idx.json','de':'/home/claude/kubu/audio_de/idx.json'}
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        for fac in('us','de'):
            g=await (await b.new_context()).new_page();await g.goto('http://127.0.0.1:8982/index.html');await g.wait_for_timeout(2500)
            if fac=='de':
                for _ in range(2):
                    await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
                await g.wait_for_timeout(2500)
            src=open('/home/claude/kubu/src/js/skuad.js').read();import re
            T=[]
            for q in('high','lead','low'):
                for t in re.findall(r'`((?:\$\{W\}|Pilot|\$\{SQW[^`]*?\]\}): [^`]*)`',src):
                    x=re.sub(r'^\$\{(W|SQW.*?\]\})',lambda m:'@',t,1);x=re.sub(r'^@\}?','@',x)
                    x=re.sub(r'\$\{[^}]*\}',q,x);T.append((q,x))
            W=json.loads(await g.evaluate("()=>window.__t.ev('JSON.stringify(SQW)')"))
            L=[t.replace('@',W[q]) for q,t in T];O=await g.evaluate("(a)=>{window.__a=a;return window.__t.ev('window.__a.map(t=>deTx(t))')}",L)
            ix=json.load(open(D[fac]));miss=[o for o in O if o.split(': ',1)[1] not in {**ix.get(o.split(':')[0],{}),**ix.get(o.split(':')[0]+'_x',{})}]
            print(fac,len(O),'tiada klip:',miss[:5],O[:2])
asyncio.run(m())
