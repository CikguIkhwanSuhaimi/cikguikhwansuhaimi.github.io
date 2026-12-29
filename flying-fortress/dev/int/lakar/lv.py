import json,sys
a=json.load(open('/tmp/lk.json'));s=a[0][1];i=s.index('const N=');j=s.index(',C=document')
L=eval(sys.argv[1])
s=s[:i]+'const N='+json.dumps(L)+s[j:]
s=s.replace('const K=lkMk(77+i);','const K=lkMk(77+i*13);LKC=n[1];').replace('LKSN[n]','LKSN[n[0]]').replace("fillText(n,","fillText(n[0]+' '+JSON.stringify(n[1]),").replace('window.LKE||\'\')+n+','window.LKE||\'\')+n[0]+')
json.dump([['a',s],a[1]],open('/tmp/lv.json','w'))
