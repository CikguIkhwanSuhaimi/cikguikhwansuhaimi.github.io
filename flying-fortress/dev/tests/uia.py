import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
h=functools.partial(Q,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8994),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
W,H=int(sys.argv[2]),int(sys.argv[3]);FAC=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':W,'height':H});await pg.add_init_script(path='/home/claude/t/uiaudit.js')
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('http://127.0.0.1:8994/index.html');await pg.wait_for_timeout(1500)
        issues=[];shots=0
        async def A(tag):
            nonlocal shots
            await pg.wait_for_timeout(500);r=await pg.evaluate(f"__ua('{tag}')");issues.extend(r)
            await pg.screenshot(path=f'/tmp/ua_{FAC}_{shots:02d}_{tag}.png');shots+=1
        async def click(sel):
            await pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');if(e)e.click();}})()");await pg.wait_for_timeout(500)
        async def clickTxt(rx):
            await pg.evaluate(f"(()=>{{for(const b of document.querySelectorAll('#card button'))if(/{rx}/i.test(b.textContent)){{b.click();return}}}})()");await pg.wait_for_timeout(600)
        if FAC=='de':
            for i in range(2):await click('#facs .fc[data-f=de]')
            await pg.wait_for_timeout(4000)
        await A('menu')
        await click('#set');await A('settings');await click('#bk')
        await click('#how');await A('how');await click('#bk')
        await click('#rec');await A('records');await click('#farc');await A('filmarc');await click('#bk');await click('#bk')
        await click('#gar');await A('garage');await clickTxt('Berta|Wingman|Eagle');await A('garage2');await click('#bk')
        await click('#coop');await A('coop');await clickTxt('^\\s*BACK')
        await click('#nw');await A('theatre')
        await pg.evaluate("(()=>{const e=document.getElementById('th_bob')||document.getElementById('th_eur');if(e)e.click();})()");await pg.wait_for_timeout(1500)
        for k in range(4):
            await A('camp%d'%k)
            if await pg.evaluate("!!document.getElementById('mi')"):break
            await pg.evaluate("(()=>{for(const b of document.querySelectorAll('#card button'))if(/MAP|BRIEF|NEXT|CONT|PICK|BASE/i.test(b.textContent)&&!/MENU/.test(b.textContent)){b.click();return}})()");await pg.wait_for_timeout(900)
        await A('briefing')
        await click('#go');await pg.wait_for_timeout(1500)
        run=lambda s:pg.evaluate(f"(()=>{{for(let i=0;i<{s}*30;i++)__t.update(1/30);}})()")
        await run(3);await A('hud_takeoff')
        await click('#tkskip');await pg.wait_for_timeout(800);await run(3);await A('hud_play')
        await pg.evaluate("__t.ev(\"radio('Pilot: Test line one is quite a long radio message to wrap.');radio('Hank: Another long message for the radio box test.');show('Bandit at 12 o\\\\'clock, high!')\")");await run(.5);await A('hud_msgs')
        await click('#pausebtn');await A('pause');await click('#presume')
        await pg.evaluate("__t.ev('endMission()')");await pg.wait_for_timeout(1500);await A('debrief')
        await clickTxt('BASE');await A('base')
        print('\n'.join(issues) or 'NO UI ISSUES');print('\n'.join(errs[:3]) or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
