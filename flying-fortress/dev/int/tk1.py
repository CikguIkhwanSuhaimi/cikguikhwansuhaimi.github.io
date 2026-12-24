# mata kru memegang senapang pada tengah + dua hujung had, dan pandangan AIM: python3 tk2.py us|de "[k,..]" -> /tmp/tk_us.png
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        from PIL import Image,ImageDraw
        KS=eval(sys.argv[2]);W=Image.new('RGB',(6*206,len(KS)*446))
        for r,k in enumerate(KS):
            for n in range(6):
                await ev(f"""(()=>{{const k={k},L=GLIM[k],b=L[0],w=L[1]>3?1.2:L[1],n={n},m=(L[2]+L[3])/2,A=[[b,L[1]>3?0:m],[b+w,L[2]],[b-w,L[3]]][n%3],i=RUTA.findIndex(a=>a.k===k);
                  if(n<3){{if(!RUT.on||RUT.k!==k)rutStart(i);hfTake(A);for(let q=0;q<80;q++){{HPF.y=A[0];HPF.p=A[1];update(1/30);}}}}
                  else{{if(RUT.on)rutEnd();if(walk)endWalk();cheekHold=true;setTurret(k,false);for(let q=0;q<25;q++){{userYaw=angD(A[0],TURRETS[k].b);userPitch=A[1];update(1/30);}}}}renderMain();}})();0""")
                await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').crop((0,0,412,892)).resize((206,446)),(n*206,r*446))
            ImageDraw.Draw(W).text((4,r*446+60),'k%d'%k,fill=(255,255,0))
        W.save(f'/tmp/tk_{fac}.png')''')
open('/home/claude/t/tk2.py','w').write(s)
