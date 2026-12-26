import json,sys;sys.path.insert(0,'/tmp');from cv import *
TB=open('/tmp/tembus.js').read();b=SET[:]
C1=cam([-.55,.30,1.45],[.02,-.65,.1],78);C2=cam([.0,-.30,-1.15],[0,-.62,.3],88);C3=cam([.62,-.05,.45],[-.05,-.70,.0],80)
b.append(['s',TB+";"+PIL+"""window.TK=[1,2,3];window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;KB.sg=99;TH.near=0;};
window.go=n=>{for(let i=0;i<n;i++){LW();mt+=0;for(const A of ACT){A.sst=state+rutBrace()+false;A.bb=rutBomb();A.gun=false;}const R=krAct(1);DK.T[1]=null;if(!R.cur||R.cur[0]!=='gon')rutTask(krGt(1),R);krStep(1/30);aimGuns(P.m,CREW,1/30);dkStep(1/30);saStep(1/30);pjStep(1/30);}};
window.INF=()=>{const O=krAct(1),k=BB.gj?BB.gj.k:0,A=k?krAct(k):null,f=v=>v.map(x=>x.toFixed(2)).join();return 'on'+GJ.on+' ph'+GJ.ph+' t'+GJ.t.toFixed(1)+' cu'+PJ.cu.toFixed(2)+' k'+k+(BB.gj?(bbAt(BB.gj)?'@':'-')+' s'+A.s.toFixed(2)+'/'+A.to.toFixed(2)+' H'+f(BB.gj.H)+' far'+f(A.far||[]):'')+' Ofar'+f(GJ.fr||[])+' tR'+f(GJ.tR.toArray())+' tL'+f(GJ.tL.toArray())+' sh'+[3,5].map(i=>{const v=new THREE.Vector3();O.B[i].getWorldPosition(v);O.W.worldToLocal(v);return f(v.toArray())}).join('/')+' O.w'+O.w.toFixed(2)+' jam'+STN[1].jam+' tool'+(GJ.tl?GJ.tl.visible:0)+' kn'+GJ.kn+' Oeye'+f(O.eye.toArray())+TMB();};return 's'"""])
b.append(['0',"for(let i=0;i<12&&PJ.cu<1;i++)go(30);const r=gjStart();window.__n=1;return r+INF()"])
def st(nm,c,js,n):b.append([nm,c+js+f"go({n});window.__n=1;return INF()"])
st('a',C1,"",60)
N=int(sys.argv[1]) if len(sys.argv)>1 else 14
for i in range(N):st(f"g{i}",[C1,C2,C2,C3][i%4],"",[25,25,25,25,25,12,12,12,20,40,40,40,40,20,10,10,10,12,12,40,40,40,40,40][i])
if len(sys.argv)>2:
  b=b[:4];b[-1][1]=b[-1][1].replace('const r=gjStart()','window.bbFree=0;crw(2).hurt=0;const r=gjStart();GJ.wt=22;window.NOH=1')
  b[2][1]=b[2][1].replace('LW();mt+=0;',"LW();if(window.NOH){GJ.no=9;}")
  for i,n in enumerate([60,30,30,60,100,130,60,20,20,20,60]):st('p%d'%i,[C3,C1][i%2],'',n)
  b.append(['rest',"window.NOH=0;const o=[];gjStart();go(20);o.push('on'+GJ.on);const c0=cur;RUT.on=false;cur=1;go(3);o.push('ambil: on'+GJ.on+' jam'+STN[1].jam);cur=0;STN[1].jam=0;gjStart();go(150);const k=BB.gj&&BB.gj.k;crw(1).dead=true;pjStep(1/30);o.push('mati: on'+GJ.on+' gj'+!!BB.gj+' k'+k+' jam'+STN[1].jam);crw(1).dead=false;return o.join(' | ')"])
json.dump(b,open('/tmp/gj.json','w'))
