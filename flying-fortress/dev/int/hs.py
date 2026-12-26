import json,sys;sys.path.insert(0,'/tmp');from cv import *
s=open('/tmp/ln.py').read();i=s.index('window.H={}');j=s.index('window.TK=[]');L=s[i:j]
b=SET[:];b.append(['s',open('/tmp/tembus.js').read()+";"+PIL+L+"window.TK=[];return 1"])
A=cam([.05,.85,-5.75],[-.2,.35,-4.7],85);B=cam([-.75,.30,-8.75],[0,-.35,-9.55],80);C=cam([-.1,.9,-6.9],[.15,.4,-6.0],80)
b.append(['h1',A+"LN(0,'ck','aux');for(let i=0;i<60;i++)krStep(1/30);window.__n=1;return 1"]);b.append(['h2',A+"LN(0,'aux','bay');window.__n=1;return 1"]);b.append(['f1',B+"LN(5,'map','seat');window.__n=1;return PJ.ff"]);b.append(['f2',B+"LN(5,'seat','map');window.__n=1;return PJ.ff"]);b.append(['h3',C+"LN(0,'aux','tur');window.__n=1;return 1"]);b.append(['h4',A+"LN(0,'bay','ck');LN(0,'ck','ck');window.__n=1;return 1"])
json.dump(b,open('/tmp/hs.json','w'))
