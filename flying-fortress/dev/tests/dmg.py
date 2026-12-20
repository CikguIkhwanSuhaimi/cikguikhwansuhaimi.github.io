import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8831),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8831/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(2500)
        r=await pg.evaluate("""async()=>{const T=__t;T.spawnFighter('tail');await new Promise(r=>setTimeout(r,300));const f=T.fighters[T.fighters.length-1];
          const out=[];const P=f.m.position;
          for(let i=0;i<7;i++){T.hitFighter(f,{dmg:1,owner:null,pos:P.clone().add(new T.THREE.Vector3(2.6,0,0))});}
          await new Promise(r=>setTimeout(r,800));out.push(['state',f.state,'hp',f.hp.toFixed(1),'dm',JSON.stringify(f.dm),'roll',f.roll.toFixed(2),'g',f.g.toFixed(2),'vmax',f.vmax,'mode',f.mode]);return out}""")
        print(r);print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
