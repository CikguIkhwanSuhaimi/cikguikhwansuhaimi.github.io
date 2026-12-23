s=open('/home/claude/t/lk1.py').read()
i=s.index("        # senapang: tersekat");j=s.index("        '''+s[j:]")
s=s[:i]+'''        await ev("fighters.length=0;0")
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
s=s.replace('/home/claude/t/lk2.py','/home/claude/t/wj2.py');open('/home/claude/t/wj1b.py','w').write(s)
