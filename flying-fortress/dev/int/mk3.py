import json
exec(open('/tmp/mk.py').read().split("C=[")[0])
A=pre+"mis.wx='night';if(!DE)dawnPlan();startTakeoff();"+adv(150)
C=[["park front",A+adv(260)+cam(-20,7,-55,60)],["rear",cam(18,8,46,60)],["above",cam(-6,40,26,60)],["left close tip",cam(-34,3,-14,40)],
["form wide",pre+"beginForm(true);rstate='form';formT=0;if(mis.dl){mis.dl.x=.05;mis.dl.done=0;}"+adv(4)+cam(10,30,90,60)],
["desk",pre+"rutStart(0);const R=RUT;if(R.T!==undefined){}for(let q=0;q<700&&!(document.body.innerText.includes(DE?'FuG 10':'liaison'));q++)update(1/30);"+adv(60)],
]
json.dump(C,open('/tmp/c3.json','w'))
