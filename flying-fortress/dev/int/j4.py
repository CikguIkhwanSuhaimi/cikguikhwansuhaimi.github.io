import json,re
b=open('/tmp/bot.js').read()
# langkah bot berasingan
i=b.index("let hi=0,A=0"); k=b.index("update(dt);}\n renderer.render=r;")
body=b[i:k].replace("update(dt);continue;","return;").replace("al+=dt;",";")
step="window.BST=()=>{const dt=1/30,m=RM.me,o=JL.o,sty=window.STY||'bush';let st=JL.bst||0,mn=99,al=0;const F=()=>{if(JL.kem){JL.auto=[0,0];if(JL.po!=='prone')jlPo('prone');JL.act=1;return;}"+body+"};F();JL.bst=st;};{const u0=update;update=function(d){if(JL.on&&!RM.ui&&RM.auto&&window.BOTON)BST();return u0(d);};}window.BOTON=1;"
C=json.load(open('/tmp/j1.json'))[:1]
C[0][1]+=b+step
run="RM.q=[];if(RM.on)rmStop();RM.err='';RM.sk=0;SG.res=null;state='down';dnCause='badan';endless=false;cur=%d;window.GR=undefined;window.STY='bush';window.PF=%s;rmStart();const V=RM.v,LG=[];let ld='';const j=J(()=>{const k=(RM.cap||'')+'|'+(RM.ui?RM.ui.t:JL.on?'ROAM'+JL.n:'');if(k!==ld){ld=k;LG.push(Math.round(RM.t)+':'+k);}return !RM.on||RM.t>1500;},1600);const miss=RM.q.filter(k=>!RMV.ix||!RMV.ix[k]);return LG.join(' ')+' || '+state+' day'+V.day+' met'+V.met+' cap'+V.cap+' hp'+Math.round(V.hp)+' mates'+V.mates.length+' t'+Math.round(RM.t)+(RM.err?' ERR '+RM.err:'')+(RM.on?' STUCK '+(RM.ui&&RM.ui.t):'')+' miss '+[...new Set(miss)].join('/')"
P=['{}',"{pick:['stream','quiet','raw','gun','look','rest','give']}","{pick:['ridge','back','tab','run','rest','rice','thank'],kit:['silk','bag','gun','mirror']}"]
for q in range(6):C.append([f'p{q}',run%(q%8,P[q%3])])
json.dump(C,open('/tmp/j4.json','w'))
S=json.load(open('/tmp/j1.json'))[:1];S+=[
['kawan',"window.__jls=5;GO(1,5);RM.v.kit.comp=1;const m=RM.me;for(const k of[1,2]){const A=rmFig(RMK.w,'us','u'+(k+1));A.mk=k+1;A.pit=0;A.mv=0;rmPut(A,m.p.x-1+k*.8,m.p.z+1+k,0);RM.fol.push(A);}for(const S of JL.S)S.A.p.z=-400;JL.auto=[0,1];Q(3);JL.auto=null;Q(.6);SC(1.0,5.2,1.6,.9);return INF()"],
['kawan2',"window.__cam=null;JL.auto=[0,1];jlPo('crouch');Q(2);return INF()"],
['hujan',"jlPo('stand');JL.wr={b:'pagi',k:1,on:1,a:1,dn:1};JL.wf=1;Q(1);return 'wet'+JL.wet"],
['senjapos',"GO(2,8);const o=JL.o;AT(o.ox-o.ps*9,o.oz+15,Math.atan2(-(o.ps*9),15),-.03);Q(.5);return INF()"],
['tawan',"const X=JL.it.find(q=>q.t==='CUT HIM LOOSE');if(!X)return 'tiada';const A=JL.ma;SC(2.4,2.6,1,.5,A);return 'ada'"],
['cengkam',"window.__cam=null;AT(JL.o.path(-20),-20,0);const S=JL.S[0];rmPut(S.A,RM.me.p.x+.3,-21.0,Math.PI);S.st='alert';S.ls=RM.t;S.vis=1;S.lx=RM.me.p.x;S.lz=-20;S.A.G.visible=true;const a=RM.auto;RM.auto=null;Q(.5);RM.auto=a;SC(1.4,2.8,1.2,1);return (RM.ui&&RM.ui.t)"],
['tangkap',"RM.auto=null;Q(3);SC(1.2,3.4,1.4,.7);return RM.cap+RM.v.cap"]]
S[0][1]+=json.load(open('/tmp/j2.json'))[1][1].split('GO(0')[0]
json.dump(S,open('/tmp/j5.json','w'))
