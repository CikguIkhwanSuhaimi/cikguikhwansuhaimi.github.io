import sys
from PIL import Image
f=sys.argv[1];I=[int(x) for x in sys.argv[2].split(',')]
S=Image.new('RGB',(4*412,((len(I)+3)//4)*860))
for n,i in enumerate(I):
  a=Image.open('/tmp/mn_%s_%d.png'%(f,i));S.paste(a,((n%4)*412,(n//4)*860))
S.save(sys.argv[3])
