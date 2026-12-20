import asyncio, http.server, threading, functools,sys,json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8884),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
CHK=json.loads(sys.argv[2]) if len(sys.argv)>2 else []
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8884/index.html');await pg.wait_for_timeout(1000)
        if sys.argv[1]=='de':
            for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(3500)
        await pg.mouse.click(10,10);await pg.wait_for_timeout(500)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        for i in range(80):
            await pg.wait_for_timeout(200)
            if await pg.evaluate("__t.VOX.st===2"):break
        print('vox',await pg.evaluate("[__t.VOX.st,Object.keys(__t.VOX.buf).length]"))
        for sp,t in CHK:
            print(sp,'|',t[:50],'->',await pg.evaluate("([s,t])=>{const I=__t.VOX.idx[__t.VALIAS[s]||s];return I?__t.voxKeys(I,t):'NOIDX'}",[sp,t]))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
