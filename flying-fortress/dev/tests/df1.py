import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
fac=sys.argv[1];N=int(sys.argv[2])
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        await g.goto(f'http://127.0.0.1:{s.server_port}/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de':
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(4000)
        await ev("window.requestAnimationFrame=()=>0;0")
        print(await ev("""(()=>{const rr=renderer.render;renderer.render=()=>{};const R={eF:0,eH:0,ek:0,el:0,nf:0,df:0,near:0,aim:0,ddm:[],dur:0,modes:{}};
          for(let r=0;r<%d;r++){launch({t:3,wx:'clear',ty:'std'},0,0);mis.rcl=0;mis.fr=[];beginForm(true);for(let i=0;i<40;i++)update(1/30);escOn=true;escPlan=null;afs.forEach(a=>{a.n=0;});spawnEscorts(4,true);AL=5500;
            for(let i=0;i<60;i++)update(1/30);const n0=fighters.length;for(let k=0;k<4;k++){spawnFighter('head',k%%2?1:-1);const f=fighters[fighters.length-1];f.cap=true;f.duel=escorts[k%%escorts.length];f.mode='dog';f.dt=0;f.m.position.multiplyScalar(.5);}
            const F=fighters.slice(n0);const h0=stats.ehit||0,f0=stats.efired||0;
            for(let i=0;i<30*90;i++){rs=Math.min(rs,sT*.4);escOn=true;if(!escorts.length)spawnEscorts(0,true);update(1/30);for(const e of escorts){if(e.df>0)R.df+=1/30;if(e.tgt){const d=e.m.position.distanceTo(e.tgt.m.position);if(d<350){R.near+=1/30;const v=e.tgt.m.position.clone().sub(e.m.position).normalize();if(v.dot(e.fw)>.98)R.aim+=1/30;}}}for(const f of F)if(f.state==='fly')R.modes[f.mode]=(R.modes[f.mode]||0)+1/30;if(state!=='play')break;}
            R.eF+=(stats.efired||0)-f0;R.eH+=(stats.ehit||0)-h0;R.ek+=stats.ek||0;R.el+=stats.elost||0;R.nf+=F.reduce((a,f)=>a+(f.nf||0),0);}
          renderer.render=rr;return JSON.stringify(R,(k,v)=>typeof v==='number'?+v.toFixed(1):v);})()"""%N));print(E or 'NO PAGE ERRORS')
asyncio.run(m())
