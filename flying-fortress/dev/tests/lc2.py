import asyncio, http.server, threading, functools, sys, json
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8862),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""(()=>{const t=__t,out={maxJ:0,maxId:'',n:0,phases:[],gl:[]};let prev=null;const seen=new Set();
 for(let k=0;k<30*400;k++){t.update(1/30);
  if(t.state!=='landing')break;
  const cur={};t.CAST.L.forEach((w,i)=>{cur[i]=[w.m.position.x,w.m.position.y,w.m.position.z,w.m.quaternion.x,w.m.quaternion.y,w.m.quaternion.z,w.m.quaternion.w]});
  const af=t.airfield;cur.af=[af.position.x,af.position.y,af.position.z];
  if(prev){for(const key in cur){const a=cur[key],b=prev[key];if(!b)continue;const d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);const lim=key==='af'?4:4;if(t.LCK>.3&&d>out.maxJ){out.maxJ=d;out.maxId=key+'@'+t.LCK.toFixed(1)+' '+t.landPh;}}}
  out.ships=t.CAST.L.map(w=>[Math.round(w.m.position.x),Math.round(w.m.position.z),w.cst&&w.cst.tx?w.cst.tx.si:-1,w.cst&&w.cst.Tpk?+w.cst.Tpk.toFixed(0):0,t.landPh]);out.nsl=t.CAST.L.length;
  prev=cur;const ph=t.landPh;if(!seen.has(ph)){seen.add(ph);out.phases.push([ph,+t.LCK.toFixed(1)]);}
  out.n++;}
 out.end=[t.state,t.landPh,+t.LCK.toFixed(1)];out.endT=t.LC.endT;return out;})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':390,'height':866});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://127.0.0.1:8862/index.html');await pg.wait_for_timeout(1000)
        await pg.wait_for_timeout(1200);await pg.click('#endl');await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('tkskip').click()");await pg.wait_for_timeout(1500)
        await pg.evaluate("(()=>{for(let i=0;i<30*20;i++)__t.update(1/30);})()")
        for trial in ([int(sys.argv[2])] if len(sys.argv)>2 else range(1)):
            dmg=trial==1
            await pg.evaluate("__t.setW('clear');__t.startLanding()")
            if dmg: await pg.evaluate("(()=>{__t.P.hull=30;__t.P.e[0]=0;})()")
            r=await pg.evaluate(JS);print('trial',trial,'dmgME' if dmg else '',json.dumps(r))
            if await pg.evaluate("__t.state")!='landing' and await pg.evaluate("__t.state")!='end':
                pass
            await pg.evaluate("(()=>{for(let i=0;i<30*10;i++)__t.update(1/30);})()")
            print(' state',await pg.evaluate("__t.state"))
            break
        print(errs or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
