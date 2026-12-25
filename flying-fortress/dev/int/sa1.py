import sys,json;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de';b=SET[:];TB=open('/tmp/tembus.js').read()
b.append(['s',TB+";window.PS=(k,g,t,low)=>{const S=()=>{rs=5;AL=low?2000:5500;climbV=0;};S();DK.ok||dkInit();if(k===1&&!DE){rstate='out';}const R=krAct(k);const q=saPick(k,g);R.gun=false;DK.T[k]=q;const om=saMay;rutTask(q.T,R);R.s=R.to;R.v=0;const st=KRST[k]&&KRST[k][q.T[0]];if(st){A0=R;R.st=st;R.w=1;}window.HK=[k,q];for(let i=0;i<Math.round(t*30);i++){S();if(R.cur!==q.T){DK.T[k]=q;const l=R.lt;rutTask(q.T,R);R.lt=q.lt;}adv(1);}return 0;};window.A0=null;".replace("A0=R;","")+"for(const A of ACT)0;window.__n=1;return ''"])
def v(k,g,t,p,l,low=1,f=80):b.append([f'{k}{g}{t}',(PIL if k!=8 else PIL.replace('===8','===7' if not de else '===0'))+f"window.TK=[{k}];PS({k},'{g}',{t},{low});"+cam(p,l,f)+f"window.__n=1;const R=krAct({k});return (R.cur&&R.cur[1])+' far '+(R.far||[]).map(v=>v.toFixed(2))+' w'+R.w.toFixed(1)+TMB()"])
if de:
  W0=([.42,1.2,-1.95],[0,.95,-2.7]);W5=([-.35,.65,-6.9],[.24,.35,-6.0]);W1=([-.12,.2,.9],[.1,-.3,2.1]);W8=([.25,.75,-6.75],[-.27,.55,-5.75])
  L=[(0,'gosok',4,W0,0),(0,'urut',4,W0,0),(0,'oksi',4,W0,0),(0,'roti',4.4,W0,1),(0,'foto',5,W0,1),(0,'lagu',6,([.45,.7,-2.2],[-.2,.25,-2.9]),1),(1,'gosok',4,W1,0),(1,'roti',4.4,W1,1),(1,'but',5,W1,1),(1,'riba',5,W1,1),(1,'oksi',4,W1,0),(5,'gosok',4,W5,0),(5,'urut',4,W5,0),(5,'roti',4.4,W5,1),(5,'foto',5,W5,1),(8,'urut',4,W8,0),(8,'tunjuk',3,W8,0)]
else:
  W1=([-.45,.35,1.5],[.5,-.35,1.0]);W4=([.24,.95,10.80],[0,.45,10.1]);W8=([.12,.80,-7.6],[-.42,.45,-7.0]);W9=([-.12,.80,-7.6],[.42,.45,-7.0]);W0=([.25,1.0,-7.75],[0,.5,-6.8]);W5=([.1,.2,-10.25],[0,-.1,-9.5]);W6=([-.4,.3,-9.4],[-.2,-.1,-8.75]);W7=([-.05,.62,-2.25],[-.42,-.05,-1.35])
  L=[(1,'gula',3,W1,1),(1,'but',5,W1,1),(1,'roti',4.4,W1,1),(1,'regang',3,W1,1),(4,'gosok',4,W4,0),(4,'urut',4,W4,0),(4,'roti',4.4,W4,1),(4,'foto',5,W4,1),(4,'kaca',4,([-.45,1.0,9.6],[.15,.8,10.7]),1),(8,'regang',3,W8,0),(8,'tunjuk',3,W8,0),(8,'urut',4,W8,0),(9,'gosok',4,W9,0),(9,'tunjuk',3,W9,0),(0,'gosok',4,W0,0),(0,'oksi',4,W0,0),(0,'roti',4.4,W0,1),(5,'foto',5,W5,1),(5,'gosok',4,W5,0),(5,'roti',4.4,W5,1),(6,'roti',4.4,W6,1),(6,'foto',5,W6,1),(6,'urut',4,W6,0),(7,'kopi',2.4,W7,1),(7,'kopi',5.4,W7,1),(7,'kopi',11,W7,1),(7,'foto',5,W7,1)]
if len(sys.argv)>2:
  K=[int(x) for x in sys.argv[2].split(',')];L=[q for q in L if q[0] in K]
for k in ([] if de else sorted({q[0] for q in L})):b.append([f'dasar{k}',PIL.replace('===8','===7' if k!=7 else '===3')+f"window.TK=[{k}];const R=krAct({k});R.q=[];rutTask(R.a.T[0],R);R.s=R.to;R.v=0;for(let i=0;i<120;i++){{rs=5;AL=5500;adv(1);}}window.__n=1;return R.cur[1]+' w'+R.w.toFixed(1)+TMB()"])
for k,g,t,(p,l),low in L:v(k,g,t,p,l,low)
json.dump(b,open('/tmp/sa1.json','w'))
