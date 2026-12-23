s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';0")
        from PIL import Image
        W=Image.new('RGB',(4*412,412))
        print(await ev(f"(()=>{{rutStart({1 if fac=='de' else 0});const T=RUT.a.T.find(t=>t[0]==='{'tail' if fac=='de' else 'aft'}');for(let i=0;i<260;i++){{if(RUT.cur!==T)rutTask(T,RUT);RUT.lk=1;RUT.lt=.3;for(const A of ACT){{A.cb=1;A.cq=3;}}update(1/30);}}const b={{sampleRate:22050,getChannelData:()=>Float32Array.from({{length:44100}},(_,i)=>.15*Math.sin(i*.1))}};const ac=AC;AC={{currentTime:10.5}};FCT.length=0;const nm=CREW[2].name;fcTalk(nm,10,12,b,[[0,1]],1);const j=fcJaw(2),j2=fcJaw(3);AC=ac;FCT.length=0;return 'rahang '+j.toFixed(2)+' lain '+j2;}})()"))
        for i,o in enumerate([(.05,.3,-.05),(.3,.05,0),(-.3,.05,0),(0,-.3,.1)]):
            await ev(f"(()=>{{const A=krAct(RUT.k),c=A.tR.clone().add(A.tL).multiplyScalar(.5),e=c.clone().add(new THREE.Vector3({o[0]},{o[1]},{o[2]}));camera.position.copy(A.W.localToWorld(e));camera.fov=50;camera.near=.02;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.lookAt(A.W.localToWorld(c));scene.updateMatrixWorld(true);renderer.render(scene,camera);}})();0")
            await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').crop((0,224,412,636)),(i*412,0))
        W.save(f'/tmp/ru_{fac}.png')''')
open('/home/claude/t/ru2.py','w').write(s)
