import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8986),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8986/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800)
        await pg.evaluate("__t.ev('FLK.md=[]')")
        for k in range(60):
            await run(10)
            r=await pg.evaluate("__t.ev('[state,rstate,Math.round(rs),FLK.rU,FLK.rA,FLK.dS?FLK.dS.size:0,fleet.filter(T=>!T.ok).length,fleet.filter(T=>!T.ok&&T.fkm&&mt-T.fkm<40).length,FLK.tgH,TGT[mis?mis.t:0]&&TGT[mis?mis.t:0].n,P.hp|0]')")
            if k%6==5 or r[0]!='play':print(k,r)
            if r[0]!='play':break
        md=await pg.evaluate("__t.ev('FLK.md')");import statistics
        md.sort();print('n',len(md),'p10',md[len(md)//10] if md else 0,'med',statistics.median(md) if md else 0,'<9',sum(1 for v in md if v<9),'<30',sum(1 for v in md if v<30),'<80',sum(1 for v in md if v<80))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
