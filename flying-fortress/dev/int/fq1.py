s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':412,'height':915});await ev("resize();0")
        n=0
        for t in ([2,4,5,6,7,0] if fac=='us' else [0,1,2,5]):
            for yy,pp in((0,None),(.6,-.15),(-.6,.12)):
                await ev(f"setTurret({t},false);0");await adv(.4);await ev(f"userYaw={yy};{'' if pp is None else f'userPitch={pp};'}0");await adv(.05);await ev("renderMain();0");await g.screenshot(path=f'/tmp/fq_{fac}_{n}.png');n+=1
        '''+s[j:]
open('/home/claude/t/fq2.py','w').write(s)
