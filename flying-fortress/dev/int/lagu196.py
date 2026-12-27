# muzik: python3 lagu196.py us|de  (fail ujian = ogg dalam t/music; pelayar ujian tiada penyahkod mp3)
import asyncio,http.server,threading,functools,sys
from playwright.async_api import async_playwright
fac=sys.argv[1];http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t'));PT=s.server_address[1];threading.Thread(target=s.serve_forever,daemon=True).start()
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']);g=await b.new_page(viewport={'width':360,'height':640});E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]))
        await g.goto(f'http://127.0.0.1:{PT}/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x)
        if fac=='de' and not await ev("DE"):
            for _ in range(2):await g.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await g.wait_for_timeout(300)
            await g.wait_for_timeout(4000)
        await ev("window.requestAnimationFrame=()=>0;initAudio();0")
        for _ in range(60):
            await g.wait_for_timeout(300)
            if await ev("(()=>{const r=renderer.render;renderer.render=()=>{};try{update(1/30);}finally{renderer.render=r;}return !!KRON.v&&(GLB.on||HE.on)&&(!pbReady||PB.on)})()"):break
        await ev("(()=>{const a=window.__a=AC.createAnalyser();a.fftSize=32768;master.connect(a);window.__lv=n=>{const d=new Float32Array(32768);(n||a).getFloatTimeDomainData(d);let s=0,p=0;for(const v of d){s+=v*v;p=Math.max(p,Math.abs(v));}return [Math.round(10*Math.log10(s/d.length+1e-9)),Math.round(20*Math.log10(p+1e-9))];};window.__jl=(sec)=>{const r=renderer.render;renderer.render=()=>{};try{for(let i=0;i<sec*30;i++)mldTick(1/30);}finally{renderer.render=r;}};return 0})()")
        async def st(t,sec=1.5):
            for _ in range(int(sec/.1)):await ev("mldTick(.1);0");await g.wait_for_timeout(100)
            print('%-34s'%t,await ev("JSON.stringify({md:MLD.md,fasa:MLD.ph,lagu:MLD.cur&&MLD.cur.n,radio:MLD.cur&&MLD.cur.rad,arasRadio:+(RDO.o?RDO.o.gain.value:0).toFixed(3),simpan:Object.keys(MLD.buf),rms_puncak:__lv(),mood:PB.md})"))
        tm="try{MLD.cur.s.stop();}catch(e){};0"
        await st('menu mula',5);await ev(tm);await st('lepas lagu tema (senyap)',1.5);await st('radio',5);await ev("PB.sh=0;0");await st('radio dekat',2);await ev(tm);await st('senyap',2);await st('tema semula',10)
        await ev("garageOn=true;0");await st('garaj',2);await ev("garageOn=false;state='takeoff';0");await st('takeoff',3.5)
        for k in(0,1):
            await ev(f"MLD.sad={k};state='end';0");await st('debrief '+('hilang' if k else 'semua balik'),6);await ev(tm);await st('  radio sayup',9);await ev("state='play';0");await st('  terbang',3)
        await ev("window.__sr=1;0")
        if fac=='de':
            await ev("(()=>{const r=renderer.render;renderer.render=()=>{};startEndless();if(state==='takeoff')beginForm(true);extOff();rutStart(0);for(let i=0;i<60;i++)update(1/30);renderer.render=r;const R=hdBrain(0);DK.T[0]={g:'lagu',T:R.cur};R.to=R.s;return saRadio()})()");await st('Willi menala radio (terbang)',4);await ev("DK.T[0]=null;0");await st('Willi berhenti',2)
        await ev("state='menu';SET.music=false;0");await st('muzik OFF',3);await ev("SET.music=true;PB.md='sad';0");await st('pangkalan berkabung',4);await ev(tm);await st('  tiada radio',7)
        await ev("MLD.raw={};MLD.buf={};window.__f=window.fetch;window.fetch=(u,o)=>String(u).startsWith('music/')?Promise.reject(0):__f(u,o);state='play';0");await st('x',2.5);await ev("state='end';0");await st('fail gagal dimuat',4)
        # hujung ke hujung: endMission menetapkan mood
        print(E or 'NO PAGE ERRORS')
asyncio.run(m())
