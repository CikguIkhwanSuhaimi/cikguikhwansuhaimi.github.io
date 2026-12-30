import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
R="$('fade').style.opacity=0;renderer.render=_rr;"
O="""const v=BTL.map(i=>$(i)).filter(e=>e&&e.offsetHeight).map(e=>[e.id,e.getBoundingClientRect()]);const z=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){const a=v[i][1],b=v[j][1];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)z.push(v[i][0]+'x'+v[j][0]);}return v.map(q=>q[0]+':'+(q[1].top|0)+'-'+(q[1].bottom|0)).join(' ')+' TINDIH '+JSON.stringify(z)"""
C=[["s",S],["tugas",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===EGK));STPX(4,CLRX);RWT.cp=.8;NV.due=1;NV.off=8/KMU;for(let i=0;i<30&&!($('utbtn').offsetHeight&&$('jobc').offsetHeight);i++)STPX(.5,CLRX);STPX(.5,CLRX);"+R+O],
["ball","renderer.render=()=>{};rutStart(RUTA.findIndex(a=>a.k===1));STPX(9,CLRX);hfTake();STPX(3,CLRX);"+R+"return [BXL.e,camera.position.y]"],
["ball up","renderer.render=()=>{};HPF.p=.3;for(let i=0;i<30;i++){HPF.p=.3;STPX(.1,CLRX);}"+R+"return [HPF.p,HPF.y]"],
["ball aft up","renderer.render=()=>{};for(let i=0;i<60;i++){HPF.p=.3;HPF.y=Math.PI;STPX(.1,CLRX);}"+R+"return [HPF.p,HPF.y]"],
["gunner","renderer.render=()=>{};krBack&&0;rutEnd(undefined,false,true);setTurret(1,false);for(let i=0;i<30;i++){userPitch=1.2;STPX(.1,CLRX);}"+R+"return camera.position.y"],
["eddie","renderer.render=()=>{};rutStart(RUTA.findIndex(a=>a.k===3));STPX(5,CLRX);for(let i=0;i<20;i++){userYaw=-1.4;userPitch=-.7;STPX(.05,CLRX);}"+R+"return 1"],
["ext","renderer.render=()=>{};rutEnd(undefined,false,true);STPX(2,CLRX);window.__cam=()=>{camera.position.set(6,-4,3);camera.lookAt(0,-1.6,0);camera.updateMatrixWorld();};"+R+"return BXL.e"]]
C.append(["wing","window.__cam=()=>{const w=wingmen[0].m.position;camera.position.set(w.x+7,w.y-4,w.z+4);camera.lookAt(w.x,w.y-1.5,w.z);camera.updateMatrixWorld();};return wingmen[0].bx"])
C.append(["keluar","window.__cam=0;renderer.render=()=>{};rutStart(RUTA.findIndex(a=>a.k===1));STPX(3,CLRX);const m=[];RUT.to=krS?RUT.a&&RUT.to:RUT.to;{const L=rutCv(RUT.a);RUT.to=L.d[4];}for(let i=0;i<40;i++){STPX(.5,CLRX);{const L=rutCv(RUT.a);RUT.to=L.d[4];}m.push(BXL.e.toFixed(2)+'/'+RUT.s.toFixed(1)+'/'+BO.dr.toFixed(1));}"+R+"return m.join(' ')"])
json.dump(C,open('/tmp/ov.json','w'))
