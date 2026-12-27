# lembaran gambar: s.py <fac> <n> <lebar petak> [lajur]
import sys
from PIL import Image
f,n,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);c=int(sys.argv[4]) if len(sys.argv)>4 else 3
L=[Image.open(f'/tmp/mn_{f}_{i}.png').convert('RGB') for i in range(n)];h=w*L[0].height//L[0].width
S=Image.new('RGB',(w*c,h*((n+c-1)//c)))
for i,m in enumerate(L):S.paste(m.resize((w,h)),((i%c)*w,(i//c)*h))
S.save('/tmp/q.png')
