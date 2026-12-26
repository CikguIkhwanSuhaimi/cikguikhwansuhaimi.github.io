import json,sys;sys.path.insert(0,'/tmp');from cv import *
b=SET[:];C1=cam([-.55,1.02,-1.95],[.0,.95,-2.45],80);C2=cam([.0,.45,-1.75],[0,.95,-2.45],80);C3=cam([.10,-.1,-1.6],[0,1.0,-2.7],95)
s=open('/tmp/s5.py').read();i=s.index('window.WIL=');j=s.index('return 1"])',i)
b.append(['s',open('/tmp/tembus.js').read()+";window.LW=()=>{fighters.length=0;queue.length=0;flakRate=0;climbV=0;};window.TK=[0];"+PIL+s[i:j]+"return 's'"])
b.append(['m',"""const A=INT.g.attributes,p=A.position.array,I=INT.g.index.array;const U={},f=x=>{while(U[x]!==undefined&&U[x]!==x)x=U[x];if(U[x]===undefined)U[x]=x;return x;},B={},K=i=>[0,1,2].map(j=>Math.round(p[i*3+j]*1000)).join();const T=[];for(let i=0;i<I.length;i+=3){if(I[i]===I[i+1])continue;const z=p[I[i]*3+2]*BZ;if(z<-3||z>-1.9)continue;const k=[0,1,2].map(q=>K(I[i+q]));const r=f(k[0]);U[f(k[1])]=r;U[f(k[2])]=f(r);T.push([i,k[0]]);}for(const[i,k]of T){const r=f(k),b=B[r]=B[r]||{n:0,l:[9,9,9],h:[-9,-9,-9]};b.n++;for(let q=0;q<3;q++)for(let c=0;c<3;c++){const v=p[I[i+q]*3+c]*(c==2?BZ:1);b.l[c]=Math.min(b.l[c],v);b.h[c]=Math.max(b.h[c],v);}}return Object.values(B).filter(b=>b.h[1]>.75&&b.l[0]<.45&&b.h[0]>-.45).map(b=>b.n+' '+b.l.map(v=>v.toFixed(2))+' .. '+b.h.map(v=>v.toFixed(2))).join('\\n')"""])
for n,c in(('a',C1),('b',C2),('c',C3)):b.append([n,c+"window.__n=1;return WIL(.4,.5)"])
json.dump(b,open('/tmp/q2.json','w'))
