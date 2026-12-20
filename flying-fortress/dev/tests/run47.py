import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8813),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8813/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1500)
        await pg.wait_for_function('window.__t&&__t.VOX.st===2',timeout=60000)
        r=await pg.evaluate("""()=>{const tacs=['single','abreast','string','pincer','dive','low'];let ok=0,bad=[],ex=[];
          for(let i=0;i<150;i++){const f={tac:tacs[i%6],gk:2+(i%3)};const t=__t.cc(1+(i%12),['high','level','low'][i%3],f);
            const I=__t.VOX.idx['Hank'];const r=__t.voxSay('Hank',t);if(r)ok++;else bad.push(t);if(i<7)ex.push(t);}
          return {ok,bad:bad.slice(0,3),ex}}""")
        print(r);print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
