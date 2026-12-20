import asyncio, http.server, threading, functools, base64,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8962),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
V=[(-24,1,0,0,0,0),(0,26,0.1,0,0,0),(-30,8,-30,0,0,0),(6,-3,4,0,-.5,-1)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':520,'height':360});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8962/hev3.html?lo');print(await pg.evaluate("go()"));0 and await pg.evaluate("mark([[0,1.15,-2.8,0xff0000],[0,-1.2,-1.2,0x00ff00],[-.8,.3,.6,0x0000ff],[.8,.3,.6,0x0000ff],[0,-.1,-7.7,0xffff00],[-.4,.4,-6.6,0xff00ff]])")
        for k,v in enumerate(V):
            d=await pg.evaluate("shot(%s)"%','.join(map(str,v)));open(f'/tmp/hl{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3] or 'NO PAGE ERRORS')
asyncio.run(main())
