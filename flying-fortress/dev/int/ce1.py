import sys
V=eval(open('/tmp/ce_v.txt').read())
s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':900,'height':580});await ev("resize();document.querySelectorAll('body>*').forEach(e=>{if(e.id!=='view')e.style.visibility='hidden';});phOpen();0")
        for n,(pre,a,b,fv) in enumerate('''+repr(V)+'''[fac]):
            await ev(f"(()=>{{{pre};const o=P.m;o.updateMatrixWorld(true);const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.05;camera.fov={fv};camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);intStep();renderer.render(scene,camera);}})()");await g.screenshot(path=f'/tmp/ce_{fac}_{n}.png')
        print(await ev('window.__q||0'))
        '''+s[j:]
open('/home/claude/t/ce2.py','w').write(s)
