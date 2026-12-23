# cuaca dalam kabin: cu1.py jana cu2.py <us|de> -> /tmp/cu_<fac>.png
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;const _u=update;update=d=>{hyp=0;o2T=99;const F=window.__F;const r=_u(d);if(F){CU.ice=CUU.uFr.value=F[0];CU.wet=CUU.uRn.value=F[1];CU.wk=CUU.uWk.value=F[2];}return r;};0")
        from PIL import Image
        # (jenis, indeks, tugas/yaw, pitch, ais, air, lap)
        U=[('c',5,0,0,.35,0,1),('c',5,0,0,.8,0,1),('c',5,0,0,0,.6,1),('c',7,0,0,.7,0,1),('c',0,2,0,.6,0,1),('g',0,0,0,.6,0,1),('g',0,0,0,.6,0,0),('g',1,.4,-.4,.6,0,1),('g',1,.4,-.4,0,.6,1),('g',5,0,0,.6,0,1),('g',5,0,0,0,.6,1),('g',4,0,0,.6,0,1),('g',2,0,0,.6,0,1),('g',6,0,0,.6,0,1),('e',0,0,0,.7,0,1),('k',0,0,0,.5,.3,1)] if fac=='us' else [('c',5,0,0,.35,0,1),('c',5,0,0,.8,0,1),('c',5,0,0,0,.6,1),('c',2,0,0,.6,0,1),('c',0,1,0,.6,0,1),('g',0,0,0,.6,0,1),('g',1,0,-.2,.6,0,1),('g',2,0,0,.6,0,1),('g',5,0,0,.6,0,1),('g',5,0,0,.6,0,0),('g',5,0,0,0,.6,1),('c',1,1,0,.6,0,1),('e',0,0,0,.7,0,1),('k',0,0,0,.5,.3,1)]
        W=Image.new('RGB',(8*232,2*484))
        for n,(m,k,y,pt,ic,wt,wk) in enumerate(U):
            await ev(f"window.__F=[{ic},{wt},{wk}];ext=false;ckView=false;if(RUT.on)rutEnd();0")
            if m=='c': await ev(f"rutStart({k});(()=>{{const T=RUT.a.T[{y}];for(let i=0;i<90;i++){{if(RUT.cur!==T)rutTask(T,RUT);RUT.lk=0;RUT.lt=.3;update(1/30);}}renderMain();}})();0")
            elif m=='g': await ev(f"if(walk)endWalk();setTurret({k},false);if(!DE)setCheek(-1);for(let i=0;i<25;i++){{userYaw={y};userPitch={pt};update(1/30);}}renderMain();0")
            elif m=='e': await ev("ext=true;for(let i=0;i<20;i++)update(1/30);renderMain();0")
            else: await ev("ckView=true;for(let i=0;i<20;i++)update(1/30);renderMain();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((232,484)),(n%8*232,n//8*484))
        W.save(f'/tmp/cu_{fac}.png')''')
open('/home/claude/t/cu2.py','w').write(s)
