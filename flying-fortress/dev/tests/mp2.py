import asyncio, http.server, threading, functools, json
from playwright.async_api import async_playwright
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
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ctx=await b.new_context(viewport={'width':390,'height':866})
        async def mk(nm):
            pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(nm+': '+str(e)))
            await pg.add_init_script(MOCK)
            await pg.add_init_script("localStorage.setItem('kubuTerbangSet1',JSON.stringify({walk:false,frame:'nipis'}))")
            await pg.goto('http://127.0.0.1:8821/index.html');await pg.wait_for_timeout(1200);return pg,errs
        H,eh=await mk('H');C,ec=await mk('C')
        await H.click('#coop');await H.fill('#cp_nick','Boss');await H.click('#cp_host');await H.wait_for_timeout(1000)
        code=await H.evaluate("()=>__t.NET.code");print('code',code,await H.evaluate("()=>__t.NET.role"))
        await C.click('#coop');await C.fill('#cp_nick','Buddy');await C.fill('#cp_code',code);await C.click('#cp_join');await C.wait_for_timeout(1000)
        print('client role',await C.evaluate("()=>__t.NET.role"))
        await H.click('#cp_back');await H.wait_for_timeout(300);await H.click('#endl');await H.wait_for_timeout(800);await H.evaluate("document.getElementById('tkskip').click()");await H.wait_for_timeout(2500)
        await C.wait_for_timeout(3000)
        print('client',await C.evaluate("()=>JSON.stringify({started:__t.NET.started,sn:__t.NET.sn.length,want:__t.NET.want})"))
        await H.evaluate("()=>{for(let i=0;i<30*30;i++)__t.update(1/30)}");await C.wait_for_timeout(2000)
        print('host',await H.evaluate("()=>JSON.stringify({asg:__t.NET.asg,f:__t.fighters.length})"),'client',await C.evaluate("()=>JSON.stringify({f:__t.fighters.length,fn:__t.fighters.filter(x=>x.net).length})"))
        r=await H.evaluate("()=>{const w=__t.wingmen[0];w.fire[1]=true;w.e[2]=20;w.leak[0]=true;w.hull=30;return 1}");await C.wait_for_timeout(700)
        print('wing mirror',await C.evaluate("()=>{const w=__t.wingmen[0];return JSON.stringify({fire:w.fire,e:w.e,leak:w.leak,hull:w.hull,st:w.state})}"))
        await H.evaluate("()=>__t.startLanding()");await C.wait_for_timeout(2500)
        print('landing host',await H.evaluate("()=>[__t.state,__t.landPh]"),'client',await C.evaluate("()=>[__t.state,__t.landPh]"))
        await C.keyboard.down(' ');await C.wait_for_timeout(1500)
        print('host shots',await H.evaluate("()=>JSON.stringify({shots:__t.stats.shots,rem:Object.values(__t.NET.rem).map(r=>[r.k,r.f,r.n])})"))
        print('rec',await H.evaluate('()=>JSON.stringify(__t.recGet())'));print(eh+ec or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
