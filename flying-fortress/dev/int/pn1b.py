s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)&&FC.ok"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;Math.__r=0;0");n=0
        us=fac=='us';S=lambda p:g.screenshot(path=p)
        await ev("window._sf();0");await adv(.2)
        cam=lambda a,b,fv:ev(f"(()=>{{if(!photo)phOpen();const o=P.m;o.updateMatrixWorld(true);P.m.userData.crew.visible=true;const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.05;camera.fov={fv};camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);bomber.visible=true;intStep(0);document.querySelectorAll('body>*').forEach(e=>{{if(e.id!=='view')e.style.visibility='hidden'}});renderer.render(scene,camera);}})()")
        await ev("fighters.length=0;0")
        A=lambda t:ev(f"(()=>{{for(let i=0;i<{t}*30;i++){{fighters.length=0;P.hull=100;update(1/30);applyView(1/30,mt,0);}}}})();0")
        await ev("rutStart(0);0");await A(1)
        q="RUTA[0].T["+("0" if us else "0")+"]";lk=2
        for t in (0,1):
            await ev(f"(()=>{{for(let i=0;i<{170+t*620};i++){{fighters.length=0;if(RUT.cur!=={q})rutTask({q},RUT);RUT.lk={lk};RUT.lt=1.5;update(1/30);RUT.lk={lk};applyView(1/30,mt,0);}}}})();renderMain();0");await S(f'/tmp/pn_{fac}_{n}.png');n+=1
        print(await ev("JSON.stringify([PEN.row,PEN.u,PEN.tip.toArray(),krAct(RUT.k).far,krAct(RUT.k).lean,RUT.k])"))
        await ev("rutEnd();0");await A(3)
        await ev("(()=>{window._sf();const f=fighters[0];for(let i=0;i<20;i++){f.state='fly';f.hp=99;f.m.position.set(100,190,400);f.vel.set(0,0,0);update(1/30);}rutStart(0);})();0")
        print('masuk semasa tempur',await ev("JSON.stringify([RUT.on,RUT.gun,RUT.cur[1],cur])"))
        for pos in ("60,260,400","-260,240,330","240,330,300"):
            await ev(f"(()=>{{const f=fighters[0];for(let i=0;i<260;i++){{f.state='fly';f.hp=99;P.hull=100;f.m.position.set({pos});f.vel.set(0,0,0);update(1/30);applyView(1/30,mt,0);}}}})();renderMain();0");await S(f'/tmp/pn_{fac}_{n}.png');n+=1
        print(await ev("JSON.stringify([RUT.on,RUT.gun,CREW[cur].fired,cur,CREW[RUT.k].fired])"))
        if us:
            await cam((1.3,1.9,-.5),(0,1.0,-1.4),45);await S(f'/tmp/pn_{fac}_{n}.png');n+=1
        '''+s[j:]
open('/home/claude/t/pn2.py','w').write(s)
