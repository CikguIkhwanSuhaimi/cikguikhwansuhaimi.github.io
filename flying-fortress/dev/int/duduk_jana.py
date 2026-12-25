import sys,json;sys.path.insert(0,'/tmp');from cv import *
fac=sys.argv[1];de=fac=='de';mode=sys.argv[2]
b=SET[:]
SETUP="window.PUT=(k,T,g,st)=>{dkMay=()=>true;DK.ok||dkInit();DK.T[k]=T;const R=hdBrain(k);R.gun=false;rutTask(T.T,R);R.s=R.to;R.v=0;const A=krAct(k);A.s=A.to=R.s;R.w=A.w=1;A.st=KRST[k][T.T[0]];R.last='';if(T.g==='kad')return;for(let i=0;i<40;i++){R.lt=A.lt=T.lt=Math.max(0,g-1.4)+0;KRST;rs=5;adv(1);}for(let i=0;i<42;i++){rs=5;adv(1);}};window.QCK=()=>[2,3].map(k=>{const A=krAct(k),v=new THREE.Vector3(),f=[11,12].map(j=>{A.B[j].getWorldPosition(v);A.W.worldToLocal(v);return v.toArray().map(q=>q.toFixed(2)).join();});return k+' '+(A.cur&&A.cur[1])+' lt'+A.lt.toFixed(1)+' w'+A.w.toFixed(1)+' far '+(A.far||[]).map(q=>q.toFixed(2))+' mata '+A.eye.toArray().map(q=>q.toFixed(2))+' kaki '+f.join(' ');}).join(' || ');"
b.append(['s',PIL+SETUP+"adv(5);return Object.keys(KRST[2]).join()+' '+JSON.stringify(RUTA.find(a=>a.k===3).s)"])
TB=open('/tmp/tembus.js').read()
def v(n,js,c):b.append([n,PIL+js+c+"window.__n=1;"+TB+";return "+("TMB()" if len(sys.argv)>3 else "QCK()")])
if mode=='a':
  if de:
    C=cam([.0,.25,2.6],[0,-.45,1.2],75);C1=cam([.30,.25,.5],[-.30,-.45,1.4],70);C2=cam([-.25,.05,.55],[.30,-.45,1.35],70);D=cam([0,.35,.35],[0,-.5,1.45],75)
    for g,t in [('rehat',3),('pening',6),('but',4),('goggle',4),('gula',4.9),('roti',4.3),('roti',9.5)]:
      v(g+str(t),f"PUT(2,dkRest(2,'{g}'),{t});PUT(3,dkRest(3,'{g}'),{t});",D)
    for t in (1.5,2.6,3.8,5.4,9.4,18.6):v('kopi'+str(t),f"PUT(3,dkRest(3,'kopi'),{t});",C1 if 0 else C2)
  else:
    C2=cam([.25,.30,2.55],[-.55,-.35,1.5],70);C3=cam([-.35,.30,3.0],[.55,-.35,3.8],70)
    for g,t in [('rehat',3),('pening',6),('but',4),('goggle',4),('gula',4.9),('roti',4.3),('roti',9.5)]:
      v(g+str(t),f"PUT(2,dkRest(2,'{g}'),{t});",C2 if g!='roti' else C2)
    for t in (1.5,2.6,3.8,5.4,9.4,18.6):v('kopi'+str(t),f"PUT(3,dkRest(3,'kopi'),{t});",C3)

else:
  if de:
    D=cam([0,.40,.25],[0,-.55,1.4],72);E=cam([-.05,.30,2.75],[0,-.45,1.5],72)
    kad=lambda t:"DK.K.ph='home';dkMay=()=>true;dkKad();for(const k of [2,3]){const T=DK.T[k],R=hdBrain(k);R.gun=false;rutTask(T.T,R);R.s=R.to;R.v=0;const A=krAct(k);A.s=A.to=R.s;R.w=A.w=1;A.st=KRST[k][T.T[0]];}for(let i=0;i<%d;i++){rs=5;adv(1);}"%int(t*30)
  else:
    D=cam([-.05,.55,4.05],[0,-.55,2.7],72);E=cam([.0,.6,1.75],[0,-.6,2.85],72)
    kad=lambda t:"DK.K.ph='home';dkMay=()=>true;dkKad();for(const k of [2,3]){const T=DK.T[k],R=hdBrain(k);R.gun=false;rutTask(T.T,R);R.s=R.to;R.v=0;const A=krAct(k);A.s=A.to=R.s;R.w=A.w=1;A.st=KRST[k][T.T[0]];}for(let i=0;i<%d;i++){rs=5;adv(1);}"%int(t*30)
  for t in (1.4,1.8,5.6,9.5):v('kad'+str(t),kad(t),D if t!=9.5 else E)
  v('kaddekat','',cam([.0,-.05,.95],[0,-.45,1.34],60) if de else cam([.0,-.0,3.35],[0,-.5,2.8],60))
  v('but',"DK.K.ph='home';DK.K.b.position.set(...DK.K.home);PUT(3,dkRest(3,'but'),4);PUT(2,dkRest(2,'pening'),6);",D if de else cam([-.35,.30,3.0],[.55,-.35,3.8],70))
  v('tuang',"PUT(3,dkRest(3,'kopi'),5.4);",cam([-.25,.05,.55],[.30,-.45,1.35],60) if de else cam([-.35,.30,3.0],[.55,-.35,3.8],60))
  v('minum',"PUT(3,dkRest(3,'kopi'),11.4);",cam([-.25,.05,.55],[.30,-.45,1.35],60) if de else cam([-.35,.30,3.0],[.55,-.35,3.8],60))
  pr=lambda kind,a:"dkMay=()=>true;thS(2).sh=%s;thS(3).sh=%s;for(const q of[2,3])crw(q).sk.nerve=q===%d?.9:.1;for(const k of[2,3])DK.T[k]=null;dkPair('%s');for(const k of [2,3]){const T=DK.T[k],R=hdBrain(k);R.s=R.to;R.v=0;const A=krAct(k);A.s=A.to=R.s;R.w=A.w=1;A.st=KRST[k][T.T[0]];}for(let i=0;i<190;i++){rs=5;adv(1);}"%('.9' if a==2 else '.1','.9' if a==3 else '.1',a,kind)
  c2=cam([.25,.10,1.0],[-.36,-.45,1.55],80) if de else cam([.35,.30,2.3],[-.55,-.35,1.3],75);c3=cam([-.25,.10,1.0],[.36,-.45,1.55],80) if de else cam([-.45,.30,3.1],[.55,-.35,4.0],75)
  v('pujuk2',pr('pujuk',2),c2);v('pujuk3',pr('pujuk',3),c3);v('tidur2',pr('tidur',2),c2);v('tidur3',pr('tidur',3),c3)
  br="state==='play'&&0;for(const k of [2,3]){const R=hdBrain(k);R.gun=false;DK.T[k]=null;rutTask(rutBrT(k),R);R.s=R.to;R.v=0;const A=krAct(k);A.s=R.s;R.w=A.w=1;A.st=KRST[k][R.cur[0]];}for(let i=0;i<50;i++){rs=5;adv(1);}"
  v('roll',br,D if de else cam([-.42,.35,-.80],[.5,-.45,-1.35],75));v('roll2',"",E if de else cam([-.1,.5,-.65],[.45,-.4,-1.4],78))
json.dump(b,open('/tmp/dk1.json','w'))
