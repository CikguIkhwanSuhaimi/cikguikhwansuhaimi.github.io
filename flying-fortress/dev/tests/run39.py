import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8805),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8805/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#set');await pg.wait_for_timeout(300);await pg.click('#vtest');await pg.wait_for_timeout(6000)
        print(await pg.evaluate("[__t.VOX.st,Object.keys(__t.VOX.buf).length]"))
        r=await pg.evaluate("""()=>{const out=[];const T=['Hank: Gun is clear.','Eddie: Bandit, 3 o’clock high!','Zeke: Got one on the 11, low, closing fast!','Dan: Radio room, nothing yet.','Frank: Good hits on the target! 73% on the mark.','Ray: Entering the St-Omer zone. Enemy radar is active.','Walt: Tail is hit bad!','Eagle: Number 2 is on fire!'];
        for(const t of T){const m=t.match(/^([^:]+):\\s*(.+)$/);__t.VOX.busy=0;out.push([t,__t.voxSay(m[1],m[2])]);}return out}""")
        for x in r:print(x)
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
