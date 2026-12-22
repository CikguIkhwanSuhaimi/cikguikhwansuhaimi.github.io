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
        await ev("weather='clear';applyWeather('clear');0")
        for t in ([0,1,2,3,5] if fac=='de' else range(8)):
            await ev("ckView=false;ext=false;setTurret(%d);(()=>{for(let i=0;i<5;i++)update(1/30);})();0"%t);await sh(f'{n:02d}t');n+=1
        await ev("ckView=true;0");await pg.wait_for_timeout(700);await sh(f'{n:02d}ck');n+=1
        await ev("ckView=false;ext=true;extYaw=2.9;extPitch=.15;extZ=.5;0");await sh(f'{n:02d}ext');n+=1
        await ev("extYaw=2.1;extPitch=.05;extI=1;0");await sh(f'{n:02d}ext');n+=1
        print(errs[:3] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
