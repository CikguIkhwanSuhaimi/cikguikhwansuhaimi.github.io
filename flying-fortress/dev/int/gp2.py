import json,re
src=open('/tmp/gp.py').read()
m=re.search(r'window\.RL=\[\].*?(?=gpStep\(1/60\);PR\(13\))',src,re.S).group(0)
L=lambda n:"{const r=renderer.render;renderer.render=()=>{};for(let i=0;i<%d;i++)update(1/30);renderer.render=r;}"%n
go=lambda c,n=90:"if(TRN.on)trnEnd(1);showBoot();document.querySelector('.trc[data-c=%s]').click();"%c+L(n)
g=[["mula","window.__n=1;$('tfade').style.display='none';"+m+"gpStep(1/60);return 'ok'"],
["morse",go('radio',60)+"window.__n=2;PR(0);const o=[RG.on];RG.f=RG.j.f;for(let i=0;i<60;i++){gpStep(1/60);update(1/60);}o.push('st'+RG.st);let n=0;while(RG.st===2&&n++<40){for(let i=0;i<10;i++){gpStep(1/60);update(1/60);}const w=RG.j.w[RG.pos];gpStep(1/60);for(let z=0;z<4&&GP.foc&&GP.foc.dataset.l!==w;z++)PR(15);PR(0,2);}o.push('selepas huruf st'+RG.st+' dn'+RG.dn);return o.join(' ')"],
["kunci","window.__n=2;"+L(60)+"trnGo(3);RG.j||rgNew('fix');rgStage(3);gpStep(1/60);RG.k0=0;SB(0,1);gpStep(1/60);const a=RG.kd>0;for(let i=0;i<4;i++){update(1/60);gpStep(1/60);}SB(0,0);gpStep(1/60);gpMarks();return 'tekan '+a+' seq '+RG.seq"],
["eng",go('eng')+"window.__n=3;PR(0);"+L(40)+"const o=[JU.on,JU.sel];PR(5);o.push(JU.sel);PR(13);PR(13);o.push(GP.foc&&GP.foc.id);PR(0);o.push(JU.q&&JU.q.a);gpMarks();return o.join(' ')"],
["med",go('med',330)+"window.__n=2;PR(0);const o=[MD.on];if(MD.on){SB(0,1);let n=0;while(MD.on&&MD.ph===0&&n++<900){const w=mdWound(MD.t);FP.axes[2]=clamp((w[0]-MD.cx)*6,-1,1);FP.axes[3]=clamp((w[1]-MD.cy)*6,-1,1);gpStep(1/60);update(1/60);}SB(0,0);FP.axes[2]=FP.axes[3]=0;o.push('ph'+MD.ph+' '+n);n=0;while(MD.on&&MD.ph===1&&n++<900){const a=n*.12;FP.axes[2]=Math.cos(a);FP.axes[3]=Math.sin(a);MD.tn=performance.now()-16;gpStep(1/60);update(1/60);}FP.axes[2]=FP.axes[3]=0;o.push('ph'+MD.ph+' '+n);}gpMarks();return o.join(' ')"],
["ikat","window.__n=1;let n=0;FP.axes[2]=.6;while(MD.on&&MD.pu<.64&&n++<300){gpStep(1/60);update(1/60);}FP.axes[2]=0;gpStep(1/60);PR(0);"+L(3)+"return n+' siap '+JSON.stringify(MD.last)"],
["oksigen",L(60)+"trnGo(4);"+L(300)+"window.__n=2;PR(0);const o=[MD.on];let n=0;while(MD.on&&MD.ph===0&&n++<400){FP.axes[2]=clamp((.55-MD.hx)*3,-1,1);FP.axes[3]=clamp((-.1-MD.hy)*3,-1,1);if(Math.hypot(.55-MD.hx,-.1-MD.hy)<.08){FP.axes[2]=FP.axes[3]=0;}gpStep(1/60);update(1/60);}o.push('ph'+MD.ph);FP.axes[2]=FP.axes[3]=0;return o.join(' ')"],
["obs",go('obs',150)+"window.__n=2;PR(0);"+L(200)+"const o=[OV.on];PR(15);PR(0);o.push('sel'+OV.sel);PR(13);PR(0);o.push(OV.wh);gpMarks();return o.join(' ')"],
["obsdown","window.__n=2;OV.wh='down';OV.ch=4;obUi();gpStep(1/60);return GP.foc&&GP.foc.textContent"],
["gun","window.__n=2;if(TRN.on)trnEnd(1);startEndless();if(state==='takeoff')beginForm(true);"+L(90)+"PR(14);gpMarks();return cur"],
["crew","window.__n=2;PR(15);"+L(20)+"gpMarks();return RUT.on"]]
json.dump(g,open('/tmp/gp2.json','w'))
