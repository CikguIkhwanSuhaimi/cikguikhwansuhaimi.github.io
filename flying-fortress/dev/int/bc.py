import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
G="renderer.render=()=>{};"
W=lambda c:"trnStart('%s');STPX(3);const T=TRN,r=[];"%c
def go(c,t,act):return G+"if(TRN.on)trnEnd&&0;"+W(c)+"const i=TRN.S.findIndex(q=>q.t==='%s');if(i<0)return 'tiada';trnGo(i);STPX(6);const b=getComputedStyle($('utbtn')).display+$('utbtn').textContent;utOpen();STPX(4);const o=UT.id;%sSTPX(3);$('fade').style.opacity=0;renderer.render=_rr;return b+' '+o+' -> '+TRN.S[TRN.i].t"%(t,act)
C=[["s",S],
["eng prp",go('eng','COLD PROPELLERS',"for(let q=0;q<30&&UT.on;q++){UT.pd=1;utDn('prp');STPX(1.6);UT.pd=0;utUp();STPX(5);}")],
["eng ice",go('eng','ICE',"utDn('w2');STPX(4);utUp();")],
["radio pin",go('radio','BOMB PINS',"STPX(6);for(let q=0;q<12;q++){UT.pd=1;utDn('t'+q);UT.pd=0;utUp();}")],
["crew blt",go('crew','STIFF GUN',"for(let q=0;q<8&&UT.on;q++){UT.pd=1;utDn('blt');STPX(1.9);UT.pd=0;utUp();STPX(.4);}")]]
json.dump(C,open('/tmp/bc.json','w'))
C=[["s",S],
["berlepas",G+"camp=newCamp();applyTheatre(THID);camp.th=THID;ensureCamp();if(TDW)camp.date=TDDAY[0];genOffers();SET.tlv='cockpit';launch(camp.offers[0],1,1);STPX(8);$('fade').style.opacity=0;renderer.render=_rr;return [state,tkPh,ckOn,ckR()]"],
["roll",G+"for(let q=0;q<400&&tkPh!=='roll';q++)STPX(1);STPX(9);$('fade').style.opacity=0;renderer.render=_rr;return tkPh"],
["terbang",G+"beginForm(true);RB.S=null;STPX(4);if(!ckView)$('tlview').click();STPX(2);$('fade').style.opacity=0;renderer.render=_rr;return ckOn"],
["dan",G+"$('sgun').click();STPX(1);rutStart(RUTA.findIndex(a=>a.k===RGK));STPX(3);rgNew('esc');RWT.pins=0;RWT.pd=1;STPX(2);$('fade').style.opacity=0;renderer.render=_rr;return [$('utbtn').style.display,$('rgbtn').style.display,camera.near,camera.fov]"],
["darat",G+"rutEnd(undefined,false,true);rs=routeL-1;rstate='out';bombDropped=true;for(let q=0;q<300&&landPh!=='approach';q++)STPX(1,CLRX);STPX(25);$('fade').style.opacity=0;renderer.render=_rr;return [landPh,ckOn]"]]
json.dump(C,open('/tmp/kp.json','w'))
