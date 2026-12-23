s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':412,'height':915});await ev("resize();fighters.forEach(f=>{f.m.position.set(0,0,-6000);});0")
        n=0
        for A,B in ([(5,4),(4,1),(2,0),(0,7)] if fac=='us' else [(5,1),(1,0),(2,5)]):
            await ev(f"setTurret({A},false);0");await adv(.2);print(A,B,await ev(f"[walkOk({B}),INT.ok]"));await ev(f"goTurret({B},false);0");print(await ev("walk&&[walk.dur,walk.tot]"))
            K=12 if fac=='us' and A in(5,) else 6
            for k in range(K):
                await ev(f"if(walk){{const w=walk;w.t=w.dur*{(k+.6)/K};w.pit=w.pit;for(let q=0;q<12;q++){{const t0=w.t;walkStep(.0001);w.t=t0;w.yaw+=0;}}}}0")
                # laju sudut: jalankan langkah halus sebenar
                await ev(f"if(walk){{const w=walk,T=w.dur*{(k+.6)/K};w.t=T-w.dur/{K};for(let q=0;q<8&&walk;q++)update(w.dur/{K}/8);}}renderMain();0")
                await g.screenshot(path=f'/tmp/wk_{fac}_{n}.png');n+=1
            await ev("endWalk();0")
        open(f'/tmp/wk_{fac}.n','w').write(str(n))
        '''+s[j:]
open('/home/claude/t/wk2.py','w').write(s)
