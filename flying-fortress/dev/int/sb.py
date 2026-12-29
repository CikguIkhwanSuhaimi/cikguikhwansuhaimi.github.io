import json
exec(open('/tmp/ls2.py').read().split('\nC=[')[0])
C=[["s",S],
["simpan masa pulang",B+"STPX(20,CLRX);plnHome(true);STPX(3,CLRX);const a=smSave();STPX(80,CLRX);const b=smSave(),p=[ASM.psi.toFixed(2),PLN.jet,SG.sep,rstate,Math.round(rs)].join();ASM.psi=0;PLN.jet=0;const l=smLoad();STPX(3,CLRX);return [a,b,p,'->',l,ASM.psi.toFixed(2),PLN.jet,SG.sep,rstate,Math.round(rs),wingmen.filter(w=>w.m.visible).length,$('fort').textContent].join(' ')"],
["misi baru bersih",B+"STPX(3,CLRX);return [ASM.psi,PLN.A,PLN.jet,SG.sep,wingmen.map(w=>!!w.bk+':'+!!w.sep).join()].join(' ')"],
["hidupkan semula sebelum pilot",B+"LOGX.length=0;const i=DE?0:1;STPX(15,CLRX);juDo('ft',i);STPX(9,CLRX);juDo('ft',i);STPX(6,CLRX);return P.e+'|'+LOGX.slice(-7).join(' / ')"],
["hidup semula lepas balik",B+K+"LOGX.length=0;const i=DE?0:1;STPX(15,CLRX);juDo('ft',i);JU.lk[i]=.001;STPX(30,CLRX);const u=UDN.on+UDN.w;udVote(2);UDN.pb=1;STPX(75,CLRX);juDo('ft',i);STPX(5,CLRX);return u+LOGX.slice(-8).join(' / ')"]]
json.dump(C,open('/tmp/sb.json','w'))
