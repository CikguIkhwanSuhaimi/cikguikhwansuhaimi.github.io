# bola: POV Jack + gunner pada beberapa arah -> /tmp/bl.png ; ekor Walt
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        from PIL import Image
        L=[(8,0,-.15),(8,.8,-.3),(8,2.5,-.8),(8,1.2,-1.3),('g',.5,-.1),('g',1.5,-1.2),('g',2.5,-.6)]
        W=Image.new('RGB',(7*265,574))
        for n,(k,y,pt) in enumerate(L):
            if k=='g': await ev(f"if(RUT.on)rutEnd();if(walk)endWalk();setTurret(1,false);for(let i=0;i<30;i++){{userYaw={y};userPitch={pt};update(1/30);}}renderMain();0")
            else: await ev(f"if(!RUT.on)rutStart({k});hfTake([{y},{pt}]);for(let i=0;i<60;i++){{HPF.y={y};HPF.p={pt};update(1/30);}}renderMain();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((265,574)),(n*265,0))
        W.save('/tmp/bl.png');print(await ev("(()=>{const pv=P.m.userData.gunPiv[1],r=[];const f=(o,d)=>{if(o.isMesh){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;r.push(o.name+' v'+o.geometry.attributes.position.count+' '+b.min.toArray().map(v=>v.toFixed(2))+' / '+b.max.toArray().map(v=>v.toFixed(2))+' vis'+o.visible+' tr'+(Array.isArray(o.material)?o.material.map(m=>m.transparent):o.material.transparent));}o.children.forEach(c=>f(c,d+1));};r.push('HS pos '+(pv.userData.hs?pv.userData.hs.position.toArray():'-'));if(pv.userData.hs)f(pv.userData.hs,0);r.push('PV');f(pv,0);return r.join(String.fromCharCode(10));})()"))''')
open('/home/claude/t/bl2.py','w').write(s)
