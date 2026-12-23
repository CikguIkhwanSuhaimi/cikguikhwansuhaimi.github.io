s=open('/home/claude/t/q1.py').read()
s=s.replace('/home/claude/t/q2.py','/home/claude/t/hj2.py').replace('/tmp/q.js','/home/claude/t/hj.js')
open('/home/claude/t/hj1b.py','w').write(s)
