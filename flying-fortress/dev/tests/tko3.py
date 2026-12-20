import asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8843),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8843/index.html');await pg.wait_for_timeout(1000)
        await pg.click('#endl');await pg.wait_for_timeout(1500)
        st=lambda: pg.evaluate("[__t.state,__t.rstate,Math.round(__t.fuelG()[0]*100)]")
        await pg.evaluate("__t.setW('clear')");print('start',await st(),await pg.evaluate('__t.uy'))
        async def run(sec):
            await pg.evaluate(f"(()=>{{for(let i=0;i<{sec}*30;i++)__t.update(1/30);}})()")
        await run(12);print(await pg.evaluate('__t.uy'));await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/tk_roll.png');print('roll',await st())
        await run(16);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/tk_climb.png');print('climb',await st())
        await run(10);print('after',await st())
        await run(8);await pg.evaluate("__t.setW('clear')");await run(10);await pg.evaluate("document.querySelector('#turrets button[data-i=\"4\"]').click()");await run(1);await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/tk_form.png');print('form',await st(),await pg.evaluate('document.getElementById("log")?document.getElementById("log").innerText.slice(-400):""'))
        await run(80);print('later',await st(),await pg.evaluate("[__t.AL|0]"))
        await run(60);print('later2',await st(),await pg.evaluate("[__t.AL|0]"))
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
