import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
D="const R=krAct(RUT.k),K=Object.entries(KNB).filter(([k])=>k.startsWith(R.k+'_')).map(([k,v])=>[k,v.p.toArray().map(x=>+x.toFixed(3)),v.n.toArray().map(x=>+x.toFixed(2))]);const w=new V3().setFromMatrixPosition(R.B[R.kd?6:4].matrixWorld);R.W.worldToLocal(w);return JSON.stringify([K,'H',RUT.cur[2][0],'bone',w.toArray().map(x=>+x.toFixed(3)),'far',R.far,'kT',R.kT&&R.kT.toArray().map(x=>+x.toFixed(3)),'tR',R.tR.toArray().map(x=>+x.toFixed(3)),'eye',R.eye.toArray().map(x=>+x.toFixed(2)),R.kn,'lean',R.lean])"
C=[["s",S],["n",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===NVK));STPX(5,CLRX);NV.off=8/KMU;NV.due=1;nvOpen();STPX(9,CLRX);$('fade').style.opacity=0;renderer.render=_rr;"+D],
["r","renderer.render=()=>{};nvOff();rutStart(RUTA.findIndex(a=>a.k===RGK));STPX(4,CLRX);RG.j=null;rgNew('esc');rgOpen();STPX(7,CLRX);$('fade').style.opacity=0;renderer.render=_rr;"+D]]
json.dump(C,open('/tmp/ry.json','w'))
