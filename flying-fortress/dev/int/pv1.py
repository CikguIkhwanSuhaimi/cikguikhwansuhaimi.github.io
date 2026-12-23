s=open('/home/claude/t/sqv.py').read()
s=s.replace("E.append(str(e)[:200]))","E.append(str(e)[:300]));g.on('console',lambda m:E.append(m.text[:600]) if m.type=='error' and '404' not in m.text else None)",1)
i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2);await g.set_viewport_size({"width":412,"height":860});await ev("resize();flakRate=0;0");n=0
        US=[(0,0,0),(0,0,1),(0,0,2),(0,2,0),(0,3,'w'),(1,0,0),(1,2,0),(1,3,0),(2,0,0),(2,1,0),(2,1,2),(2,2,0)]
        DEs=[(0,0,0),(0,0,1),(0,0,2),(0,1,0),(0,2,0),(0,3,'w'),(1,0,0),(1,3,0),(1,1,0),(2,0,0),(2,1,0),(2,2,0)]
        for r,t,l in (US if fac=='us' else DEs):
            w=l=='w';lk=0 if w else l
            await ev(f"rutStart({r});rutTask(RUT.a.T[{t}]);0")
            if w:await adv(1.6)
            else:
                for q in range(16):
                    await ev(f"RUT.lk={lk};RUT.lt=0;0");await adv(.4)
            await ev(f"RUT.lk={lk};RUT.lt=.3;0");await adv(.5)
            for down in(0,1):
                await ev(f"userPitch={-.75 if down else 0};RUT.up=userPitch;RUT.ut=2;0");await ev(f"RUT.lk={lk};RUT.lt=.5;update(1/30);0");await ev(f"userPitch={-.75 if down else 0};update(1/30);renderMain();0");await g.screenshot(path=f'/tmp/pv_{fac}_{n}.png');n+=1
            print(n-2,await ev("JSON.stringify([RUT.a.nm,RUT.cur[1],RUT.lk,krAct(RUT.k).w.toFixed(1),krAct(RUT.k).iR.toFixed(1),krAct(RUT.k).iL.toFixed(1),krAct(RUT.k).eye.toArray().map(v=>+v.toFixed(2)),RUT.p.toArray().map(v=>+v.toFixed(2))])"))
        '''+s[j:]
open('/home/claude/t/pv2.py','w').write(s)
open('/home/claude/t/pvm.py','w').write('''import sys
from PIL import Image,ImageDraw
W=Image.new('RGB',(12*170,2*351))
for n in range(24):
    im=Image.open(f'/tmp/pv_{sys.argv[1]}_{n}.png').convert('RGB').resize((170,351));ImageDraw.Draw(im).text((4,100),str(n),fill=(255,0,0));W.paste(im,(n//2*170,n%2*351))
W.save(f'/tmp/pvm_{sys.argv[1]}.png')
''')
