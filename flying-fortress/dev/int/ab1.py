# POV setiap tugas kru + jalur sentuhan. guna: ab2.py us|de  ; argumen ABL = senarai [rut,tugas/'gun',lk,pandang bawah]
s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;SX.az=%s;EV.t=9;EV.b=0;0"%(sys.argv[3] if len(sys.argv)>3 else '0'))
        L=eval(sys.argv[2])
        for n,(r,t,lk,dn) in enumerate(L):
            q="KRG[RUT.k]" if t=='gun' else "RUT.a.T[%s]"%t
            await ev(f"RUT.on&&rutEnd();walk&&endWalk();rutStart({r});RUT.gun={'true' if t=='gun' else 'false'};rutTask({q},RUT);RUT.s=RUT.to;RUT.v=0;(()=>{{const T={q};for(let i=0;i<230;i++){{if(RUT.cur!==T)rutTask(T,RUT);RUT.lk={lk};RUT.lt=.3;update(1/30);}}userPitch={dn};RUT.up=userPitch;RUT.ut=3;for(let i=0;i<3;i++){{RUT.lk={lk};RUT.lt=.3;update(1/30);}}}})();renderMain();0")
            await g.screenshot(path=f'/tmp/ab_{fac}_{n}.png')
        print(await ev("JSON.stringify(SUNU.uSun.value.toArray().map(v=>+v.toFixed(2)))"))
        n=len(L)
        from PIL import Image,ImageDraw
        c=7;W=Image.new('RGB',(c*270,-(-n//c)*564))
        for k in range(n):
            im=Image.open(f'/tmp/ab_{fac}_{k}.png').convert('RGB').resize((270,564));ImageDraw.Draw(im).text((5,60),str(L[k]),fill=(255,255,0));W.paste(im,(k%c*270,k//c*564))
        W.save(f'/tmp/ab_{fac}.png')
        '''+s[j:]
open('/home/claude/t/ab2.py','w').write(s)
