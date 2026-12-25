import json,sys
b=json.load(open('/tmp/ds.json'));TB=open('/tmp/tembus.js').read()
b=b[:-1]+[['tmb',TB+""";window.TK=ACT.map(a=>a.k);let n=0;const M={};while(state==='play'&&n<30*200){CL();n++;if(AL<2950&&n%20===0){let k=-1,nm='';for(const l of TMB().split('\\n')){const m=l.match(/^\\s*(\\d) (.*?): (.*)$/);if(!m)continue;const R=krAct(+m[1]),mv=Math.abs(R.to-R.s)>.05||R.w<.95&&KRST[R.k]?'(gerak)':'';for(const c of m[3].split(' | ')){const q=c.match(/^(\\S+) (\\d+)cm(.*)/);if(q&&+q[2]>=5){const K=m[1]+' '+(mv||m[2])+' '+q[1];if(!M[K]||M[K][0]<+q[2])M[K]=[+q[2],q[3],(M[K]?M[K][2]:0)+1];else M[K][2]++;}}}}}return n+' '+state+'\\n'+Object.entries(M).sort((a,b)=>b[1][0]-a[1][0]).map(e=>e[0]+' '+e[1].join(' x')).join('\\n')"""]]
json.dump(b,open('/tmp/sk.json','w'))
