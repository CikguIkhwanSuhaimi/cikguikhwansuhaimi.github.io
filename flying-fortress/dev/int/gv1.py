# pandangan gunner biasa, semua turret x beberapa arah -> /tmp/gv_<fac>.png
import sys
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
assert a in s
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;const _u=update;update=d=>{hyp=0;o2T=99;return _u(d);};0")
        L=[(0,0,.05),(0,2.2,.3),(1,.3,-.5),(1,2.5,-.2),(2,0,0),(2,.7,-.4),(3,-.6,.2),(4,0,0),(4,.6,-.3),(5,0,0),(5,.7,-.3),(6,0,0),(6,.6,-.2),(16,0,0),(7,0,.4),(7,.5,.9)] if fac=='us' else [(0,0,.1),(0,.6,.5),(0,-.6,0),(1,0,-.2),(1,.5,-.5),(1,-.4,.0),(2,0,0),(2,.5,-.3),(2,-.5,.3),(3,0,0),(3,.4,.2),(5,0,0),(5,.4,-.3),(5,-.4,.3)]
        from PIL import Image
        W=Image.new('RGB',(8*206,2*430))
        for n,(k,y,pp) in enumerate(L):
            r=await ev(f"(()=>{{setTurret({k%10},false);{'setCheek(1);cheekHold=true;' if k==16 else 'if(!DE)setCheek(-1);'}for(let i=0;i<25;i++){{userYaw={y};userPitch={pp};update(1/30);}}renderMain();return JSON.stringify([cur,REAL.on,HPF.ads,camera.fov,P.m.userData.gunPiv[6].position.x])}})()")
            await g.screenshot(path='/tmp/gv.png');W.paste(Image.open('/tmp/gv.png').convert('RGB').resize((206,430)),(n%8*206,n//8*430));print(k,y,pp,r)
        W.save(f'/tmp/gv_{fac}.png')''')
open('/home/claude/t/gv2.py','w').write(s)
