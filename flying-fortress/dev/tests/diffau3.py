import asyncio, http.server, threading, functools,sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8979),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+str(e.stack)[:300]))
        await pg.goto('http://127.0.0.1:8979/index.html');await pg.wait_for_timeout(1000)
        await pg.screenshot(path='/tmp/m_us.png')
        for i in range(2):await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(4000);await pg.screenshot(path='/tmp/m_de.png')
        await pg.click('#endl');await pg.wait_for_timeout(3000)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(2);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(800);await run(3)
        await pg.evaluate("__t.setTurret(1)");await run(.3);await pg.evaluate("__t.look(60*Math.PI/180,-20*Math.PI/180)");await run(.3)
        r=await pg.evaluate("""(()=>{const E=__t.ev;window.requestAnimationFrame=()=>0;const R=E('renderer'),cam=E('camera'),sc=E('scene');
 const px=()=>{E('renderMain()');const gl=R.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;};
 const base=px();const out=[];const cp=cam.getWorldPosition(new THREE.Vector3()),wp=new THREE.Vector3();const L=[];
 sc.traverse(o=>{if((o.isMesh||o.isLine||o.isPoints||o.isSprite)&&o.visible){o.updateMatrixWorld();let r=8;if(o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const bs=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld);if(bs.distanceToPoint(cp)<6)L.push(o);}}});
 for(const o of L){o.visible=false;const a=px();o.visible=true;let d=0;for(let k=0;k<a.length;k+=16)if(Math.abs(a[k]-base[k])+Math.abs(a[k+1]-base[k+1])>40)d++;
  if(d>200){let n=o.name||o.type,p=o.parent,c=0;while(p&&c<4){n=(p.name||p.type)+'>'+n;p=p.parent;c++;}out.push(n+' '+(o.geometry?o.geometry.type+':'+o.geometry.attributes.position.count:'')+' mat:'+(Array.isArray(o.material)?o.material.map(m=>m.type+(m.transparent?'T':'')).join(','):o.material.type)+' d='+d+' layer'+o.layers.mask);}}
 return L.length+' || '+out.join(' || ');})()""")
        print(r)
        print('\n'.join(errs[:5]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
