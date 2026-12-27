import json
exec(open('/tmp/pil.py').read().split('c=[["x"')[0])
NF="{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++){fighters.slice().forEach(f=>f.kind!=='escort'&&removeFighter(f));update(1/30);}renderer.render=r;}"
ex=lambda x,y,z,tx,ty,tz,f=50:"window.__cam=()=>{const q=P.m;camera.position.copy(q.localToWorld(new THREE.Vector3(%s,%s,%s)));camera.up.set(0,1,0);camera.lookAt(q.localToWorld(new THREE.Vector3(%s,%s,%s)));camera.fov=%s;camera.updateProjectionMatrix();};"%(x,y,z,tx,ty,tz,f)
log="(stats.tl||[]).slice(-5).map(t=>t.join(' ')).join(' ; ')"
K="const K=DE?2:2;"
c=[["x",st+"window.__R=[];return EGI+''"],
["meletup luar",K+"extOff();ext=true;const h=[P.hull,P.wl,P.wr,holeS.length,RIP.length];ebBlow(K,'oil');window.__n=5;"+ex(14,5,-17,3.5,0,-6)+"return JSON.stringify([h,P.hull,P.wl,P.wr,holeS.length,RIP.length,P.e,P.fire,CREW.map(c=>c.hurt)])"],
["meletup +.5s","window.__n=12;return ebGone(P,2)+' '+DEBR.length"],
["meletup +1.5s","window.__n=30;"],
["dekat enjin","window.__n=40;"+ex(9,2.5,-13,2.8 if False else 3.2,-.2,-6.5,40)+"return "+log],
["lari mula","window.__cam=null;ext=false;extOff();P.fire.fill(false);P.spread.fill(false);const i=DE?0:1;P.e[i]=0;if(DE)P.e[1]=0;JU.ol[i]=.02;JU.wm[i]=1;JU.ft[i]=0;rutStart(RUTA.findIndex(a=>a.k===EGK));"+NF%240+"window.__n=1;return JSON.stringify([EB.rp,EB.ht,JU.is,EB.slow])"],
["panel","window.__n=1;EB.slow=0;JU.wm[DE?0:1]=1;JU.ol[DE?0:1]=.02;JU.ft[DE?0:1]=1;EB.ht[DE?0:1]=.5;EB.rp[DE?0:1]=1;juOpen();JU.sel=DE?0:1;"+NF%30+"juUi();return JU.on"],
["perlahan","window.__n=1;$('egp').click();"+NF%90+"return EB.slow+' '+P.v.toFixed(0)+' '+$('egi').textContent"],
["henti","window.__n=1;let n=0;while(ebRun(DE?0:1)&&n<40&&EB.ht[DE?0:1]<1){n++;$('egs').click();"+NF%50+"}return n+' cuba, wm '+JU.wm+' ht '+EB.ht.map(v=>v.toFixed(2))+' slow '+EB.slow+' | '+"+log],
["AI 20x","window.__n=1;juOff();const R=[];for(let q=0;q<20;q++){const i=DE?0:1;P.e.fill(100);ebReset(1);JU.ft.fill(0);JU.wm.fill(0);P.e[i]=0;if(DE)P.e[1]=0;JU.ol[i]=.02;JU.wm[i]=1;P.hull=P.wl=P.wr=P.tail=100;let n=0;"+"const r=renderer.render;renderer.render=()=>{};while(ebRun(i)&&n++<6000){fighters.slice().forEach(f=>f.kind!=='escort'&&removeFighter(f));update(1/30);}renderer.render=r;"+"R.push((ebGone(P,i)?'cabut':'henti')+Math.round(n/30));if(state!=='play')break;}return R.join(' ')+' '+state"],
["pulih","window.__n=3;P.e.fill(100);window.__n=5;return ebGone(P,0)+' '+ebGone(P,1)+' '+P.m.userData.props.map(p=>p.visible)"]]
json.dump(c,open('/tmp/eb1.json','w'))
