# semua keadaan HUD: hu2.py us|de w h -> /tmp/hu_<fac>_<w>.png + laporan pertindihan/limpahan
s=open('/home/claude/t/sqv.py').read().replace('spawnFighter=()=>{}','window._sf=spawnFighter;spawnFighter=()=>{}');i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        for _ in range(60):
            await g.wait_for_timeout(500)
            if await ev("!!INT.g&&(GLB.on||HE.on)"):break
        w,h=int(sys.argv[2]),int(sys.argv[3]);await adv(2);await g.set_viewport_size({'width':w,'height':h});await ev("resize();document.getElementById('tfade').style.display='none';flakRate=0;0")
        run=lambda k,x='':ev("(()=>{for(let i=0;i<%d;i++){%s;update(1/30);}updateHud();drawRadar();return 0})()"%(k,x))
        R="radio('Pilot: We are over the Crow Field sector now. They know we are here.');radio('Zeke: My feet went numb an hour ago. I am pretty sure they are still attached.');radio('Hank: Top, ready.');radio('Navigator: Passing Black Rock Field. Last time they came up fast here.')"
        li="RUTA.findIndex(a=>a.k===2)"
        ST=[('gunner',"setTurret(3,false)"),('senyap',"radioEl.innerHTML='';setTurret(0,false)"),('jam',"STN[cur].jam=3;heat=.8;show('GUN JAMMED! Press CLEAR JAM')"),('crew',"STN[cur].jam=0;heat=0;rutStart(%s)"%li),('takegun',"hfTake()"),('ads',"hfAim()"),('pilot',"rutStart(5)"),('cockpit',"$('tlview').click()"),('ext',"$('extbtn').click()"),('gunner2',"$('sgun').click()"),('peta',"$('mapbtn').click()"),('jeda',"$('mapbtn').click();setPause(true)"),('bomb',"setPause(false);rstate='bomb';$('bombinfo').textContent='BOMB RUN 14s';show('BOMB RUN! Hold it straight and level!')"),('form',"rstate='form';$('bombinfo').textContent='';$('tkskip').textContent='SKIP ASSEMBLY';$('tkskip').style.display=''")]
        n=0
        for nm,x in ST:
            if nm=='jam' and fac=='de':x+=";STN[cur].ammo=20"
            await ev("(()=>{"+x+";return 0})()");await run(110 if nm in('takegun','crew','pilot') else 6)
            await ev("(()=>{radio._m&&radio._m.clear();"+("" if nm=='senyap' else R)+";updateHud();drawCompass();hudStep();hfUI();return 0})()")
            await ev("renderMain();0");await g.wait_for_timeout(420);await g.screenshot(path=f'/tmp/hu_{n}.png');n+=1
            print(nm,await g.evaluate("""()=>{const o=[],vis=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>.05&&r.width>2&&r.height>2;};
              const L=['wave','tname','cmp','hicons','hbtn','hctx','radar','dmg','gname','bombinfo','tl','radio','fire','heatw','hfaim','hftake','clr','rld','wipe','ruttask','turrets','rutbar'].map(i=>document.getElementById(i)).filter(e=>e&&vis(e)&&(e.id!=='callout'));
              const box=e=>{if(e.id==='hctx'||e.id==='wave'||e.id==='gname'||e.id==='ruttask'||e.id==='radio'||e.id==='tl'||e.id==='bombinfo'){const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect();}return e.getBoundingClientRect();};
              const B=L.map(e=>[e.id,box(e)]).filter(b=>b[1].width>1);for(const [i,r] of B)if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)o.push('LUAR '+i);
              for(let a=0;a<B.length;a++)for(let b=a+1;b<B.length;b++){const p=B[a][1],q=B[b][1];const x=Math.min(p.right,q.right)-Math.max(p.left,q.left),y=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(x>1&&y>1)o.push(B[a][0]+'/'+B[b][0]+' '+x.toFixed(0)+'x'+y.toFixed(0));}
              document.querySelectorAll('#hud button').forEach(e=>{if(vis(e)&&e.scrollWidth>e.clientWidth+1)o.push('LIMPAH '+(e.id||e.textContent));});return o.join(' | ')||'ok';}"""))
        from PIL import Image
        c=7;W=Image.new('RGB',(c*270,-(-n//c)*int(270*h/w)))
        for k in range(n):W.paste(Image.open(f'/tmp/hu_{k}.png').convert('RGB').resize((270,int(270*h/w))),(k%c*270,k//c*int(270*h/w)))
        W.save(f'/tmp/hu_{fac}_{w}.png')
        '''+s[j:]
open('/home/claude/t/hu2.py','w').write(s)
