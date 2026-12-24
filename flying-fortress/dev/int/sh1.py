s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        from PIL import Image
        W=Image.new('RGB',(7*300,650))
        for n,(k,y,pt) in enumerate([(1,.5,-.3),(1,.5,-1.3),(4,None,0)]):
            await ev(f"rutStart(RUTA.findIndex(a=>a.k==={k}));hfTake([{y if y is not None else 'Math.PI'},{pt}]);for(let i=0;i<70;i++)update(1/30);HPB.add('fire');for(let i=0;i<14;i++){{firing=true;gnFire({k});update(1/30);}}renderMain();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((300,626)),(n*300,0))
        await ev("firing=false;rutEnd();if(walk)endWalk();0")
        for n,(ex,ey,ez,k) in enumerate([(-3.2,.8,3.2,2),(-3,.3,-10.6,6),(1.6,.9,13.6,4),(1.8,-1.2,-12.4,5)]):
            await ev(f"(()=>{{ext=true;for(let i=0;i<10;i++)update(1/30);const pv=P.m.userData.gunPiv[{k}],a=new THREE.Vector3({ex},{ey},{ez}/BZ).applyMatrix4(P.m.matrixWorld),b=pv.getWorldPosition(new THREE.Vector3());camera.fov=45;camera.near=.05;camera.updateProjectionMatrix();camera.position.copy(a);camera.up.set(0,1,0);camera.lookAt(b);scene.updateMatrixWorld(true);renderer.render(scene,camera);}})();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').resize((300,626)),((n+3)*300,0))
        W.save('/tmp/sh.png')''')
open('/home/claude/t/sh2.py','w').write(s)
