import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8931),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='warning' and 'GPU' not in m.text else None)
        await pg.goto('http://127.0.0.1:8931/index.html');await pg.wait_for_timeout(1500)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("__t.setW('clear');(()=>{for(let i=0;i<60;i++)__t.update(1/30);})();__t.wingmen.forEach(w=>{const g=w.m;g.updateMatrixWorld(true);})")
        print(await pg.evaluate("[__t.GLB.on,__t.wingmen.map(w=>w.m.position.toArray().map(v=>Math.round(v))).join('|')]"))
        V=[('a',(2,4,-1),0,(0,0.8,-1.5)),('b',(-2,3.5,-3),0,(0,0.8,-1.5)),('c',(0,-1,-14),0,(0,-0.3,-10.0)),('d',(-6,1,-12),0,(0,0,-9))]
        for k,c,wi,o in V:
            d=await pg.evaluate(f"""(()=>{{const T=__t.THREE,w=__t.wingmen[{wi}].m,cam=new T.PerspectiveCamera(35,390/866,.5,9000);const q=w.localToWorld(new T.Vector3({o[0]},{o[1]},{o[2]}/0.9418));cam.position.set(q.x+{c[0]},q.y+{c[1]},q.z+{c[2]});cam.position.set(q.x+{c[0]},q.y+{c[1]},q.z+{c[2]});cam.lookAt(q);const hid=[];__t.scene.traverse(o=>{{if(o.isSprite&&o.visible){{o.visible=false;hid.push(o);}}}});__t.renderer.render(__t.scene,cam);hid.forEach(o=>o.visible=true);return __t.renderer.domElement.toDataURL('image/png');}})()""")
            open(f'/tmp/g_{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:5] or 'NO PAGE ERRORS')
asyncio.run(main())
