import asyncio, http.server, threading, functools, base64,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8964),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
V=[(-16,1,1,0,0,1),(16,1,1,0,0,1)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':520,'height':360});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8964/hev3.html');print(await pg.evaluate("go()"));0 and 0
        for k,v in enumerate(V):
            d=await pg.evaluate("shot(%s)"%','.join(map(str,v)));open(f'/tmp/hk{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
