import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8886),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        ctx=await b.new_context(viewport={'width':390,'height':866},accept_downloads=True);pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8886/index.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("""(()=>{const src=document.querySelector('canvas');const f=[];for(let i=0;i<30;i++){const c=document.createElement('canvas');c.width=220;c.height=488;const g=c.getContext('2d');g.drawImage(src,0,0,220,488);g.fillStyle='#fff';g.fillRect(20+i*5,200,30,10);f.push(c);}
          __t.GC.clips.push({f,t:'10:42',tn:'Left waist',what:'wing',tg:'Bremen',m:3,date:'8 Oct 1943',fac:'USAAF',gun:'Sgt. Zeke'});__t.gcView(__t.GC.clips[0],false);})()""")
        await pg.wait_for_timeout(800);await pg.screenshot(path='/tmp/gcv.png')
        async with pg.expect_download(timeout=20000) as dl:
            await pg.click('#gcvsave')
        d=await dl.value;print('download',d.suggested_filename)
        await pg.click('#gcvkeep');await pg.wait_for_timeout(1000);print(await pg.evaluate("document.getElementById('gcvn').textContent"))
        await pg.click('#gcvx');await pg.evaluate("__t.showFilmArc()");await pg.wait_for_timeout(1500);await pg.screenshot(path='/tmp/arc.png')
        print(await pg.evaluate("document.getElementById('arcl').innerText.slice(0,200)"))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
