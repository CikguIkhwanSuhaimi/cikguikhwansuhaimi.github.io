import json,sys
sys.argv=['x',sys.argv[1],sys.argv[2]]
exec(open('/tmp/bs.py').read().split("st('btn'")[0])
S="const V=()=>' fov'+camera.fov.toFixed(0)+' near'+camera.near+' vo'+!!(camera.view&&camera.view.enabled)+' ext'+ext+' cls['+document.body.className+'] rut'+RUT.on+RUT.k+' cur'+cur+' btn'+$('bsbtn').style.display;window.V=V;"
b[-1][1]=b[-1][1].replace("return IS()",S+"return IS()")
def q(n,js,w=1):b.append([n,"window.__n=%d;"%w+js+"return IS()+V()"])
q('gun view','RUNS(130);')
q('sight','bsOpen();RUNS(70);')
q('train',"$('bsm').click();PL(60,.8,10);")
q('leave',"$('bsx').click();RUNS(30);")
q('again',"bsOpen();RUNS(70);$('bsm').click();")
q('bombardier hit',"PL(20,.8,10);CREW[BSK].hurt=2;RUNS(20);")
q('ok lagi',"CREW[BSK].hurt=0;RUNS(10);bsOpen();RUNS(60);")
q('drop now',"PL(40,.7,8);$('bsgo').click();RUNS(60);")
q('back',"RUNS(30);$('bcx').click();RUNS(20);")
q('hits',"RUNS(700);")
q('photo2',"RUNS(200);")
json.dump(b,open('/tmp/bt.json','w'))
