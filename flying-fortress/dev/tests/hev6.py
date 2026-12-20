import asyncio, http.server, threading, functools, base64,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8963),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
V=[(-14,0.3,0,0,0.3,0),(14,0.3,0,0,0.3,0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':520,'height':360});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8963/hev3.html');print(await pg.evaluate("go()"));await pg.evaluate("mark([[-.9,.3,0,0xff0000],[-.9,.3,2,0x00ff00],[-.9,.3,4,0x0000ff],[-.9,.3,-2,0xffff00],[.9,.3,2,0x00ff00],[.9,.3,4,0x0000ff]])")
        for k,v in enumerate(V):
            d=await pg.evaluate("shot(%s)"%','.join(map(str,v)));open(f'/tmp/hs{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
