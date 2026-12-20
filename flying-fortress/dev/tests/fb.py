import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8969),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();await pg.goto('http://127.0.0.1:8969/index.html');await pg.wait_for_timeout(1500)
        print(await pg.evaluate("""['kneel','sit','stand'].map(k=>{const b=new THREE.Box3().setFromObject(__t.ev("mkFig('"+k+"',0x6e6650,0,'de')"));return k+' '+b.min.toArray().map(v=>v.toFixed(2))+' | '+b.max.toArray().map(v=>v.toFixed(2));}).join('\\n')"""))
        await b.close()
asyncio.run(main())
