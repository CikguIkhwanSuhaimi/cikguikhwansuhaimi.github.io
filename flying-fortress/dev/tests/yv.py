import asyncio, http.server, threading, functools, sys, json
from playwright.async_api import async_playwright
fac=sys.argv[1];W=int(sys.argv[2]);HH=int(sys.argv[3]);port=8930
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory='/home/claude/t'));threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':W,'height':HH});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        ev=lambda s:pg.evaluate("s=>__t.ev(s)",s)
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(2500)
        if fac=='de':
            for _ in range(2):
                await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await ev("applyTheatre('%s');camp=newCamp();ensureCamp();camp.date=%s;0"%(('bob','Date.UTC(1940,7,12)') if fac=='de' else ('eur','Date.UTC(1943,6,20)')))
        for r in range(4):
            await ev("launch({t:1,wx:'clear',ty:'std'},0,0);0");await pg.wait_for_timeout(900)
            print('TAXI',await ev('''(()=>{renderer.render=()=>{};let mn=1e9,at='',ph={};const M=new THREE.Matrix4(),v=new THREE.Vector3();for(let i=0;i<30*140&&state==='takeoff'&&(tkPh==='park'||tkPh==='taxi');i++){update(1/30);ph[tkPh]=(ph[tkPh]||0)+1;AFX.mv.forEach(o=>{o.m.getMatrixAt(o.i,M);v.setFromMatrixPosition(M).add(airfield.position);const c=Math.cos(tiltYaw()),s=Math.sin(tiltYaw());const X=v.x*c+v.z*s,Z=-v.x*s+v.z*c;/*bingkai kapal*/const W=DE?11.3:15.8;const dx=Math.max(0,Math.abs(X)-(Math.abs(Z+2)<5?W:1.6)),dz=Math.max(0,Z<0?-Z-10:Z-12);const d=Math.hypot(dx,dz);if(d<mn){mn=d;at=tkPh+' '+i+' X'+X.toFixed(0)+' Z'+Z.toFixed(0);}});}return JSON.stringify({min:+mn.toFixed(1),at,ph,akhir:tkPh});function tiltYaw(){const f=new THREE.Vector3(0,0,-1).applyQuaternion(TILT.quaternion.clone().invert());return Math.atan2(f.x,-f.z);}})()'''))
        print(errs[:4] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
