import json,sys
S=open('/tmp/nw.py').read().split('S="')[1].split('"\n')[0]
def go(b,x=''): return S+"ensureCamp();if(!camp.offers)genOffers();launch(camp.offers[0],1,1);beginForm(true);SIM(20);bombDropped=true;bombPct=%d;bombT=0;mis.recalled=0;%sendMission('home');SIM(5);const N=camp.war.news.slice(-1)[0];return JSON.stringify(N)"%(b,x)
tab=S+"BSU.tab='news';WRL.i=undefined;showBase();return new Promise(r=>r())&&[...document.querySelectorAll('.npr h2,.npr h4')].map(e=>e.textContent).join(' | ')"
sc=lambda y:S+"$('screen').scrollTop=%d;return 1"%y
C=[["m1",go(83,"mis.sec=1;")],["t1",tab],["t1b",sc(620)],["m2",go(75)],["t2",tab],["t2b",sc(620)],["m3",go(0,"mis.home=1;bombDropped=false;")],["t3",tab],["t3b",sc(620)],["t3c",sc(1300)]]
json.dump(C,open('/tmp/nw2.json','w'))
