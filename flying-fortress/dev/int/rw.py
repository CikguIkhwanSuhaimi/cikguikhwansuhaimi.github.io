import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
G="renderer.render=()=>{};"
R="$('fade').style.opacity=0;renderer.render=_rr;"
C=[["s",S],
["prp",B+"STPX(6,CLRX);RWT.cp=.7;RWT.pd=99;rutStart(RUTA.findIndex(a=>a.k===EGK));STPX(4,CLRX);utOpen();STPX(2,CLRX);utDn('prp');STPX(1.15,CLRX);"+R+"return UT.id+' L'+RWT.L.toFixed(2)"],
["ice",G+"utUp();const a=RWT.pi;utOff();RWT.cp=0;if(DE)return 'tiada, pi '+a;RWT.ii=2;RWT.ic[2]=.6;STPX(.5,CLRX);utOpen();STPX(2,CLRX);utDn('w2');"+R+"return UT.id+' pi '+a"],
["pin",G+"utUp();utOff();RWT.ii=-1;if(DE)return 'x';RWT.pd=1;rs=sT*.35;rutStart(RUTA.findIndex(a=>a.k===RGK));STPX(5,CLRX);RG.j=null;const f=utFind();utOpen();STPX(9,CLRX);utDn('t0');utUp();utDn('t3');utUp();"+R+"return f+' '+RWT.pins+' at '+rwAt()+' '+RUT.s.toFixed(2)+'/'+RUT.to"],
["blt",G+"utOff();rutStart(RUTA.findIndex(a=>a.k===2));STPX(4,CLRX);RWT.gf[2]=.9;STPX(.3,CLRX);const f=utFind();utOpen();STPX(3,CLRX);utDn('blt');STPX(1,CLRX);"+R+"return f+' '+UT.id+' '+RWT.L.toFixed(2)+' cur '+(RUT.cur&&RUT.cur[1])"],
["amaran",G+"utUp();utOff();rs=rcum[1];tlCi=1;TC.nx=TC.q+1;fighters.length;for(let q=0;q<30&&!SRB.a;q++)STPX(1);RG.j=null;if(SRB.a)rgEffect('warn',.9);setTurret(cur,false);if(RUT.on)rutEnd();STPX(6);"+R+"return JSON.stringify([!!SRB.a,SRB.c,srbMin()|0,CREW.map((c,k)=>WS.k[k]&&WS.k[k].on?1:0).join(''),$('srbk').textContent])"]]
json.dump(C,open('/tmp/rw.json','w'))
