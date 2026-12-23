import sys
from PIL import Image
import os
f=sys.argv[1];W=Image.new('RGB',(13*180,2*376))
for i in range(26):
    p=f'/tmp/kb_{f}_{i}.png'
    if os.path.exists(p):W.paste(Image.open(p).convert('RGB').resize((180,376)),(i%13*180,i//13*376))
W.save(f'/tmp/kbm_{f}.png')
