import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8766),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[]
        pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type in('error','warning') else None)
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8766/index.html')
        await pg.wait_for_timeout(1500)
        await pg.screenshot(path='k0.png')
        await pg.click('#wx button[data-w="over"]')
        await pg.wait_for_timeout(300)
        await pg.screenshot(path='k0b.png')
        await pg.click('#wx button[data-w="clear"]')
        await pg.click('#go')
        await pg.wait_for_timeout(800)
        # simulasi fizik dipercepat: fighter kebal, rekod trajektori
        res=await pg.evaluate("""()=>{
          const t=window.__t;const dt=1/30;const tr=new Map();let T=0;
          const rec=[];
          for(let i=0;i<3600;i++){
            t.update(dt);T+=dt;
            for(const f of t.fighters){f.hp=1e6;}
            for(const f of t.fighters){
              let r=tr.get(f);if(!r){r={mode:[],minD:1e9,vmax:0,vmin:1e9,gmax:0,rot:0,t0:T,prevFw:f.fw.clone(),prevAz:Math.atan2(f.va.x,f.va.z),modes:new Set(),shots:0,type:f.type,pass:0,bankMax:0};tr.set(f,r);}
              const d=f.m.position.length();r.minD=Math.min(r.minD,d);
              r.vmax=Math.max(r.vmax,f.v);r.vmin=Math.min(r.vmin,f.v);
              const dfw=f.fw.clone().sub(r.prevFw).length()/dt;r.gmax=Math.max(r.gmax,dfw*f.v/9.81);r.prevFw.copy(f.fw);
              let az=Math.atan2(f.va.x,f.va.z);let da=az-r.prevAz;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;r.rot+=da;r.prevAz=az;
              r.modes.add(f.mode);r.pass=f.pass;r.t1=T;
              const bank=Math.acos(Math.max(-1,Math.min(1,f.up.y)));r.bankMax=Math.max(r.bankMax,bank*180/Math.PI);
            }
          }
          return {T,wave:t.wave,wstate:t.wstate,state:t.state,n:tr.size,kills:t.stats.kills,fighters:t.fighters.length,
           tr:[...tr.values()].map(r=>({type:r.type,minD:Math.round(r.minD),vmin:Math.round(r.vmin),vmax:Math.round(r.vmax),gmax:+r.gmax.toFixed(1),rotDeg:Math.round(r.rot*180/Math.PI),life:Math.round(r.t1-r.t0),modes:[...r.modes].join(','),pass:r.pass,bank:Math.round(r.bankMax)}))};
        }""")
        print(json.dumps(res,indent=0)[:3500])
        print('\n'.join(errs[:20]) or 'NO CONSOLE ERRORS')
        await b.close()
asyncio.run(main())
