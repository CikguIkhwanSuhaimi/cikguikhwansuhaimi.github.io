s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)&&FC.ok"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;Math.__r=0;0");n=0
        us=fac=='us';S=lambda p:g.screenshot(path=p)
        await ev("window._sf();0");await adv(.2)
        cam=lambda a,b,fv:ev(f"(()=>{{if(!photo)phOpen();const o=P.m;o.updateMatrixWorld(true);P.m.userData.crew.visible=true;const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.05;camera.fov={fv};camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);bomber.visible=true;intStep(0);document.querySelectorAll('body>*').forEach(e=>{{if(e.id!=='view')e.style.visibility='hidden'}});renderer.render(scene,camera);}})()")
        for r in (0,1,2):
            for q,pos in enumerate(("-160,150,400","160,120,420") if (r==0) else (("-90,-160,400","100,-170,420") if not us and r==1 else ("-150,140,-420","150,60,-420"))):
                H=f"(()=>{{const f=fighters[0];f.hp=99;P.hull=100;for(let i=0;i<%d;i++){{f.state='fly';f.m.position.set({pos});f.vel.set(0,0,0);%s;update(1/30);}}}})();0"
                if q==0:await ev(f"RUT.on&&rutEnd();fighters[0].m.position.set(0,0,-4000);rutStart({r});0")
                await ev(H%(300,'0'));await ev(H%(40,"if(i%4==0)gnFire(RUT.k)"));await ev(("userPitch=-.5;RUT.up=userPitch;RUT.ut=9;0") if q else "0");await ev(H%(1,"gnFire(RUT.k)"));await ev("renderMain();0");await S(f'/tmp/tb_{fac}_{n}.png');n+=1
                print(await ev("JSON.stringify([RUT.k,krAct(RUT.k).far,RUT.kk,GN.p.filter(p=>p.on).length,GN.s[RUT.k].h])"))
        '''+s[j:]
open('/home/claude/t/tb2.py','w').write(s)
