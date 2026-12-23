s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':360,'height':780});await ev("resize();paused=true;phOpen();0")
        for n in range(4):
            for _ in range(20):
                await g.evaluate("document.getElementById('phn').click()")
                if await ev(f"(extList()[extI]||{{}}).in===INSPOT[{n}]"):break
                await ev("photoView();0")
            await ev("photoView();photoView();renderer.render(scene,camera);0");await g.screenshot(path=f'/tmp/pu_{fac}_{n}.png')
        await ev("extYaw-=.8;extPitch+=.2;photoView();0");print(await ev("[PH.iy,PH.ip]"))
        await ev("phClose();0");print(await ev("[camera.near,ext,photo]"))
        '''+s[j:]
open('/home/claude/t/pu2.py','w').write(s)
