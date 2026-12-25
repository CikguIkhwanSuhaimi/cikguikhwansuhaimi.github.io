import sys,json;sys.path.insert(0,'/tmp');from cv import *
b=SET[:];TB=open('/tmp/tembus.js').read()
b.append(['s',TB+';'+PIL.replace('===8','===2')+"window.TK=[1];window.LW=()=>{rstate='out';AL=2200;climbV=0;fighters.length=0;rs=sT+(routeL-sT)*.8;};DK.ok||dkInit();window.J=krAct(1);window.LG=[];return 's '+J.s.toFixed(2)+' '+J.a.p.length"])
C="window.__cam=()=>{for(const A of ACT)A.G.visible=true;%s};"
for i in range(9):
    b.append([f'j{i}',"let mx=0,o='';for(let i=0;i<%d;i++){LW();if(%d===0&&i===0){const q=saPick(1,'gula');DK.T[1]=q;rutTask(q.T,J);}adv(1);if(i%%8===7){const t=TMB();o+=' '+J.p.y.toFixed(2)+'/'+J.p.z.toFixed(2)+(t.replace(/\\n/g,' ').slice(0,120));}}"%(16 if i<8 else 60,i)+cam([-.48,.55,1.55],[0,-.25,.3],85)+"window.__n=1;return (J.cur&&J.cur[1])+' '+J.s.toFixed(2)+o"])
for i in range(8):b.append([f'b{i}',"if(%d===0)DK.T[1]=null;for(let i=0;i<%d;i++){LW();rs=sT+10;AL=5500;adv(1);}"%(i,14 if i else 40)+cam([-.48,.55,1.55],[0,-.25,.3],85)+"window.__n=1;return J.s.toFixed(2)"])


b=[q for q in b if q[0][0] not in 'bj']
b.append(['a',"for(let i=0;i<120;i++){LW();if(i===0){const q=saPick(1,'gula');DK.T[1]=q;rutTask(q.T,J);}adv(1);}return J.s"])
for i in range(12):b.append([f'b{i}',"if(%d===0){for(let i=0;i<45;i++){LW();rs=sT+10;AL=5500;adv(1);}}for(let i=0;i<5;i++){LW();rs=sT+10;AL=5500;adv(1);}"%i+cam([-.35,.65,1.35],[0,-.35,.3],70)+"window.__n=1;const f=v=>[v.x,v.y,v.z].map(q=>q.toFixed(2)).join(',');return J.s.toFixed(2)+' p '+f(J.p)+' eye '+f(J.eye)+' by '+J.by.toFixed(2)+' yaw '+J.yaw.toFixed(2)+' f '+J.f.toFixed(2)"])
json.dump(b,open('/tmp/jk.json','w'))
