import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8781),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8781/index.html');await pg.wait_for_timeout(500)
        await pg.click('#nw')
        r=await pg.evaluate("""()=>{const t=window.__t;t.launch({t:3,wx:'clear'},1,1);
          const info=new Map(),ev=[];let T=0;
          const snap=()=>{for(const f of [...t.fighters,...t.escorts]){if(!info.has(f)){info.set(f,{k:f.kind==='escort'?'esc':f.type,d0:f.m.position.length(),t0:T,first:T});}
             const r=info.get(f);r.last={d:f.m.position.length(),y:f.m.position.y,st:f.state,mode:f.mode,T};}};
          const prevSet=new Set();
          for(let i=0;i<30*500;i++){t.update(1/30);T+=1/30;snap();
            const cur=new Set([...t.fighters,...t.escorts]);
            for(const f of prevSet)if(!cur.has(f)){const r=info.get(f);ev.push({k:r.k,spawnD:Math.round(r.d0),lifeS:Math.round(T-r.t0),rmD:Math.round(r.last.d),rmY:Math.round(r.last.y),st:r.last.st,mode:r.last.mode});}
            prevSet.clear();cur.forEach(f=>prevSet.add(f));
            if(t.state==='end')break;}
          const agg={};ev.forEach(e=>{const k=e.k+'/'+e.st+'/'+(e.mode||'');(agg[k]=agg[k]||{n:0,spawnD:[],rmD:[],rmY:[]});const a=agg[k];a.n++;a.spawnD.push(e.spawnD);a.rmD.push(e.rmD);a.rmY.push(e.rmY);});
          const out={};for(const k in agg){const a=agg[k];const mm=v=>[Math.min(...v),Math.max(...v)];out[k]={n:a.n,spawn:mm(a.spawnD),rm:mm(a.rmD),rmY:mm(a.rmY)};}
          return {T:Math.round(T),spawned:t.stats.spawned,kills:t.stats.kills,lost:t.stats.lost,php:Math.round(t.P.hp),out};}""")
        print(json.dumps(r,indent=0));print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
