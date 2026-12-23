# atlas dalaman 2048 px: tolok, meter dan tulisan peti dilukis semula tajam (dulu petak 256 px, nampak pixel dari mata kru). Jalankan selepas gen_b17/gen_he
import numpy as np,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
rng=np.random.default_rng(11);S=4;T=512
def dials(col,n,seed):
    r_=np.random.default_rng(seed);im=Image.new('RGB',(T*S//2,)*2,col);k=S//2;q=ImageDraw.Draw(im);W=T*k
    nz=Image.fromarray((r_.random((W//4,W//4))*255).astype('uint8')).resize((W,W),Image.BICUBIC).filter(ImageFilter.GaussianBlur(3));im=Image.composite(Image.new('RGB',(W,W),tuple(int(c*1.22) for c in col)),im,nz.point(lambda v:int(v*.5)));q=ImageDraw.Draw(im)
    s=W/n;L=lambda a,r,x,y:(x+np.cos(a)*r,y+np.sin(a)*r)
    for i in range(n+1):
        if 0<i<n:q.line([0,i*s,W,i*s],fill=tuple(int(c*.72) for c in col),width=2*k//2+1)
    for r in range(n):
        for c in range(n):
            x=(c+.5)*s;y=(r+.5)*s;R=s*.355
            if (r+c)%3==2:
                for u in(-.19,.19):
                    a=x+u*s;rr=R*.36;q.ellipse([a-rr*1.25,y-rr*1.25,a+rr*1.25,y+rr*1.25],fill=(28,28,27),outline=(96,96,92),width=k)
                    for t in range(0,360,30):A=np.radians(t);q.line([*L(A,rr*1.08,a,y),*L(A,rr*1.22,a,y)],fill=(170,170,160),width=k)
                    q.ellipse([a-rr*.8,y-rr*.8,a+rr*.8,y+rr*.8],fill=(16,16,16),outline=(60,60,58),width=k);A=r_.random()*6.28;q.line([*L(A,rr*.2,a,y),*L(A,rr*.75,a,y)],fill=(235,232,215),width=2*k)
                q.rounded_rectangle([x-s*.30,y+R*.74,x+s*.30,y+R*.98],k*2,fill=(150,148,138),outline=(70,70,66),width=k)
                for j in range(9):q.line([x-s*.25+j*s*.055,y+R*.86,x-s*.25+j*s*.055+s*.034*r_.random()+s*.008,y+R*.86],fill=(40,40,38),width=2*k)
            else:
                q.ellipse([x-R*1.10,y-R*1.10,x+R*1.10,y+R*1.10],fill=(22,22,21),outline=(74,74,70),width=2*k);q.ellipse([x-R,y-R,x+R,y+R],fill=(9,9,10),outline=(128,126,118),width=2*k)
                for t in range(4):A=np.radians(45+90*t);p=L(A,R*1.22,x,y);z=2.6*k;q.ellipse([p[0]-z,p[1]-z,p[0]+z,p[1]+z],fill=(120,118,108));q.line([p[0]-z*.7,p[1]-z*.7,p[0]+z*.7,p[1]+z*.7],fill=(50,50,48),width=k)
                g=r_.random()<.3
                for j in range(31):
                    A=np.radians(120+j*10);big=j%5==0;q.line([*L(A,R*(.70 if big else .80),x,y),*L(A,R*.91,x,y)],fill=(236,232,212) if big else (168,166,154),width=(2 if big else 1)*k)
                if g:q.arc([x-R*.62,y-R*.62,x+R*.62,y+R*.62],150,215,fill=(80,140,70),width=3*k);q.arc([x-R*.62,y-R*.62,x+R*.62,y+R*.62],35,60,fill=(170,40,30),width=3*k)
                q.line([x-R*.24,y+R*.36,x+R*.24,y+R*.36],fill=(150,148,138),width=k);q.line([x-R*.16,y+R*.46,x+R*.16,y+R*.46],fill=(120,118,110),width=k)
                A=np.radians(120+r_.random()*270);a,b=L(A+1.571,R*.045,x,y),L(A-1.571,R*.045,x,y);q.polygon([a,L(A,R*.82,x,y),b,L(A+3.1416,R*.20,x,y)],fill=(246,238,212));z=R*.095;q.ellipse([x-z,y-z,x+z,y+z],fill=(58,58,56),outline=(110,110,104),width=k)
                q.arc([x-R*.90,y-R*.90,x+R*.90,y+R*.90],200,262,fill=(46,50,54),width=3*k)
    for p in[(7*k*2,)*2,(W-14*k,14*k),(14*k,W-14*k),(W-14*k,W-14*k)]:z=6*k;q.ellipse([p[0]-z,p[1]-z,p[0]+z,p[1]+z],fill=(140,138,130));q.line([p[0]-z*.7,p[1],p[0]+z*.7,p[1]],fill=(60,60,56),width=2*k)
    return im.resize((T,T),Image.LANCZOS)
for f in('us','de'):
    a=Image.open(f'int_{f}.png').convert('RGB')
    if a.size[0]!=1024:a=Image.open(f'int_{f}_1k.png').convert('RGB')
    else:a.save(f'int_{f}_1k.png')
    b=a.resize((2048,2048),Image.LANCZOS);put=lambda i,im:b.paste(im,((i%4)*T,(i//4)*T))
    put(7,dials((46,46,44),3,5 if f=='us' else 21));put(8,dials((40,42,40),4,9 if f=='us' else 33))
    c=b.crop(((9%4)*T,(9//4)*T,(9%4+1)*T,(9//4+1)*T));q=ImageDraw.Draw(c);base=c.getpixel((250,60));m=c.crop((40,60,470,130)).resize((430,130));c.paste(m,(50,185));F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',54)
    for y,t in((190,'CAL .50 M2'),(254,'265 ROUNDS')):q.text((58,y),t,fill=(44,40,33),font=F)
    put(9,c);b=b.quantize(256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG);b.save(f'int_{f}.png',optimize=True);print(f,b.size)
