import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8907),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
Q="""(()=>{const r=__t.renderer;r.info.autoReset=true;__t.renderer.render(__t.scene,__t.scene.children.find(c=>c.isCamera));const i=r.info;let n=0,v=0;__t.scene.traverse(o=>{if(o.visible)n++;});return {calls:i.render.calls,tris:i.render.triangles,geo:i.memory.geometries,tex:i.memory.textures,prog:i.programs.length,objs:n};})()"""
T="""(()=>{const t0=performance.now();for(let i=0;i<120;i++)__t.update(1/30);return ((performance.now()-t0)/120).toFixed(2)})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8907/index.html');await pg.wait_for_timeout(1500)
        print('menu',await pg.evaluate(Q))
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        print('takeoff',await pg.evaluate(Q),'upd ms',await pg.evaluate(T))
        await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(900)
        await pg.evaluate("for(let i=0;i<5;i++)__t.spawnFighter('head')")
        print('combat',await pg.evaluate(Q),'upd ms',await pg.evaluate(T))
        print(await pg.evaluate("""(()=>{const out=[];__t.camera.children.forEach((g,i)=>{let n=0,v=0;g.traverse(o=>{if(o.isMesh){n++;}});let vis=0;g.traverseVisible(o=>{if(o.isMesh)vis++;});out.push([i,g.type,g.children.length,n,vis,g.visible]);});let bn=0,bv=0;__t.bomber.traverse(o=>{if(o.isMesh)bn++;});__t.bomber.traverseVisible(o=>{if(o.isMesh)bv++;});out.push(['bomber',bn,bv]);let wn=0;__t.wingmen[0].m.traverseVisible(o=>{if(o.isMesh)wn++;});out.push(['wing0',wn]);return out;})()"""))
        print(await pg.evaluate("""(()=>{const c={};const add=(k)=>c[k]=(c[k]||0)+1;__t.scene.traverseVisible(o=>{if(!(o.isMesh||o.isSprite||o.isPoints||o.isLine))return;let p=o,tag='';while(p.parent&&p.parent!==__t.scene){p=p.parent;}tag=(o.isSprite?'sprite':o.isInstancedMesh?'inst':'mesh')+':'+(p===o?'root':(p.type+(p.children.length)));add(tag);});return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,14);})()"""))
        await pg.evaluate("__t.beginBomb()");await pg.evaluate("(()=>{for(let i=0;i<30*42;i++)__t.update(1/30);})()")
        print('bomb',await pg.evaluate(Q),'upd ms',await pg.evaluate(T))
        print(errs[:2])
asyncio.run(main())
