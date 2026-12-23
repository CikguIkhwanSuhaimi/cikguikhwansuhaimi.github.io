cd /home/claude/t;python3 gv1.py; for f in us de; do timeout 240 python3 gv2.py $f 2>&1 | grep -v pejuang| tail -6 | cut -c1-200; done
python3 -c "
from PIL import Image
W=Image.new('RGB',(9*220,918))
for r,f in enumerate(('us','de')):
  for i in range(3):
    for j,p in enumerate((f'gv_{f}_{2*i}',f'gv_{f}_{2*i+1}',f'gd_{f}_{i}')):W.paste(Image.open(f'/tmp/{p}.png').convert('RGB').resize((220,459)),((i*3+j)*220,r*459))
W.save('/tmp/gv.png')"
