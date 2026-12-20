import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8823),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8823/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw') if await pg.query_selector('#nw') else None
        await pg.wait_for_timeout(1500)
        r=await pg.evaluate("""async()=>{const o=[];try{__t.initAudio();}catch(e){o.push('init '+e)}
          await new Promise(r=>setTimeout(r,200));
          for(let i=0;i<8;i++){try{__t.sndFlak(.8,40+i*70);__t.sndHitMe(1);__t.sndInside(i%2);__t.metalPing(.05);}catch(e){o.push(String(e))}}
          await new Promise(r=>setTimeout(r,1500));return [o,1]}""")
        print(r)
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
