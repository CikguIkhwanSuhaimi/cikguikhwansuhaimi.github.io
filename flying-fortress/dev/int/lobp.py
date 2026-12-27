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
        H,eh=await mk('H');C,ec=await mk('C');E3,ee=await mk('D')
        ev=lambda p,x:p.evaluate("(x)=>__t.ev(x)",x)
        for p in (H,C,E3):await ev(p,"window._rr=renderer.render.bind(renderer);renderer.render=()=>{};0")
        async def fr(p,n=1.0):
            await p.bring_to_front();await p.wait_for_timeout(int(n*1000))
        async def allr():
            for p in (H,C,E3,H,C,E3):await fr(p,.6)
        async def shot(p,n):
            await ev(p,"_rr(scene,camera);0");await p.screenshot(path=f'/tmp/lb_{W}_{n}.png');print('gambar',n,flush=True)
        await fr(H);await H.click('#coop');await shot(H,'0entry');await H.fill('#cp_nick','Ikhwan');await H.click('#cp_host');await fr(H,1);code=await ev(H,"NET.code");print('kod',code);await shot(H,'1host')
        for p,n in ((C,'Aiman'),(E3,'Farah')):
            await fr(p,.6);await p.click('#coop');await p.fill('#cp_nick',n);await p.fill('#cp_code',code);await p.click('#cp_join');await p.wait_for_timeout(1000)
        await allr();await fr(C,.4);await C.click('[data-v="2"][data-a=seat]');await allr()
        await fr(E3,.4);await E3.click('[data-v="4"][data-a=seat]');await allr();await fr(C,.3);await C.click('[data-a=ready]');await allr()
        await fr(H,.8);await shot(H,'2host');
        await ev(H,"(()=>{"+"window.RL=[];window.FP={index:0,id:'Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)',mapping:'standard',connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0})),vibrationActuator:{playEffect:(t,o)=>{RL.push([+o.strongMagnitude.toFixed(2),+o.weakMagnitude.toFixed(2)]);return Promise.resolve();},reset:()=>Promise.resolve()}};\nObject.defineProperty(navigator,'getGamepads',{value:()=>[FP],configurable:true});\nwindow.SB=(n,v)=>{FP.buttons[n]={pressed:!!v,value:v?1:0};};\nwindow.PR=(n,f)=>{SB(n,1);gpStep(1/60);for(let i=0;i<(f||1);i++){update(1/60);gpStep(1/60);}SB(n,0);gpStep(1/60);gpStep(1/60);};\nwindow.HO=(a,v,f)=>{FP.axes[a]=v;for(let i=0;i<f;i++){gpStep(1/60);update(1/60);}FP.axes[a]=0;gpStep(1/60);};\nwindow.FO=()=>GP.foc?(GP.foc.id||GP.foc.textContent.trim().slice(0,30)):'-';\nwindow.CR=()=>{gpStep(1/60);const R=gpLayer();if(!R)return 'TIADA LAPISAN';const L=gpItems(R),nm=e=>(e.id||e.dataset.bt||e.dataset.k||'')+':'+(e.textContent||e.value||e.type||'').trim().slice(0,18);const d=gpDef(L);const S=new Set([d]),Q=[d];while(Q.length){const c=Q.pop();if(c.type==='range'){for(const[x,y]of[[0,1],[0,-1]]){gpFocus(c,false);gpMove(R,x,y);if(GP.foc&&!S.has(GP.foc)){S.add(GP.foc);Q.push(GP.foc);}}continue;}for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){gpFocus(c,false);gpMove(R,x,y);if(GP.foc&&!S.has(GP.foc)){S.add(GP.foc);Q.push(GP.foc);}}}gpFocus(d);\nconst miss=L.filter(e=>!S.has(e)).map(nm);const all=[...R.querySelectorAll('*')].filter(e=>getComputedStyle(e).cursor==='pointer'&&!L.includes(e)&&!L.some(q=>q.contains(e)||e.contains(q))&&gpVis(e)).map(e=>e.tagName+'.'+(e.id||e.className.baseVal||e.className)).slice(0,6);\nreturn (R.id||R.className)+' item '+L.length+' capai '+S.size+' mula '+nm(d)+(miss.length?' TAK CAPAI '+JSON.stringify(miss.slice(0,12)):'')+(all.length?' BUKAN ITEM '+JSON.stringify([...new Set(all)]):'')+' balik '+(L.find(e=>['bk','phclose','presume','phdone','tomenu'].includes(e.id))||L.find(e=>/^(back|leave|close|done|resume|cancel)\\b/i.test(e.textContent.trim()))?'ada':'TIADA');};"+"window.fo=()=>GP.foc?(GP.foc.dataset.a+':'+(GP.foc.dataset.v||'')):'-';gpStep(1/60);PR(13);})()")
        print('LOBI',await ev(H,"CR()"));print('kerusi',await ev(H,"(()=>{gpFocus(LOB.el.querySelector('[data-a=seat][data-v=\\\"5\\\"]'));return fo()+' '+NET.seat})()"))
        await ev(H,"gpFocus(LOB.el.querySelector('[data-a=edit]'));PR(0)");await H.wait_for_timeout(300);print('helaian',await ev(H,"[LOB.sheet,CR()].join(' ')"));await shot(H,'pad');print('B tutup',await ev(H,"(()=>{PR(1);return JSON.stringify([LOB.sheet,LOB.on])})()"));print('B keluar?',await ev(H,"(()=>{PR(1);const a=LOB.sheet;PR(1);return JSON.stringify([a,LOB.sheet,LOB.on])})()"));await ev(H,"navigator.getGamepads=undefined;Object.defineProperty(navigator,'getGamepads',{value:()=>[],configurable:true});gpUse(false);0")
        print('hos',await ev(H,"JSON.stringify([NET.asg,NET.seat,Object.values(NET.rem).map(r=>[r.n,r.rd])])"))
        await fr(E3,.4);await E3.click('[data-v="2"][data-a=seat]');await shot(E3,'3ask');await E3.click('[data-a=asks]');await allr();await fr(C,.6);await shot(C,'4swap');await C.click('[data-a=yes]');await allr()
        print('selepas tukar',await ev(H,"JSON.stringify([NET.asg,Object.values(NET.rem).map(r=>[r.n,r.k])])"),await ev(E3,"NET.seat"),await ev(C,"NET.seat"))
        await fr(H,.4);await H.click('[data-a=edit]');await shot(H,'5edit');await H.click('[data-a=tg][data-v="1"]');await H.click('[data-a=wx][data-v=over]');await H.click('[data-a=close]')
        await fr(E3,.4);await E3.click('[data-a=ready]');await fr(E3,.6);await shot(E3,'6client');await allr();print('C rd',await ev(C,"NET.rdy"))
        await fr(H,.8);await shot(H,'7ready');await H.click('[data-a=start]');await H.wait_for_timeout(900);await shot(H,'8count');await H.wait_for_timeout(4500);await shot(H,'9fly')
        await allr();await fr(C,1);await shot(C,'10cfly');print('terbang',await ev(H,"JSON.stringify([state,rstate,cur,NET.asg,mis.t])"),await ev(C,"JSON.stringify([state,cur,NET.started,mis&&mis.t,NET.seat])"),await ev(E3,"JSON.stringify([state,cur,NET.started])"))
        await fr(H,.5);await ev(H,"YOU.kills=2;CREW[NET.asg[Object.keys(NET.asg)[0]]].kills=3;stats.kills=7;endMission('land');0");await allr();await fr(H,.8);await shot(H,'11res');await fr(C,.8);await shot(C,'12cres')
        print('tamat',await ev(H,"JSON.stringify([state,LOB.on,endless,coopQ,LOB.res])"),await ev(C,"JSON.stringify([state,LOB.on,NET.started,NET.rdy])"))
        await fr(H,.4);await H.click('[data-a=start]',timeout=1500) if await H.query_selector('[data-a=start]') else print('START dikunci: ok')
        await H.click(f'.st.pp');await H.click('[data-a=kick]');await allr();print('selepas buang',await ev(H,"Object.keys(NET.rem).length"),await ev(C,"NET.role"),await ev(E3,"NET.role"))
        print(eh+ec+ee or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
