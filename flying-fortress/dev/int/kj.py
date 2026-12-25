# gambar POV tugas: python3 kj.py us|de out "k:nama tugas:saat,saat;..." ; nama 'BR' = berpaut takeoff
import json,sys,subprocess
from PIL import Image
f,out,spec=sys.argv[1:4]
C=[["mula","camp=newCamp();camp.th=DE?'bob':'eur';camp.m=7;camp.date=DE?Date.UTC(1940,8,2):Date.UTC(1943,8,12);launch({t:3,wx:'clear',ty:'std'},0,0);window.__n=5;0"],
["terbang","mis.rcl=0;mis.fr=[];beginForm(true);spawnFighter=()=>{};flakRate=0;SU.hm=SU.ds=999;KB.sg=9999;fuel=.8;document.getElementById('hud').style.display='none';window.adv=n=>{const q=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++)update(1/30);renderer.render=q;};window.__n=30"]]
for s in spec.split(';'):
    k,nm,t=s.split(':');p=0
    for j,x in enumerate(t.split(',')):
        x=float(x);st=''
        if j==0:
            T="rutBrT(%s)"%k if nm=='BR' else "RUTA.find(a=>a.k===%s).T.find(t=>t[1].startsWith(%s))"%(k,json.dumps(nm))
            st="document.getElementById('tfade').style.display='none';rutStart(RUTA.findIndex(a=>a.k===%s));{const T=%s;rutTask(T,RUT);RUT.s=RUT.to;RUT.yaw=null;const A=krAct(%s);if(A){A.s=A.to=RUT.s;}window.rutNextO=window.rutNextO||rutNext;rutNext=R=>{if(R&&R!==RUT)return rutNextO(R);rutTask(T,RUT);};}"%(k,T,k)
        C.append(["%s %s %.1f"%(k,nm[:16],x),st+"adv(%d);window.__n=1;const A=krAct(%s);return A?'far '+(A.far||[]).map(v=>v.toFixed(3))+' i '+A.iR.toFixed(1)+','+A.iL.toFixed(1):''"%(max(0,int((x-p)*30)),k)]);p=x
json.dump(C,open('/tmp/kj_%s.json'%f,'w'))
print(subprocess.run(['python3','mn.py',f,'/tmp/kj_%s.json'%f],capture_output=True,text=True,cwd='/home/claude/t').stdout[-3500:])
n=len(C)-2;c=8;W=Image.new('RGB',(c*206,((n+c-1)//c)*430))
for i in range(n):W.paste(Image.open('/tmp/mn_%s_%d.png'%(f,i+2)).convert('RGB').resize((206,430)),((i%c)*206,(i//c)*430))
W.save(out)
