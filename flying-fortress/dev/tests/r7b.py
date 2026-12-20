import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8809),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':866})
        await pg.goto('http://127.0.0.1:8809/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#nw');await pg.wait_for_timeout(300);await pg.click('#th_eur');await pg.wait_for_timeout(600);await pg.click('#go');await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{for(let i=0;i<60;i++)__t.update(1/30)}")
        await pg.click('#turrets button[data-i="7"]');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{__t.sv(-30,30);for(let i=0;i<6;i++)__t.update(1/30);
        const T=__t.THREE,c=__t.camera;const out=[];
        for(const [x,y] of [[-.9,-.5],[-.5,-.5],[.9,-.5],[.5,-.3],[.9,-.1],[-.9,.1],[-.9,-.7],[.7,-.7]]){
          c.updateMatrixWorld();const rc=new T.Raycaster();rc.setFromCamera({x,y},c);
          const hs=rc.intersectObjects(__t.scene?__t.scene.children:[],true).filter(h=>h.object.visible&&h.object.isMesh&&h.face&&h.distance>.15&&h.object.geometry.type!=='SphereGeometry').slice(0,1);
          out.push([x,y,c.position.toArray().map(v=>+v.toFixed(2)),hs.map(h=>{let o=h.object,path=[];while(o){path.push((o.parent?o.parent.children.indexOf(o):'r')+(o.name?':'+o.name:''));o=o.parent}
            h.object.geometry.computeBoundingBox();const bb=h.object.geometry.boundingBox;return [h.distance.toFixed(2),h.point.toArray().map(v=>+v.toFixed(2)),(h.face?h.face.normal.toArray().map(v=>+v.toFixed(2)):'noface'),h.object.material.side,h.object.material.color?h.object.material.color.getHexString():'',h.object.geometry.type,h.object.geometry.attributes.position.count,h.object.parent&&h.object.parent.type,h.object.parent&&h.object.parent.parent&&h.object.parent.parent.type,h.object.name,(()=>{let o=h.object,v=true;while(o){if(!o.visible)v=false;o=o.parent}return v})(),h.object===__t.interior?'':__t.interior.children.includes(h.object)]}) ]);}
        return JSON.stringify(out)}""")
        print(r);await b.close()
asyncio.run(main())
