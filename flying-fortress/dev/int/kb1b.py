s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)&&FC.ok"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;Math.__r=0;0");n=0
        us=fac=='us';S=lambda p:g.screenshot(path=p)
        await ev("window._sf();0");await adv(.2)
        cam=lambda a,b,fv:ev(f"(()=>{{if(!photo)phOpen();const o=P.m;o.updateMatrixWorld(true);P.m.userData.crew.visible=true;const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.05;camera.fov={fv};camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);bomber.visible=true;intStep(0);document.querySelectorAll('body>*').forEach(e=>{{if(e.id!=='view')e.style.visibility='hidden'}});renderer.render(scene,camera);}})()")
        await ev("fighters.length=0;KB.sg=9999;KB.cool=9999;0")
        A=lambda t:ev(f"(()=>{{if(photo)phClose();for(let i=0;i<{t}*30;i++){{fighters.length=0;P.hull=100;HD.gap=99;update(1/30);applyView(1/30,mt,0);}}}})();0")
        T=lambda r,q,lk,t=170:ev(f"(()=>{{if(photo)phClose();const T=RUTA[{r}].T[{q}];for(let i=0;i<{t};i++){{fighters.length=0;P.hull=100;if(RUT.cur!==T)rutTask(T,RUT);RUT.lk={lk};RUT.lt=1.2;update(1/30);RUT.lk={lk};applyView(1/30,mt,0);}}}})();renderMain();0")
        for r,q,lk in ((3,0,0),(3,1,0),(4,0,1),(4,2,0),(5,0,0),(5,0,1),(5,1,0),(5,2,0)):
            await ev(f"RUT.on&&RUT.i==={r}||rutStart({r});0");await T(r,q,lk);await S(f'/tmp/kb_{fac}_{n}.png');n+=1
        print('nama',await ev("[...document.querySelectorAll('#rutbar button')].map(b=>b.textContent).join('|')"))
        await ev("rutEnd();0");await A(2)
        # luar: juruterbang dan sisi
        for a,b,f in (((.35,.85,-8.0),(-.35,.6,-7.1),60),((.0,.6,.9),(0,.2,2.4),70)) if us else (((.35,.75,-6.9),(-.27,.4,-5.8),60),((0,.55,.9),(0,.2,-.9),70)):
            await cam(a,b,f);await S(f'/tmp/kb_{fac}_{n}.png');n+=1
        w=1 if not us else 0
        for fire in (1,0):
            await A(1);await ev(f"KB.cool=0;rutStart({w});0");await A(1)
            await ev("(()=>{for(let i=0;i<60;i++){CAB=null;if(kbStart("+('true' if fire else 'false')+")&&CAB.k===RUT.k)break;ACT[0].W.remove(CAB.g);}})();0")
            print('CAB',await ev("CAB&&JSON.stringify([CAB.k,CAB.T,CAB.p])"))
            for k in range(4):
                for _ in range(24):
                    await A(.5)
                    q=await ev("CAB?[CAB.go,krAct(CAB.k).iR>.85&&RUT.cur===CAB.T,CAB.lv||0,CAB.w]:null")
                    if q is None or (k==0 and q[0]) or q[1] and (k==1 and (q[2]<.6 if fire else q[3]>2)):break
                await ev("renderMain();0");await S(f'/tmp/kb_{fac}_{n}.png');n+=1;print(k,q,await ev("JSON.stringify([krAct(RUT.k).far,RUT.cur[1],P.hull.toFixed(1)])"))
            await ev("rutEnd();0")
        for kind in ('cup','ammo'):
            await A(12);await ev("KB.cool=9999;rutStart("+('3' if kind=='cup' else str(w))+");0");await A(1);print(kind,await ev(f"shStart('{kind}')"))
            tt=(1.6,4.2,8.2) if kind=='cup' else (1.6,3.2,4.9)
            for k in tt:
                for _ in range(260):
                    await A(.1)
                    if await ev(f"!SH||SH.t>{k}"):break
                await ev("renderMain();0");print(k,await ev("SH?JSON.stringify([SH.t.toFixed(1),krAct(SH.k).far,krAct(SH.v).far,krAct(SH.v).w]):'habis'"));await S(f'/tmp/kb_{fac}_{n}.png');n+=1
            await A(5);await ev("rutEnd();0")
        '''+s[j:]
open('/home/claude/t/kb2.py','w').write(s)
