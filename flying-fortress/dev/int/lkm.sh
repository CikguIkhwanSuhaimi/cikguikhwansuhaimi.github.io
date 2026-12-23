cd /home/claude/t; for f in us de; do timeout 280 python3 lk2.py $f 2>&1 | tail -22 | cut -c1-400; done
python3 -c "
from PIL import Image,os
" 2>/dev/null; python3 -c "
from PIL import Image
import os
W=Image.new('RGB',(14*165,688))
for r,f in enumerate(('us','de')):
  for i in range(14):
    p=f'/tmp/lk_{f}_{i}.png'
    if os.path.exists(p):W.paste(Image.open(p).convert('RGB').resize((165,344)),(i*165,r*344))
W.save('/tmp/lk.png')"
