import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random
WAT='#4fb3e8';TEAL='#1f8f8a';SK='#e9b48c';CHR='#c9d1d6'
def phone(x,y,s,rot=0,wet=True,screen='#3a7bd5'):
    o=(f'<rect x="-150" y="-300" width="300" height="600" rx="46" fill="{INK}" stroke="{PAP}" stroke-width="14"/>'
       f'<rect x="-128" y="-270" width="256" height="520" rx="26" fill="{screen}"/>'
       f'<rect x="-50" y="-288" width="100" height="14" rx="7" fill="#2b2a30"/>'
       f'<circle cx="-70" cy="-180" r="34" fill="#ffcf24"/><rect x="-100" y="-110" width="200" height="22" rx="11" fill="#fff" opacity=".55"/><rect x="-100" y="-70" width="150" height="22" rx="11" fill="#fff" opacity=".4"/>'
       f'<rect x="-36" y="276" width="72" height="16" rx="8" fill="#55545c"/>')
    if wet:o+=''.join(f'<path transform="translate({a} {b}) scale({k})" d="M0,-30 C14,-8 22,6 22,16 A22,22 0 0 1 -22,16 C-22,6 -14,-8 0,-30Z" fill="#bfe8ff" stroke="{PAP}" stroke-width="5"/>' for a,b,k in [(-90,-40,1),(60,90,.8),(-30,170,.7),(95,-200,.6)])
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({rot}) scale({s})">{o}</g>'
def drops(pts,c='#bfe8ff'):
    return ''.join(f'<path filter="url(#sh)" transform="translate({a} {b}) scale({k}) rotate({r})" d="M0,-30 C14,-8 22,6 22,16 A22,22 0 0 1 -22,16 C-22,6 -14,-8 0,-30Z" fill="{c}" stroke="{PAP}" stroke-width="5"/>' for a,b,k,r in pts)
def sink():
    return (f'<g filter="url(#sh2)"><path d="M90,1020 H990 L930,1300 C900,1360 860,1380 800,1380 H280 C220,1380 180,1360 150,1300Z" fill="#f4f7f8" stroke="{PAP}" stroke-width="12"/>'
            f'<ellipse cx="540" cy="1040" rx="420" ry="46" fill="{WAT}" stroke="{PAP}" stroke-width="8"/>'
            f'<path d="M150,1040 q60,-20 120,0 t120,0 t120,0 t120,0 t120,0 t120,0" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/>'
            f'<path d="M760,1020 V880 C760,830 800,800 850,800 H900 V840 H850 C820,840 805,856 805,880 V1020Z" fill="{CHR}" stroke="{PAP}" stroke-width="10"/></g>')
def splash(x,y): return drops([(x-170,y-40,1.1,-40),(x-90,y-120,.9,-15),(x+10,y-160,1,0),(x+110,y-110,.9,20),(x+180,y-30,1.1,40)])
def grain_field(n,x0,y0,w,h,seed,k=1):
    r=random.Random(seed);o=''
    for _ in range(n):
        a,b,t=x0+r.random()*w,y0+r.random()*h,r.randint(0,180)
        o+=f'<ellipse cx="{a:.0f}" cy="{b:.0f}" rx="{15*k:.0f}" ry="{6*k:.0f}" fill="#fffdf6" stroke="#b9ad95" stroke-width="2.5" transform="rotate({t} {a:.0f} {b:.0f})"/>'
    return o
def bowl(x,y,s,c='#e0261c'):
    o=(f'<path d="M-260,-10 C-200,-120 200,-120 260,-10Z" fill="#fffdf6" stroke="{PAP}" stroke-width="10"/>'+grain_field(70,-230,-110,460,100,7)+
       f'<path d="M-290,-20 H290 C280,140 160,220 0,220 C-160,220 -280,140 -290,-20Z" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-240,40 H240" stroke="#fff" stroke-width="12" stroke-dasharray="30 22" opacity=".7"/><rect x="-90" y="214" width="180" height="34" rx="10" fill="{c}" stroke="{PAP}" stroke-width="8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def sponge(x,y,s,c='#ffd84a',wet=0):
    r=random.Random(int(x+y));holes=''.join(f'<ellipse cx="{r.randint(-130,130)}" cy="{r.randint(-60,60)}" rx="{r.randint(8,16)}" ry="{r.randint(6,12)}" fill="#d9a92a"/>' for _ in range(16))
    o=f'<rect x="-160" y="-85" width="320" height="170" rx="26" fill="{c}" stroke="{PAP}" stroke-width="12"/>'+holes
    if wet:o+=drops([(-110,120,.7,0),(10,140,.8,0),(120,115,.6,0)])
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def swirl(x,y,k=1,c=PAP):
    return ''.join(mark(f'M{x},{y+i*70*k} c{60*k},{-40*k} {140*k},{-40*k} {170*k},0 s{-50*k},{60*k} {-90*k},{20*k}',14,c) for i in range(3))
def podium():
    o='';cols=[('#2457d6','AIR'),('#9a9aa3',''),('#9a9aa3',''),('#e0261c','RICE')]
    hs=[470,340,250,110];xs=[100,330,560,790]
    for (c,l),h,xx in zip(cols,hs,xs):
        o+=torn(xx,1380-h,200,h,c,int(xx),0,'t',5)
        if l:o+=tx(xx+100,1380-h+80,70,l,PAP,'Anton',0,'middle')
    o+=tx(200,1380-470-30,110,'1ST',INK,'Anton',0,'middle')+tx(890,1380-110-30,110,'LAST',RED,'Anton',0,'middle')
    return f'<g filter="url(#sh2)">{o}</g>'
def portbig():
    return (f'<g filter="url(#sh2)"><rect x="60" y="560" width="960" height="560" rx="90" fill="{INK}" stroke="{PAP}" stroke-width="16"/>'
            f'<rect x="100" y="560" width="880" height="140" fill="#2b2a30"/>'
            f'<rect x="330" y="860" width="420" height="120" rx="60" fill="#55545c" stroke="{PAP}" stroke-width="10"/>'
            f'<rect x="380" y="895" width="320" height="50" rx="25" fill="#0c0b0e"/>'
            +''.join(f'<rect x="{400+i*36}" y="905" width="16" height="30" fill="#d4a93a"/>' for i in range(8))+
            f'<circle cx="200" cy="920" r="22" fill="#0c0b0e"/><circle cx="880" cy="920" r="22" fill="#0c0b0e"/></g>')
def flygrains():
    r=random.Random(3);o=''
    for i in range(14):
        a,b,t=r.randint(140,940),r.randint(380,560),r.randint(0,180)
        o+=f'<ellipse cx="{a}" cy="{b}" rx="26" ry="10" fill="#fffdf6" stroke="#b9ad95" stroke-width="3" transform="rotate({t} {a} {b})"/>'
    return f'<g filter="url(#sh)">{o}</g>'
def dust():
    r=random.Random(9);return '<g>'+''.join(f'<circle cx="{r.randint(400,690)}" cy="{r.randint(890,960)}" r="{r.randint(5,11)}" fill="#fffdf6" opacity=".95"/>' for _ in range(26))+'</g>'
def spark(x,y,s):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M0,-120 L30,-30 L120,-40 L45,20 L90,110 L0,55 L-90,110 L-45,20 L-120,-40 L-30,-30Z" fill="{YEL}" stroke="{RED}" stroke-width="12" stroke-linejoin="round"/></g>'
def hand(x,y,s,r=0):
    o=(f'<path d="M-230,60 C-260,-20 -200,-110 -110,-120 L120,-130 C170,-130 190,-90 160,-60 L60,-50 L220,-40 C270,-36 270,30 220,34 L80,40 L200,60 C240,64 240,120 196,124 L40,130 C-60,170 -180,150 -230,60Z" fill="{SK}" stroke="{PAP}" stroke-width="12" stroke-linejoin="round"/>'
       f'<path d="M-120,-40 C-60,-10 0,-10 50,-30" fill="none" stroke="#c98e66" stroke-width="7" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def window():
    return (f'<g filter="url(#sh2)"><rect x="560" y="300" width="420" height="520" fill="#bfe8ff" stroke="{PAP}" stroke-width="16"/>'
            f'<path d="M770,300 V820 M560,560 H980" stroke="{PAP}" stroke-width="14"/><path d="M600,340 q60,40 40,120" stroke="#fff" stroke-width="10" fill="none" opacity=".7"/></g>')
def towel(): return torn(120,1180,640,90,'#ff9f6b',77,-2,'lr',6)+''.join(f'<rect x="{150+i*90}" y="1195" width="40" height="60" fill="#fff" opacity=".5" transform="rotate(-2 440 1225)"/>' for i in range(7))
def dryer(x,y,s):
    o=(f'<path d="M-200,-80 H120 C180,-80 210,-40 210,0 C210,40 180,80 120,80 H-200Z" fill="#ff5fa2" stroke="{PAP}" stroke-width="12"/>'
       f'<circle cx="-200" cy="0" r="80" fill="#ff5fa2" stroke="{PAP}" stroke-width="12"/><circle cx="-200" cy="0" r="40" fill="#c23a7a"/>'
       f'<path d="M-130,70 L-90,260 C-86,280 -40,280 -44,260 L-60,70Z" fill="#ff5fa2" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="200" y="-60" width="50" height="120" rx="10" fill="#c23a7a" stroke="{PAP}" stroke-width="8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def bud(x,y,s,r):
    o=(f'<rect x="-230" y="-12" width="460" height="24" rx="12" fill="#fff" stroke="{PAP}" stroke-width="6"/>'
       f'<ellipse cx="-240" cy="0" rx="60" ry="36" fill="#fffdf6" stroke="#cfc6b4" stroke-width="5"/><ellipse cx="240" cy="0" rx="60" ry="36" fill="#fffdf6" stroke="#cfc6b4" stroke-width="5"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def nocross(x,y,r=150): return f'<g filter="url(#sh)"><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{RED}" stroke-width="26"/><path d="M{x-r*.7},{y-r*.7} L{x+r*.7},{y+r*.7}" stroke="{RED}" stroke-width="26" stroke-linecap="round"/></g>'
def clockface(x,y):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y})"><circle r="190" fill="{INK}"/><circle r="168" fill="{PAP}"/>'+
            ''.join(f'<path d="M0,-150 V-122" stroke="{INK}" stroke-width="10" transform="rotate({i*30})"/>' for i in range(12))+'</g>')
def plug(x,y):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y})"><path d="M0,0 C-120,0 -160,120 -300,120" fill="none" stroke="{PAP}" stroke-width="30"/><path d="M0,0 C-120,0 -160,120 -300,120" fill="none" stroke="#fff" stroke-width="18"/>'
            f'<rect x="0" y="-40" width="130" height="80" rx="16" fill="#fff" stroke="{PAP}" stroke-width="10"/><rect x="130" y="-16" width="60" height="32" fill="{CHR}"/></g>')
def pot(x,y):
    o=(f'<path d="M-280,-60 H280 V150 C280,220 230,250 170,250 H-170 C-230,250 -280,220 -280,150Z" fill="#3b3b44" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-310" y="-90" width="620" height="50" rx="20" fill="#55545c" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-390" y="-30" width="110" height="40" rx="18" fill="#55545c" stroke="{PAP}" stroke-width="8"/><rect x="280" y="-30" width="110" height="40" rx="18" fill="#55545c" stroke="{PAP}" stroke-width="8"/>'
       +grain_field(40,-260,-150,520,60,5))
    st=''.join(mark(f'M{x+a},{y-200} c-40,-60 40,-100 0,-170',14,PAP) for a in (-140,0,140))
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'+st
fl=torn(-60,1180,1200,800,'#0f6f6a',9,-1,'t',10)
S=dict(
 bg1=bg('#7fd6d0','#0f6f6a',41,'u',1180),sink=sink(),bowl1=bowl(235,830,.58),splash=splash(610,1020),phone1=phone(610,560,.78,-14),
 h1=strip(70,190,860,150,'PHONE IN RICE?',122,YEL,INK,5,-2),save=strip(470,1240,540,120,'SAVES IT?',100,RED,PAP,6,2),
 bg2=bg('#ffd84a','#e9b21c',42,'l',1280),test=strip(70,190,760,150,'2014 DRYING TEST',110,INK,PAP,11,-2),
 pod=podium(),last=strip(600,700,420,120,'CAME LAST',96,RED,PAP,12,4),
 bg3=bg('#bfe9ff','#86c9ee',43,'u',1250),air=strip(60,190,420,130,'OPEN AIR',100,BLU,PAP,21,-2),ricet=strip(580,190,420,130,'IN RICE',100,RED,PAP,22,2),
 sp1=sponge(270,560,.95,'#ffd84a'),sw1=swirl(160,320,.9,BLU),bowl3=bowl(800,640,.75),sp2=sponge(800,520,.7,'#e9c23a',1),
 meter=torn(70,900,940,330,PAP,23,-.5,'tblr',6),
 bg4=bg('#d8b8ff','#ae86ee',44,'l',1250),inside=strip(70,190,700,150,'RICE GETS IN',120,INK,PAP,31,-2),
 port=portbig(),fly=flygrains(),dust=dust(),spark=spark(860,800,1),dmg=strip(160,1180,760,140,'CAN DAMAGE IT',112,RED,PAP,32,-1.5),
 src1=strip(70,1570,820,70,'APPLE SUPPORT · GAZELLE · IFIXIT',32,INK,PAP,33,.6,AB),
 bg5=bg('#b6e36a','#84bf3a',45,'u',1250),tap=strip(70,190,740,150,'TAP IT. PORT DOWN.',104,INK,PAP,51,-2),
 phone5=phone(560,620,.8,0,False),hand5=hand(560,960,1.0,0),dr5=drops([(520,1080,.9,0),(600,1120,.7,0),(560,1190,.8,0)]),
 win=window(),air2=strip(80,1200,700,130,'DRY + A LITTLE AIR',96,BLU,PAP,52,-1.5),sw5=swirl(560,420,1,PAP),towel=towel(),phone5b=phone(440,1120,.5,-90,False),
 bg6=bg('#ff8f7a','#e8604a',46,'l',1250),nope=strip(70,190,600,150,'NO HEAT. NO BUDS.',100,PAP,INK,61,-2),
 dryer=dryer(330,560,.85),no1=nocross(330,560,190),bud=bud(780,600,.6,-30),no2=nocross(780,600,160),
 clock=clockface(540,1010),m30=strip(620,1150,400,130,'30 MIN',120,YEL,INK,62,3),plug=plug(150,1040),wait=strip(60,1180,380,110,'WAIT',96,INK,PAP,63,-3),
 src2=strip(70,1570,520,70,'APPLE SUPPORT',32,INK,PAP,64,.6,AB),
 bg7=bg('#7fd6d0','#0f6f6a',47,'u',1180),sink7=sink(),phone7=phone(520,700,.6,-8,True),myth=strip(70,190,880,160,'RICE SAVES PHONES',118,YEL,INK,71,-2),
 k1=mark('M110,340 L920,210',30,RED),k2=mark('M110,210 L920,345',30,RED),
 pot=pot(470,780),din=strip(120,1220,840,140,'IT\'S JUST DINNER',120,RED,PAP,72,-1.5))
render(S)
