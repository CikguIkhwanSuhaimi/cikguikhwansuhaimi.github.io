import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
from PIL import Image
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t');s=http.server.ThreadingHTTPServer(('127.0.0.1',8971),h);threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    fac,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':W,'height':H});await g.add_init_script(path='/home/claude/t/uiaudit.js');E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
        await g.goto('http://127.0.0.1:8971/index.html');await g.wait_for_timeout(2000);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de':
            for _ in range(2):
                await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(3500)
        await ev("""camp=newCamp(DE?'bob':'eur');ensureCamp();camp.m=7;camp.cr=130;camp.yk=4;camp.up.hang=1;camp.up.arm=3;camp.P.wl=52;camp.P.e[2]=28;camp.crew[2].st=71;camp.crew[3].k=6;camp.crew[3].msn=7;camp.fort[1].out=2;
          camp.log=[1,2,3,4,5,6,7].map(i=>({m:i,t:i%TGT.length,wx:'clear',b:60+i*4,k:i%4,l:i%2,ok:true,h:9,d:'They woke us in the dark for the long one. Then flak.',by:'Hans',yk:0}));camp.fallen=[{nm:'Sgt. Test Longername',m:3,fate:'kia'}];camp.mem=[{n:'Midnight Swallow',m:4,why:'wing lost'}];camp.letter={nm:CREW[0].full,t:'Dear son, the garden is full of snow and your brother asks every day when you will be home. We keep your place at the table.'};BSU.tab='ship';$('screen').classList.remove('off','menu','garage');showBase();0""")
        S=[];iss=[]
        async def shot(n):
            await g.wait_for_timeout(300);iss.extend(await g.evaluate(f"__ua('{n}')"));await g.screenshot(path='/tmp/x.png');S.append(Image.open('/tmp/x.png').convert('RGB'))
        for t in ('ship','crew','up','rec'):
            await g.evaluate(f"document.querySelector('[data-bt={t}]').click()");await shot(t)
        await g.evaluate("document.getElementById('screen').scrollTop=9999");await shot('rec-bawah')
        # semua skrin panjang: atas mesti boleh dicapai
        R=await ev("""(()=>{const o=[],chk=n=>{const s=$('screen');s.scrollTop=0;const c=$('card').getBoundingClientRect();o.push(n+' atas '+Math.round(c.top)+' tinggi '+Math.round(c.height)+' kelas '+$('card').className+(c.top<-1?' TERPOTONG':''));};chk('base');showWake();chk('wake');showBook();chk('book');showMenu();chk('menu');for(const id of ['set','how','rec']){const e=$(id);if(e){e.click();chk(id);const k=$('bk');if(k)k.click();}}return o.join('\\n');})()""")
        print(R);print('\n'.join(iss) or 'NO UI ISSUES');print(E or 'NO PAGE ERRORS')
        w=Image.new('RGB',(W*len(S),H))
        for i,x in enumerate(S):w.paste(x,(i*W,0))
        w.save(f'/tmp/bs_{fac}.png')
asyncio.run(m())
