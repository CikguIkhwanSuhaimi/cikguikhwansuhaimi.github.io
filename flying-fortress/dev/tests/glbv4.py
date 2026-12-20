import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8934),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='warning' and 'GPU' not in m.text else None)
        await pg.goto('http://127.0.0.1:8934/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("__t.setW('clear');(()=>{for(let i=0;i<30*22;i++)__t.update(1/30);})()")
        print(await pg.evaluate("[__t.GLB.on,__t.wingmen.map(w=>w.m.position.toArray().map(v=>Math.round(v))).join('|')]"))
        V=[('a',(0,1,-22),0),('b',(4,3,-4),0),('c',(-7,-3.5,3),0),('d',(5,1.5,16),0)]
        for k,c,wi in V:
            d=await pg.evaluate(f"""(()=>{{const T=__t.THREE,w=__t.bomber,cam=new T.PerspectiveCamera(45,390/866,.5,9000);w.userData.gunGrp.visible=true;const q=w.position;cam.position.set(q.x+{c[0]},q.y+{c[1]},q.z+{c[2]});cam.lookAt(q);const hid=[];__t.scene.traverse(o=>{{if(o.isSprite&&o.visible){{o.visible=false;hid.push(o);}}}});__t.renderer.render(__t.scene,cam);hid.forEach(o=>o.visible=true);return __t.renderer.domElement.toDataURL('image/png');}})()""")
            open(f'/tmp/g_{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:5] or 'NO PAGE ERRORS')
asyncio.run(main())
