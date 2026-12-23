s=open('/home/claude/t/sqv.py').read()
s=s.replace("E.append(str(e)[:200]))","E.append(str(e)[:300]));g.on('console',lambda m:E.append(m.text[:600]) if m.type=='error' and '404' not in m.text else None)",1)
i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2);await g.set_viewport_size({'width':600,'height':420});await ev("resize();flakRate=0;document.querySelectorAll('body>*:not(#view)').forEach(e=>e.style.visibility='hidden');0")
        print(await ev("JSON.stringify([KRON.v,ACT.map(A=>[A.k,A.fl.map(v=>+v.toFixed(2)),A.s])])"));n=0
        US=[(7,'desk',1,(.6,.5,-.75)),(7,'win',1,(.1,.35,-1.75)),(7,'bay',1,(.45,.3,-.7)),(7,'aft',1,(-.4,.5,2.2)),(7,'desk',.35,(-.1,.5,-2.0)),(0,'tur',1,(.1,.4,-4.6)),(0,'ck',1,(.45,.5,-5.2)),(0,'aux',1,(.1,.3,-3.9)),(0,'bay',1,(-.1,.3,-2.6)),(0,'tur',.4,(.1,.35,-3.9)),(5,'seat',1,(.45,.45,-8.7)),(5,'sight',1,(-.5,.3,-8.9)),(5,'map',1,(-.3,.3,-8.2))]
        DEs=[(0,'seat',1,(.6,.4,-1.5)),(0,'bay',1,(.3,.4,-2.0)),(0,'set',1,(.55,.35,-2.1)),(0,'aft',1,(.1,.45,.4)),(0,'seat',.5,(.5,.4,-1.2)),(1,'gon',1,(.1,.45,.6)),(1,'aft',1,(.1,.4,-1.2)),(1,'tail',1,(.1,.4,.1)),(1,'gon',.4,(.3,.4,1.6)),(1,'bay',1,(.2,.4,-1.8)),(5,'sight',1,(.3,.65,-6.3)),(5,'seat',1,(.35,.65,-6.0)),(5,'up',1,(.35,.6,-5.3))]
        for k,st,fr,c in (US if fac=='us' else DEs):
            await ev(f"(()=>{{const A=krAct({k});window.__A=A;const _o=krNoop;rutTask([{st!r},'x',[[KRT({k},{st!r}),99]],''],A);A.lock=1;}})();0")
            for q in range(400):
                await ev("(()=>{for(let i=0;i<3;i++)krStep(1/30);mt+=.1;})();0")
                if fr<1:
                    if q>=12:break
                elif await ev("Math.abs(__A.s-__A.to)<.01&&(__A.w>.99||!(KRST[__A.k][__A.cur[0]]))") and q>8:break
            for q in range(12):await ev("krStep(1/30);0")
            r=await ev(f"(()=>{{const A=__A,c=P.m.userData.crew;c.visible=true;P.m.userData.gunGrp.visible=true;ringS.visible=false;barrels.visible=false;portals.forEach(g=>g&&(g.visible=false));P.m.userData.intM.visible=true;if(P.m.userData.crewT)P.m.userData.crewT.visible=true;CGHD.forEach(h=>cgReact(h,.01));P.m.updateMatrixWorld(true);const h=A.B[2].localToWorld(new THREE.Vector3(0,.13,-.10));P.m.worldToLocal(h);h.z*=BZ;const L=GLFP.value;GLFP.value=0;NEARU.value=0;const o=[camera.near,camera.fov,ext];camera.near=.03;camera.fov=78;camera.aspect=600/420;camera.updateProjectionMatrix();const q=new THREE.Vector3({c[0]},{c[1]},{c[2]}/BZ);P.m.localToWorld(q);camera.position.copy(q);const a=A.w>.5&&A.st?A.G.position.clone().add(new THREE.Vector3(0,A.st.po==='lie'?.3:1.0,0)):A.p.clone().add(new THREE.Vector3(0,-.45,0));a.z/=BZ;P.m.localToWorld(a);camera.up.set(0,1,0);camera.lookAt(a);renderer.render(scene,camera);return JSON.stringify([A.k,{st!r},+A.w.toFixed(2),A.p.toArray().map(v=>+v.toFixed(2)),h.toArray().map(v=>+v.toFixed(2)),+A.f.toFixed(2)]);}})()")
            print(n,r);await g.screenshot(path=f'/tmp/kr_{fac}_{n}.png');n+=1
        '''+s[j:]
open('/home/claude/t/kr2.py','w').write(s.replace("const _o=krNoop;",""). replace("KRT({k},{st!r})","((RUTA.find(a=>a.k==={k}).T.find(t=>t[0]==={st!r})||KRR[{k}])[2][0][0])"))
open('/home/claude/t/krm.py','w').write('''import sys
from PIL import Image,ImageDraw
W=Image.new('RGB',(5*400,3*280))
for n in range(13):
    im=Image.open(f'/tmp/kr_{sys.argv[1]}_{n}.png').convert('RGB').resize((400,280));ImageDraw.Draw(im).text((4,4),str(n),fill=(255,255,0));W.paste(im,(n%5*400,n//5*280))
W.save(f'/tmp/krm_{sys.argv[1]}.png')
''')
