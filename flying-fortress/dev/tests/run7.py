import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8768),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8768/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#go');await pg.wait_for_timeout(300)
        res=await pg.evaluate("""()=>{
          const t=window.__t;const dt=1/30;let T=0;let shots=0,near=0,minAng=9,engaged=0,tgtSeen=0;const seen=new Set();
          t.spawnEscorts();
          const log=[];
          for(let i=0;i<2400;i++){
            if(i%200===0){for(let k=0;k<2;k++)t.spawnFighter(['rear','side','head'][(i/200+k|0)%3]);}
            t.update(dt);T+=dt;
            for(const bl of t.bullets){if(bl.team==='a'&&bl.owner&&bl.owner.kind==='escort'&&bl.life>1.36&&!seen.has(bl)){seen.add(bl);shots++;}}
            for(const e of t.escorts){if(e.tgt){engaged+=dt;const f=e.tgt;const dd=f.m.position.distanceTo(e.m.position);near=Math.min(near||1e9,dd);
              if(i%30===0&&log.length<14)log.push([Math.round(T),Math.round(dd),+e.fw.dot(f.m.position.clone().sub(e.m.position).normalize()).toFixed(3),Math.round(e.v),Math.round(f.v)]);}}
            if(t.state!=='play')break;
          }
          return {T:Math.round(T),kills:t.stats.kills,ek:t.stats.ek,ef:t.stats.efired,eh:t.stats.ehit,cs:t.stats.cs,shots,engaged:Math.round(engaged),near:Math.round(near),log,lost:t.stats.lost};
        }""")
        print(json.dumps(res));print('\n'.join(errs) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
