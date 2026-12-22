import asyncio
from playwright.async_api import async_playwright
import http.server,threading,functools
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t'));threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:400]));await g.goto(f'http://127.0.0.1:{s.server_port}/index.html');await g.wait_for_timeout(3000)
asyncio.run(m())
