s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        await adv(2);await g.set_viewport_size({'width':412,'height':860});await ev("resize();flakRate=0;0");n=0
        pass
        await ev("window._sf();0");await adv(.2);print('pejuang',await ev("fighters.length+' '+(fighters[0]&&fighters[0].state)"))
        for r in (0,1,2):
            pos=("-120,60,-380" if dy else "0,0,0") if 0 else "150,170,-420" if (fac=='us' and r!=0) or (fac=='de' and r==2) else ("80,-160,420" if fac=='de' and r==1 else "120,180,420")
            hold=f"(()=>{{const f=fighters[0];f.hp=99;f.comp&&0;P.hull=100;for(let i=0;i<%d;i++){{f.state='fly';f.m.position.set({pos});f.vel.set(0,0,0);update(1/30);}}f.m.position.set({pos});}})();0"
            await ev(f"RUT.on&&rutEnd();rutStart({r});if(!RUT.on){{fighters[0].m.position.set(0,0,-4000);rutStart({r});}}0")
            for dy in (0,1):
                hold=hold if dy==0 else hold.replace(pos,"-170,60,-330" if fac=="us" and r else ("-150,70,380" if r!=2 else "-150,60,-330") if not(fac=="de" and r==1) else "-140,-120,360");await ev(hold%(260 if dy==0 else 6));await ev(hold%2);await ev("renderMain();0")
                await g.screenshot(path=f'/tmp/gv_{fac}_{n}.png');n+=1
            await ev("userPitch=-.75;RUT.up=userPitch;RUT.ut=3;0");await ev(hold%2);await ev("renderMain();0");await g.screenshot(path=f'/tmp/gd_{fac}_{r}.png')
            print(r,await ev("JSON.stringify([RUT.on,RUT.gun,RUT.cur&&RUT.cur[0],camera.position.toArray().map(v=>+v.toFixed(2)),krAct(RUTA[%d].k).w,krAct(RUTA[%d].k).far,krAct(RUTA[%d].k).tR.toArray().map(v=>+v.toFixed(2)),krAct(RUTA[%d].k).p.toArray().map(v=>+v.toFixed(2)),(P.m.userData.gunPiv[RUT.k]||{userData:{}}).userData.gz])"%(r,r,r,r)))
        print(await ev("""(()=>{const o=[],V=()=>new THREE.Vector3();RUT.on&&rutEnd();const S=CGHD.filter(h=>!KRI.has(h.n)).map(h=>{const a=h.G.localToWorld(V().set(0,h.p==='sit'?.55:h.p==='kneel'?.5:.8,h.p==='sit'?-.1:0));P.m.worldToLocal(a);a.z*=BZ;const b=h.m.getWorldPosition(V());P.m.worldToLocal(b);b.z*=BZ;return [h.n,a,b];});
          for(const A of ACT){for(const st in A.a.s){const Q=A.a.T.filter(t=>t[0]===st)[0]||KRR[A.k];const T=Q[0]===st?Q:[st,'',[[[0,0,-99],99]],''];rutTask(T,A);A.s=A.to;A.v=0;A.w=0;A.st=null;for(let q=0;q<T[2].length;q++){A.lk=q;for(let i=0;i<70;i++){A.lk=q;A.lt=.3;krStat(A,.04);rutThink(A,.04);if(A.cur!==T)rutTask(T,A);A.lk=q;krPose(A,.04);}
            for(const [n,a,b] of S)for(const bi of[0,1,2,4,6]){const w=A.B[bi].getWorldPosition(V());A.W.worldToLocal(w);for(const c of[a,b]){const d=w.distanceTo(c);if(d<.36)o.push(A.k+st+q+' b'+bi+'-'+n+':'+d.toFixed(2));}}}}}return o.join(' ');})()"""))
        '''+s[j:]
open('/home/claude/t/gv2.py','w').write(s)
