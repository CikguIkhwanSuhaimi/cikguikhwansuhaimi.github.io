import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8776),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':390,'height':780})
        errs=[];pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto('http://127.0.0.1:8776/index.html');await pg.wait_for_timeout(700)
        await pg.screenshot(path='c_intro.png')
        await pg.click('#nw');await pg.click('#th_eur');await pg.wait_for_timeout(300);await pg.screenshot(path='c_map.png')
        await pg.click('#offs button[data-o="1"]');await pg.click('#vin button[data-v="0"]');await pg.wait_for_timeout(200);await pg.screenshot(path='c_map2.png')
        await pg.click('#go');await pg.wait_for_timeout(300)
        # main 90 s lalu jam & ammo
        r=await pg.evaluate("""()=>{
          const t=window.__t;const out={};
          t.setTurret(2,false);
          for(let i=0;i<60;i++)t.update(1/30);
          t.firing=true;let n=0;
          for(let i=0;i<30*40&&t.STN[2].jam===0;i++){t.update(1/30);n++;}
          out.jamAfter=n/30;out.ammo=t.STN[2].ammo;out.jam=t.STN[2].jam;
          t.firing=false;for(let i=0;i<5;i++)t.update(1/30);
          return out;}""")
        print('jam',r)
        await pg.wait_for_timeout(300);await pg.screenshot(path='c_jam.png')
        vis=await pg.evaluate("getComputedStyle(document.getElementById('clr')).display")
        print('clr display',vis)
        for i in range(3):
            await pg.dispatch_event('#clr','pointerdown')
        print('jam after taps',await pg.evaluate("window.__t.STN[2].jam"))
        # cedera + jatuh
        r=await pg.evaluate("""()=>{const t=window.__t;t.CREW[3].hurt=3;t.CREW[3].dead=true;t.CREW[1].hurt=2;t.CREW[1].dead=true;t.CREW[0].hurt=1;
          t.P.e[0]=0;t.P.e[1]=20;t.P.hull=40;
          t.loseP('sayap');for(let i=0;i<30*7;i++)t.update(1/30);return {state:t.state,m:t.camp.m,crew:t.camp.crew.map(c=>[c.full,c.out,c.xp]),cr:t.camp.cr,P:t.camp.P};}""")
        print(json.dumps(r));await pg.wait_for_timeout(300);await pg.screenshot(path='c_debrief.png')
        await pg.click('#go2');await pg.wait_for_timeout(300);await pg.screenshot(path='c_base.png')
        # beli upgrade
        await pg.evaluate("window.__t.camp.cr=500;window.__t.showBase()")
        await pg.click('button[data-u="tank"]');await pg.wait_for_timeout(200)
        print('up',await pg.evaluate("window.__t.camp.up"))
        await pg.click('#tomap');await pg.wait_for_timeout(200);await pg.screenshot(path='c_map3.png')
        await pg.click('#go');await pg.wait_for_timeout(400)
        r=await pg.evaluate("""()=>{const t=window.__t;for(let i=0;i<30*20;i++)t.update(1/30);return {state:t.state,crew:t.CREW.map(g=>g.full+(g.sub?'*':'')),P:t.P.hp,esc:t.escorts.length,ammo:t.STN.map(s=>s.ammo)};}""")
        print(json.dumps(r));await pg.screenshot(path='c_play2.png')
        print(errs[:5] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
