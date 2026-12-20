#!/bin/bash
# corpus penuh = corpus.py (regex) + js/ex.js (acorn: template, serpihan, nama lapangan, nombor)
cd /home/claude/tts && python3 corpus.py >/dev/null && (cd js && node ex.js) && python3 -c "
import json
c=json.load(open('corpus.json'));e=json.load(open('ex.json'))
seen=set();u=[]
for x in c+e:
    k=(x[0],x[1])
    if k in seen or not x[1].strip():continue
    seen.add(k);u.append([x[0],x[1]])
K={'Hank','Jack','Zeke','Eddie','Walt','Frank','Ray','Dan','Eagle','Falcon','Swallow','Hawk','Pilot','Mustang','You','Control'}
u=[x for x in u if x[0] in K]
json.dump(u,open('corpus.json','w'));print(len(u))"
