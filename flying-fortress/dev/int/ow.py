import json,sys;sys.path.insert(0,'/tmp');from cv import *
f,k,a,z,la,lz,N,n,cs,ce=sys.argv[1],int(sys.argv[2]),*sys.argv[3:5],*sys.argv[5:7],int(sys.argv[7]),int(sys.argv[8]),json.loads(sys.argv[9]),json.loads(sys.argv[10])
TB=open('/tmp/tembus.js').read();b=SET[:]
b.append(['s',TB+";"+PIL+"window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;rstate='in';AL=5500;rs=5;KB.sg=99;};return 's'"])
def seq(nm,a,z,l1,l2,cams):
  b.append([nm+'0',f"window.TK=[{k}];const R=krAct({k}),L=rutCv(R.a);R.s=R.to=L.d[R.a.s['{a}']];R.v=0;R.w=0;PJ.cu=(DE&&{k}===1&&'{a}'==='gon')?1:0;for(let i=0;i<90;i++){{LW();DK.T[{k}]=null;if(R.cur[1]!=='x{nm}')rutTask(['{a}','x{nm}',[[{l1},99]],''],R);R.sst=state+rutBrace()+false;R.bb=rutBomb();R.gun=false;krStep(1/30);pjStep(1/30)}}window.__n=1;return R.s.toFixed(2)"])
  for i in range(n):
    c=cams[0] if i<n//2 else cams[-1]
    follow=c[3] if len(c)>3 else 0
    cc=cam(*c[:3]) if not follow else cam(c[0],c[1],c[2]).replace("window.__cam=()=>{","window.__cam=()=>{const zz=krAct(%d).G.position.z;"%k).replace("q(%s)"%json.dumps(c[0]),"q([%s,%s,zz+%s])"%tuple(c[0])).replace("q(%s)"%json.dumps(c[1]),"q([%s,%s,zz+%s])"%tuple(c[1]))
    b.append([f'{nm}{i+1}',cc+f"const R=krAct({k});for(let i=0;i<{N};i++){{LW();DK.T[{k}]=null;if(R.cur[1]!=='y{nm}')rutTask(['{z}','y{nm}',[[{l2},99]],''],R);R.sst=state+rutBrace()+false;R.bb=rutBomb();R.gun=false;krStep(1/30);pjStep(1/30)}}window.__n=1;return 's'+R.s.toFixed(2)+' z'+R.p.z.toFixed(2)+' w'+R.w.toFixed(2)+' cu'+PJ.cu.toFixed(2)+TMB()"])
seq('a',a,z,la,lz,cs)
seq('b',z,a,lz,la,ce)
json.dump(b,open('/tmp/ow.json','w'))
