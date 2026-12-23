s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':412,'height':760});await ev("resize();0")
        await ev("startTakeoff();0");await adv(9);await ev('P.m.userData.intM.visible=true;0');print(await ev("[state,tkPh,ckOn,FPV,P.m.userData.intM&&P.m.userData.intM.visible,P.m.userData.crew.visible].join()"));n=0
        for n in range(3):
            await adv(2.5);await ev("userYaw=.8;userPitch=-.15;0");await adv(.04);await ev("renderMain();0");await g.screenshot(path=f'/tmp/cz_{fac}_{n}.png')
            print(n,await ev("[tkPh,(P.v||0).toFixed(2),(typeof tkV!='undefined'?tkV:0),P.m.userData.intM.visible,P.m.userData.crew.visible].join()"))
        '''+s[j:]
open('/home/claude/t/ckv2.py','w').write(s)
