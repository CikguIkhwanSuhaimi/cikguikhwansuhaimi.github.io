import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8878),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
SX,SZ=0,0
VIEWS={'twc':[(-70,6,-430),(-130,6,-480)],'hg':[(-150,20,-120),(-300,6,-320)],'hs':[(SX+40,9,SZ+30),(SX,2,SZ)],'thr':[(-15,4,60),(-40,2,-40)],'over':[(-900,700,900),(-100,0,-700)],'tw':[(60,8,-200),(-300,10,-480)],'low':[(-200,40,300),(0,0,-500)],'pads':[(250,60,-1050),(600,0,-1350)],'vil':[(900,120,-1600),(1250,0,-2300)]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8878/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("__t.setW('clear')")
        await pg.evaluate("(()=>{for(let i=0;i<30;i++)__t.update(1/30);})()")
        import json
        sl=await pg.evaluate('__t.AFX.slots.slice(0,40)')
        pk=await pg.evaluate('__t.AFX.park.count')
        print(pk)
        m=await pg.evaluate('(()=>{const M=new __t.THREE.Matrix4();__t.AFX.park.getMatrixAt(0,M);return [M.elements[12],M.elements[14]]})()')
        VIEWS['hs']=[(m[0]+35,9,m[1]+25),(m[0],2,m[1])]
        for k,(c,t) in VIEWS.items():
            d=await pg.evaluate(f"""(()=>{{const T=__t.THREE,cam=new T.PerspectiveCamera(55,390/866,1,9000);const a=__t.airfield.position;cam.position.set({c[0]},{c[1]}+a.y,{c[2]}+a.z);cam.lookAt({t[0]},a.y+{t[1]},{t[2]}+a.z);__t.renderer.render(__t.scene,cam);return __t.renderer.domElement.toDataURL('image/png');}})()""")
            open(f'/tmp/af_{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
