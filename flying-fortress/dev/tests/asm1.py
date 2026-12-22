# berkumpul: python3 asm1.py <us|de> <kali> [gambar]
import asyncio, http.server, threading, functools, sys, json
from playwright.async_api import async_playwright
fac=sys.argv[1];N=int(sys.argv[2]);port=8960
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory='/home/claude/t'));threading.Thread(target=srv.serve_forever,daemon=True).start()
JS='''(()=>{renderer.render=()=>{};const nm=w=>w==='ME'?'KITA':w.name.split(' ')[0],o={giliran:ASM.ord.map(nm).join('>'),pos:mis.pos,T:Math.round(ASM.T),psi0:Math.round(ASM.psi*57.3)};
 const RL=[];const el=document.getElementById('radio');const mo=new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>RL.push(n.textContent))));mo.observe(el,{childList:true});
 const init={};wingmen.forEach(w=>{if(w.jn)init[nm(w)]=[w.jn.o.x,w.jn.o.y,w.jn.o.z].map(v=>Math.round(v)).join(',');});o.mula=init;const tiba=[],pv={};let mv=0,maxb=0,k=0,dpsi=0,lp=ASM.psi,sq=[];
 for(;k<30*130&&rstate==='form';k++){update(1/30);const t=(k/30);wingmen.forEach(w=>{const n=nm(w),p=w.m.position;if(pv[n]){const d=p.distanceTo(pv[n])*30;if(d>mv)mv=d;}pv[n]=p.clone();if(init[n]&&!w.jn&&!tiba.some(x=>x.startsWith(n)))tiba.push(n+'@'+t.toFixed(0)+(w.ok?'':' batal'));});maxb=Math.max(maxb,Math.abs(EV.b));if(ASM.on){dpsi=Math.max(dpsi,Math.abs(ASM.psi-lp));lp=ASM.psi;}if(k%600===0)sq.push(sqShips.slice(0,12).filter((_,i)=>i%6===0).map(f=>f.m.position.toArray().map(v=>Math.round(v)).join()).join(' | '));}
 o.tamat=(k/30).toFixed(0);o.tiba=tiba.join(' ');o.lajuRel=Math.round(mv);o.condong=Math.round(maxb*57.3);o.psiAkhir=lp.toFixed(3);o.masihDatang=wingmen.filter(w=>w.jn&&w.ok).map(nm).join();o.skuadron=sq;for(let i=0;i<30*30;i++)update(1/30);o.y12=Math.round(sqShips[0].m.position.y)+'/'+Math.round(sqShips[0].oy);o.dunia=WORLD.rotation.y.toFixed(3);return JSON.stringify(o);})()'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':360,'height':780});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        ev=lambda s:pg.evaluate("s=>__t.ev(s)",s)
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(2500)
        if fac=='de':
            for _ in range(2):
                await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await ev("applyTheatre('%s');camp=newCamp();ensureCamp();camp.date=%s;0"%(('bob','Date.UTC(1940,7,12)') if fac=='de' else ('eur','Date.UTC(1943,6,20)')))
        for k in range(N):
            await ev("launch({t:1,wx:'%s',ty:'std'},0,0);0"%(['clear','clear','over'][k%3]));await pg.wait_for_timeout(900)
            await ev("mis.rcl=0;mis.pos=['second','tail','lead'][%d%%3];startTakeoff();0"%k)
            await ev("(()=>{const rr=renderer.render;renderer.render=()=>{};for(let i=0;i<30*400&&state==='takeoff';i++)update(1/30);renderer.render=rr;})();0")
            if len(sys.argv)>3:
                await ev("setPause(true);document.getElementById('pause').classList.remove('on');ext=true;extZ=1.6;0")
                for n,(d,cam) in enumerate([(3,'extYaw=.35;extPitch=.15'),(12,'extYaw=.35;extPitch=.15'),(13,'extYaw=3.4;extPitch=.25'),(14,'extYaw=3.2;extPitch=.3;extZ=3'),(16,'extYaw=.2;extPitch=.3;extZ=3'),(14,'ext=false;userYaw=3.1;userPitch=-.02'),(25,'ext=true;extYaw=.5;extPitch=.35;extZ=4')]):
                    await ev("(()=>{for(let i=0;i<30*%d;i++)update(1/30);})();%s;update(.001);renderMain();0"%(d,cam));await pg.wait_for_timeout(150);await pg.screenshot(path=f'/tmp/p2_a{fac}_{n}.png')
                print(await ev("[formT.toFixed(0),ASM.T.toFixed(0),rstate]"));await ev("paused=false;0");continue
            print(await ev(JS))
        print(errs[:4] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
