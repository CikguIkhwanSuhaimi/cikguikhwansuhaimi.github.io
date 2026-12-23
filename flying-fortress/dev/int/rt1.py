s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s.replace("E.append(str(e)[:200]))","E.append(str(e)[:300]));g.on('console',lambda m:E.append(m.text[:600]) if m.type=='error' and '404' not in m.text else None)",1)
i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;0")
        n=0
        async def sh(t=''):
            nonlocal n
            await ev("renderMain();0");await g.screenshot(path=f'/tmp/rt_{fac}_{n}.png');print(n,t,await ev("JSON.stringify([RUT.on&&RUT.a.nm,RUT.cur&&RUT.cur[1],RUT.s.toFixed(2),+bayOpen.toFixed(2),BAY.left,bombs.length,BAY.close.toFixed(1),rstate])"));n+=1
        for r in (0,1,2):
            await ev(f"RUT.on?rutStart({r}):rutStart({r});0")
            for q in range(3):
                await adv(4.5);await sh('rutin')
        await ev("rs=sT-.01;beginBomb();rutStart(0);0")
        for t in (1.5,2,2,6):
            await adv(t);await sh('bay')
        await ev("rutStart(2);0");await adv(2);await sh('bomba');await ev("rutStart(0);0");await adv(2)
        await ev("bombT=BOMB_DROP-.05;0")
        for t in (.3,.4,.3,.4,.6,3,3,5):
            await adv(t);await sh('drop')
        open(f'/tmp/rt_{fac}.n','w').write(str(n))
        '''+s[j:]
open('/home/claude/t/rt2.py','w').write(s)
open('/home/claude/t/rtm.py','w').write('''import sys
from PIL import Image,ImageDraw
f=sys.argv[1];n=int(open(f'/tmp/rt_{f}.n').read());c=8;W=Image.new('RGB',(c*250,-(-n//c)*522))
for k in range(n):
    im=Image.open(f'/tmp/rt_{f}_{k}.png').convert('RGB').resize((250,522));ImageDraw.Draw(im).text((4,200),str(k),fill=(255,0,0));W.paste(im,(k%c*250,k//c*522))
W.save(f'/tmp/rtm_{f}.png')
''')
