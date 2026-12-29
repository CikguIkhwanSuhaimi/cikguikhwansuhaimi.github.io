import json
C=json.load(open('/tmp/y3.json'))[:2]
C+=[["w","const D=hdBrain(7),R=krAct(7);const T=R.a.T.find(t=>t[0]==='bay');let o=[],n=0;for(let i=0;i<1500&&n<14;i++){SIM(6);P.hp=100;if(D.cur&&D.cur[1]==='Checking the bomb bay'&&!(R.mv>.05)&&Math.abs(R.G.position.z+.71)<.5){n++;const l=String(TB()).split('\\n').filter(q=>/^ *7 /.test(q)).join();o.push([R.G.position.x,R.G.position.z,R.lean||0,R.G.rotation.y,R.B[1].rotation.x,R.yaw].map(q=>(+q).toFixed(2))+' '+l.split(':').pop().slice(0,150));}}return JSON.stringify(T)+o.join('\\n')"]]
json.dump(C,open('/tmp/y4.json','w'))
