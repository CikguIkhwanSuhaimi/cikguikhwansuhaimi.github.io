s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)&&FC.ok"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;Math.__r=0;0");n=0
        us=fac=='us';S=lambda p:g.screenshot(path=p)
        await ev("window._sf();0");await adv(.2)
        cam=lambda a,b,fv:ev(f"(()=>{{if(!photo)phOpen();const o=P.m;o.updateMatrixWorld(true);P.m.userData.crew.visible=true;const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.05;camera.fov={fv};camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);bomber.visible=true;intStep(0);document.querySelectorAll('body>*').forEach(e=>{{if(e.id!=='view')e.style.visibility='hidden'}});renderer.render(scene,camera);}})()")
        await ev("fighters.length=0;0")
        A=lambda t:ev(f"(()=>{{for(let i=0;i<{t}*30;i++){{fighters.length=0;P.hull=100;update(1/30);}}}})();0")
        for r,ks in ((0,(0,4,6,3) if us else (2,5,1)),(1,(7,4,1) if us else (0,5,3)),(2,(0,2) if us else (0,1))):
            for k in ks:
                await ev(f"rutStart({r});0");await A(2);await ev(f"goTurret({k},true);0")
                q=await ev("JSON.stringify([!!walk,walk&&+walk.dur.toFixed(1),RUT.on,document.body.className,camera.fov])");m=[]
                for _ in range(16):
                    await ev("(()=>{for(let i=0;i<15;i++){fighters.length=0;update(1/30);applyView(1/30,mt,0);}})();0");m.append(await ev("walk?camera.position.toArray().map(v=>+v.toFixed(1)).join(','):'.'"))
                    if len(m)==3 and r==0:await ev("renderMain();0");await S(f'/tmp/wj_{fac}_{n}.png');n+=1
                print(r,'->',k,q,' '.join(m[::2]),await ev("JSON.stringify([cur,!!walk,camera.fov,camera.near,document.body.className])"))
        print('sama',await ev("(rutStart(0),goTurret("+('7' if us else '0')+",true),JSON.stringify([!!walk,cur]))"))
        for a,b,f in (((-.05,.55,3.1),(-.55,.05,2.2),55),((.2,.35,1.5),(.75,.05,2.3),55)) if us else (((.15,.65,-.35),(-.5,.35,-.8),55),((0,.55,-.2),(.5,.3,-.8),55)):
            await cam(a,b,f);await S(f'/tmp/wj_{fac}_{n}.png');n+=1
        '''+s[j:]
open('/home/claude/t/wj2.py','w').write(s)
