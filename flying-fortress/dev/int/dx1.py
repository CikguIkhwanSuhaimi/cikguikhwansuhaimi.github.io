s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(1);await g.set_viewport_size({'width':900,'height':580});await ev("resize();document.querySelectorAll('body>*').forEach(e=>{if(e.id!=='view')e.style.visibility='hidden';});0")
        async def look(n,o,a,b):
            await ev(f"(()=>{{const o={o};o.updateMatrixWorld(true);const c=new V3(...{list(a)}),q=new V3(...{list(b)});c.z/=BZ;q.z/=BZ;o.localToWorld(c);o.localToWorld(q);camera.near=.06;camera.fov=55;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.position.copy(c);camera.lookAt(q);camera.updateMatrixWorld(true);INT.m[1].visible=!bombDropped;intStep();renderer.render(scene,camera);}})()");await g.screenshot(path=f'/tmp/dx_{fac}_{n}.png')
        print('calls EXT tanpa/dengan',await ev("(()=>{ext=true;const r=[];for(const v of [false,true]){B17S.forEach(m=>{if(m.userData.intM)m.userData.intM.visible=v;});update(.016);B17S.forEach(m=>{if(!v&&m.userData.intM)m.userData.intM.visible=false;});renderer.render(scene,camera);r.push([renderer.info.render.calls,renderer.info.render.triangles]);}return r;})()"))
        print('masa intStep ms',await ev("(()=>{const t=performance.now();for(let i=0;i<500;i++)intStep();return (performance.now()-t)/500;})()"))
        await ev("phOpen();0")
        W0=await ev("fleet.findIndex(f=>!f.isPlayer&&f.state==='form')")
        await ev(f"weather='night';applyWeather('night');0");await look(0,'P.m',(0,.3,5.1) if fac=='us' else (0,.22,1.9),(0,0,0))
        await ev("weather='clear';applyWeather('clear');bombDropped=true;0");await look(1,'P.m',(0,.42,-2.15) if fac=='us' else (0,.2,-3.62),(0,-.2,-5.5))
        await ev(f"window._w=fleet[{W0}].m;glbSplit(_w,'tail');debrClear();spawnDebris.toString();0");await look(2,'_w',(4,2.2,12),(0,0,4));await look(3,'_w',(.3,.4,9.5),(0,0,0))
        await ev("glbUnsplit(_w);glbSplit(_w,'wl');debrClear();0");await look(4,'_w',(-14,3,-6),(-3,0,-3))
        print('pecah ms',await ev("(()=>{const o=[];const g=B17S[1].children[0].geometry;for(const k of ['tail:5.3','wr:5.1']){const t=performance.now();glbPieces(GLB.on?GLB.hull.g:HE.hull.g,k);o.push(performance.now()-t);}const t=performance.now();glbPieces(INT.g,'tail:5.3');o.push(performance.now()-t);return o;})()"))
        print('mesh',await ev("B17S.filter(m=>m.userData.intM).length"))
        '''+s[j:]
open('/home/claude/t/dx2.py','w').write(s)
