import asyncio, http.server, threading, functools, base64
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8877),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
VIEWS={'over':[(-900,700,900),(-100,0,-700)],'tw':[(60,8,-200),(-300,10,-480)],'low':[(-200,40,300),(0,0,-500)],'pads':[(250,60,-1050),(600,0,-1350)],'vil':[(900,120,-1600),(1250,0,-2300)]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8877/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        await pg.evaluate("__t.setW('clear')")
        await pg.evaluate("(()=>{for(let i=0;i<30;i++)__t.update(1/30);})()")
        for k,(c,t) in VIEWS.items():
            d=await pg.evaluate(f"""(()=>{{const T=__t.THREE,cam=new T.PerspectiveCamera(55,390/866,1,9000);const a=__t.airfield.position;cam.position.set({c[0]},{c[1]}+a.y,{c[2]}+a.z);cam.lookAt({t[0]},a.y+{t[1]},{t[2]}+a.z);__t.renderer.render(__t.scene,cam);return __t.renderer.domElement.toDataURL('image/png');}})()""")
            open(f'/tmp/af_{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs or 'NO PAGE ERRORS')
asyncio.run(main())
