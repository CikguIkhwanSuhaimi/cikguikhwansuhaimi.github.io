# imbangan: python3 -u bal2.py <us|de> <ulang> <port> [tapis]  -> kadar hilang setiap kapal setiap misi
import asyncio, http.server, threading, functools, sys, json, time
from playwright.async_api import async_playwright
fac=sys.argv[1];N=int(sys.argv[2]);port=int(sys.argv[3]);flt=sys.argv[4] if len(sys.argv)>4 else '';TUN=json.loads(sys.argv[5]) if len(sys.argv)>5 and sys.argv[5][0]=='{' else {}
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=functools.partial(H,directory='/home/claude/t')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
US=[('St-Nazaire',1943,2,1,2),('Emden',1943,5,10,8),('Hamburg',1943,7,25,13),('Schweinfurt',1943,10,14,19,'Black Thursday'),('Bremen',1943,11,26,22),('Berlin',1944,3,20,24),('Leuna',1944,6,20,20),('Cologne',1944,8,15,26)]
DE=[('Channel',1940,7,20,1),('Hawkinge',1940,8,12,5),('Biggin',1940,8,30,12),('London',1940,9,15,18,'Battle of Britain Day'),('Bristol',1940,9,28,22)]
RUN="""(sc)=>{const t=window.__t;t.ev('window.__sc='+JSON.stringify(sc));return t.ev(`(()=>{const sc=window.__sc;
 renderer.render=()=>{};surfPt=()=>null;wetDraw=drawRadar=updateHud=updWet=s3Step=updateParts=spawnPart=()=>{};paused=false;Object.assign(TUN,sc.tun||{});muted=true;SET.fate='easy';endless=false;applyTheatre(sc.th);camp=newCamp();ensureCamp();camp.m=sc.m;camp.date=Date.UTC(sc.y,sc.mo-1,sc.d);
 const ti=TGT.findIndex(x=>x.n.startsWith(sc.t));const wx=pickWx();
 stats.enf=stats.enh=stats.enhP=0;launch({t:ti,wx:wx==='night'?'clear':wx,ty:misType(ti),ev:sc.ev||null},(Math.random()*3)|0,(Math.random()*3)|0);mis.rcl=0;
 state='takeoff';beginForm(true);let T=0,minH=100;const cap=30*2600;let i=0;
 window.__dT=0;window.__wr=0;window.__mxf=0;for(;i<cap;i++){update(1/30);{const Q=window.__q=window.__q||{mx:0,mn:1e9,rl:0,jm:0,cv:0,rn:0,sw:0,h:{}};Q.mx=Math.max(Q.mx,bullets.length);Q.mn=Math.min(Q.mn,bpool.length);Q.h[bullets.length/50|0]=(Q.h[bullets.length/50|0]||0)+1;CREW.forEach((g,k)=>{const S=STN[k],o=S.__o||(S.__o={});if(S.rl>0&&!o.r)Q.rl++;if(S.jam&&!o.j)Q.jm++;o.r=S.rl>0;o.j=!!S.jam;if(S.ammo<=0)Q.dry=(Q.dry||0)+1;});if(BT.run&&!Q._r)Q.rn++;Q._r=!!BT.run;}if(i%3===0&&state==='play')CREW.forEach((g,k)=>{if(GOFF.has(k)||k===cur)return;const F=(window.__f=window.__f||{}),q=F[k]||(F[k]={near:0,sektor:0,op:0,away:0,rl:0,jam:0,react:0,aim:0,ff:0,rest:0,fire:0,ox:0});let n=0,W=null,d1=1e9;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const v=f.m.position,o=TV[k],d=v.distanceTo(o);if(d>1000)continue;n=1;if(inArc(k,v)&&wArc(k,v.x-o.x,v.y-o.y,v.z-o.z)&&d<d1){d1=d;W=f;}}if(!n)return;q.near++;if(!W)return;q.sektor++;if(d1>opR(g))return;q.op++;const S=STN[k];if(krAway(k))q.away++;else if(g.ox>0||g.dead)q.ox++;else if(S.rl>0)q.rl++;else if(S.jam)q.jam++;else if(g.burst>0)q.fire++;else if(g.tkd>0&&g.tgt)q.react++;else if(g.aimE>.07)q.aim++;else if(ffLine(TV[k],W.m.position))q.ff++;else q.rest++;});if(i%3===0&&state==='play')CREW.forEach((g,k)=>{if(GOFF.has(k)||k===cur)return;const q=(window.__pb=window.__pb||{}),p=q[k]||(q[k]=[0,0,0,0,0,0,0,0,0]);let A=null,W=null,d0=1e9,d1=1e9;for(const f of fighters){if(f.state!=='fly')continue;const v=f.m.position,o=TV[k],d=v.distanceTo(o);if(d>1000)continue;if(inArc(k,v)&&d<d0){d0=d;A=f;}if(wArc(k,v.x-o.x,v.y-o.y,v.z-o.z)&&d<d1){d1=d;W=f;}}if(A)p[0]++;if(W)p[1]++;if(W&&d1<650)p[2]++;if(W&&d1<g.sk.range*.9)p[3]++;if(g.burst>0)p[4]++;if(A&&A!==W&&d0<g.sk.range*.9)p[5]++;if(W&&d1<g.sk.range*.9&&g.aimE>.07)p[6]++;if(W&&d1<g.sk.range*.9&&ffLine(TV[k],W.m.position))p[7]++;const _nr=fighters.some(f=>f.state==='fly'&&f.m.position.length()<1500);if(_nr)p[9]=(p[9]||0)+1;if(krAway(k)){p[8]++;if(_nr){const A=krAct(k),u=(window.__pt=window.__pt||{});const n=(krFoe()?'FOE ':'takfoe ')+(rutBomb()?'BOM ':'')+k+(SUB&&SUB.k===k?'SUB':'')+':'+(A?((A.st&&(A.st.id||A.st))||'')+'|'+(A.gun?'g':'-')+(A.w<.6?'w<':'')+(Math.abs(A.s-krGS(A))>.3?' jauh':'')+(Math.abs(A.to-krGS(A))>.3?' tujuLain':'')+(A.jb?' jb':''):'?');u[n]=(u[n]||0)+1;}}});if(i%10===0){window.__wr=Math.max(window.__wr,WRK.length);if(fighters.some(f=>f.state==='fly'&&f.duel))window.__dT+=1/3;window.__mxf=Math.max(window.__mxf,fighters.length+escorts.length);}if(state!=='play')break;}
 paused=true;const t2=()=>SQ.lost+SQ.strag+SQ.sea;const dmg=T2=>Math.min(T2.hull,T2.tail,T2.wl,T2.wr,...T2.e)<99;
 return {pb:JSON.stringify(window.__pb)+'QQ'+JSON.stringify(window.__q)+'FF'+JSON.stringify(window.__f),cg:CREW.map((g,i)=>[g.name,g.sh||0,g.hit||0]),wg:[wingmen,sqShips].map(L=>L.reduce((a,w)=>{for(const g of w.gunners||[]){a[0]+=g.sh||0;a[1]+=g.hit||0;}return a;},[0,0])),st:state,s:Math.round(i/30),sp:stats.spawned,k:stats.kills,ek:stats.ek,hit:stats.enh||0,ef:stats.enf||0,sq:t2(),hS:stats.enhS||0,dc:DF.caps,col:NY.col,cf:NY.colF||0,wr:window.__wr||0,elc:(stats.tl||[]).filter(x=>/Electrical|Intercom/.test(JSON.stringify(x))).length,ek:stats.ek||0,el:stats.elost||0,dn:DF.n,dT:window.__dT||0,mxf:window.__mxf||0,T:(stats.tl||[]).map(x=>JSON.stringify(x)).join('|'),lt:SQ.late,eo:[P,...wingmen].filter(x=>x.e.some(v=>v<=0)).length,es:sqShips.slice(0,12).filter(x=>x.e.some(v=>v<=0)).length,se:SQ.sea,sk:stats.sk||0,hP:stats.enhP||0,fk:stats.flkh||0,lost:stats.lost,P:(state==='down'||!P.ok)?1:0,c:dnCause,dm:fleet.filter(x=>x.ok&&dmg(x)).length,hp:Math.round(P.hull),w:wingmen.map(w=>w.ok?'ok':(w.endk+':'+w.cause)).join(',')};})()`)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':200,'height':300});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_timeout(2500)
        if fac=='de':
            for _ in range(2):
                await pg.evaluate("document.querySelector('#facs .fc[data-f=de]').click()");await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(4000)
        for r in (US if fac=='us' else DE):
            if flt and flt!='all' and not any(x in r[0] for x in flt.split(',')):continue
            sc=dict(th='bob' if fac=='de' else 'eur',t=r[0],y=r[1],mo=r[2],d=r[3],m=r[4],ev=r[5] if len(r)>5 else None)
            sc['tun']=TUN;A=[]
            if '-prof' in sys.argv:
                c=await pg.context.new_cdp_session(pg);await c.send('Profiler.enable');await c.send('Profiler.start')
            for i in range(N):
                t0=time.time();o=await pg.evaluate(RUN,sc);o['rt']=round(time.time()-t0);A.append(o)
                if '-v' in sys.argv or i==0:print('  ',r[0],json.dumps({k:v for k,v in o.items() if k!='T'}))
            if '-prof' in sys.argv:
                P=(await c.send('Profiler.stop'))['profile'];tm={};nd={x['id']:x['callFrame']['functionName']+':'+str(x['callFrame']['lineNumber']) for x in P['nodes']}
                for a,d in zip(P['samples'],P['timeDeltas']):tm[nd[a]]=tm.get(nd[a],0)+d/1e6
                print(sorted(((round(v,1),k) for k,v in tm.items()),reverse=True)[:16])
            import re as _r
            print('   ',{k:sum(len(_r.findall(k,a['T'])) for a in A) for k in('Joined another','passes us','lost ship joins','escort stays','escort covers','Fell behind the other','Fell out','slows down','leaves us|left behind')},'LANGGAR',sum(a['col'] for a in A),sum(a.get('cf',0) for a in A),'bangkai maks',max(a['wr'] for a in A),'elektrik',sum(a['elc'] for a in A),'DOGFIGHT caps/misi',round(sum(a['dc'] for a in A)/len(A),1),'escort kill',round(sum(a['ek'] for a in A)/len(A),2),'escort hilang',round(sum(a['el'] for a in A)/len(A),2),'saat',round(sum(a['dT'] for a in A)/len(A)),'maks pesawat',max(a['mxf'] for a in A),'enjin mati/misi',round(sum(a['eo'] for a in A)/len(A),2),round(sum(a['es'] for a in A)/len(A),2),'lewat',sum(a['lt'] for a in A),'laut',sum(a['se'] for a in A))
            [print('QQ',r[0],a.get('pb').split('FF')[1]) for a in A[-1:]];print('  KRU',r[0],[(g[0],sum(a['cg'][i][1] for a in A),sum(a['cg'][i][2] for a in A),round(100*sum(a['cg'][i][2] for a in A)/max(1,sum(a['cg'][i][1] for a in A)),2)) for i,g in enumerate(A[0]['cg'])],A[-1]['wg'])
            n=len(A);f=lambda k:sum(a[k] for a in A)/n
            print(f"{r[0]:12s} n={n} hilang/kapal={(f('lost')+f('P'))/5*100:.1f}%  kita={f('P')*100:.0f}%  wing={f('lost')/4*100:.1f}%  SKUADRON={f('sq')/12*100:.1f}% kenaS={f('hS'):.0f} jatuhS={f('sk'):.1f}  musuh={f('sp'):.0f} jatuh={f('k'):.1f} kena={f('hit'):.0f}/{f('ef'):.0f} rosak={f('dm')/5*100:.0f}% saat={f('s'):.0f}",flush=True)
        print(errs[:3] or 'NO PAGE ERRORS');await b.close()
asyncio.run(main())
