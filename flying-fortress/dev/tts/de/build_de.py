import json,re,sys
sys.path.insert(0,'.')
from fr import frag
from g1 import G
from g2 import G2
G.update(G2)
T=json.load(open('tmpl.json'));TL=list(T)
assert len(TL)==567
for i in (0,88,129,230,519,553,566):print(i,TL[i],'=>',G.get(i))
c=json.load(open('dcorp.json'))
NAMES='Willi|Otto|Hans|Heinz|Ernst|Karl|Fritz|Paul|Berta|Caesar|Dora|Emil|Anton'
places=json.load(open('places.json'))
P='|'.join(sorted((re.escape(p) for p in places),key=len,reverse=True))
RX=re.compile(r'\b('+NAMES+r')\b|\b('+P+r')\b|(?<![A-Za-z\-])(\d+)(?![A-Za-z])')
def tmpl(t):
    vals=[];
    def f(m):
        if m.group(1):vals.append(('N',m.group(1)));return '{N}'
        if m.group(2):vals.append(('P',m.group(2)));return '{P}'
        vals.append(('D',m.group(3)));return '{D}'
    return RX.sub(f,t),vals
idx={k:i for i,k in enumerate(TL)}
def de_of(t):
    if len(t.split())<=3:
        f=frag(t)
        if f is not None:return f
    x,vals=tmpl(t)
    i=idx.get(x)
    if i is None or G.get(i) is None:return None
    g=G[i]
    for typ,v in vals:
        j=g.find('{'+typ+'}')
        if j<0:continue
        g=g[:j]+v+g[j+3:]
    return g
out=[];miss=0
for s,t,o in c:
    d=de_of(t)
    if d is None:miss+=1;continue
    out.append([s,t,d])
# tambahan khusus DE: tempat BoB, nama kru baharu, ayat enjin He 111
DEP=['Tangmere','Westhampnett','Kenley','Biggin Hill','Croydon','Hornchurch','North Weald','Northolt','Debden','Duxford','Middle Wallop','Manston','Hawkinge','Gravesend','Exeter','Filton','CAP GRIS-NEZ','DOVER','DUNGENESS','BEACHY HEAD','London','Dover','Portland','Southampton','Bristol','Thames Haven']
ROOK=['Kurt','Werner','Helmut','Gerhard','Gunter','Rolf','Horst','Dieter','Erich','Franz','Josef','Rudi','Bruno','Walter']
CREWS=['Willi','Otto','Hans','Heinz','Karl']
have={(s,t) for s,t,d in out}
def add(s,t,d):
    if (s,t) not in have:have.add((s,t));out.append([s,t,d])
for s,t,o in c:
    x,vals=tmpl(t)
    if any(v[0]=='P' for v in vals) and len(vals)==1:
        for p in DEP:
            t2=x.replace('{P}',p);d=de_of(x.replace('{P}',places[0]))
            if d:add(s,t2,d.replace(places[0],p))
    if len(t.split())<=1 and t.rstrip(',.?') in places:
        for p in DEP:add(s,p+t[len(t.rstrip(',.?')):],p+t[len(t.rstrip(',.?')):])
for sp in CREWS+['Pilot']:
    for n in ROOK+CREWS:add(sp,n,n)
    for n in ROOK:
        for suf in ',.?!':add(sp,n+suf,n+suf)
# templat {N} tunggal: tambah nama rookie
for s,t,o in c:
    x,vals=tmpl(t)
    if [v[0] for v in vals]==['N'] and vals[0][1] in CREWS:
        for n in ROOK:
            d=de_of(t)
            if d:add(s,x.replace('{N}',n),d.replace(vals[0][1],n))
EX=[
 ('Pilot','The left engine is on fire! Hit the extinguisher!','Der linke Motor brennt! Feuerlöscher an!'),('Pilot','The right engine is on fire! Hit the extinguisher!','Der rechte Motor brennt! Feuerlöscher an!'),
 ('Pilot','The left engine is out. We cannot hold height on one engine.','Der linke Motor ist ausgefallen. Mit einem Motor halten wir die Höhe nicht.'),('Pilot','The right engine is out. We cannot hold height on one engine.','Der rechte Motor ist ausgefallen. Mit einem Motor halten wir die Höhe nicht.'),
 ('Pilot','Fire is out. Feathering the left engine.','Feuer ist aus. Linke Luftschraube auf Segelstellung.'),('Pilot','Fire is out. Feathering the right engine.','Feuer ist aus. Rechte Luftschraube auf Segelstellung.'),
 ('Pilot','The left engine is running rough. She will have to do.','Der linke Motor läuft unrund. Es muss gehen.'),('Pilot','The right engine is running rough. She will have to do.','Der rechte Motor läuft unrund. Es muss gehen.'),
 ('Pilot','The left engine is starving! Out of fuel!','Der linke Motor bekommt keinen Kraftstoff mehr! Leer!'),('Pilot','The right engine is starving! Out of fuel!','Der rechte Motor bekommt keinen Kraftstoff mehr! Leer!'),
 ('Pilot','The left engine sounds different. I am watching it.','Der linke Motor klingt anders. Ich behalte ihn im Auge.'),('Pilot','The right engine sounds different. I am watching it.','Der rechte Motor klingt anders. Ich behalte ihn im Auge.'),
]
for w in ['Berta','Caesar','Dora','Emil']:
    for side in ('left','right'):
        EX+= [(w,f'The {side} engine is on fire!',f'Der {"linke" if side=="left" else "rechte"} Motor brennt!'),(w,f'The {side} engine is out!',f'Der {"linke" if side=="left" else "rechte"} Motor ist ausgefallen!'),
              (w,f'Aborting. The {side} engine is running rough. Returning to base.',f'Wir brechen ab. Der {"linke" if side=="left" else "rechte"} Motor läuft unrund. Ich kehre zum Platz zurück.')]
for sp in CREWS+['Pilot']:
    EX+=[(sp,'The left engine','Der linke Motor'),(sp,'The right engine','Der rechte Motor')]
from fr import ST,POS
for nm,pos in [('Willi','Dorsal'),('Otto','Ventral'),('Hans','Left beam'),('Heinz','Right beam'),('Karl','Nose'),('You','Dorsal'),('You','Ventral'),('You','Left beam'),('You','Right beam'),('You','Nose')]:
    for en,de in ST.items():EX.append((nm,f'{pos}, {en}',f'{POS[pos]}, {de}'))
for s,t,d in EX:add(s,t,d)
print('lines',len(out),'missing',miss)
json.dump(out,open('de_lines.json','w'),ensure_ascii=False)
