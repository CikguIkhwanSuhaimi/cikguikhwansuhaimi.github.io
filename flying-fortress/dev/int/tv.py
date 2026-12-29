import json
exec(open('/tmp/ls2.py').read().split('\nC=[')[0])
R="renderer.render=_rr;return 1"
G="renderer.render=()=>{};"
C=[["s",S],
["0",B+K+"STPX(20,CLRX);const i=DE?0:1;k(i);STPX(45,CLRX);LOGX.push('L '+CREW.map((c,q)=>thL(q)).join());rutStart(2);STPX(8,CLRX);renderer.render=_rr;return CREW.map((c,q)=>thL(q)).join()+' em '+plnEm()+' st '+P.st"],
["1",G+"if(RUT.on)rutEnd(undefined,false,true);if(UDN.on)udVote(1);UDN.pb=0;STPX(4,CLRX);plnHome(true);STPX(70,CLRX);rs=routeL-.5;for(let q=0;q<400&&landPh!=='turun';q++)STPX(1,CLRX);STPX(3.5);renderer.render=_rr;return landPh+' '+TR.L+' '+TR.A.map(a=>a.role)"],
["2",G+"STPX(3);"+R],["3",G+"STPX(4);renderer.render=_rr;return TR.sh"]]
json.dump(C,open('/tmp/tv.json','w'))
