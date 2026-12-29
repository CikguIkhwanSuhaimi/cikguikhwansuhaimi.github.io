f=$1;shift;cd /home/claude/t;L=""; for k in "$@";do python3 /tmp/b2.py $k; timeout 200 python3 mz.py $f /tmp/b2.json 412 760|grep -v "CON"|cut -c1-200|tail -12; for i in 3 4 5 6 9 12;do python3 -c "
from PIL import Image
im=Image.open('/tmp/mz_${f}_$i.png');im.crop((0,150,412,620)).save('/tmp/C${k}_$i.png')";L="$L /tmp/C${k}_$i.png";done;done; python3 /tmp/gs.py /tmp/o.png 412 470 4 $L
