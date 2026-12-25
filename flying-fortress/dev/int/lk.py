import json,sys;sys.path.insert(0,'/tmp');from cv import *
f=sys.argv[1];C=json.loads(sys.argv[2]);b=SET[:]
TB=open('/tmp/tembus.js').read()
b.append(['s',TB+";"+PIL+"fighters.length=0;queue.length=0;adv(3);window.__n=1;return 's'"])
for i,c in enumerate(C):b.append([f'v{i}',cam(c[0],c[1],c[2])+"window.__n=1;return ''"])
if len(sys.argv)>3:
  from fl import FL
  b.append(['x',FL(*eval(sys.argv[3]))])
json.dump(b,open('/tmp/lk.json','w'))
