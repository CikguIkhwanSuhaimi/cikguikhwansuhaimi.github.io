# takeoff berkonvoi: python3 tq1.py <us|de> <kali>  -> masa, sisihan dari jalan, jarak antara kapal, kenderaan
import asyncio, http.server, threading, functools, sys
from playwright.async_api import async_playwright
fac=sys.argv[1];N=int(sys.argv[2]);port=8950
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory='/home/claude/t'));threading.Thread(target=srv.serve_forever,daemon=True).start()
JS='''(()=>{renderer.render=()=>{};const C=AFX.crv,RP=C.getSpacedPoints(900),M=new THREE.Matrix4(),v=new THREE.Vector3();
 const pave=(x,z)=>{let d=1e9;for(const p of RP)d=Math.min(d,Math.hypot(p.x-x,p.z-z)-(DE?3.5:7.5));for(const s of AFX.slots){d=Math.min(d,Math.hypot(s.x-x,s.z-z)-(DE?17:21));if(Math.hypot(s.x-x,s.z-z)<60){const r=C.getPointAt(s.u!==undefined?s.u:txRing(s.x,s.z)),ex=r.x-s.x,ez=r.z-s.z,k=clamp(((x-s.x)*ex+(z-s.z)*ez)/(ex*ex+ez*ez),0,1);d=Math.min(d,Math.hypot(s.x+ex*k-x,s.z+ez*k-z)-5);}}
  if(Math.abs(x)<23&&z<90)d=0;return d;};
 let off=0,offA='',gap=1e9,gapA='',veh=1e9,vA='',mj=0,pr=null,ph={},ev=[],roll={};const me=TQ.me;let k=0;
 for(;k<30*400&&state==='takeoff';k++){update(1/30);const t=(k/30).toFixed(0);if(!ph[tkPh]){ph[tkPh]=1;ev.push(tkPh+'@'+t);}
  if(state!=='takeoff')break;const S=[];TQ.L.forEach((q,i)=>{let x,z;if(q.w&&q.w.cst&&q.w.cst.ph!=='taxi'){if(!roll[i]){roll[i]=1;ev.push('W'+i+' roll@'+t);}if(q.w.cst.y>3)return;x=0;z=q.w.cst.z;}else if(!q.w){if(tkPh==='climb'||tkPh==='fade')return;x=-airfield.position.x;z=-airfield.position.z;if(pr){const d=Math.hypot(x-pr[0],z-pr[1]);if(tkPh==='taxi'&&d>mj)mj=d;}pr=[x,z];}else{const p=tkPose(q);x=p.x;z=p.z;}
   S.push([x,z,i]);if(k%6===0){const d=pave(x,z);if(d>off){off=d;offA=i+' '+x.toFixed(0)+','+z.toFixed(0);}}});
  for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++){const d=Math.hypot(S[a][0]-S[b][0],S[a][1]-S[b][1]);if(d<gap){gap=d;gapA=S[a][2]+'-'+S[b][2]+'@'+t;}}
  if(k%3===0)AFX.mv.forEach(o=>{o.m.getMatrixAt(o.i,M);v.setFromMatrixPosition(M);S.forEach(s=>{const d=Math.hypot(v.x-s[0],v.z-s[1]);if(d<veh){veh=d;vA=s[2]+' '+[AFX.mvJ,AFX.mvB,AFX.mvT].indexOf(o.m)+'@'+t+' '+tkPh+' '+(TQ.L[s[2]]||{}).st;}});});}
 return JSON.stringify({n:TQ.L.length,me,T:Math.round(k/30),ev:ev.join(' '),luarJalan:+off.toFixed(1),offA,jarak:+gap.toFixed(0),gapA,kenderaan:+veh.toFixed(0),vA,langkah:+mj.toFixed(2),akhir:state});})()'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':200,'height':300});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        ev=lambda s:pg.evaluate("s=>__t.ev(s)",s)
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(2500)
        if fac=='de':
            for _ in range(2):
                await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        await ev("applyTheatre('%s');camp=newCamp();ensureCamp();camp.date=%s;0"%(('bob','Date.UTC(1940,7,12)') if fac=='de' else ('eur','Date.UTC(1943,6,20)')))
        await pg.set_viewport_size({'width':360,'height':780})
        await ev("launch({t:1,wx:'clear',ty:'std'},0,0);0");await pg.wait_for_function("__t.ev('state')==='takeoff'",timeout=15000)
        await ev("mis.pos='tail';startTakeoff();ext=true;extYaw=.5;extPitch=.3;SET.tlv='turret';__t.fz=1;0")
        shots=[(18,'extZ=2.2;extYaw=.5;extPitch=1.1'),(32,'extPitch=1.1'),(48,'extPitch=1.1'),(66,'extPitch=1.1'),(84,'extPitch=1.1'),(84,'extZ=3;extPitch=.5;extYaw=2.5'),(1,'ext=false;userYaw=0')]
        await ev("setPause(true);document.getElementById('pause').classList.remove('on');0")
        t=0
        for n,(d,cam) in enumerate(shots):
            await ev("(()=>{for(let i=0;i<30*%d;i++)update(1/30);})();%s;update(.001);0"%(max(0,d-t) if d>t else (d if n==6 else 0),cam));t=max(t,d)
            await pg.wait_for_timeout(300);await ev("renderMain();0")
            await pg.screenshot(path=f'/tmp/p2_q{fac}_{n}.png')
        print(errs[:4] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
