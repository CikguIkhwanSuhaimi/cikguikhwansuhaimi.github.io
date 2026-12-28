import json
K="window.__n='0';window.SIM=n=>{RD.sh&&!RD.sh.ok&&GLB.lo&&rdShBake();const r=renderer.render;renderer.render=()=>{};for(let i=0;i<n;i++){update(1/30);if(RD.sh&&!window.__bk){renderer.render=r;rdShBake();window.__bk=1;renderer.render=()=>{};}}renderer.render=r;};window.INF=()=>[rstate,'AL',AL.toFixed(0),'S',RD.S.toFixed(0),'T',RD.T.length,'A',RD.A.length,'P',P.hp.toFixed(0),'lost',stats.lost,'gk',RD.gk,'sg',RD.sg,'rs',((sT-rs)*KMU).toFixed(0),'f',fleet.filter(q=>q.ok).length].join(' ');window.GOD=1;"
C=[["go",K+"camp=newCamp();applyTheatre('plo');camp.th='plo';camp.tour=6;camp.date=TDDAY[4];camp.m=4;ensureCamp();tdOffers();launch(camp.offers[0],1,1);beginForm(true);SIM(30);afs=[];rs=sT-99;AL=210;SIM(200);setTurret(5,false);return INF()+' '+(performance.now()|0)"],
["w","setTurret(2,false);return INF()"],["t","setTurret(4,false)"],["ball","setTurret(1,false);userPitch=-.5"],["ext","ext=true;extYaw=.6;extPitch=.25;update(1/30)"],["ext2","extYaw=2.6;extPitch=.12;update(1/30)"]]
json.dump(C,open('/tmp/lo2.json','w'))
C=C[:1]
C+=[["riv","RD.S0;setTurret(2,false);SIM(60*15);return INF()"],["riv1","setTurret(5,false);SIM(150);return INF()"],["def","setTurret(1,false);userPitch=-.35;SIM(700);return INF()"],["def2","setTurret(2,false);userPitch=-.15;SIM(300);return INF()"],["def3","ext=true;extYaw=.5;extPitch=.2;SIM(200);return INF()"],["bomb","ext=false;setTurret(5,false);let n=0;while(rstate==='in'&&n++<2500)SIM(1);SIM(300);return INF()+' n '+n"],["bomb2","SIM(200);return INF()+' '+bombT.toFixed(1)"]]
json.dump(C,open('/tmp/lo2.json','w'))
