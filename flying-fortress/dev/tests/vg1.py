import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
fac=sys.argv[1]
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',8978),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':412,'height':860});E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        await g.goto('http://127.0.0.1:8978/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de':
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(4000)
        for nm,setup in [('kita 3 enjin, balik',"rstate='out';bombDropped=true;rs=sT+20;P.e[0]=0;DE&&(P.hull=60);wingmen.forEach(w=>{w.base.z-=700;w.fd=0;});P.fd=600;P.left=1;SG.t=4;VG.t=2;Math.__r=Math.random;"),
                     ('kita 2 enjin',"rstate='out';bombDropped=true;rs=sT+20;P.e[0]=0;P.e[1]=0;wingmen.forEach(w=>{w.base.z-=700;});P.fd=600;P.left=1;SG.t=4;VG.t=2;"),
                     ('solo',"rstate='in';VG.sT=1;VG.__solo=1;"),
                     ('kawan rosak + escort',"rstate='out';bombDropped=true;rs=routeL-escRange()*.8;escOn=true;spawnEscorts(2,true);wingmen[1].e[0]=0;wingmen[1].e[2]=0;wingmen[1].fd=240;wingmen[1].base.z+=240;EG.cool=1;")]:
            await ev("launch({t:3,wx:'clear',ty:'std'},0,0);0");await g.wait_for_timeout(700)
            await ev("window.requestAnimationFrame=()=>0;mis.rcl=0;mis.fr=[];mis.pos='second';beginForm(true);0")
            print('##',nm);print(await ev("""(()=>{const rr=renderer.render;renderer.render=()=>{};const el=document.getElementById('radio'),lg=[],seen=new Set();for(let i=0;i<60;i++)update(1/30);%s
              const out=[];let mv=0;const pv=new Map();const keep=/kawan/.test('%s');
              for(let i=0;i<30*330&&state==='play';i++){fighters.slice().forEach(removeFighter);if(!keep&&rs>routeL*.8)rs=routeL*.8;if(!VG.k){if(VG.__solo&&VG.solos<1&&i>60)vgSolo();else if(SG.on&&i===300)vgGroup();}AL=5500;
                if(keep&&rs>routeL-escRange()*.5)rs=routeL-escRange()*.5;
                update(1/30);[...el.children].forEach(c=>{const t=c.textContent;if(!seen.has(t)){seen.add(t);if(/formation|slow|company|wait|lost ship|slot|losing|fuel|cripple|friend|fall|behind/i.test(t))lg.push((i/30|0)+'s '+t);}});
                vgShips().forEach(f=>{const q=pv.get(f);if(q)mv=Math.max(mv,q.distanceTo(f.m.position)*30);pv.set(f,f.m.position.clone());});
                if(i%%600===599)out.push((i/30|0)+'s k='+VG.k+' in='+VG.in+' z='+Math.round(VG.z)+' p='+VG.p.toFixed(2)+' Pv='+P.v.toFixed(0)+' SG='+SG.on+' '+vgShips().map(f=>[f.m.position.x,f.m.position.y,f.m.position.z].map(Math.round).join()).join(' | ')+(keep?' esc '+escorts.map(e=>(e.gd?'JAGA ':'')+Math.round(e.m.position.distanceTo(wingmen[1].m.position))).join('/')+' w1z '+Math.round(wingmen[1].m.position.z):''));}
              renderer.render=rr;return out.concat(['laju relatif maks '+mv.toFixed(0),...lg]).join('\\n');})()"""%(setup,nm)))
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
