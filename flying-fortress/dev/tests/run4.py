import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type in('error','warning') else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8765/index.html')
        await pg.wait_for_timeout(1500)
        await pg.screenshot(path='s1.png')
        await pg.click('#go')
        await pg.wait_for_timeout(1500)
        await pg.evaluate("""()=>{const t=window.__t;const P=t.P;
          // enjin 2 (kiri dalam): banyak tembakan
          for(let i=0;i<22;i++){const v=new t.V3(-5.3,-0.5,-2.5);t.hitFleet(P,v,0.6);}
          // sayap kanan
          for(let i=0;i<20;i++){const v=new t.V3(8,-0.8,0.5);t.hitFleet(P,v,0.7);}
          // wingman 1: enjin
          const w=t.fleet[1];for(let i=0;i<10;i++){const v=new t.V3(5.3,-0.5,-2.5).add(w.m.position);t.hitFleet(w,v,0.6);}
        }""")
        await pg.wait_for_timeout(2500)
        await pg.screenshot(path='d0.png')
        info=await pg.evaluate("()=>{const P=window.__t.P;return JSON.stringify({e:P.e,fire:P.fire,wl:P.wl,wr:P.wr,hull:P.hull,hp:Math.round(P.hp),v:Math.round(P.v)})}")
        print(info)
        await pg.click('#turrets button[data-i="1"]')
        await pg.wait_for_timeout(18000)
        await pg.screenshot(path='d1.png')
        info=await pg.evaluate("()=>{const P=window.__t.P;const w=window.__t.fleet[1];return JSON.stringify({e:P.e,fire:P.fire,wl:P.wl,wr:P.wr,hp:Math.round(P.hp),v:Math.round(P.v),wz:Math.round(w.base.z),wv:Math.round(w.v)})}")
        print(info)
        print('\n'.join(errs[:20]) or 'NO CONSOLE ERRORS')
        await b.close()
asyncio.run(main())
