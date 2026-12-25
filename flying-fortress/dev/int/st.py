import json,sys;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de';TB=open('/tmp/tembus.js').read();b=SET[:1]
b.append(['s',TB+";"+PIL.replace('===8','===2')+"window.adv=window.adv||(n=>{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++)update(1/30);renderer.render=r;});window.TK=[2,3];return 's'"])
P=[['duduk','duduk'],['lantai','duduk'],['duduk','lantai'],['lantai','lantai'],['teman','teman']] if de else [['bangku','lantai'],['lantai','bangku'],['bangku','peti'],['lantai','lantai'],['peti','bangku'],['bangku','teman'],['teman','bangku'],['lantai','peti'],['peti','lantai'],['lantai','teman'],['teman','lantai'],['peti','peti']]
ex=lambda p,own:f"tkPh='roll';tkT=1;landT=0;DK.bk=state;DK.bs={json.dumps(p)};for(const k of[2,3]){{DK.T[k]=null;const R=k===2?RUT:krAct(3);const T=rutBrT(k);rutTask(T,R);R.s=R.to;R.v=0;R.br=true;}}for(let i=0;i<70;i++){{const s=tkT;krStep(1/30);rutStep(1/30);}}"
for i,p in enumerate(P):
  b.append([f'{p[0][:3]}-{p[1][:3]}',f"window.__n=1;{ex(p,1)}const A=krAct(3),B=krAct(2);{'userYaw=0;'}const c=()=>{{for(const q of ACT)if(q.k!==2)q.G.visible=true;}};window.__cam=()=>{{const e=A.eye.clone();e.z/=BZ;P.m.localToWorld(e);camera.up.set(0,1,0);camera.lookAt(e);A.G.visible=!krInHd(A);}};return 'd '+Math.hypot(A.eye.x-B.eye.x,A.eye.y-B.eye.y,A.eye.z-B.eye.z).toFixed(2)+' w'+A.w.toFixed(1)+B.w.toFixed(1)+' vis '+A.G.visible+' '+rutBrace()+TMB()"])
b.append(['rawak',"const o={};for(let i=0;i<400;i++){DK.bk='';const q=dkBrace(2)[0]+'/'+DK.bs[1];o[q]=(o[q]||0)+1;}return JSON.stringify(o)"])
json.dump(b,open('/tmp/st.json','w'))
