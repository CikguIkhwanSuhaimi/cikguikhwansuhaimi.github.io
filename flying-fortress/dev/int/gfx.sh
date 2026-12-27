# gfx.sh tag  -> /tmp/G_<tag>_<fac>.png
cd /home/claude/t; for f in ${2:-us de};do rm -f /tmp/mn_${f}_*.png; python3 mn.py $f /tmp/gfx.json 760 430 | cut -c1-300; python3 - $1 $f <<'P'
import sys,json
from PIL import Image
t,f=sys.argv[1:];n=len(json.load(open('/tmp/gfx.json')));s=Image.new('RGB',(1530,((n+1)//2)*434))
for i in range(n):s.paste(Image.open(f'/tmp/mn_{f}_{i}.png').convert('RGB'),((i%2)*766,(i//2)*434))
s.save(f'/tmp/G_{t}_{f}.png')
P
done
