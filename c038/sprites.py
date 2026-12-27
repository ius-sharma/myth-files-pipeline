import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import math,random
HR='#5a3a24';HRD='#3b2414';HRL='#8a5a36';SK='#f0b48a';SKD='#d18f63';OIL='#ffd23f';WAT='#7fd3ff'
def head_back(x,y,s=1,shirt='#2457d6'):
    o=(f'<path d="M-330,520 C-330,330 -200,280 -90,270 L90,270 C200,280 330,330 330,520Z" fill="{shirt}" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-70" y="120" width="140" height="190" rx="40" fill="{SKD}" stroke="{PAP}" stroke-width="10"/>'
       f'<ellipse cx="-205" cy="10" rx="34" ry="60" fill="{SK}" stroke="{PAP}" stroke-width="8"/><ellipse cx="205" cy="10" rx="34" ry="60" fill="{SK}" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M-215,-40 C-240,-260 240,-260 215,-40 C230,120 250,300 230,420 C120,450 -120,450 -230,420 C-250,300 -230,120 -215,-40Z" fill="{HR}" stroke="{PAP}" stroke-width="12"/>')
    r=random.Random(3)
    for i in range(11):
        a=-170+i*34;o+=f'<path d="M{a*.55},-190 C{a*.9},-60 {a*1.05+r.randint(-10,10)},180 {a*1.02},{410+r.randint(-15,10)}" stroke="{HRD if i%2 else HRL}" stroke-width="7" fill="none" opacity=".8" stroke-linecap="round"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def brush(x,y,s=1,r=0,c=RED):
    o=(f'<rect x="-34" y="120" width="68" height="300" rx="30" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
       f'<ellipse cx="0" cy="0" rx="120" ry="160" fill="{c}" stroke="{PAP}" stroke-width="12"/><ellipse cx="0" cy="0" rx="92" ry="128" fill="{INK}"/>')
    for i in range(-3,4):
        for j in range(-4,5):
            if (i*i)/12+(j*j)/22<1:o+=f'<circle cx="{i*25}" cy="{j*26}" r="7" fill="{PAP}"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def strand(d,w=34,c=HR):return f'<g filter="url(#sh2)"><path d="{d}" stroke="{PAP}" stroke-width="{w+16}" fill="none" stroke-linecap="round"/><path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round"/><path d="{d}" stroke="{HRL}" stroke-width="{w*.25}" fill="none" stroke-linecap="round" transform="translate(-6 0)" opacity=".7"/></g>'
def follicle(x,y):
    o=(f'<rect x="-480" y="0" width="960" height="70" fill="#f7c9a6" stroke="{PAP}" stroke-width="8"/>'
       f'<rect x="-480" y="70" width="960" height="330" fill="#eaa985" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M-40,400 C-60,250 -30,120 -24,0 L24,0 C30,120 60,250 40,400Z" fill="#c97f5b" stroke="{PAP}" stroke-width="7"/>'
       f'<ellipse cx="0" cy="360" rx="60" ry="55" fill="{HRD}" stroke="{PAP}" stroke-width="7"/>'
       f'<ellipse cx="90" cy="150" rx="55" ry="40" fill="{OIL}" stroke="{PAP}" stroke-width="7"/><path d="M40,140 L22,110" stroke="{OIL}" stroke-width="14" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def drop(x,y,s=1,c=OIL):return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({s})"><path d="M0,-40 C20,-10 30,10 30,22 C30,42 15,52 0,52 C-15,52 -30,42 -30,22 C-30,10 -20,-10 0,-40Z" fill="{c}" stroke="{PAP}" stroke-width="6"/><ellipse cx="-10" cy="20" rx="6" ry="10" fill="#fff" opacity=".6"/></g>'
def tophead(x,y,s=1,n=26,seed=4):
    r=random.Random(seed)
    o=f'<ellipse cx="0" cy="0" rx="300" ry="340" fill="{SK}" stroke="{PAP}" stroke-width="12"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def hairs(x,y,s,thin,seed=6):
    r=random.Random(seed);o=''
    for i in range(60):
        side=-1 if i%2 else 1;yy=-300+(i//2)*20;
        if thin and r.random()<.5:continue
        xx=side*r.randint(18,40);L=r.randint(180,250)
        o+=f'<path d="M{xx},{yy} q{side*L*.5},{-20} {side*L},{r.randint(10,60)}" stroke="{HR if r.random()<.7 else HRD}" stroke-width="10" fill="none" stroke-linecap="round"/>'
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'
def comb(x,y,s=1,r=0):
    o=f'<rect x="-260" y="-50" width="520" height="80" rx="18" fill="{YEL}" stroke="{PAP}" stroke-width="10"/>'+''.join(f'<rect x="{a}" y="20" width="30" height="150" rx="14" fill="{YEL}" stroke="{PAP}" stroke-width="7"/>' for a in range(-240,240,70))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def shower(x,y):
    o=(f'<path d="M-260,-120 H-60 C-20,-120 0,-100 0,-60 V-20" stroke="#c9d1d6" stroke-width="30" fill="none" stroke-linecap="round"/>'
       f'<path d="M-120,-20 H120 L90,40 H-90Z" fill="#c9d1d6" stroke="{PAP}" stroke-width="10"/>'+''.join(f'<circle cx="{a}" cy="25" r="7" fill="{INK}" opacity=".5"/>' for a in range(-70,80,28)))
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def table(x,y):return f'<g filter="url(#sh2)"><rect x="{x}" y="{y}" width="460" height="40" rx="10" fill="#b77b4a" stroke="{PAP}" stroke-width="8"/><rect x="{x+40}" y="{y+40}" width="40" height="90" fill="#8c5a33"/><rect x="{x+380}" y="{y+40}" width="40" height="90" fill="#8c5a33"/></g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
BIGSTR='M300,300 C420,560 560,820 620,1240'
S=dict(
 bg1=bg('#ff8fab','#e65f84',111,'u',1320),hd1=head_back(540,820,1.1),br1=brush(0,0,1,-25),
 h1=strip(60,190,960,150,'100 STROKES = SHINY?',108,PAP,INK,3,-2),
 bg2=bg('#26232b','#16141a',112,'l',1320),st2=strand(BIGSTR,46),br2=brush(0,0,1.1,-60,BLU),wd=strip(60,1250,960,150,'CAN WEAR IT DOWN',120,INK,YEL,5,-2),
 bg3=bg('#c5e86c','#9cc23f',113,'u',1320),fo=follicle(540,700),st3=strand('M540,700 C560,500 520,380 540,250',30),br3=brush(0,0,.8,-90),
 no=label(640,880,'NATURAL OIL',INK,OIL,60,31,3),re=strip(60,1170,960,150,'ROOTS TO ENDS',130,PAP,GRN,7,-2),fw=label(80,450,'A FEW STROKES: GOOD',PAP,INK,48,32,-4),
 bg4=bg('#7fd3ff','#45a8dd',114,'l',1320),st4=strand('M160,260 C320,520 520,700 620,1000',40),st4b=strand('M620,1000 C640,1060 650,1110 640,1160',40),
 br4=brush(0,0,1,-30),fr=strip(60,190,960,150,'FRICTION',150,YEL,INK,9,-2),sp=label(640,980,'SPLIT ENDS',PAP,RED,60,33,4),sn=big(820,1220,150,'SNAP!',RED,-8),
 bg5=bg('#ff9f1c','#e07b00',115,'u',1320),th=tophead(540,780,1),hf=hairs(540,780,1,False),ht=hairs(540,780,1,True),
 tn=strip(60,1250,960,150,'CAN THIN YOUR HAIR',112,PAP,INK,11,-2),src1=strip(70,1570,760,70,'DR. JODY LEVINE, DERMATOLOGIST',32,INK,PAP,12,.6,AB),
 bg6=bg('#1f6f78','#145259',116,'l',1320),sh=shower(560,330),st6=strand('M420,520 C470,760 520,980 560,1200',38),cb=comb(0,0,1,0),
 ww=label(560,640,'WET = WEAKER',INK,PAP,64,35,3),gg=strip(60,1250,960,150,'GO GENTLE',140,PAP,BLU,13,-2),
 bg7=bg('#2b2d6e','#1b1c4a',117,'u',1320),n100=big(540,860,520,'100',PAP,-3),k1=mark('M170,520 L920,880',36,RED),k2=mark('M170,880 L920,540',36,RED),
 nv=strip(60,190,960,150,'NEVER NEEDS 100',128,YEL,INK,15,-2),
 b100=label(80,1000,'MYTH',PAP,INK,46,36),bfew=label(80,1120,'TO STYLE',INK,PAP,46,37),
 src2=strip(70,1570,860,70,'AMERICAN ACADEMY OF DERMATOLOGY',32,INK,PAP,16,.6,AB),
 bg8=bg('#ff8fab','#e65f84',118,'u',1320),hd8=head_back(540,820,1.1),br8=brush(0,0,1,-25),tb=table(560,1385),
 myth=strip(70,190,940,150,'100 STROKES = SHINY',112,PAP,INK,19,2),k3=mark('M110,320 L980,200',26,RED),
 dn=label(80,560,'STYLE IT. STOP.',INK,YEL,58,47,-6))
render(S)
