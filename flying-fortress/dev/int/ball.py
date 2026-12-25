import json,sys;sys.path.insert(0,'/tmp');from cv import *
TB=open('/tmp/tembus.js').read();b=SET[:]
C1=cam([0.0,0.62,1.75],[0.1,-0.7,-.15],85);C2=cam([-.45,.30,.65],[.3,-.55,-.1],88);C3=cam([0,.45,.9],[0,-.6,-.7],85)
b.append(['s',TB+";"+PIL+"""window.TK=[1,2,3,7];window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;AL=5500;KB.sg=99;TH.near=0;};
window.go=n=>{for(let i=0;i<n;i++){LW();const R=krAct(1);for(const A of ACT){A.sst=state+rutBrace()+false;A.bb=rutBomb();A.gun=false;}krStep(1/30);aimGuns(P.m,CREW,1/30);dkStep(1/30);saStep(1/30);bolStep(1/30);pjStep(1/30);}};
window.J1=(st)=>{const R=krAct(1);DK.T[1]=null;rutTask([st,'uji',[[[0,-.4,2],999]],''],R);};
window.INF=()=>{const R=krAct(1);return 's'+R.s.toFixed(2)+' dr'+BO.dr.toFixed(2)+' al'+BO.al+' hp'+(BB.hp?BB.hp.k+(bbAt(BB.hp)?'@':'-'):0)+' cr'+(BB.cr?BB.cr.k+(bbAt(BB.cr)?'@':'-'):0)+' jam'+BB.jam+' jw'+BB.jw.toFixed(2)+' kt'+BB.kt.toFixed(2)+' pt'+(P.m.userData.gunPiv[1].userData.pt||0).toFixed(2)+' far'+(BB.hp?(krAct(BB.hp.k).far||[]).map(v=>v.toFixed(2)):'')+' farD'+(krAct(7).far||[]).map(v=>v.toFixed(2))+' H '+(BB.hp?BB.hp.H.map(v=>v.toFixed(2))+' iL'+krAct(BB.hp.k).iL.toFixed(2)+' '+krAct(BB.hp.k).tL.toArray().map(v=>v.toFixed(2)):'')+' tb'+(()=>{if(!BB.hp)return'';const A=krAct(BB.hp.k),a=new THREE.Vector3(.21,.72,-.05),b=new THREE.Vector3(.525,-.73,-.05),l=new THREE.Line3(a,b),q=new THREE.Vector3(),w=new THREE.Vector3();return [0,1,2,3,5,6].map(i=>{A.B[i].getWorldPosition(q);A.W.worldToLocal(q);l.closestPointToPoint(q,true,w);return i+':'+q.toArray().map(v=>v.toFixed(2))}).join(' ')})()+TMB();};return 's'"""])
b.append(['0',"const R=krAct(1),L=rutCv(R.a);R.s=R.to=L.d[4];J1('rest');go(60);window.__n=1;return INF()"])
def st(nm,c,js,n):b.append([nm,c+js+f"go({n});window.__n=1;return INF()"])
st('in1',C1,"J1('gun');",60)
for i in range(5):st(f"in{i+2}",C1 if i<4 else C2,"",50)
for i in range(13):st(f"k{i}",C2,"",11)



json.dump(b,open('/tmp/ball.json','w'))
