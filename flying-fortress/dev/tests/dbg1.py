import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8818),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        await pg.goto('http://127.0.0.1:8818/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<30;i++)__t.update(1/30)}")
        await pg.click('#turrets button[data-i="5"]');await pg.evaluate("()=>{for(let i=0;i<100;i++)__t.update(1/30)}");await pg.wait_for_timeout(200)
        await pg.click('#turrets button[data-i="3"]');await pg.wait_for_timeout(50)
        r=await pg.evaluate("""()=>{__t.wfz(.7);for(let i=0;i<3;i++)__t.update(1/30);const c=__t.camera.position,out=[];
          __t.interior.children.forEach((m,i)=>{if(!m.geometry)return;m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox.clone();const p=m.position;const s=m.scale;
           const d=Math.hypot(Math.max(0,Math.abs(c.x-p.x)-(bb.max.x*s.x)),Math.max(0,Math.abs(c.y-p.y)-(bb.max.y*s.y)),Math.max(0,Math.abs(c.z-p.z)-(bb.max.z*s.z)));
           if(d<.5)out.push([i,m.geometry.type,m.material.type,m.material.color?m.material.color.getHexString():'',+d.toFixed(2),[p.x,p.y,p.z].map(v=>+v.toFixed(2))]);});
          return [[c.x,c.y,c.z],out];}""")
        print(r);await b.close()
asyncio.run(main())
