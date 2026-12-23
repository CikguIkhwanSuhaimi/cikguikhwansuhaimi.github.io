import sys
from PIL import Image,ImageDraw
W=Image.new('RGB',(5*400,3*280))
for n in range(13):
    im=Image.open(f'/tmp/kr_{sys.argv[1]}_{n}.png').convert('RGB').resize((400,280));ImageDraw.Draw(im).text((4,4),str(n),fill=(255,255,0));W.paste(im,(n%5*400,n//5*280))
W.save(f'/tmp/krm_{sys.argv[1]}.png')
