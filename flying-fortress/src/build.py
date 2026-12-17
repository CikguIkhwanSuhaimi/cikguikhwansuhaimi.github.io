# Gabung src/ -> index.html (satu fail, satu IIFE). Edit src/js/*.js, jalankan: python3 /home/claude/kubu/build.py
import sys
S='/home/claude/kubu/src'
shell=open(f'{S}/shell.html').read()
names=[l.strip() for l in open(f'{S}/order.txt') if l.strip()]
code=''.join(open(f'{S}/js/{n}.js').read() for n in names)
assert shell.count('<!--MAIN-->')==1
out=shell.replace('<!--MAIN-->','<script>\n(()=>{\n'+code+'})();\n</script>')
open('/home/claude/kubu/index.html','w').write(out)
print('built',len(out),'bytes from',len(names),'files')
