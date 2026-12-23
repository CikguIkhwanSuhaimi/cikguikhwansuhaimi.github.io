import asyncio,http.server,threading,functools,sys,shutil
from playwright.async_api import async_playwright
for f in('us','de'):shutil.copy(f'/home/claude/kubu/face{f}.json','/home/claude/t/')
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');srv=http.server.ThreadingHTTPServer(('127.0.0.1',8958),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':1650,'height':760});g.on('pageerror',lambda e:print(e));await g.goto('http://127.0.0.1:8958/fc.html')
        for f in('us','de'):await g.evaluate(f"go('{f}',0)");await g.screenshot(path=f'/tmp/fc_{f}.png')
asyncio.run(main())
