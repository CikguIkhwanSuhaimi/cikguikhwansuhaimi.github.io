# dekat tangan menulis dari 5 arah: wr1.py -> /tmp/wr.png
import subprocess
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';0")
        from PIL import Image
        J=[(0,0,2),(7,0,0)] if fac=='us' else [(0,0,2)]
        W=Image.new('RGB',(5*330,330*len(J)))
        for r,(c,t,lk) in enumerate(J):
            await ev(f"rutStart({c});(()=>{{const T=RUT.a.T[{t}];for(let i=0;i<230;i++){{if(RUT.cur!==T)rutTask(T,RUT);RUT.lk={lk};RUT.lt=.3;update(1/30);}}}})();0")
            for i in range(5):
                await ev("""(()=>{renderMain();const R=krAct(RUT.k),T=(R.k===6?R.nt:PEN.tip).clone();const e=camera.position.clone();const b=R.pb,s=R.ps;const O=[null,[b.x*.05-s.x*.2,.10,b.z*.05-s.z*.2],[-b.x*.2,.12,-b.z*.2],[s.x*.2,.12,s.z*.2],[b.x*.03,.25,b.z*.03]][%d];T.addScaledVector(b,.03);T.y+=.02;const t=R.W.localToWorld(T.clone());if(O){camera.position.copy(R.W.localToWorld(T.clone().add(new THREE.Vector3(...O))));}else camera.position.lerp(t,.35);camera.fov=O?50:38;camera.near=.01;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.lookAt(t);scene.updateMatrixWorld(true);renderer.render(scene,camera);})()"""%i)
                await g.screenshot(path='/tmp/x.png');W.paste(Image.open('/tmp/x.png').convert('RGB').crop((41,240,371,570)),(i*330,r*330))
        W.save(f'/tmp/wr_{fac}.png')''')
open('/home/claude/t/wr2.py','w').write(s)
