import sys,glob
from PIL import Image
F=sorted(glob.glob(f'/tmp/p2_{sys.argv[1]}_*.png'));I=[Image.open(f).convert('RGB') for f in F];w,h=I[0].size
S=Image.new('RGB',(w*len(I),h))
for i,x in enumerate(I):S.paste(x,(i*w,0))
S.resize((int(w*len(I)*.72),int(h*.72))).save(f'/tmp/sheet_{sys.argv[1]}.png')
