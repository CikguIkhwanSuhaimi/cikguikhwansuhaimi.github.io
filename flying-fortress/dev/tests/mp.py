import asyncio, http.server, threading, functools, json, time, sys
from playwright.async_api import async_playwright
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8820),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
ROOMS={}  # name -> {peer: presence}
def merge(room,peer,patch):
    d=ROOMS.setdefault(room,{}).setdefault(peer,{})
    for k,v in patch.items():
        if v is None: d.pop(k,None)
        else: d[k]=v
MOCK="""
(()=>{
const PEER='p'+Math.random().toString(36).slice(2,10);
const rooms={};
window.claude={use:async(n)=>{if(n!=='room')return null;
  return {join:async(name)=>{
    const R={name,cache:[],presence:async(patch)=>{if(JSON.stringify(patch).length>4096)throw {code:'invalid_argument'};await window.__relay(name,PEER,JSON.stringify(patch));},
      peers:()=>R.cache,onPeers:()=>()=>{},emit:async()=>{},on:()=>()=>{},leave:async()=>{await window.__relay(name,PEER,JSON.stringify({h:null,c:null}));},connected:()=>true};
    const poll=async()=>{try{const L=JSON.parse(await window.__peers(name));R.cache=L.map(([pp,pr])=>({peer:pp,isMe:pp===PEER,sameTab:pp===PEER,presence:pr,kind:'viewer',guest:false}));}catch(e){}};
    setInterval(poll,60);await poll();rooms[name]=R;return R;}};}};
})();
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        async def mk(nm):
            pg=await b.new_page(viewport={'width':390,'height':866})
            errs=[];pg.on('pageerror',lambda e:errs.append(nm+': '+str(e)+' '+str(getattr(e,'stack',''))))
            async def relay(room,peer,js):merge(room,peer,json.loads(js))
            async def peers(room):return json.dumps([[k,v] for k,v in ROOMS.get(room,{}).items()])
            await pg.expose_function('__relay',relay);await pg.expose_function('__peers',peers)
            await pg.add_init_script(MOCK)
            await pg.add_init_script("localStorage.setItem('kubuTerbangSet1',JSON.stringify({walk:false,frame:'nipis'}))")
            await pg.goto('http://127.0.0.1:8820/index.html');await pg.wait_for_timeout(1200)
            return pg,errs
        H,eh=await mk('H');C,ec=await mk('C')
        await H.click('#coop');await H.fill('#cp_nick','Boss');await H.click('#cp_host');await H.wait_for_timeout(800)
        code=await H.evaluate("()=>__t.NET.code");print('code',code)
        await C.click('#coop');await C.fill('#cp_nick','Buddy');await C.fill('#cp_code',code);await C.click('#cp_join');await C.wait_for_timeout(800)
        print('client role',await C.evaluate("()=>__t.NET.role"))
        await H.click('#cp_back');await H.wait_for_timeout(300);await H.click('#endl');await H.wait_for_timeout(2500)
        print('host state',await H.evaluate("()=>JSON.stringify({role:__t.NET.role,seq:__t.NET.seq,asg:__t.NET.asg})"))
        await C.wait_for_timeout(3000)
        print('client',await C.evaluate("()=>JSON.stringify({started:__t.NET.started,sn:__t.NET.sn.length,want:__t.NET.want,me:__t.NET.me})"))
        # let sim run on host
        await H.evaluate("()=>{for(let i=0;i<30*40;i++)__t.update(1/30)}");await C.wait_for_timeout(1500)
        for i in range(3):
            await H.wait_for_timeout(1500)
            print('host',await H.evaluate("()=>JSON.stringify({asg:__t.NET.asg,occ:[...__t.NET.occ],f:__t.fighters.length,cur:null})"),
                  'client',await C.evaluate("()=>JSON.stringify({sn:__t.NET.sn.length,f:__t.fighters.length,fn:__t.fighters.filter(x=>x.net).length,e:__t.escorts.length})"))
        await C.keyboard.down(' ');await C.wait_for_timeout(1500)
        print('host shots',await H.evaluate("()=>JSON.stringify({shots:__t.stats.shots,b:__t.bullets.length,rem:Object.values(__t.NET.rem).map(r=>[r.k,r.f,r.n])})"))
        await C.keyboard.up(' ')
        await H.keyboard.down(' ');await H.wait_for_timeout(1200)
        print('client ga',await C.evaluate("()=>JSON.stringify([__t.NET.sn.length&&__t.NET.sn[__t.NET.sn.length-1].h.ga,__t.bullets.length])"));await H.keyboard.up(' ')
        await H.evaluate("()=>__t.beginBomb()");await C.wait_for_timeout(1500)
        print('client rstate',await C.evaluate("()=>JSON.stringify(__t.NET.sn[__t.NET.sn.length-1].h.rt)"))
        await C.screenshot(path='mp_c.png');await H.screenshot(path='mp_h.png')
        print(eh+ec or 'NO PAGE ERRORS')
        await b.close()
asyncio.run(main())
