import json,sys
C=json.load(open('/tmp/in4.json'))[:1]
k=sys.argv[1]
C+=[["go","setTurret(%s,true);SIM(60);return cur+' '+REAL.on+' '+(typeof ROF!=='undefined'?ROF:'')"%k],["b0","firing=true;for(let i=0;i<2;i++)update(1/60);return bullets.length"]]
for i in range(1,8): C+=[["b%d"%i,"update(1/60);return bullets.filter(b=>b.trc).length+'/'+bullets.length"]]
C+=[["b8","for(let i=0;i<40;i++)update(1/60);return 1"],["b9","firing=false;for(let i=0;i<8;i++)update(1/60);return 1"],["b10","for(let i=0;i<20;i++)update(1/60);return 1"]]
json.dump(C,open('/tmp/b1.json','w'))
