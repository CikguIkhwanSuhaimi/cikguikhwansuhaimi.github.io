import json
S="camp=newCamp();applyTheatre(THID);camp.th=THID;ensureCamp();if(!camp.offers)genOffers();launch(camp.offers[0],1,1);beginForm(true);for(let i=0;i<30*40;i++)update(1/30);return state+rstate+TC.h"
C=[["start",S]]
def at(h,y,p,x=''):return ["h%s"%h,"rs=routeL*.12;fighters.slice().forEach(removeFighter);queue.length=0;TC.h=%s;TC.nx=1e9;SX.rz=undefined;%sfor(let i=0;i<90;i++){update(1/30);}userYaw=%s;userPitch=%s;return JSON.stringify({s:state,r:rstate,h:tcHM(TC.h),c:TC.c,w:TC.why,e:TC.e,dT:SX.dT,wx:weather})"%(h,x,y,p)]
C+=[at(9,0,.05),at(12,0,.1),at(19.3,0,.05),at(20.4,0,.05),at(22,0,.05)]
json.dump(C,open('/tmp/sunc.json','w'))
