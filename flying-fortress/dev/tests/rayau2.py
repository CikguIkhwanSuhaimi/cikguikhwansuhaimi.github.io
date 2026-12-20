import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8974),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8974/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/m_de.png')
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(3)
        JS="""(()=>{const rc=new THREE.Raycaster(),out={};if(rc.layers)rc.layers.enableAll();const cam=__t.ev('camera');
for(let x=-.9;x<=.91;x+=.15)for(let y=-.9;y<=.91;y+=.15){rc.setFromCamera({x,y},cam);const h=rc.intersectObjects(__t.ev('scene').children,true).filter(o=>{let p=o.object,b=0;while(p){if(p===__t.ev('barrels'))b=1;if(p===__t.ev('mg15'))b=2;if(!p.visible)return false;p=p.parent;}return b!==2&&o.distance<40&&o.distance>__t.ev('NEARU.value')+.02&&o.distance>__t.ev('NEARU.value')+.02;});
 if(h.length){const o=h[0],m=o.object;let n=m.name||m.type,p=m.parent,k=0;while(p&&k<6){n=(p.name||'')+'/'+n;p=p.parent;k++;}const key=n+'|'+(m.geometry&&m.geometry.attributes.position.count);out[key]=Math.min(out[key]||99,+o.distance.toFixed(2));out[key+'#mat']=(Array.isArray(m.material)?m.material[o.face.materialIndex||0]:m.material).type+(m.material===__t.ev('CREWM')?'CREW':'')+'/'+(m.geometry.type)+'/'+m.position.toArray().map(v=>v.toFixed(2))+'/p:'+(m.parent&&m.parent.position.toArray().map(v=>v.toFixed(2)));}}
return JSON.stringify(out);})()"""
        for t,(y,p) in [(0,(0,10)),(1,(60,-20)),(2,(-40,10)),(2,(0,30)),(5,(30,0))]:
            await pg.evaluate("__t.setTurret(%d)"%t);await run(.3)
            await pg.evaluate("__t.look(%f*Math.PI/180,%f*Math.PI/180)"%(y,p));await run(.25)
            print(t,y,p,await pg.evaluate(JS))
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
