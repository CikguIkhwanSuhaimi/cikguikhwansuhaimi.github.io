import asyncio, http.server, threading, functools, base64,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8958),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
import sys
V=[(12,4,14,0,0,0),(-14,3,-6,0,0,0),(0,18,0.1,0,0,0),(1.5,1.2,3,0,0.3,0.3)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':520,'height':360});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8958/hev.html');import sys
        print(await pg.evaluate("go('%s')"%sys.argv[1]))
        for k,v in enumerate(V):
            d=await pg.evaluate("shot(%s)"%','.join(map(str,v)));open('/tmp/'+sys.argv[2]+str(k)+'.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
