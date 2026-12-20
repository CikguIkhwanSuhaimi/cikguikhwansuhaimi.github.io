import json,re,sys
sys.path.insert(0,'/home/claude/mt');sys.path.insert(0,'.')
from mt import tr
from fr import frag
c=json.load(open('dcorp.json'))
PRE=[(r'\bchutes\b','parachutes'),(r'\bchute\b','parachute'),(r'\bbail out\b','jump out'),(r'\bBail out\b','Jump out'),(r'\bskipper\b','captain'),(r'\bSkipper\b','Captain'),
 (r'\bguys\b','boys'),(r'\bfellas\b','boys'),(r'\bRoger\b','Understood'),(r'\broger\b','understood'),(r'\bWilco\b','Will do'),(r'\bbandits\b','enemy fighters'),(r'\bBandits\b','Enemy fighters'),
 (r'\bbandit\b','enemy fighter'),(r'\bBandit\b','Enemy fighter'),(r'\bbogey\b','unknown aircraft'),(r'\bscramble\b','take off'),(r'\bscrambling\b','taking off'),(r'\bsplashed\b','shot down'),
 (r'\back-ack\b','flak'),(r'\bTommies\b','Englishmen'),(r'\bTommy\b','Englishman'),(r'\bKraut\b','Tommy'),(r'\bmilk run\b','easy mission'),(r'\bMilk run\b','Easy mission'),
 (r'\bgonna\b','going to'),(r'\bwanna\b','want to'),(r'\bain\'t\b','is not'),(r'\byeah\b','yes'),(r'\bYeah\b','Yes'),(r'\bnope\b','no'),(r'\bNope\b','No'),(r'\bkid\b','boy'),(r'\bKid\b','Boy')]
POST=[(r'\bBanditen\b','Indianer'),(r'\bBandit\b','Indianer'),(r'\bKämpfer\b','Jäger'),(r'\bKampfflugzeuge?\b','Jäger'),(r'\bKampfjets?\b','Jäger'),(r'\bKontrolle\b(?! verlier)','Gefechtsstand'),
 (r'\bKapitän\b','Herr Hauptmann'),(r'\bCrew\b','Besatzung'),(r'\bMannschaft\b','Besatzung'),(r'\bEngländer\b','Tommys'),(r'\bMotor\b','Motor'),(r'\bMesserschmitts\b','Messerschmitts'),
 (r'\bFeuerlöscher\b','Feuerlöscher'),(r'\bKumpel\b','Kamerad'),(r'\bLeute\b','Jungs'),(r'\bOkay\b','In Ordnung'),(r'\bokay\b','in Ordnung'),(r'\bHeinkels\b','Heinkel')]
def pre(t):
    for a,b in PRE:t=re.sub(a,b,t)
    return t
def post(t):
    for a,b in POST:t=re.sub(a,b,t)
    return t
def sents(t):return [x for x in re.split(r'(?<=[.!?])\s+',t) if x]
todo=[];res={}
for s,t,o in c:
    f=frag(t) if len(t.split())<=3 else None
    if f is not None:res[t]=f
    else:todo.append(t)
todo=sorted(set(todo));segs=sorted(set(x for t in todo for x in sents(pre(t))))
print('lines',len(todo),'segs',len(segs),flush=True)
out={}
B=64
for i in range(0,len(segs),B):
    ch=segs[i:i+B];r=tr(ch)
    for a,b in zip(ch,r):out[a]=b
    print(i,flush=True)
# klausa hilang: cuba lagi dengan pecah koma
redo=[a for a,b in out.items() if len(a.split())>=5 and len(b.split())<.5*len(a.split())]
if redo:
    parts=sorted(set(p.strip() for a in redo for p in re.split(r',\s*',a) if p.strip()))
    pr=dict(zip(parts,tr(parts)))
    for a in redo:out[a]=', '.join(pr[p.strip()] for p in re.split(r',\s*',a) if p.strip())
print('redo',len(redo))
for t in todo:res[t]=post(' '.join(out[x] for x in sents(pre(t))))
json.dump(res,open('de_tr.json','w'),ensure_ascii=False,indent=0)
