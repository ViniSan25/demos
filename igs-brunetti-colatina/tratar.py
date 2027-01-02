from PIL import Image,ImageDraw,ImageFilter,ImageEnhance,ImageChops
import sys,os
D=os.path.dirname(os.path.abspath(__file__))+'/originais/';T=D+'tratadas/';k=4073/2576
im=Image.open(D+'f3.jpg').convert('RGB')
def tampa(im,r,c=(196,202,210)):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle(r,radius=max(1,(r[3]-r[1])//6),fill=255)
    m=m.filter(ImageFilter.GaussianBlur(max(.6,(r[3]-r[1])/25)));im.paste(Image.new('RGB',im.size,c),(0,0),m)
for a,b,c,d in [(472,624,553,657),(864,625,931,654),(1110,617,1171,645),(1365,616,1416,641),(1580,611,1627,635),(1879,604,1927,629),(2172,621,2230,646)]:
    tampa(im,[round(v*k) for v in (a,b,c,d)],(150,156,164))
base=im
ap=ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(.34)).enhance(.7)
g=Image.new('RGB',im.size,0);d=ImageDraw.Draw(g)
F=[(405,587),(590,587),(800,597),(955,597),(1055,592),(1188,592),(1302,588),(1437,588),(1520,588),(1642,586),(1657,550),(2005,556),(2153,588),(2305,602)]
for s,cor in [(46,(120,92,40)),(15,(255,232,170))]:
    l=Image.new('RGB',im.size,0);q=ImageDraw.Draw(l)
    for x,y in F: q.ellipse([x*k-s*1.5*1.2,y*k-s,x*k+s*1.5*1.2,y*k+s],fill=cor)
    g=ImageChops.add(g,l.filter(ImageFilter.GaussianBlur(s*.9)))
ac=ImageChops.screen(ImageEnhance.Brightness(im).enhance(1.15),g)
ap.save(T+'apagada.png');ac.save(T+'acesa.png')
P={'linha.png':[(87,407,113,422),(272,408,299,423),(430,407,458,423),(651,414,684,431)],'torre.png':[(186,625,236,648)]}
def corta(f,b,s):
    a=Image.open(D+f).convert('RGB');X,Y=a.size;a=a.crop((int(b[0]*X),int(b[1]*Y),int(b[2]*X),int(b[3]*Y)));
    for r in P.get(s,[]): tampa(a,r)
    a.save(T+s);print(s,a.size);return a
corta('f4.png',(.15,.117,1,.835),'agua.png')
corta('insta2/123.jpg',(0,.313,1,.70),'linha.png')
corta('insta2/085.jpg',(0,.08,1,.565),'estrada.png')
corta('insta2/005.jpg',(0,.05,1,.62),'torre.png')
corta('insta2/121.jpg',(0,.18,1,1),'vermelha.png')
corta('insta2/101.jpg',(0,.10,.86,.79),'amarela.png')
corta('f1.jpg',(0,.18,1,.85),'patio.png')
corta('insta2/034.jpg',(.265,.445,.735,.69),'logo.png')
l=Image.open(T+'logo.png').point(lambda v:min(255,round(v*255/218)));l.save(T+'logo.png')
q=Image.new('RGB',(480,480),'white');q.paste(l.crop((165,125,625,350)),(10,128));q.save(T+'icone.png')
