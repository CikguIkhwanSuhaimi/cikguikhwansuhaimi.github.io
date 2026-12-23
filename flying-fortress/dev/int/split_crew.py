import json
J=json.load(open('/home/claude/int/crewgeo.json'))
for f,x in(('us','de_sit_l'),('de','us_sit_l')):
    o={k.replace('gunhi','gun'):v for k,v in J.items() if k.startswith(f+'_') or k==x};json.dump(o,open(f'/home/claude/kubu/crew{f}.json','w'),separators=(',',':'))
