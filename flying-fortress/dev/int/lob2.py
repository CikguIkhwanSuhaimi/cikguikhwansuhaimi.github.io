import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8821),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
MOCK="""
(()=>{const bc=new BroadcastChannel('mockpeer');const reg={};
class Conn{constructor(p,peer,remote){this.p=p;this.peer=remote;this.open=false;this.h={};this.id=Math.random().toString(36).slice(2);}
 on(e,f){this.h[e]=f;}send(d){bc.postMessage({t:'d',to:this.peer,from:this.p.id,cid:this.cid,data:JSON.parse(JSON.stringify(d))});}}
class Peer{constructor(id){this.id=id||('c'+Math.random().toString(36).slice(2,9));this.h={};this.conns={};reg[this.id]=this;
  bc.addEventListener('message',e=>this.rx(e.data));
  if(id){this.taken=false;bc.postMessage({t:'probe',id,from:this.id});setTimeout(()=>{if(!this.taken)this.h.open&&this.h.open(this.id);},120);}else setTimeout(()=>this.h.open&&this.h.open(this.id),50);}
 on(e,f){this.h[e]=f;}
 connect(id){const c=new Conn(this,id,id);c.cid=Math.random().toString(36).slice(2);this.conns[c.cid]=c;bc.postMessage({t:'conn',to:id,from:this.id,cid:c.cid});return c;}
 destroy(){}
 rx(m){if(m.t==='probe'&&m.id===this.id&&m.from!==this.id){bc.postMessage({t:'taken',to:m.from,id:m.id});}
  if(m.t==='taken'&&m.to===this.id){this.taken=true;this.h.error&&this.h.error({type:'unavailable-id'});}
  if(m.t==='conn'&&m.to===this.id){const c=new Conn(this,m.from,m.from);c.cid=m.cid;c.open=true;this.conns[m.cid]=c;this.h.connection&&this.h.connection(c);bc.postMessage({t:'ack',to:m.from,from:this.id,cid:m.cid});}
  if(m.t==='ack'&&m.to===this.id){const c=this.conns[m.cid];if(c){c.open=true;c.h.open&&c.h.open();}}
  if(m.t==='d'&&m.to===this.id){const c=this.conns[m.cid];if(c&&c.h.data)c.h.data(m.data);}}}
window.Peer=Peer;})();
"""
import sys
W,HH=int(sys.argv[1]),int(sys.argv[2])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ctx=await b.new_context(viewport={'width':W,'height':HH})
        async def mk(nm):
            pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(nm+': '+str(e)))
            await pg.add_init_script(MOCK)
            await pg.add_init_script("localStorage.setItem('kubuTerbangSet1',JSON.stringify({walk:false,frame:'nipis'}))")
            await pg.goto('http://127.0.0.1:8821/index.html');await pg.wait_for_timeout(1200);return pg,errs
        G,eg=await mk('G');await G.evaluate("localStorage.setItem('kubuFaction1','de')")
        H,eh=await mk('H');await H.evaluate("localStorage.setItem('kubuFaction1','us')");await G.close();C,ec=await mk('C');E3,ee=C,[]
        ev=lambda p,x:p.evaluate("(x)=>__t.ev(x)",x);q="window._rr||(window._rr=renderer.render.bind(renderer),renderer.render=()=>{});0"
        for p in (H,C):await ev(p,q)
        async def fr(p,n=1.0):
            await p.bring_to_front();await p.wait_for_timeout(int(n*1000))
        async def allr():
            for p in (H,C,E3,H,C,E3):await fr(p,.6)
        async def shot(p,n):
            await ev(p,"_rr(scene,camera);0");await p.screenshot(path=f'/tmp/lb_{W}_{n}.png');print('gambar',n,flush=True)
        async def al2():
            for p in (H,C,H,C):await fr(p,.6)
        print('pihak',await ev(H,"DE"),await ev(C,"DE"))
        await fr(H);await H.click('#coop');await H.click('#cp_host');await fr(H,1);code=await ev(H,"NET.code");await shot(H,'d1')
        await fr(C,.6);await C.click('#coop');await C.fill('#cp_nick','Aiman');await C.fill('#cp_code',code);await C.click('#cp_join');await C.wait_for_timeout(1500);await fr(H,.8);await fr(C,2.500);await C.wait_for_timeout(4000);await ev(C,q)
        await al2();await al2();print('selepas tukar pihak',await ev(C,"JSON.stringify([DE,NET.role,NET.nick,LOB.on,!!LOB.h,sessionStorage.getItem('ffjoin')])"))
        await fr(C,.5);await C.click('[data-v="5"][data-a=seat]');await al2();await fr(C,.4);await C.click('[data-a=ready]');await al2();await shot(C,'d2')
        await fr(H,.5);await H.click('[data-a=edit]');await H.click('[data-a=md][data-v=endless]');await shot(H,'d3');await H.click('[data-a=close]');await fr(H,.5);print('kerusi hos',await ev(H,"JSON.stringify([NET.seat,NET.asg])"))
        await H.click('[data-a=start]');await H.wait_for_timeout(4200);print('endless',await ev(H,"JSON.stringify([state,endless,coopQ])"));await fr(C,.7);await shot(C,'d4wait')
        await fr(H,.3);await ev(H,"if(state==='takeoff')beginForm(true);0");await al2();await al2();print('klien',await ev(C,"JSON.stringify([state,cur,NET.started])"));await shot(C,'d5')
        await ev(C,"document.getElementById('pausebtn').click();const b=document.getElementById('pquit');b.click();b.click();0");await al2();print('keluar',await ev(C,"JSON.stringify([state,LOB.on,NET.started,NET.out])"),'hos',await ev(H,"JSON.stringify([state,NET.asg])"));await fr(C,.5);await shot(C,'d6late')
        await C.click('[data-a=late]');await al2();print('masuk balik',await ev(C,"JSON.stringify([state,cur,NET.started])"),await ev(H,"JSON.stringify([cur,NET.asg])"))
        await fr(H,.3);await ev(H,"endMission('down');0");await al2();print('tamat endless',await ev(H,"document.getElementById('card').innerText.slice(0,40)"),await ev(C,"JSON.stringify([state,LOB.on])"))
        await fr(H,.3);await ev(H,"document.getElementById('bk').click();0");await al2();print('balik lobi',await ev(H,"JSON.stringify([state,LOB.on,endless])"),await ev(C,"JSON.stringify([state,LOB.on,LOB.h.st])"))
        await fr(H,.3);await H.click('[data-a=leave]');await H.click('[data-a=leave2]');await fr(C,1);await C.wait_for_timeout(13000);print('hos tutup',await ev(C,"JSON.stringify([NET.role,LOB.on,(document.getElementById('coopmsg')||{}).textContent])"))
        print(eh+ec or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
