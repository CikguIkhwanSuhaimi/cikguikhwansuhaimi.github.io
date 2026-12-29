import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
S2=S
R="renderer.render=_rr;return 1"
G="renderer.render=()=>{};"
C=[["s",S],
["0",B+"STPX(20,CLRX);const i=DE?0:1;juDo('ft',i);STPX(5,CLRX);$('extbtn').click();"+R],
["1",G+"extOff();plnHome(true);STPX(16,CLRX);$('extbtn').click();STPX(.2);"+R],
["2",G+"STPX(14,CLRX);"+R],
["3",G+"STPX(8,CLRX);"+R],
["4",G+"for(let q=0;q<200&&state==='play';q++)STPX(1,CLRX);extOff&&extOff();for(let q=0;q<400&&!(landPh==='taxi'&&landV<1);q++)STPX(1);$('extbtn').click();STPX(1);return [landPh,wingmen.filter(w=>w.m.visible&&w.m.parent).length]+(renderer.render=_rr,'')"]]
json.dump(C,open('/tmp/pv.json','w'))
