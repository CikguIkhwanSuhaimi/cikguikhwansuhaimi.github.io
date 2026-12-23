s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)&&FC.ok"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;Math.__r=0;0");n=0
        us=fac=='us';S=lambda p:g.screenshot(path=p)
        await ev("window._sf();0");await adv(.2)
        cam=lambda a,b,fv:ev(f"(()=>{{if(!photo)phOpen();const o=P.m;o.updateMatrixWorld(true);P.m.userData.crew.visible=true;const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.05;camera.fov={fv};camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);bomber.visible=true;intStep(0);document.querySelectorAll('body>*').forEach(e=>{{if(e.id!=='view')e.style.visibility='hidden'}});renderer.render(scene,camera);}})()")
        # senapang: tersekat / dram / tali peluru
        for r in (0,1,2):
            pos="150,170,-420" if (us and r!=0) or (not us and r==2) else ("80,-160,420" if not us and r==1 else "120,180,420")
            H=f"(()=>{{const f=fighters[0];f.hp=99;P.hull=100;for(let i=0;i<%d;i++){{f.state='fly';f.m.position.set({pos});f.vel.set(0,0,0);%s;update(1/30);}}}})();0"
            await ev(f"RUT.on&&rutEnd();fighters[0].m.position.set(0,0,-4000);rutStart({r});0");await ev(H%(300,'0'));k=await ev("RUT.k")
            await ev(H%(40,f"STN[{k}].jam=1;STN[{k}].jamT=9"));print(r,k,await ev("$('ruttask').textContent+' '+krAct(RUT.k).ga+' '+JSON.stringify(krAct(RUT.k).far)"));await ev("renderMain();0");await S(f'/tmp/lk_{fac}_{n}.png');n+=1
            await ev(H%(5,f"STN[{k}].jam=0;STN[{k}].jamT=0"))
            if us and r!=0:
                await ev(f"CREW[{k}].burst=30;0");await ev(H%(12,f"CREW[{k}].burst=9;CREW[{k}].tgt=fighters[0]"));print('tembak',await ev(f"JSON.stringify([GN.s[{k}],GN.n,RUT.kk,CREW[{k}].fired])"));await ev("renderMain();0");await S(f'/tmp/lk_{fac}_{n}.png');n+=1;continue
            await ev(f"STN[{k}].rl=4;STN[{k}].r0=4;0");await ev(H%(78,'0'));print(await ev("$('ruttask').textContent+' '+STN[RUT.k].rl"));await ev("renderMain();0");await S(f'/tmp/lk_{fac}_{n}.png');n+=1
        # cedera
        await ev("rutEnd();fighters[0].m.position.set(0,0,-6000);fighters.length=0;0")
        A=lambda t:ev(f"(()=>{{if(photo)phClose();for(let i=0;i<{t}*30;i++){{fighters.length=0;P.hull=100;update(1/30);}}}})();0")
        await A(3);await ev("CREW[2].hurt=2;CREW[2].dead=true;0")
        v=((.10,.42,5.3),(-.30,-.20,2.9),70) if us else ((.0,.55,1.5),(-.3,-.25,-.7),75)
        for t in (1,7,14,14):
            await A(t);print(await ev("JSON.stringify([CREW[2].bd,HELP&&[HELP.v,HELP.k,+HELP.t.toFixed(1),HELP.go],SUB&&[SUB.v,SUB.k],krAct("+('7' if us else '1')+").cur[1],krAct("+('7' if us else '1')+").p.z.toFixed(2)])"));await cam(*v);await S(f'/tmp/lk_{fac}_{n}.png');n+=1
        await ev("0");await A(0)
        await ev("(()=>{window._sf();const f=fighters[0];for(let i=0;i<400;i++){f.state='fly';f.hp=99;P.hull=100;f.m.position.set(-420,90,60);f.vel.set(0,0,0);update(1/30);}})();0");print('ganti',await ev("JSON.stringify([SUB&&SUB.k,hdBrain(SUB.k).cur[1],hdBrain(SUB.k).w,krAct(SUB.k).far,GN.s[2]])"));await cam(*v);await S(f'/tmp/lk_{fac}_{n}.png');n+=1
        await ev("CREW[3].hurt=1;0");await A(30);print(await ev("JSON.stringify([CREW[3].bd,CREW[3].wt])"))
        # muka dekat
        for a,b,f in ([((-.1,.25,-10.35),(0,.17,-9.6),45),((-.30,.42,-10.0),(-.42,.10,-9.2),55),((.05,.45,3.3),(.35,.45,2.35),45)] if us else [((0,.35,1.0),(.3,.42,-.85),40),((-.35,.75,-6.9),(-.27,.55,-5.7),45),((.35,1.1,-1.7),(0,1.15,-2.75),50)]):
            await cam(a,b,f);await S(f'/tmp/lk_{fac}_{n}.png');n+=1
        '''+s[j:]
open('/home/claude/t/lk2.py','w').write(s)
