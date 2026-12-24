s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        from PIL import Image
        V=eval(sys.argv[2]);W=Image.new('RGB',(len(V)*412,600))
        for n,(k,yw,pt,ex,ey,ez,fv) in enumerate(V):
            await ev(f"(()=>{{ext=true;const b0=GLIM[{k}][0];for(let i=0;i<12;i++){{const g=CREW[{k}];g.aimV=new V3(0,0,-1).applyEuler(new THREE.Euler({pt},b0+{yw},0,'YXZ')).applyQuaternion(P.m.getWorldQuaternion(new THREE.Quaternion()));g.aimT=.5;aimGuns(P.m,CREW,.4);update(1/60);}}const pv=P.m.userData.gunPiv[{k}];pv.quaternion.setFromEuler(new THREE.Euler({pt},b0+{yw},0,'YXZ'));P.m.updateMatrixWorld(true);const b=pv.getWorldPosition(new THREE.Vector3()),a=b.clone().add(new THREE.Vector3({ex},{ey},{ez}).applyQuaternion(P.m.getWorldQuaternion(new THREE.Quaternion())));camera.fov={fv};camera.near=.02;camera.updateProjectionMatrix();camera.position.copy(a);camera.up.set(0,1,0);camera.lookAt(b);scene.updateMatrixWorld(true);renderer.render(scene,camera);}})();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').crop((0,130,412,730)),(n*412,0))
        W.save('/tmp/sh3.png')''')
open('/home/claude/t/sh4.py','w').write(s)
