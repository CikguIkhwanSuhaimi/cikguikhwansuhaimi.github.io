s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':360,'height':780});await ev("resize();paused=true;phOpen();0")
        await g.set_viewport_size({'width':900,'height':580});await ev("resize();document.querySelectorAll('body>*').forEach(e=>{if(e.id!=='view')e.style.visibility='hidden';});0")
        async def look(n,a,b):
            await ev(f"(()=>{{const o=P.m;o.updateMatrixWorld(true);const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.06;camera.fov=60;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);intStep();P.m.userData.crew.visible=false;renderer.render(scene,camera);}})()");await g.screenshot(path=f'/tmp/gn_{n}.png')
        await look(0,(0,.4,1.6),(0,-1.1,.1));await look(1,(.1,.2,-1.6),(0,-1.1,.5));await ev("P.m.userData.heInt.visible=false;0");await look(2,(0,.4,1.6),(0,-1.1,.1))
        await ev("P.m.userData.heInt.visible=true;P.m.userData.heInt.geometry=INT.he=INT.he0;0");await look(3,(0,.4,1.6),(0,-1.1,.1))
        await ev("extYaw-=.8;extPitch+=.2;photoView();0");print(await ev("[PH.iy,PH.ip]"))
        await ev("phClose();0");print(await ev("[camera.near,ext,photo]"))
        '''+s[j:]
open('/home/claude/t/gn2.py','w').write(s)
