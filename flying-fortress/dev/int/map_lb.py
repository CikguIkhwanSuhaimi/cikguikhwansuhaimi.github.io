import json
T=json.load(open('wa/package/land-50m.json'));sx,sy=T['transform']['scale'];tx,ty=T['transform']['translate']
A=[]
for a in T['arcs']:
    x=y=0;o=[]
    for p in a:x+=p[0];y+=p[1];o.append((x*sx+tx,y*sy+ty))
    A.append(o)
def ring(r):
    o=[]
    for i in r:
        a=A[i] if i>=0 else A[~i][::-1];o+=a[1:] if o else a
    return o
W,E,S,N=107.0,136.6,-5.2,10.4
def clip(P):
    for f,ix in((lambda p:p[0]-W,0),(lambda p:E-p[0],0),(lambda p:p[1]-S,1),(lambda p:N-p[1],1)):
        o=[]
        for i in range(len(P)):
            a,b=P[i-1],P[i];da,db=f(a),f(b)
            if (da>=0)!=(db>=0):t=da/(da-db);o.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
            if db>=0:o.append(b)
        P=o
        if not P:return P
    return P
def dp(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];L=((b[0]-a[0])**2+(b[1]-a[1])**2)**.5 or 1e-9;m=0;k=0
    for i in range(1,len(P)-1):
        p=P[i];d=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L if L>1e-6 else ((p[0]-a[0])**2+(p[1]-a[1])**2)**.5
        if d>m:m=d;k=i
    return dp(P[:k+1],e)[:-1]+dp(P[k:],e) if m>e else [a,b]
def area(P):return abs(sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P))))/2
O=[]
for g in T['objects']['land']['geometries']:
    for poly in (g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]):
        P=clip(ring(poly[0]))
        if len(P)<4 or area(P)<.03:continue
        h=len(P)//2;P=dp(P[:h+1],.065)[:-1]+dp(P[h:]+[P[0]],.065)[:-1]
        if len(P)>=3:O.append([[round(x,2),round(y,2)] for x,y in P])
O.sort(key=lambda p:-area(p));print(len(O),sum(map(len,O)),[round(area(p),2) for p in O[:14]])
json.dump(O,open('land_lb.json','w'),separators=(',',':'));print(len(json.dumps(O,separators=(',',':'))))
from PIL import Image,ImageDraw
im=Image.new('RGB',(1000,760),(20,48,60));d=ImageDraw.Draw(im);X=lambda p:((p[0]-W)*37,(N-p[1])*37)
for P in O:d.polygon([X(p) for p in P],fill=(63,74,46),outline=(138,150,96))
for n,x,y in[('Morotai',128.32,2.05),('Noemfoor',134.87,-1.02),('Labuan',115.24,5.28),('Sandakan',118.06,5.9),('Miri',113.99,4.39),('Kuching',110.33,1.5),('Balikpapan',116.85,-1.27),('Tarakan',117.6,3.3),('Jolo',121,6.05),('Palembang',104.75,-2.9),('Singosari',112.65,-7.9),('Samarinda',116.8,-.4),('Muntok',105.16,-2.07)]:
    a=X((x,y));d.ellipse([a[0]-4,a[1]-4,a[0]+4,a[1]+4],fill=(255,190,70));d.text((a[0]+7,a[1]-5),n,fill=(255,240,200))
im.save('/tmp/map_lb.png')
