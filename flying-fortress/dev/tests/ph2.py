# foto semasa terbang + ufuk: python3 ph2.py <us|de> <turret> <tag>
import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
fac=sys.argv[1];tur=sys.argv[2];tag=sys.argv[3];port=8940
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory='/home/claude/t'));threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':360,'height':800},device_scale_factor=1.5);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        ev=lambda s:pg.evaluate("s=>__t.ev(s)",s)
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(2500)
        if fac=='de':
            for _ in range(2):
                await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await ev("applyTheatre('%s');camp=newCamp();ensureCamp();camp.date=%s;0"%(('bob','Date.UTC(1940,7,12)') if fac=='de' else ('eur','Date.UTC(1943,6,20)')))
        await ev("launch({t:1,wx:'clear',ty:'std'},0,0);0");await pg.wait_for_timeout(5000)
        await ev("mis.rcl=0;beginForm(true);setTurret(%s);(()=>{for(let i=0;i<30*70;i++)update(1/30);})();0"%tur)
        await pg.wait_for_timeout(1200)
        shot=0
        async def sh(n):
            await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/p2_{tag}_{n}.png')
        await sh('0view')
        await ev("setPause(true);0");await pg.click('#pphoto');await ev("extYaw=2.6;extPitch=.18;0");await sh('1orbit')
        await ev("PH.mm=90;phSync();extYaw=2.75;extPitch=.05;0");await sh('2zoom')
        await ev("PH.mm=60;phSync();extYaw=1.5;extPitch=.1;0");await sh('3side')
        await ev("PH.mm=24;phSync();extYaw=.6;extPitch=.5;0");await sh('4rear')
        print('VIS',await ev("JSON.stringify({ring:ringS.visible,gg:bomber.userData.gunGrp&&bomber.userData.gunGrp.visible,crew:bomber.userData.crew&&bomber.userData.crew.visible,heInt:bomber.userData.heInt&&bomber.userData.heInt.visible,heP:bomber.userData.heP&&bomber.userData.heP.visible})"))
        await pg.click('#phx');await pg.click('#presume');await sh('5back')
        print('BACK',await ev("JSON.stringify({ring:ringS.visible,bar:barrels.visible,refl:refl.visible})"))
        print(errs[:3] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
