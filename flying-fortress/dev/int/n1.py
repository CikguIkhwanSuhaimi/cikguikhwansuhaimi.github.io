D='/home/claude/kubu/src/js/'
def ed(f,L):
    s=open(D+f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(D+f,'w').write(s)
ed('mission.js',[
("function afStrength(a){return afInfo(a.nm).str*reinf(a);}","function afStrength(a){return afInfo(a.nm).str*reinf(a)*wrMul(a.nm);}"),
("I.str=clamp(I.str+(1-I.str)*.12-L*.045,","I.str=clamp(I.str+(1-I.str)*.12*wrRep()-L*.045,"),
("const bFlak=()=>2.8*(1+","const bFlak=()=>wrFlk()*2.8*(1+"),
("  try{intelUpdate(notes);}catch(e){}","  try{intelUpdate(notes);}catch(e){}"),
("  ensureCamp();\n  const tg0=(mis&&camp.tg[mis.t])||0;","  ensureCamp();try{wrEnd(lostP,alive);BSU.tab='news';WRL.i=undefined;}catch(e){console.error(e);}\n  const tg0=(mis&&camp.tg[mis.t])||0;"),
])
ed('main.js',[("updateBullets(dt);plStep(dt);","updateBullets(dt);plStep(dt);wrStep(dt);")])
ed('ui.js',[("['rec','RECORDS',0]]","['news','NEWS',wrS().news.length&&!wrS().rd],['rec','RECORDS',0]]"),
("  const T={};\n  T.ship=","  const T={};if(q==='news')T.news=wrTab();\n  T.ship=")])
ed('radio.js',[("replace(/_(x|c|n|t)$/,'')","replace(/_(x|c|n|t|w)$/,'')")])
s=open('/home/claude/kubu/src/shell.html').read()
a="grid-template-columns:3fr 3fr 4.3fr 4fr;gap:3px";assert s.count(a)==1
s=s.replace(a,"grid-template-columns:2.6fr 3fr 4.9fr 3.1fr 4.5fr;gap:2px").replace("padding:0 2px;border:0;background:none;color:var(--dim);font-size:14.5px;letter-spacing:.7px","padding:0 1px;border:0;background:none;color:var(--dim);font-size:clamp(13px,3.6vw,14.5px);letter-spacing:.2px")
open('/home/claude/kubu/src/shell.html','w').write(s)
o=open('/home/claude/kubu/src/order.txt').read().split('\n');o.insert(o.index('sebab')+1,'berita');open('/home/claude/kubu/src/order.txt','w').write('\n'.join(o))
