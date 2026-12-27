import json
a=json.load(open('/tmp/ut4.json'));T=open('/home/claude/t/tembus.js').read().strip().rstrip(';')
c=a[:3]
js="""window.TK=[RGK];const F=("""+T+""");const S=KRST[RGK].gantung,o=[];const P0=DE?[[-.12,-.06,0],[-3.50,-3.62,-3.74],[-1.0,-1.35,-1.7]]:[[-.05,-.02,.02],[-2.36,-2.46,-2.56],[-1.3,-1.57,-1.8]];
for(const x of P0[0])for(const z of P0[1])for(const r of P0[2]){S.p[0]=x;S.p[2]=z;S.ry=r;if(DE)S.p[1]=z<-3.55?-.82:-.80;let q=[];for(const ph of['pin','free']){HB.ph=ph;HB.pin=ph!=='pin';HB.L=ph==='free'?.4:0;UP(16,()=>{HB.at=-20;HB.L=ph==='free'?.4:0;HB.sw=HB.sv=0;return false;});const R=hdBrain(RGK),A=krAct(RGK);q.push(F().replace(/[\\s\\S]*?: /,'').split(' | ').slice(0,3).map(s=>s.replace('dalaman>','').replace(/@.*/,'')).join(',')+' f'+R.far.map(v=>v.toFixed(2)));}o.push([Math.max(...q.join().match(/(\\d+)cm/g)?.map(v=>parseInt(v))||[0]),x,z,r,q.join(' || ')]);}
o.sort((a,b)=>a[0]-b[0]);return '\\n'+o.slice(0,9).map(v=>v.join(' ')).join('\\n')"""
c.append(["cari",js]);json.dump(c,open('/tmp/cari.json','w'))
