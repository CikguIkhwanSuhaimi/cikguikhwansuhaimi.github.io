import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8775),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8775/index.html');await pg.wait_for_timeout(600)
        r=await pg.evaluate("""()=>{
          const t=window.__t;t.launch({t:3,wx:'clear'},1,1);
          const seen=new Map();const dt=1/30;let T=0;
          for(let i=0;i<30000;i++){t.update(dt);T+=dt;
            for(const f of t.fighters){if(f.kind==='escort')continue;let r=seen.get(f);if(!r){r={type:f.type,modes:{},st:f.state,t0:T};seen.set(f,r);}r.modes[f.mode+(f.state!=='fly'?'/'+f.state:'')]=(r.modes[f.mode+(f.state!=='fly'?'/'+f.state:'')]||0)+1;r.nf=f.nf||0;r.hp=f.hp;r.pass=f.pass;r.cause=f.cause;r.life=T-r.t0;}
            if(t.state==='end')break;}
          const arr=[...seen.values()];
          const byType={};arr.forEach(r=>{const k=r.type;(byType[k]=byType[k]||{n:0,nf:0,fired:0,dead:0,pass:0})});
          arr.forEach(r=>{const o=byType[r.type];o.n++;o.nf+=r.nf;if(r.nf>0)o.fired++;if(Object.keys(r.modes).some(k=>k.includes('dead')))o.dead++;o.pass+=r.pass||0;});
          return {n:arr.length,byType,sample:arr.slice(0,12).map(r=>({t:r.type,nf:r.nf,pass:r.pass,life:Math.round(r.life),modes:Object.fromEntries(Object.entries(r.modes).map(([k,v])=>[k,Math.round(v/30)]))}))};
        }""")
        print(json.dumps(r,indent=0)[:2600]);print(errs[:3]);await b.close()
asyncio.run(main())
