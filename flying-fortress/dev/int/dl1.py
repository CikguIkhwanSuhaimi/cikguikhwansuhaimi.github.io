import sys
s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);print("int",await ev("[!!INT.g,Object.keys(CGEO).length,GLB.on,HE.on]"))
        await g.set_viewport_size({'width':900,'height':580});await g.wait_for_timeout(300)
        await ev("resize();document.querySelectorAll('body>*').forEach(e=>{if(e.id!=='view')e.style.visibility='hidden';});0")
        n=0
        async def shot(nm):
            nonlocal n
            await g.screenshot(path=f'/tmp/dl_{fac}_{n}.png');n+=1
        await ev("phOpen();0")
        for k in range(3):
            await ev(f"extI=extList().findIndex(l=>l.in)+{k};PH.inI=-1;photoView();photoView();renderer.render(scene,camera);0");await shot('in')
        Z=1 if fac=='us' else 0
        for a,b2 in ([((0,.25,.9),(.5,-.1,2.7)),((-.35,.35,4.0),(.55,-.05,2.2)),((3.2,.9,1.2),(.4,0,2.5)),((1.6,1.5,-10.5),(0,.3,-7)),((2.6,2.6,-4.0),(0,1.4,-6)),((2.4,.8,12.5),(0,.1,10.2)),((.5,.35,-.7),(-.3,-.25,-1.4)),((2.6,-2.6,-1.8),(0,-1.4,0)),((2,.2,-11.6),(0,-.3,-9.6))] if fac=='us' else [((0,.3,.9),(.5,-.1,-.9)),((.0,.3,-2.0),(-.6,0,-.7)),((3.0,.7,-2.0),(.4,.1,-.7)),((1.4,1.0,-9.6),(0,-.1,-6.3)),((2.2,2.3,-1.0),(0,1.0,-2.8)),((1.9,-1.9,1.9),(0,-1.1,-.4)),((0,.1,-.2),(0,-1.1,-1.2)),((-2,.6,-7.8),(0,0,-6)),((.2,.5,-4.6),(0,.1,-6.5))]):
            await ev(f"(()=>{{P.m.updateMatrixWorld(true);PH.free=false;camera.near=.06;camera.fov=52;camera.updateProjectionMatrix();camera.position.set(...{list(a)});camera.position.z/=1;const q=new V3(...{list(b2)});q.z/=1;const l=v=>{{v.z*={1 if fac=='us' else 1};return v;}};camera.position.z=camera.position.z/BZ;q.z/=BZ;P.m.localToWorld(camera.position);P.m.localToWorld(q);camera.up.set(0,1,0);camera.lookAt(q);camera.updateMatrixWorld(true);intStep();renderer.render(scene,camera);}})()");await shot('x')
        await ev("phClose();0")
        '''+s[j:]
open('/home/claude/t/dl2.py','w').write(s)
