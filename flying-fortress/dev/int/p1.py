import json,sys
C=json.load(open('/tmp/g1.json'))[:2]
C[1][1]=C[1][1].replace("GO(0,11)","GO(1,11);JL.out=1;JL.pn=999;JL.wr={b:'pagi',a:0}")
C[0][1]+="window.JBX=(k,i,sub,t,a,d,h,ly)=>{const S=JL.S.filter(q=>q.ro&&!q.tid&&!q.pt)[0];for(const q of JL.S)if(q!==S&&q.jb&&q.jb.k===k&&k!=='borak')q.jb=null,psLose(q),q.A.po='stand',q.A.wt0=99;psDrop(S);psSet(S,k,i||0);const j=S.jb;S.A.p.set(j.x,JL.o.h(j.x,j.z),j.z);S.A.ry=j.fx===undefined?0:Math.atan2(-(j.fx-j.x),-(j.fz-j.z));psSling(S);Q(.1);j.ph='turn';j.w=1.1;Q(.3);if(sub){S.sub=sub;psTake(S,{makan:'mangkuk',rokok:'rokok',bersih:'kain',tulis:'kertas'}[sub]||null);}j.d=60;AT(JL.o.ox+JL.o.ps*-20,JL.o.oz+16,0);Q(t||2.5);window.SS=S;SC(a,d||2.6,h||1.1,ly===undefined?.7:ly,S.A);return j.k+' '+j.ph+' po '+S.A.po;};"
J=[('masak',0,'',3,2.3),('duduk',0,'makan',3.2,2.6),('duduk',1,'rokok',3.6,2.4),('duduk',0,'bersih',3,2.4),('duduk',0,'tulis',3,2.5),('radio',0,'',3,-1.9),('peta',0,'',3,2.0),
('kayu',0,'',2.9,1.6),('kayu',0,'',3.6,1.6),('sapu',0,'',3,2.2),('air',0,'',2.0,1.9),('basuh',0,'',2.6,1.9),('borak',0,'',5,1.9),('teduh',1,'',5,2.7),('kencing',0,'',3,2.0),('ranting',0,'',1.8,1.8)]
for k,i,s,t,a in J:C.append([k+s,f"return JBX('{k}',{i},'{s}',{t},{a});"])
C.append(['tidur',"const S=JL.S.find(q=>q.tid);SC(-1.5,2.2,1.1,.1,S.A);return S.A.pit"])
C.append(['atas',"window.__cam=()=>{for(const m of RM.A)m.G.visible=true;const o=JL.o;camera.position.set(o.ox-o.ps*13,o.hp+7,o.oz+12);camera.lookAt(o.ox,o.hp,o.oz-1);camera.fov=55;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);jlFill(1);};Q(25);return JL.S.map(S=>S.jb?S.jb.k+':'+S.jb.ph:S.pt?'ronda':S.tw?'menara':S.guard?'pintu':'-').join(' ')"])
json.dump(C,open('/tmp/p1.json','w'))
