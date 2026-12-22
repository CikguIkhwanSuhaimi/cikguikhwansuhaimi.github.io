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
        SC=[('ketua jatuh, kita tail','tail','in',"loseWingman(wingmen.find(w=>w.sl===0),'badan')"),
            ('ketua jatuh, kita second (hanya kita+2)','second','in',"loseWingman(wingmen.find(w=>w.sl===2),'badan');loseWingman(wingmen.find(w=>w.sl===1),'badan');loseWingman(wingmen.find(w=>w.sl===0),'badan')"),
            ('sayap kanan jatuh','lead','in',"loseWingman(wingmen.find(w=>w.sl===2),'badan')"),
            ('kawan 2 enjin, balik','tail','out',"(w=>{w.e[0]=0;w.e[1]=0;})(wingmen.find(w=>w.sl===2))"),
            ('kita 2 enjin, balik','second','out',"P.e[0]=0;P.e[2]=0"),
            ('kita 1 enjin, pergi','second','in',"P.e[0]=0;P.e[1]=0;P.e[2]=0"),
            ('ketua 3 enjin','tail','out',"wingmen.find(w=>w.sl===0).e[3]=0")]
        for nm,pos,rs,act in SC[int(sys.argv[3]) if len(sys.argv)>3 and sys.argv[3].isdigit() else 0:]:
            await ev("launch({t:3,wx:'clear',ty:'std'},0,0);0");await pg.wait_for_timeout(700)
            await ev("mis.rcl=0;mis.fr=[];mis.pos='%s';beginForm(true);0"%pos)
            print('##',nm);print(await ev('''(()=>{const rr=renderer.render;renderer.render=()=>{};spawnFighter=window.__nsp||(()=>null);const RL=[];const el=document.getElementById('radio');const sh=()=>[P,...wingmen].map(T=>(T.isPlayer?'KITA':T.name.split(' ')[0])+':'+(T.ok?T.sl:'x')+'('+(T.isPlayer?'0,0,0':T.base.toArray().map(v=>Math.round(v)).join())+' fd'+Math.round(T.fd||0)+' v'+Math.round(T.v)+')').join(' ');
             const lg=[];const r0=radio;const seen=new Set();const grab=()=>{[...el.children].forEach(c=>{const t=c.textContent;if(!seen.has(t)){seen.add(t);if(/lead|gap|slot|slow|Throttl|power|box|behind|formation|falling|engines|cripple|luck/i.test(t))lg.push(t);}});};
             for(let i=0;i<60;i++)update(1/30);if('%s'==='out'){rstate='out';bombDropped=true;rs=sT+30;AL=5500;climbV=0;}
             const A=[sh()];%s;[P,...wingmen].forEach(recomputeHp);let mv=0;const pv=new Map();
             for(let i=0;i<30*150&&state==='play';i++){fighters.slice().forEach(removeFighter);update(1/30);grab();wingmen.forEach(w=>{if(w.state!=='form')return;const q=pv.get(w);if(q)mv=Math.max(mv,q.distanceTo(w.m.position)*30);pv.set(w,w.m.position.clone());});if(i===30*40||i===30*149)A.push(Math.round(i/30)+'s p'+FRM.p.toFixed(2)+' AL'+Math.round(AL)+' '+sh());}
             renderer.render=rr;return A.concat(['laju pindah maks '+mv.toFixed(0)+' m/s; pos '+mis.pos+' SG '+SG.on,...lg]).join('\\n');})()'''%(rs,act)))
        print(errs[:4] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
