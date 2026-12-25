import json,sys;sys.path.insert(0,'/tmp');from cv import *
f=sys.argv[1];TB=open('/tmp/tembus.js').read();b=SET[:]
b.append(['s',TB+""";spawnFighter=sf0;window.TK=ACT.map(a=>a.k);window.WM={};window.LOG=[];window.__o=update;
window.CK=()=>{const s=TMB();for(const l of s.split('\\n')){const m=l.match(/^ *(\\d+) (.*?): (.*)$/);if(!m)continue;for(const p of m[3].split(' | ')){const q=p.match(/^(\\S+)>(\\S+) (\\d+)cm@(.*)$/);if(!q||+q[3]<8)continue;const key=m[1]+' '+q[1]+'>'+q[2]+' '+m[2].slice(0,34);const o=WM[key]||(WM[key]=[0,0,'']);o[0]++;if(+q[3]>o[1]){o[1]=+q[3];o[2]=q[4];}}}};
window.RUNS=(n,every)=>{const q0=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++){update(1/30);if(i%every===0)CK();if(P.hull<60)P.hull=100;}renderer.render=q0;};
window.ST=()=>state+' '+(typeof rstate!=='undefined'?rstate:'')+' hull'+P.hull.toFixed(0)+' f'+fighters.filter(f=>f.state==='fly').length+' W z'+(hdBrain(4)?hdBrain(4).p.z.toFixed(2):'')+' J s'+hdBrain(1).s.toFixed(2)+' cu'+PJ.cu.toFixed(2)+' ray'+RY.sd+'/'+RY.to+' jam'+BB.jam+' hp'+(BB.hp?BB.hp.k:0)+' cr'+(BB.cr?1:0);window.RAYN=0;const g=rySet;return ST()"""])
b.append(["ts","rutStart(RUTA.findIndex(a=>a.k===8));window.__n=1;return ST()"])
for i in range(int(sys.argv[2])):b.append([f'r{i}',"window.__n=1;RUNS(300,30);return ST()"])
b.append(['WM',"window.__n=1;return '\\n'+Object.entries(WM).sort((a,b)=>b[1][1]-a[1][1]).slice(0,45).map(([k,v])=>v[1]+'cm x'+v[0]+' '+k+' @'+v[2]).join('\\n')"])
json.dump(b,open('/tmp/sk_%s.json'%f,'w'))
