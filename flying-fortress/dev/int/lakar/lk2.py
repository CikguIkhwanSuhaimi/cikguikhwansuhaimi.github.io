import json,sys
N=sys.argv[1].split(',')
a=json.load(open('/tmp/lk.json'))
s=a[0][1];i=s.index('const N=');j=s.index(',C=document')
s=s[:i]+'const N='+json.dumps(N)+s[j:]
s=s.replace('w=504,h=252','w=700,h=350').replace('w*4','w*2').replace('N.length/4','N.length/2').replace('i%4*w,(i/4|0)','i%2*w,(i/2|0)').replace('.85)','.8)')
json.dump([['a',s],a[1]],open('/tmp/lk2.json','w'))
