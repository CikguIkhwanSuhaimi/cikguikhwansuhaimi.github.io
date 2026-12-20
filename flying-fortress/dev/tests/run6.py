import asyncio, http.server, threading, functools, json, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8767),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
immortal=sys.argv[1]=='1'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[]
        pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8767/index.html')
        await pg.wait_for_timeout(1200)
        await pg.click('#go');await pg.wait_for_timeout(500)
        res=await pg.evaluate("""(imm)=>{
          const t=window.__t;const dt=1/30;const tr=new Map();let T=0;const et=new Map();
          for(let i=0;i<5400;i++){
            t.update(dt);T+=dt;
            if(imm)for(const f of t.fighters){f.hp=1e6;}
            for(const f of t.fighters){
              let r=tr.get(f);if(!r){r={minD:1e9,vmax:0,vmin:1e9,gmax:0,t0:T,prevFw:f.fw.clone(),modes:new Set(),type:f.type};tr.set(f,r);}
              r.minD=Math.min(r.minD,f.m.position.length());r.vmax=Math.max(r.vmax,f.v);r.vmin=Math.min(r.vmin,f.v);
              const dfw=f.fw.clone().sub(r.prevFw).length()/dt;if(f.state==='fly')r.gmax=Math.max(r.gmax,dfw*f.v/9.81);r.prevFw.copy(f.fw);r.modes.add(f.mode);r.t1=T;
            }
            for(const e of t.escorts){
              let r=et.get(e);if(!r){r={xmin:1e9,xmax:-1e9,ymin:1e9,ymax:-1e9,zmin:1e9,zmax:-1e9,vmin:1e9,vmax:0,gmax:0,prevFw:e.fw.clone(),minB:1e9,rot:0,prevAz:Math.atan2(e.va.x,e.va.z),eng:0,pat:0};et.set(e,r);}
              const q=e.m.position;r.xmin=Math.min(r.xmin,q.x);r.xmax=Math.max(r.xmax,q.x);r.ymin=Math.min(r.ymin,q.y);r.ymax=Math.max(r.ymax,q.y);r.zmin=Math.min(r.zmin,q.z);r.zmax=Math.max(r.zmax,q.z);
              r.vmin=Math.min(r.vmin,e.v);r.vmax=Math.max(r.vmax,e.v);
              const dfw=e.fw.clone().sub(r.prevFw).length()/dt;r.gmax=Math.max(r.gmax,dfw*e.v/9.81);r.prevFw.copy(e.fw);
              for(const F of t.fleet){if(F.ok)r.minB=Math.min(r.minB,q.distanceTo(F.m.position));}
              let az=Math.atan2(e.va.x,e.va.z);let da=az-r.prevAz;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;r.rot+=da;r.prevAz=az;
              if(e.tgt)r.eng+=dt;else r.pat+=dt;
            }
            if(t.state!=='play')break;
          }
          const q=a=>a.map(r=>Object.fromEntries(Object.entries(r).filter(([k])=>!['prevFw','prevAz','t0','t1'].includes(k)).map(([k,v])=>[k,v instanceof Set?[...v].join(','):(typeof v==='number'?Math.round(v*10)/10:v)])));
          return {T:Math.round(T),state:t.state,wave:t.wave,wstate:t.wstate,kills:t.stats.kills,lost:t.stats.lost,you:t.YOU.kills,crew:t.CREW.map(g=>g.kills+'/'+(g.claims||0)),ek:t.stats.ek,
            enemy:q([...tr.values()]),escort:q([...et.values()])};
        }""",immortal)
        print(json.dumps(res))
        print('\n'.join(errs[:20]) or 'NO PAGE ERRORS')
        await b.close()
asyncio.run(main())
