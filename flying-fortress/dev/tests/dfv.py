import re
s=open('sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        await ev("escOn=true;escPlan=null;afs.forEach(a=>{a.n=0;});spawnEscorts(4,true);0");await adv(2)
        await ev("const _sf=0;0")
        await ev("(()=>{const o=escorts;for(let k=0;k<3;k++){const f=__sf('head',k%2?1:-1);const F=fighters[fighters.length-1];F.cap=true;F.duel=o[k];F.mode='dog';F.dt=0;F.m.position.multiplyScalar(.3);}})()")
        n=0
        for t in (4,3,3,3,3):
            await adv(t);await ev("(()=>{const f=fighters.find(x=>x.duel&&x.state==='fly')||fighters[0]||escorts[0];const e=f.duel||escorts[0]||f;const a=f.m.position,b=e.m.position,m=a.clone().add(b).multiplyScalar(.5),d=a.distanceTo(b);camera.fov=50;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.set(m.x+d*.5+45,m.y+30+d*.15,m.z+d*.9+45);camera.lookAt(m);scene.updateMatrixWorld(true);renderer.render(scene,camera);})()");await g.screenshot(path=f'/tmp/p2_df{fac}_{n}.png');n+=1
        '''+s[j:]
s=s.replace("spawnFighter=()=>{};0","window.__sf=spawnFighter;spawnFighter=()=>{};0")
open('dfv2.py','w').write(s)
