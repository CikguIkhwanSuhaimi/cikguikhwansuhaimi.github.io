import json
exec(open('/tmp/lo4.py').read().split("\njson.dump(")[0])
src=open('/tmp/lo8.py').read();J=src.split('J="')[1].split('"\n')[0]
def cam(p,q):return "window.__cam=()=>{camera.position.set(%s);camera.up.set(0,1,0);camera.lookAt(%s);};SIM(2);"%(p,q)
C=[]
for t in (4,):
    A=G(t,2).split('return INF()')[0]
    C+=[["a%d"%t,A+J+"JUMP(2600);"+cam("40,60,120","0,-20,-500")+"return RD.S+' '+TGT[mis.t].n"],["b%d"%t,"JUMP(700);"+cam("30,45,90","0,-20,-500")+"return RD.S"],["c%d"%t,"JUMP(250);window.__cam=null;setTurret(5,false);SIM(3);return RD.S"]]
json.dump(C,open('/tmp/lo9.json','w'))
