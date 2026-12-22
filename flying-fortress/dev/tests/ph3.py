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
        await ev("mis.rcl=0;mis.fr=[];beginForm(true);setTurret(3);(()=>{for(let i=0;i<30*50;i++)update(1/30);})();document.body.classList.add('photo');document.getElementById('phui').style.display='none';0")
        n=0
        async def sh(k):
            await pg.wait_for_timeout(1200);await pg.screenshot(path=f'/tmp/p2_{tag}_{k}.png')
        for wx in ['clear','haze','over','dawn','night']:
            await ev("weather='%s';applyWeather('%s');wxTr=null;(()=>{for(let i=0;i<20;i++)update(1/30);})();0"%(wx,wx))
            await ev("setTurret(3);userYaw=.1;userPitch=-.12;0");await sh(f'{n}{wx}');n+=1
        await ev("weather='clear';applyWeather('clear');ext=true;extYaw=2.7;extPitch=.06;0");await sh(f'{n}ext');n+=1
        await ev("ext=false;ckView=true;0");await pg.wait_for_timeout(900);await sh(f'{n}ck');n+=1
        await ev("document.body.classList.remove('photo');document.getElementById('phui').style.display='';setPause(true);0");await pg.click('#pphoto');await ev("PH.mm=75;phSync();extYaw=2.9;extPitch=.12;0");await sh(f'{n}ckphoto');n+=1
        await pg.click('#phx');await pg.click('#presume');await ev("ckView=false;0");await pg.wait_for_timeout(500)
        await ev("startLanding&&startLanding();(()=>{for(let i=0;i<30*14;i++)update(1/30);})();SET.tlv='turret';ext=true;extYaw=.5;extPitch=.12;0");await sh(f'{n}land');print(await ev("[state,landPh,AL,ground.position.y]"))
        print(errs[:3] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
