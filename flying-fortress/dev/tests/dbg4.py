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
        r=await pg.evaluate("""()=>{const out=[];const bb=new __t.THREE.Box3(),v=new __t.THREE.Vector3();
         __t.interior.updateMatrixWorld(true);
         __t.interior.children.forEach((m,i)=>{if(m.isLineSegments||(m.geometry&&m.geometry.type==='LatheGeometry')||(m.geometry&&m.geometry.type==='TorusGeometry'&&m.userData.noSq&&m.material.color&&m.material.color.getHexString()==='56603e'))return;
          if(m.type==='Group'){bb.makeEmpty();const b2=new __t.THREE.Box3();m.children.forEach(c=>{if(c.material&&c.material.color&&c.material.color.getHexString()==='1a1b17')return;b2.setFromObject(c);bb.union(b2);});}else bb.setFromObject(m);let worst=0;
          for(let a=0;a<8;a++){v.set(a&1?bb.max.x:bb.min.x,a&2?bb.max.y:bb.min.y,a&4?bb.max.z:bb.min.z);
            const z=v.z;if(z<-7.4||z>12.9)continue;const t=Math.max(0,Math.min(1,(z-3)/9.9)),r=__t.iR(z),rx=r*.95*__t.FSX,ry=r*__t.FSY*(1+.28*t),cy=.5*t*t*__t.FSY;
            const e=Math.hypot(v.x/rx,(v.y-cy)/ry);if(e>worst)worst=e;}
          if(worst>1.0)out.push([i,m.type,m.geometry?m.geometry.type:'grp',+worst.toFixed(2),[m.position.x,m.position.y,m.position.z].map(q=>+q.toFixed(2))]);});
         return out;}""")
        for x in r:print(x)
        await b.close()
asyncio.run(main())
