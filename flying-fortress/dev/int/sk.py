import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
G="renderer.render=()=>{};";R="$('fade').style.opacity=0;renderer.render=_rr;"
Q="fighters.slice().forEach(f=>f.state='gone');"
C=[["s",S],
["lnk",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===2));STPX(3,CLRX);RWT.gf.fill(0);RWT.lk[2]=.7;RWT.lb[2]=1;STPX(.5,CLRX);const f=utFind(),bt=$('utbtn').textContent;utOpen();STPX(7,CLRX);"+R+"return [f,bt,UT.id,RUT.lt.toFixed(1),RUT.cur[1],RWT.ls.join(''),b17t()].join('|')".replace(",b17t()","")],
["lnk siap",G+"RWT.ls.forEach((v,i)=>{if(v){UT.pd=1;utDn('r'+i);UT.pd=0;utUp();}});utDn('cl');utUp();STPX(1.9,CLRX);"+R+"return [UT.on,RWT.lb[2],RUT.lt.toFixed(1),RUT.cur[1],LOGX.slice(-3).join('/')].join('|')"],
["oxc",G+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===5));RWT.ov=3;RWT.ot=10;o2T=0;STPX(4,CLRX);const f=utFind();utOpen();for(let i=0;i<4;i++){utDn('c'+i);utUp();STPX(3,CLRX);}"+R+"return [f,UT.id,RWT.on.join('')].join('|')"],
["oxc2",G+"const i=RWT.on.indexOf(3);utDn('c'+i);utUp();for(let i=0;i<smNm().length;i++){utDn('c'+i);utUp();STPX(1.5,CLRX);}STPX(3,CLRX);"+R+"return [UT.on,HELP&&HELP.v+'<'+HELP.k,RWT.ov,LOGX.slice(-14).join(' / ')].join('|')"],
["lvl",G+"rs=sT*.5;STPX(3,CLRX);const f=utFind();utOpen();STPX(3,CLRX);"+R+"return [f,UT.id,RWT.lx,RWT.ly]"],
["lvl2",G+"for(let q=0;q<200&&UT.on;q++){const a=Math.abs(RWT.lx)>.08?(RWT.lx>0?'x-':'x+'):Math.abs(RWT.ly)>.08?(RWT.ly>0?'y-':'y+'):'';if(a){UT.pd=1;utDn({'x-':'kx','x+':'kx','y-':'ky','y+':'ky'}[a]);}else{UT.pd=0;utUp();};STPX(.1,CLRX);}return [UT.on,RWT.lv,LOGX.slice(-2).join('/')]"],
["minyak",G+"rs=rcum[1];rutStart(RUTA.findIndex(a=>a.k===EGK));JU.ub=.15;JU.tk=[.62,.5];fuel=JU.fc=.56;STPX(2,CLRX);const s=$('egbtn').className;juOpen();STPX(1);const h=$('egi').textContent;$('egr').click();STPX(8,CLRX);const m=JU.tk.map(v=>v.toFixed(3)).join();STPX(20,CLRX);const h2=$('egi').textContent;"+R+"return [s,h,m,JU.tk.map(v=>v.toFixed(3)).join(),h2,JU.xa].join('|')"]]
json.dump(C,open('/tmp/sk.json','w'))
C=[["s",S]]
for c,t in(('crew','CROOKED ROUND'),('crew','OXYGEN CHECK'),('crew','LEVEL THE SIGHT'),('eng','UNEVEN FUEL')):
  act={"CROOKED ROUND":"utOpen();STPX(6);RWT.ls.forEach((v,i)=>{if(v){UT.pd=1;utDn('r'+i);UT.pd=0;utUp();}});utDn('cl');utUp();",
  "OXYGEN CHECK":"utOpen();STPX(1);for(let r=0;r<2;r++)for(let i=0;i<smNm().length;i++){utDn('c'+i);utUp();STPX(3);}",
  "LEVEL THE SIGHT":"utOpen();STPX(1);for(let q=0;q<200&&UT.on;q++){const a=Math.abs(RWT.lx)>.08?(RWT.lx>0?'x-':'x+'):Math.abs(RWT.ly)>.08?(RWT.ly>0?'y-':'y+'):'';if(a){UT.pd=1;utDn({'x-':'kx','x+':'kx','y-':'ky','y+':'ky'}[a]);}else{UT.pd=0;utUp();};STPX(.1);}",
  "UNEVEN FUEL":"if(!JU.on)juOpen();STPX(1);$('egr').click();STPX(14);$('eg0').click();STPX(2);"}[t]
  C.append([t,G+"if(RUT.on)rutEnd(undefined,false,true);trnStart('%s');STPX(3);const T=TRN;const i=T.S.findIndex(q=>q.t==='%s');trnGo(i);STPX(1);if(T.c==='eng'&&!JU.on)juOpen();STPX(4);const b=$('utbtn').textContent;%sSTPX(3);%sreturn b+' '+(UT.id)+' -> '+T.S[T.i].t+' '+T.no+' '+JU.tk.map(v=>v.toFixed(2))"%(c,t,act,R)])
json.dump(C,open('/tmp/bk.json','w'))
