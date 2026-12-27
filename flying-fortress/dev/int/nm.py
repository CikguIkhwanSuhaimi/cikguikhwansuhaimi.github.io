# misi penuh automatik Malaya: setiap sasaran; ukur menang/kalah dan ralat
import json,sys
N=int(sys.argv[1]);S=int(sys.argv[2]) if len(sys.argv)>2 else 0
D=[2,3,5,11,15,19,25,28,29,39,40,45,51,58]
a=[["init","window.__n=1;return THID+TGT.length"]]
for q in range(S,S+N):
    t=q%14
    a.append(["m%d"%q,"window.__n=1;const r0=renderer.render;renderer.render=()=>{};const P0=performance.now;let sim=1e6;performance.now=()=>sim;menuBoot();applyTheatre('mal');camp=newCamp();camp.th='mal';camp.m=6;camp.date=Date.UTC(1942,0,%d);ensureCamp();applyTheatre('mal');const t=%d;launch({t,wx:pickWx(),ty:'std',ev:null,slot:'lead'},1,1);if(state==='takeoff')beginForm(true);extOff();let n=0,mx=0,first=0;for(;n<40000&&state!=='end'&&landPh!=='taxi';n++){sim+=33.3;const f=fighters.length;mx=Math.max(mx,f);if(f&&!first)first=rs;update(1/30);}performance.now=P0;renderer.render=r0;return TGT[t].n+' | '+state+' '+Math.round(n/30)+'s km '+Math.round(routeL*KMU)+' '+jvBase()+' | jatuh:'+(P.ok?0:1)+' lost '+stats.lost+' kills '+stats.kills+' hull '+Math.round(P.hp)+' bom '+bombPct+' fuel '+fuel.toFixed(2)+' musuhMax '+mx+' miss '+[...new Set(VOX.miss||[])].length+' | '+(stats.tl||[]).slice(-5).map(t=>t.join(' ')).join('; ')+' | CZ '+CZ.L.map(q=>q.id).join()"%(D[t],t)])
json.dump(a,open('/tmp/nm.json','w'))
