# muka hidup dari dekat: jana fv2.py (us|de) -> /tmp/fv_<fac>.png : rehat, kelip, lirik, cakap (tanpa topeng) + dengan topeng
s=open('/home/claude/t/q2.py').read();a="        print(await ev(open('/tmp/q.js').read()))"
assert a in s
s=s.replace(a,'''        await ev("resize();document.getElementById('tfade').style.display='none';rutStart(0);for(let i=0;i<40;i++)update(1/30);0")
        from PIL import Image
        K=[2,3,5,8,9] if fac=='us' else [0,1,2,3,5,8]
        W=Image.new('RGB',(5*250,250*len(K)))
        for r,k in enumerate(K):
            for c,(y,p,b,j,mk) in enumerate([(0,0,.33,0,0),(0,0,1,0,0),(.45,-.1,.33,.5,0),(-.3,.1,.33,1,0),(0,0,.33,0,1)]):
                e=await ev(f"""(()=>{{RUT.on=false;const h=CGHD.find(q=>q.n==={k}&&q.fm&&q.G.visible);const A=krAct({k});const o=A&&A.fh?A:h;if(!o)return 'tiada';const m=o===h?h.m:A.fh;if(o===A){{A.G.visible=true;A.m2.visible=false;A.fh.visible=true;}}o.fU.uE.value.set({y},{p},{b},{j});fcSet(o.fm,{mk});o.fU.uMk.value={mk};o.fm.visible={'true' if mk else 'false'};scene.updateMatrixWorld(true);const c=new THREE.Vector3(0,.085,-.08).applyMatrix4(m.matrixWorld),e=new THREE.Vector3(.13,.10,-.60).applyMatrix4(m.matrixWorld);camera.position.copy(e);camera.fov=32;camera.near=.01;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.lookAt(c);scene.updateMatrixWorld(true);renderer.render(scene,camera);return o.fU.uEC.value.x+' '+FC.g[{k}].h.userData.eyes;}})()""")
                await g.screenshot(path='/tmp/x.png');im=Image.open('/tmp/x.png').convert('RGB');w=im.width;W.paste(im.crop((0,im.height//2-w//2,w,im.height//2+w//2)).resize((250,250)),(c*250,r*250))
            print(k,e)
        W.save(f'/tmp/fv_{fac}.png')''')
open('/home/claude/t/fv2.py','w').write(s)
