import json
a=[]
def run(i,js):
  return ["m%d"%i,"window.__n=1;const r0=renderer.render;renderer.render=()=>{};const P0=performance.now;let sim=1e6;performance.now=()=>sim;menuBoot();camp=newCamp();camp.th=DE?'bob':'eur';camp.m=7;if(!DE)camp.date=Date.UTC(1944,0,20);ensureCamp();const t=%d%%TGT.length;launch({t,wx:'%s',ty:'std',ev:null},0,1);if(state==='takeoff')beginForm(true);extOff();const T=[];let lp='',n=0,hg=0;const need=%s;for(;n<30000&&state!=='end';n++){sim+=33.3;"%(js[0],js[1],js[2])
   +"if(n===30){if(need.s!==undefined)RB.S={s:sT+(routeL-sT)*need.s,w:14,p:.95,st:''};RB.cl=!!need.c;}if(need.h&&bombDropped&&!hg&&BAY.close>0&&n%30===0&&bombs.filter(b=>b.own).length<9){hg=1;BAY.left=0;hbStart();}if(need.r&&RB.C&&!hg){hg=1;}if(need.rd&&RB.S===null&&!RB.rd&&rs>sT+20){RB.rd=true;RB.rt=-999;}if(need.hl&&HB.on){HB.pin=false;HB.ai=99;}update(1/30);}performance.now=P0;renderer.render=r0;return state+' '+Math.round(n/30)+'s cut '+(stats.dv||'')+' | '+(stats.tl||[]).slice(-13).map(t=>t.join(' ')).join('; ')+' | bom '+HB.on+HB.res+' ff '+ff"]
C=[(2,'clear','{s:.4,h:1}'),(4,'over','{s:.55,c:1}'),(1,'haze','{c:1,rd:1}'),(3,'clear','{h:1,hl:1}')]
for i,c in enumerate(C):a.append(run(i,c))
json.dump(a,open('/tmp/nat3.json','w'))
