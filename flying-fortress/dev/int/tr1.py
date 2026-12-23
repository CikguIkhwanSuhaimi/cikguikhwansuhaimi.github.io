# hujan masa takeoff + memanjat dalam mendung -> /tmp/tr_<fac>.png
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';weather='over';applyWeather('over');startTakeoff();0")
        from PIL import Image
        W=Image.new('RGB',(6*265,574))
        async def sh(i):
            await ev("renderMain();0");await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((265,574)),(i*265,0))
        await ev("rutStart(5);for(let i=0;i<700;i++)update(1/30);0");await sh(0)
        print(await ev("[state,tkPh,CU.wet.toFixed(2),CU.ice.toFixed(2),CU.T,AL].join(' ')"))
        await ev("rutStart(2);for(let i=0;i<90;i++)update(1/30);0");await sh(1)
        await ev("rutEnd();if(walk)endWalk();setTurret(1,false);for(let i=0;i<40;i++)update(1/30);0");await sh(2)
        await ev("(()=>{let n=0;while(state==='takeoff'&&n++<9000)update(1/30);for(let i=0;i<150;i++)update(1/30);})();0")
        print(await ev("[state,rstate,CU.wet.toFixed(2),CU.ice.toFixed(2),CU.in.toFixed(2),CU.T,AL|0].join(' ')"))
        await ev("rutStart(5);for(let i=0;i<90;i++)update(1/30);0");await sh(3)
        await ev("rutEnd();if(walk)endWalk();setTurret(5,false);for(let i=0;i<40;i++)update(1/30);0");await sh(4)
        await ev("rutStart(3);for(let i=0;i<60;i++)update(1/30);0");await sh(5)
        W.save(f'/tmp/tr_{fac}.png')''')
open('/home/claude/t/tr2.py','w').write(s)
