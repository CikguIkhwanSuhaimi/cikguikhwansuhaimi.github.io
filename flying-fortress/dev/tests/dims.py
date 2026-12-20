import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8853),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8853/index.html');await pg.wait_for_timeout(1500)
        print(await pg.evaluate("""(()=>{const T=__t.THREE,f=o=>{const b=new T.Box3().setFromObject(o),s=new T.Vector3();b.getSize(s);return [s.x.toFixed(2),s.y.toFixed(2),s.z.toFixed(2)]};
          const g=__t.B17GEO;g.computeBoundingBox();const bb=g.boundingBox,s=new T.Vector3();bb.getSize(s);
          const e=__t.makeFighter('enemy'),m=__t.makeFighter('escort');
          return {b17geo:[s.x.toFixed(2),s.y.toFixed(2),s.z.toFixed(2)],b17obj:f(__t.P.m),bf109:f(e),p51:f(m),bfScale:e.scale.x,p51Scale:m.scale.x}})()"""))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
