import json
S="camp=newCamp();applyTheatre(THID);camp.th=THID;ensureCamp();if(TDW)camp.date=TDDAY[1];if(LBR)camp.date=Date.UTC(1944,9,1);if(!camp.offers)genOffers();camp.offers[0].wx='clear';launch(camp.offers[0],1,1);beginForm(true);for(let i=0;i<60;i++)update(1/30);rs=routeL-6;rstate='out';bombDropped=true;fighters.slice().forEach(removeFighter);queue.length=0;for(let h=12;h<23;h+=.05){if(tcSun(h,tcLL())[0]<E0){TC.h=h;break;}}for(let i=0;i<60;i++)update(1/30);startLanding();for(let i=0;i<30*14;i++)update(1/30);ext=true;return landPh+tcHM(TC.h)+' '+TC.e+' '+weather"
C=[["a",S.replace('E0','.05')],["b","ext=false;for(let i=0;i<30*70&&landPh!=='taxi';i++)update(1/30);return landPh+tcHM(TC.h)"],["c",S.replace('E0','-.08')],["d","LCK=LC.Dp-.02;for(let i=0;i<30*25;i++)update(1/30);ext=true;return landPh+tcHM(TC.h)"],
["e","camp.offers[0].wx='clear';launch(camp.offers[0],1,1);for(let i=0;i<30*8;i++)update(1/30);return state+tcHM(TC.h)+' '+TC.e"]]
json.dump(C,open('/tmp/dk.json','w'))
