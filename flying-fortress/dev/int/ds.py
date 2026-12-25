import json,sys;sys.path.insert(0,'/tmp');from cv import *
de=sys.argv[1]=='de'
b=SET[:]
b.append(['s',PIL.replace('===8','===7' if not de else '===8')+"""let T0=0;const pn=performance.now.bind(performance);window.SIM=0;performance.now=()=>SIM*1000+1e6;
window.CL=t=>{SIM+=1/30;fighters.length=0;bandits&&0;adv(1);};rstate='out';rs=sT+1;window.HI={};window.LN=[];const os=saySub;return 's'""".replace("bandits&&0;","").replace("const os=saySub;","")])
b.append(['trace',"""let o='C '+saC().toFixed(2)+' L'+(routeL-sT).toFixed(0),n=0,al=[];while(state==='play'&&n<30*700){CL();n++;for(const A of ACT){const q=A.cur;if(q&&q!==A._q){A._q=q;const D=DK.T[A.k];if(D&&D.g&&D.T===q||SH&&(q===SH.T1||q===SH.T2)){(HI[A.k]=HI[A.k]||[]).push((n/30|0)+':'+(D&&D.T===q?D.g:SH.kind)+(AL<2950?'':'*'));}}}if(n%(DE?90:450)===0&&n<900||n%450===0)o+='\\n '+(n/30)+'s f'+saF().toFixed(2)+' AL'+AL.toFixed(0)+' ff'+ff.toFixed(1)+' fly'+SA.fly+' q'+[queue.length,flakRate.toFixed(2),WS.q.length,WS.tst,thBusy(),rutBomb(),TH.near,TH.wr,climbV].join('/')+' Jp'+krAct(1).s.toFixed(1);}
o+='\\nstate '+state+' t'+(n/30);for(const k in HI)o+='\\n '+k+' '+HI[k].join(' ');return o+'\\nsaid '+Object.keys(SA.said)"""])
json.dump(b,open('/tmp/ds.json','w'))
