#!/bin/bash
# bina + gambar menu kedua-dua pihak -> /tmp/f.png
bash /home/claude/int/sync.sh|tail -1; python3 /home/claude/t/pe.py|head -4; cd /home/claude/t; rm -f /tmp/mn_us.png /tmp/mn_de.png
for f in ${2:-us de}; do timeout 280 python3 mn.py $f $1 $3 $4 2>&1 | tail -${5:-8} | cut -c1-600 & done; wait
python3 -c "
from PIL import Image,glob
" 2>/dev/null; python3 -c "
from PIL import Image;import os
a=[Image.open(p) for p in('/tmp/mn_us.png','/tmp/mn_de.png') if os.path.exists(p)];W=Image.new('RGB',(max(x.width for x in a),sum(x.height for x in a)));y=0
for x in a:W.paste(x,(0,y));y+=x.height
W.save('/tmp/f.png')"
