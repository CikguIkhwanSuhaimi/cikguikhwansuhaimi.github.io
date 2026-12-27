import json
exec(open('/tmp/gfx.py').read().split('c=[[')[0])
W=lambda w:"mis.dl=null;weather='%s';applyWeather('%s');"%(w,w)
c=[["x","const st=document.createElement('style');st.textContent='#hud,#fade,#tfade,#btns{opacity:0!important}';document.head.appendChild(st);startEndless();if(state==='takeoff')beginForm(true);"+L(200)+W('clear')+"$('tfade').style.display='none';extOff();"]]
# jejak hentakan: tembak 1 s lalu lepas
c.append(["jejak","window.__n=1;const out=[];const r=renderer.render;renderer.render=()=>{};for(const k of(DE?[0,1,2,3,5]:[0,1,2,3,4,5,6,7])){setTurret(k,false);for(let i=0;i<30;i++)update(1/60);let mp=0,sp=0,n=0,mr=0,mn=9,after=0;const T=1/60;let ac=0;for(let i=0;i<60;i++){ac+=T*(DE?17:13);while(ac>=1){ac--;gnFire(k);}gnStep(0);update(T);const s=gnS(k);mp=Math.max(mp,Math.abs(s.p||0));sp+=s.p||0;n++;mr=Math.max(mr,s.r);mn=Math.min(mn,s.r);}let q=0;for(let i=0;i<60;i++){update(T);if(Math.abs(gnS(k).p)>.0004||Math.abs(gnS(k).r)>.02)q=i;}out.push(k+': puncak '+(mp*1000).toFixed(1)+' purata '+(sp/n*1000).toFixed(1)+' mrad, undur '+mr.toFixed(2)+'/'+mn.toFixed(2)+', tenang '+(q*T).toFixed(2)+'s');}renderer.render=r;return out.join(' | ')"])
F="const r=renderer.render;renderer.render=()=>{};for(let i=0;i<6;i++){gnFire(REAL.on?cur:RUT.k);update(1/60);}renderer.render=r;window.__n='0';return [cur,REAL.on,RUT.on,DLT.mz&&DLT.mz.i.toFixed(2),iWL.intensity.toFixed(2),iWL.position.toArray().map(v=>v.toFixed(1))].join()"
for w in('clear','night'):
    c.append([w+' aim waist',W(w)+"window.__cam=null;if(RUT.on)rutEnd();setTurret(DE?2:2,false);"+L(20)+F])
    c.append([w+' kru',W(w)+"rutStart(RUTA.findIndex(a=>a.k===3));"+L(200)+"gnFire(3);"+F.replace('REAL.on?cur:RUT.k','3')])
    c.append([w+' flak luar',W(w)+"rutEnd();ext=false;extI=0;$('extbtn').click();"+L(10)+"flakBurst(14,6,-14,true);explode(new THREE.Vector3(-20,4,10),1,true);const r=renderer.render;renderer.render=()=>{};update(1/60);renderer.render=r;window.__cam=()=>{for(let i=0;i<20;i++)gxPre();camera.position.set(6,9,26);camera.lookAt(0,0,-4);camera.fov=60;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);};window.__n='0';return [iWL.intensity.toFixed(2),iWL.distance.toFixed(0)].join()"])
c.append(["malam api enjin","P.fire[DE?0:1]=true;"+L(3)+"window.__n='0';return iWL.intensity.toFixed(2)"])
c.append(["malam kabin flak","P.fire=[false,false,false,false];window.__cam=null;extOff();rutStart(RUTA.findIndex(a=>a.k===(DE?0:7)));"+L(200)+"flakBurst(9,4,DE?-2:0,true);const r=renderer.render;renderer.render=()=>{};update(1/60);renderer.render=r;window.__n='0';return DLT.u.uFp.value.toArray().map(v=>v.toFixed(2)).join()"])
json.dump(c,open('/tmp/kl1.json','w'))
