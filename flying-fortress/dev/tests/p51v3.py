import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8939),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='warning' and 'GPU' not in m.text else None)
        await pg.goto('http://127.0.0.1:8939/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(2500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear')")
        V=[('a',(8,2,10)),('b',(-9,3,-4)),('c',(0,9,1)),('d',(5,-3,-12))]
        for k,c in V:
            d=await pg.evaluate(f"""(()=>{{const T=__t.THREE;let m=window._pm;if(!m){{m=__t.makeFighter('escort');__t.scene.add(m);window._pm=m;}}m.position.set(0,40,-80);m.rotation.set(0,0,0);m.updateMatrixWorld(true);
              const cam=new T.PerspectiveCamera(40,390/866,.3,9000);const q=m.position;cam.position.set(q.x+{c[0]},q.y+{c[1]},q.z+{c[2]});cam.lookAt(q);const hid=[];__t.scene.children.forEach(o=>{{if(o!==m&&o.visible&&!o.isLight){{o.visible=false;hid.push(o);}}}});__t.renderer.render(__t.scene,cam);hid.forEach(o=>o.visible=true);return __t.renderer.domElement.toDataURL('image/png');}})()""")
            open(f'/tmp/p_{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(await pg.evaluate("[window._pm.userData.p51, window._pm.children[0].geometry.index.count/3]"))
        print(errs[:5] or 'NO PAGE ERRORS')
asyncio.run(main())
