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
        print('RECALL us/de kadar:',await ev("(()=>{const o={};for(const mo of [0,3,6,9]){camp.date=Date.UTC(1943,mo,15);let n=0;for(let i=0;i<4000;i++){const wx=pickWx();if(Math.random()<recallP({t:1,wx}))n++;}o[mo+1]=(n/40).toFixed(1);}camp.date=%s;return JSON.stringify(o)})()"%('Date.UTC(1940,7,12)' if fac=='de' else 'Date.UTC(1943,6,20)')))
        await ev("launch({t:1,wx:'clear',ty:'std'},0,0);0");await pg.wait_for_timeout(6000)
        await ev("(()=>{for(let i=0;i<30*16;i++)update(1/30);setPause(true);0})()");await pg.wait_for_timeout(300)
        await pg.click('#pphoto');await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/ph_{fac}_a.png')
        await pg.click('#phn');await pg.wait_for_timeout(1200);await pg.screenshot(path=f'/tmp/ph_{fac}_b.png')
        await pg.click('#phm');await pg.click('#phn')
        await ev("PH.p.y+=14;PH.jy=-1;0");await pg.wait_for_timeout(2500);await ev("PH.jy=0;0");await pg.wait_for_timeout(800);await pg.screenshot(path=f'/tmp/ph_{fac}_c.png')
        await pg.click('#phf');await pg.click('#phf');await pg.click('#phg');await pg.wait_for_timeout(700);await pg.screenshot(path=f'/tmp/ph_{fac}_d.png')
        ov=await pg.evaluate("(()=>{const E=[...document.querySelectorAll('#phui button,#phjoy,#phsl,#phinf')].filter(e=>e.offsetParent!==null||e.getClientRects().length),R=e=>e.getBoundingClientRect(),o=[];for(let i=0;i<E.length;i++){const a=R(E[i]);if(a.left<0||a.right>innerWidth+.5||a.bottom>innerHeight)o.push('KELUAR '+E[i].id);if(E[i].scrollWidth>E[i].clientWidth+1)o.push('LIMPAH '+E[i].id);for(let j=i+1;j<E.length;j++){const c=R(E[j]);if(a.left<c.right&&c.left<a.right&&a.top<c.bottom&&c.top<a.bottom)o.push(E[i].id+'x'+E[j].id);}}return o})()");print('UI:',ov or 'OK')
        await pg.click('#phs');await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/ph_{fac}_e.png');print('FOTO',await ev("PH.img&&PH.img.width+'x'+PH.img.height"))
        await pg.click('#phclose');await pg.click('#phh');await pg.wait_for_timeout(300);await pg.mouse.click(W//2,HH//2);await pg.wait_for_timeout(300);print('UI balik:',await pg.evaluate("!document.getElementById('phui').classList.contains('hid')"))
        await pg.click('#phx');await pg.click('#presume');await pg.wait_for_timeout(600);print('fov balik',await ev("[camera.fov,photo,ext,document.getElementById('view').style.filter]"))
        # kru darat
        print('KRU',await ev("""(()=>{let bad=0,off=0,mv=0,mj=0;const pr=AFX.wk.map(w=>[w.x,w.z]);for(let k=0;k<300;k++){afStep(.5,k*.5);AFX.wk.forEach((w,i)=>{const d=Math.hypot(w.x-pr[i][0],w.z-pr[i][1]);mj=Math.max(mj,d);pr[i]=[w.x,w.z];if(w.wait>0||w.cr)return;mv++;if((AFX.obs||[]).some(o=>Math.hypot(o[0]-w.x,o[1]-w.z)<3))bad++;const g=AFX.rg?Math.min(...AFX.rg.map(p=>Math.hypot(p[0]-w.x,p[1]-w.z))):0,s=Math.min(...AFX.slots.map(p=>Math.hypot(p.x-w.x,p.z-w.z)));if(g>12&&s>75)off++;});}return JSON.stringify({langkah:mv,dalamKhemah:bad,luarJalan:off,lompat:+mj.toFixed(2)})})()"""))
        print(errs[:4] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
