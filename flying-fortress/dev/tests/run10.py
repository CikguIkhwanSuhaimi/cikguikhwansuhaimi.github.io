import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8771),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8771/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#go');await pg.wait_for_timeout(300)
        res=await pg.evaluate("""()=>{
          const t=window.__t;const dt=1/30;let T=0;const ev=[];let last='';
          for(let i=0;i<24000;i++){
            t.update(dt);T+=dt;
            const k=t.state+':'+t.wave+':'+t.wstate;
            if(k!==last){ev.push([Math.round(T),k]);last=k;}
            if(t.state==='end')break;
          }
          const P=t.P;
          return {T:Math.round(T),ev,kills:t.stats.kills,lost:t.stats.lost,hp:Math.round(P.hp),e:P.e.map(Math.round),landQ:t.landQ,nF:t.fighters.length,
            card:document.getElementById('card').innerText.slice(0,400)};
        }""")
        print(json.dumps(res,indent=0))
        await pg.wait_for_timeout(400);await pg.screenshot(path='full_end.png')
        # MAIN LAGI -> kembali ke taklimat -> mula semula
        await pg.click('#go2');await pg.wait_for_timeout(300)
        print('brief again:',await pg.evaluate("()=>document.getElementById('card').innerText.slice(0,30)"))
        await pg.click('#wx button[data-w="haze"]');await pg.click('#go');await pg.wait_for_timeout(600)
        await pg.screenshot(path='full_restart.png')
        print(await pg.evaluate("()=>JSON.stringify({st:window.__t.state,w:window.__t.weather,f:window.__t.fleet.filter(x=>x.ok).length,vis:window.__t.wingmen.map(w=>w.m.visible)})"))
        print('\n'.join(errs[:10]) or 'NO ERRORS');await b.close()
asyncio.run(main())
