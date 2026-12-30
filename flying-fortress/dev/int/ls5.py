import json,sys
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
K=sys.argv[1];N=int(sys.argv[2])
R="LOGX.length=0;SET.pace='short';FDMG=%s;"%K+B+"mis.tst=1;const s0=SIMTT;for(let q=0;q<5000&&state==='play'&&rstate!=='finish';q++){STPX(1);}return [TGT[mis.t].n,state,'hull',P.hp.toFixed(0),'fleet',fleet.filter(x=>x.ok).length,'sq',sqShips.filter((f,i)=>i<12&&f.ok).length,'spawn',stats.spawned,'enf',stats.enf,'mati',stats.dn||''].join(' ')"
json.dump([["s",S]]+[["m%d"%i,R] for i in range(N)],open('/tmp/ls5.json','w'))
