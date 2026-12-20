import re,json,itertools
s=open('/home/claude/kubu/index.html').read()
CREWN=['Hank','Jack','Zeke','Eddie','Walt','Frank','Ray','Dan']
WINGS=['Eagle','Falcon','Swallow','Hawk']
TNE=['Top','Ball','Left waist','Right waist','Tail','Chin','Cheek','Radio room']
ALIAS={'Fortress 1':'Pilot','Air-Sea Rescue':'Mustang','Bombardier':'Frank','Navigator':'Ray','Intercom':'Dan'}
def spk(x):return ALIAS.get(x,x)
C=set()
def add(sp,t):
    t=t.strip()
    if t:C.add((spk(sp),t))
lits=re.findall(r"'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`",s)
for a,b in lits:
    t=(a or b).replace("\\'","'")
    m=re.match(r"^([A-Z][A-Za-z\-]*(?: [0-9])?): (.+)$",t,re.S)
    if m and '${' not in t and m.group(1) in CREWN+WINGS+['Pilot','Mustang','Walt','Navigator','Bombardier','Fortress 1','Air-Sea Rescue','You','Intercom','Control']:
        add(m.group(1),m.group(2))
# bombardier with % -> strip
for sp,t in list(C):
    pass
# pick fragments with variable speakers
for m in re.finditer(r"\$\{([\w.\[\]+]+)\}: \$\{pick\(\[(.*?)\]\)\}",s,re.S):
    who=m.group(1)
    frs=[(a or b) for a,b in re.findall(r"'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`",m.group(2))]
    frs=[f for f in frs if '${' not in f]
    if who.startswith('CREW[i]'):continue
    sps=WINGS if who in('T.name','w.name') else CREWN
    for sp in sps:
        for f in frs:add(sp,f)
# explicit combos
for sp in WINGS:
    for a in ['We are hit bad!','We are going down!','Losing control!']:
        for b in ['Crew bailing out!','Spinning! Cannot get out!']:add(sp,a+' '+b)
    for n in range(1,5):
        add(sp,f'Number {n} is on fire!');add(sp,f'Number {n} is out!')
    for t in ['Fire is out.','Fire is spreading to the wing!','Tank is leaking!','The wing burned through!','Fuselage is breaking up!','Bomb hit! Aaa-','Engines are failing, I am falling behind! Do not leave me!']:add(sp,t)
for n in range(1,5):
    add('Pilot',f'Number {n} is on fire! Hit the extinguisher!');add('Pilot',f'Number {n} is out. We are slowing down.');add('Pilot',f'Fire is out. Feathering number {n}.')
for i,g in enumerate(CREWN):
    for e in ['clear.','eyes open.','ready.','nothing yet.','all quiet.']:add(g,f'{TNE[i]}, {e}')
    add(g,'I am hit! Not bad, I will keep going.');add(g,'Aaargh! I am badly hurt!');add('Dan',f'{g}... {g}, answer! No response.')
add('Frank','Good hits on the target!')
# airfield zones
names=set(re.findall(r"GLA\('([^']+)'",s))
i0=s.index('let AFS=[');i1=s.index('];',i0);names|=set(re.findall(r"nm:'([^']+)'",s[i0:i1]))
for n in names:add('Ray',f'Entering the {n} zone. Enemy radar is active.')
# bandit chunks per crew
for g in CREWN:
    for t in ['Bandit,','Fighter','Bogey at','Enemy fighter,','Got one on the','Heads up,','coming in!','Watch it!','closing fast!']:add(g,t)
    for e in ['high','level','low']:
        for p in ['!',',']:add(g,e+p)
    for n in range(1,13):add(g,f"{n} o'clock");add(g,str(n))
vm=re.search(r'/\*VOC\*/const VOC=(.*?);/\*ENDVOC\*/',s,re.S)
VOC=json.loads(vm.group(1))
chunks=set(VOC['op'])|set(VOC['tl'])
for L in VOC['fm'].values():chunks|=set(L)
for g in CREWN:
    for c in chunks:add(g,c)
json.dump(sorted(C),open('corpus.json','w'),indent=0)
from collections import Counter
print(len(C),Counter(x[0] for x in C))
print(len(names))
