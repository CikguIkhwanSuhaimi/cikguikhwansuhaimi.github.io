# TAKE GUN / AIM: us|de  -> /tmp/hf_<fac>.png + semakan arah, peluru, kill
s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2);await g.set_viewport_size({'width':int(sys.argv[2]) if len(sys.argv)>2 else 412,'height':860});await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;const _u=update;update=d=>{hyp=0;o2T=99;return _u(d);};0")
        n=0;im=[]
        async def sh():
            nonlocal n
            await ev("renderMain();0");await g.wait_for_timeout(60);await g.screenshot(path=f'/tmp/hf_{fac}_{n}.png');n+=1
        N=await ev("RUTA.length")
        run=lambda k,x='':ev("(()=>{for(let i=0;i<%d;i++){%s;update(1/30);}return 0})()"%(k,x))
        for r in range(N):
            if await ev(f"RUTA[{r}].k>7"):continue
            await ev(f"rutStart({r});0");await run(20)
            if r==0:await sh()
            await ev("document.getElementById('hftake').click();0");await run(170)
            a=await ev("JSON.stringify([RUTA[%d].nm,RUT.tk,HPF.rdy,cur,document.body.className])"%r)
            await run(40,"userYaw+=.012;userPitch+=.004")
            s0=await ev("stats.shots");await ev("firing=true;0");await run(24);b=await ev("""(()=>{const pv=P.m.userData.gunPiv[RUT.k],B=bullets.filter(b=>b.team==='p').slice(-1)[0];const d=new THREE.Vector3(0,0,-1).applyQuaternion(pv.getWorldQuaternion(new THREE.Quaternion())),v=new THREE.Vector3(...(B?(B.v||B.vel).toArray():[0,0,1]));return JSON.stringify(['laras-pandang',Math.hypot(angD(pv.userData.yw,RUT.yaw),pv.userData.pt-RUT.pit).toFixed(3),'peluru-laras',B?v.normalize().angleTo(d).toFixed(3):'tiada','fov',camera.fov]);})()""")
            await sh();await ev("firing=false;0");s1=await ev("stats.shots");y0=await ev("JSON.stringify([HPF.y,HPF.p].map(v=>+v.toFixed(3)))")
            await ev("hfAim();0");await run(12);c=await ev("JSON.stringify([RUT.on,HPF.ads,cur,+(TURRETS[cur].b+userYaw).toFixed(3),+userPitch.toFixed(3),camera.fov])");await sh()
            await ev("hfAim();0");await run(6);d=await ev("JSON.stringify([RUT.on,RUT.tk,HPF.ads,HPF.rdy,+HPF.y.toFixed(3),+HPF.p.toFixed(3)])");await ev("document.getElementById('hfrel').click();0");await run(5);e=await ev("JSON.stringify([RUT.on,RUT.tk,document.body.className])")
            print(a,b,'tembak',s1-s0,y0,'ADS',c,'BALIK',d,'LEPAS',e)
        from PIL import Image
        W=Image.new('RGB',(-(-n//2)*206,860))
        for k in range(n):W.paste(Image.open(f'/tmp/hf_{fac}_{k}.png').convert('RGB').resize((206,430)),(k//2*206,k%2*430))
        W.save(f'/tmp/hf_{fac}.png')
        '''+s[j:]
open('/home/claude/t/hf2.py','w').write(s)
