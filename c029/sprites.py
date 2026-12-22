import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
def germ(x,y,s,c,r=0):
    return f'<g filter="url(#sh)" transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M52,0 q18,-14 30,2 t28,0 M50,14 q18,14 32,4" fill="none" stroke="{PAP}" stroke-width="15" stroke-linecap="round"/><path d="M52,0 q18,-14 30,2 t28,0 M50,14 q18,14 32,4" fill="none" stroke="{c}" stroke-width="7" stroke-linecap="round"/><rect x="-62" y="-36" width="124" height="72" rx="36" fill="{c}" stroke="{PAP}" stroke-width="9"/><circle cx="-30" cy="-6" r="11" fill="{PAP}"/><circle cx="2" cy="-6" r="11" fill="{PAP}"/><circle cx="-28" cy="-5" r="5" fill="{INK}"/><circle cx="4" cy="-5" r="5" fill="{INK}"/><path d="M-24,14 q10,8 20,0" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/></g>'
def tiles(x,y,w,h,a,b,s,gap):
    o=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{b}"/>'
    for i in range(int(w//s)+1):
        for j in range(int(h//s)+1):
            X,Y=x+i*s,y+j*s;W,H=min(s-gap,x+w-X),min(s-gap,y+h-Y)
            if W>0 and H>0:o+=f'<rect x="{X}" y="{Y}" width="{W}" height="{H}" fill="{a}"/>'
    return o
def swatch(y,lab,fill,seed):
    x,w,h=70,400,190;r=random.Random(seed);p=torn(x-14,y-14,w+28,h+28,PAP,seed,-.8,'tblr',5)
    if lab=='TILE':p+=tiles(x,y,w,h,'#9fd0e8','#f5f1e8',64,7)
    elif lab=='STEEL':
        p+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#a9adb5"/>'+''.join(f'<path d="M{x},{y+i} h{w}" stroke="{r.choice(["#8d929b","#c9ccd2","#bcc0c7"])}" stroke-width="2"/>' for i in range(3,h,5))+f'<path d="M{x+120},{y} l70,0 l-90,{h} l-70,0Z" fill="#fff" opacity=".28"/>'
    else:
        p+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#8c3b4a"/>'
        for _ in range(1500):
            a,b=x+4+r.random()*(w-10),y+10+r.random()*(h-12);p+=f'<path d="M{a:.0f},{b:.0f} l{r.uniform(-5,5):.0f},{-r.uniform(5,11):.0f}" stroke="{r.choice(["#a94e5e","#752f3d","#c06a78"])}" stroke-width="3"/>'
    return p+strip(x+16,y+h-62,210,72,lab,52,INK,PAP,seed+3,-2)
watch=f'<g filter="url(#sh2)"><rect x="-22" y="-196" width="44" height="50" fill="{INK}"/><rect x="-44" y="-214" width="88" height="34" rx="8" fill="{RED}"/><circle r="156" fill="{PAP}"/><circle r="143" fill="{INK}"/><circle r="122" fill="{PAP}"/>'+''.join(f'<path d="M0,-116 V{-88 if i%3==0 else -102}" stroke="{INK}" stroke-width="{9 if i%3==0 else 5}" transform="rotate({i*30})"/>' for i in range(12))+'</g>'
drop=lambda x,y,s:f'<path filter="url(#sh)" transform="translate({x} {y}) scale({s})" d="M0,-60 C34,-14 44,6 44,28 A44,44 0 0 1 -44,28 C-44,6 -34,-14 0,-60Z" fill="{BLU}" stroke="{PAP}" stroke-width="9"/>'
floor=torn(-60,1105,1200,900,PAP,9,-1.2,'t',10)+g(tiles(-60,1130,1200,860,'#dfe9ea','#b9c9cb',150,9),'rotate(-1.2 540 1500)')
S=dict(
 bg1=bg('#14a098','#0d7a74',3,'u',900),floor=floor,h1=strip(70,190,560,150,'YOU DROP IT',118,INK,PAP,5,-2),h2=strip(225,350,745,150,'5-SECOND RULE?',110,YEL,INK,6,1.5),
 pizza=img('pizza.png',90,580,730,0),watch=g(watch,'translate(860 700)'),wait=strip(100,1240,860,140,"GERMS DON'T WAIT",104,RED,PAP,10,-2),
 g1=germ(0,0,1,'#7cc944'),g2=germ(0,0,1,'#b06be0'),
 bg2=bg('#7a4fd0','#5a35a6',4,'l',1150),rut=strip(70,190,650,150,'PUT TO THE TEST',104,PAP,INK,41,-2),
 cnt=torn(90,370,850,330,INK,42,1,'tblr',7),meas=strip(420,660,540,96,'MEASUREMENTS',72,YEL,INK,43,-1.5),
 s1=img('melon.png',60,830,330,0),s2=img('toast.png',410,850,240,0),s3=img('gummy.png',720,820,190,0),
 four=strip(90,1220,850,110,'4 FOODS · 4 FLOORS · 4 TIMES',66,RED,PAP,44,1),src1=strip(70,1570,650,64,'RUTGERS UNIVERSITY · 2016 STUDY',30,INK,PAP,45,.6,AB),
 bg3=bg('#ffc928','#f0a70c',13,'u',1080),mel=strip(70,190,620,150,'WATERMELON',122,INK,PAP,47,-2),melon=img('melon.png',10,390,700,-4),
 one=big(800,800,400,'&lt;1',RED,4),sec=strip(610,820,390,120,'SECOND',98,PAP,INK,48,2),card=torn(50,1060,980,320,PAP,18,-.6,'tblr',6)+tape(430,1037,190,-3),
 bg4=bg('#f48fb1','#dd5c8a',14,'l',1180),ride=strip(70,190,560,150,'GERMS RIDE',112,INK,PAP,51,-2),moi=strip(300,350,560,150,'MOISTURE',124,BLU,PAP,52,1.5),
 d1=drop(150,640,1.1),d2=drop(880,600,.8),d3=drop(540,610,.95),m2=img('melon.png',20,730,560,0),gum=img('gummy.png',690,760,270,0),
 most=strip(80,1240,440,120,'WET: MOST',92,RED,PAP,53,-2),least=strip(600,1240,410,120,'DRY: LEAST',84,PAP,INK,54,2),
 bg5=bg('#3f9a78','#2a7257',23,'u',1240),fl=strip(70,190,760,140,'FLOOR MATTERS TOO',92,INK,PAP,55,-2),
 w1=swatch(400,'TILE','',61),w2=swatch(670,'STEEL','',62),w3=swatch(940,'CARPET','',63),long=strip(90,1220,820,130,'LONGER = WORSE',112,YEL,INK,56,-1.5),
 bg6=bg('#14a098','#0d7a74',24,'l',900),rule=strip(95,250,860,170,'5-SECOND RULE',134,YEL,INK,57,-1.5),k1=mark('M130,390 L900,275',30,RED),k2=mark('M150,280 L890,395',30,RED),
 late=strip(80,1240,880,170,'5 SECONDS LATE',132,RED,PAP,58,-2))
render(S)
