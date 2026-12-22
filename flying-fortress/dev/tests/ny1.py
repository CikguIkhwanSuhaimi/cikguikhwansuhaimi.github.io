s=open('sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        await ev("afs.forEach(a=>{a.n=0;});AL=5500;const _z=0;0");await adv(4)
        await ev("rs=sT*.75;loseWingman(wingmen[0],'sayap');sqLose(sqShips[2],'badan');for(let k=0;k<2;k++){__sf('head',1);const f=fighters[fighters.length-1];f.m.position.set(k?-300:500,-100,-900);killFighter(f,null,'fire');}0")
        tx=lambda:ev("[...document.querySelectorAll('#radio>*')].map(x=>x.textContent).join(' | ')")
        for n in range(7):
            await adv(9);print(9*(n+1),await ev("JSON.stringify([WRK.length,WRK.map(w=>[w.land,Math.round(w.t),Math.round(w.g.position.z)]),wingmen[0].state,Math.round(wingmen[0].m.position.y),Math.round(AL)])"),await tx())
            if n in(3,4,5,6):
                await ev("setTurret(DE?1:1,false);{const w=WRK[0];if(w){w.g.getWorldPosition(tmp);tmp.y+=120;const p=TV[1];const dx=tmp.x-p.x,dy=tmp.y-p.y,dz=tmp.z-p.z;userYaw=Math.atan2(-dx,-dz)-TURRETS[1].b;userPitch=Math.atan2(dy,Math.hypot(dx,dz));}}update(1/60);renderer.render(scene,camera);0");await g.screenshot(path=f'/tmp/p2_ny{fac}_{n}.png')
        await ev("setTurret(0,false);0");m0=await ev("wingmen[1].hp")
        print('FF',await ev("(()=>{const T=wingmen[1];for(let k=0;k<40;k++){const d=T.m.position.clone().sub(TV[0]).normalize();spawnBullet('p',TV[0].clone().addScaledVector(d,3),d,720,1.25,1,YOU);update(1/30);}return JSON.stringify([NY.ff,T.hp,T.m.position.length()])})()"),m0,await tx())
        await ev("elOut();0");y=await ev("userYaw");await ev("for(let i=0;i<30;i++){userYaw+=.1;update(1/30);}0");print('EL yaw',y,await ev("userYaw"),await tx());await ev("renderer.render(scene,camera);0");await g.screenshot(path=f'/tmp/p2_ny{fac}_8.png');await adv(22);print(await tx())
        print(await ev("stats.shots=500;lostP=false;chuteHTML()"))
        '''+s[j:]
s=s.replace("spawnFighter=()=>{};0","window.__sf=spawnFighter;spawnFighter=()=>{};0")
open('ny2.py','w').write(s)
