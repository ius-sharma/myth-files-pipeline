import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
# Case 044: warm dry nose = sick dog? Front-on beagle-ish paper dog, nose is the hero.
BR='#b8692e';BRD='#7a3f16';WH='#fbf6ec';SK='#e8b48a';NOSE='#2b2226'
def face(x,y,s=1,mood='worry',tongue=False,eyes='open',icepack=False,wet=False):
    o=(f'<path d="M-250,-170 C-370,-120 -360,140 -270,250 C-230,150 -210,20 -170,-60Z" fill="{BRD}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M250,-170 C370,-120 360,140 270,250 C230,150 210,20 170,-60Z" fill="{BRD}" stroke="{PAP}" stroke-width="12"/>'
       f'<ellipse cx="0" cy="0" rx="250" ry="270" fill="{BR}" stroke="{PAP}" stroke-width="14"/>'
       f'<path d="M-40,-270 C-60,-120 -150,40 -150,150 C-150,250 150,250 150,150 C150,40 60,-120 40,-270Z" fill="{WH}"/>'
       f'<ellipse cx="0" cy="170" rx="150" ry="105" fill="{WH}"/>')
    if eyes=='open':o+=f'<circle cx="-110" cy="-50" r="30" fill="{INK}"/><circle cx="110" cy="-50" r="30" fill="{INK}"/><circle cx="-100" cy="-60" r="10" fill="#fff"/><circle cx="120" cy="-60" r="10" fill="#fff"/>'
    elif eyes=='sleep':o+=f'<path d="M-140,-45 Q-110,-20 -80,-45 M80,-45 Q110,-20 140,-45" stroke="{INK}" stroke-width="11" fill="none" stroke-linecap="round"/>'
    elif eyes=='happy':o+=f'<path d="M-140,-40 Q-110,-75 -80,-40 M80,-40 Q110,-75 140,-40" stroke="{INK}" stroke-width="12" fill="none" stroke-linecap="round"/>'
    elif eyes=='sad':o+=f'<circle cx="-110" cy="-40" r="26" fill="{INK}"/><circle cx="110" cy="-40" r="26" fill="{INK}"/><path d="M-150,-95 L-80,-80 M150,-95 L80,-80" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
    if mood=='worry':o+=f'<path d="M-150,-100 L-80,-110 M150,-100 L80,-110" stroke="{BRD}" stroke-width="10" stroke-linecap="round"/>'
    o+=f'<path d="M0,120 L0,175 M-60,195 Q0,235 60,195" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>'
    if tongue:o+=f'<path d="M-38,200 Q-40,300 0,305 Q40,300 38,200Z" fill="#ff6f8f" stroke="{PAP}" stroke-width="7"/><path d="M0,215 L0,280" stroke="#d94a6c" stroke-width="5"/>'
    if icepack:o+=f'<g transform="translate(70 -250) rotate(12)"><rect x="-120" y="-50" width="240" height="100" rx="40" fill="#8ecae6" stroke="{PAP}" stroke-width="10"/><path d="M-70,-10 L70,-10 M-70,15 L40,15" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def nose(x,y,s=1,shine=True):
    o=(f'<path d="M-95,-40 C-95,-85 95,-85 95,-40 C95,20 40,55 0,55 C-40,55 -95,20 -95,-40Z" fill="{NOSE}" stroke="{PAP}" stroke-width="9"/>'
       f'<ellipse cx="-36" cy="-12" rx="20" ry="13" fill="#000"/><ellipse cx="36" cy="-12" rx="20" ry="13" fill="#000"/>'
       +(f'<ellipse cx="-30" cy="-55" rx="26" ry="10" fill="#fff" opacity=".75"/><ellipse cx="38" cy="-58" rx="10" ry="6" fill="#fff" opacity=".7"/>' if shine else f'<path d="M-50,-50 l14,10 M10,-60 l10,12 M45,-45 l-8,14" stroke="#7a6a70" stroke-width="6" stroke-linecap="round"/>'))
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'
def hand(x,y,r=0):
    o=(f'<rect x="-95" y="60" width="190" height="420" fill="#2457d6" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-110" y="-110" width="220" height="200" rx="70" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-34" y="-330" width="70" height="250" rx="35" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-22" y="-322" width="46" height="46" rx="16" fill="#f7d7bd"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})">{o}</g>'
def therm(x,y,r=0,s=1,col=RED):
    o=(f'<rect x="-34" y="-300" width="68" height="420" rx="34" fill="{PAP}" stroke="{INK}" stroke-width="10"/>'
       f'<circle cx="0" cy="150" r="70" fill="{col}" stroke="{INK}" stroke-width="10"/><rect x="-14" y="-250" width="28" height="380" rx="14" fill="{col}"/>'
       +''.join(f'<path d="M14,{k} L34,{k}" stroke="{INK}" stroke-width="6"/>' for k in range(-240,100,45)))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def curl(x,y,s=1):
    o=(f'<ellipse cx="0" cy="40" rx="300" ry="150" fill="{BR}" stroke="{PAP}" stroke-width="12"/><ellipse cx="-40" cy="80" rx="190" ry="80" fill="{WH}"/>'
       f'<path d="M240,60 C330,0 330,-80 260,-110" stroke="{PAP}" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M240,60 C330,0 330,-80 260,-110" stroke="{BR}" stroke-width="32" fill="none" stroke-linecap="round"/>'
       f'<ellipse cx="-190" cy="-10" rx="130" ry="110" fill="{BR}" stroke="{PAP}" stroke-width="12"/><path d="M-250,-80 C-330,-60 -320,60 -260,90 C-250,30 -230,-30 -210,-70Z" fill="{BRD}" stroke="{PAP}" stroke-width="9"/>'
       f'<path d="M-210,-20 Q-185,0 -160,-20" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>'
       f'<path d="M-130,40 C-130,15 -60,15 -60,40 C-60,70 -95,80 -95,80 C-95,80 -130,70 -130,40Z" fill="{NOSE}" stroke="{PAP}" stroke-width="7"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def bed(x,y):return f'<g filter="url(#sh)" transform="translate({x} {y})"><ellipse cx="0" cy="40" rx="420" ry="150" fill="#e76f51" stroke="{PAP}" stroke-width="12"/><ellipse cx="0" cy="20" rx="340" ry="100" fill="#f4a261"/></g>'
def sun(x,y,s=1):
    rays=''.join(f'<path d="M0,-150 L0,-215" stroke="{YEL}" stroke-width="28" stroke-linecap="round" transform="rotate({a})"/>' for a in range(0,360,30))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{rays}<circle r="125" fill="{YEL}" stroke="{PAP}" stroke-width="12"/></g>'
def heater(x,y):
    fins=''.join(f'<rect x="{k}" y="-150" width="46" height="300" rx="20" fill="#f1f1f1" stroke="#9aa3ad" stroke-width="6"/>' for k in range(-150,151,60))
    return f'<g filter="url(#sh2)" transform="translate({x} {y})"><rect x="-190" y="-170" width="400" height="340" rx="24" fill="#cfd5db" stroke="{PAP}" stroke-width="10"/>{fins}<rect x="-170" y="150" width="30" height="60" fill="#6b737b"/><rect x="150" y="150" width="30" height="60" fill="#6b737b"/></g>'
def clip(x,y,r=0):
    o=(f'<rect x="-330" y="-300" width="660" height="600" rx="24" fill="#b77b4a" stroke="{PAP}" stroke-width="10"/><rect x="-290" y="-250" width="580" height="520" fill="{PAP}"/>'
       f'<rect x="-90" y="-325" width="180" height="70" rx="14" fill="#8d979e" stroke="{INK}" stroke-width="6"/>'
       +tx(-250,-170,44,'VET SAYS:',INK,AB)+tx(-250,-80,64,'DR. STEVEN MARKS',RED)+tx(-250,-15,38,'NC STATE VET SCHOOL',INK,AB))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})">{o}</g>'
def bowl(x,y):return f'<g filter="url(#sh2)" transform="translate({x} {y})"><path d="M-170,-40 L170,-40 L130,70 L-130,70Z" fill="{RED}" stroke="{PAP}" stroke-width="10"/><ellipse cx="0" cy="-40" rx="170" ry="34" fill="#7a1a14" stroke="{PAP}" stroke-width="8"/></g>'
def checkrow(x,y,t,seed):
    return (f'<g filter="url(#sh)"><rect x="{x}" y="{y}" width="86" height="86" rx="12" fill="{PAP}" stroke="{INK}" stroke-width="8"/></g>'
            +strip(x+110,y-6,620,100,t,64,PAP,INK,seed,-1))
def tick(x,y):return mark(f'M{x+12},{y+44} L{x+38},{y+74} L{x+96},{y-6}',20,GRN)
def xmark(x,y,s=1):return mark(f'M{x-70*s},{y-70*s} L{x+70*s},{y+70*s} M{x+70*s},{y-70*s} L{x-70*s},{y+70*s}',26,RED)
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
MU='#ffcf24';MUD='#e0a800'
S=dict(
 # 1 hero: mustard, front-on dog, finger poking the (dry) nose
 bg1=bg(MU,MUD,441,'u',1280),f1=face(540,830,1.25,'worry'),n1=nose(0,0,1.25,False),hd1=hand(0,0,-8),
 h1=strip(50,190,980,150,'DRY NOSE = SICK DOG?',104,PAP,INK,3,-2),wd=label(90,1150,'WARM + DRY',PAP,RED,68,31,-5),bang=big(900,1180,200,'!',RED,10),
 # 2 noses lie: nose with a thermometer, crossed out
 bg2=bg('#1d2b53','#111a36',442,'l',1340),n2=g(nose(0,0,2.6,True),'translate(450 820)'),th2=therm(720,700,28,1),x2=xmark(720,700,1.9),
 lie=strip(60,1190,960,160,'NOSES LIE',150,YEL,INK,5,-2),
 # 3 licking keeps it wet, wet nose catches smells
 bg3=bg('#9ee6cf','#6cc7aa',443,'u',1340),f3=face(380,820,1,'calm',True),n3=nose(380,890,1,True),
 lk=label(120,450,'LICK LICK',PAP,INK,70,33,-6),sm=strip(60,1190,960,150,'WET NOSE = BETTER SNIFFER',92,PAP,INK,7,2),
 bone=g(f'<g filter="url(#sh)"><path d="M-90,-14 L90,-14 L90,14 L-90,14Z" fill="{PAP}"/><circle cx="-95" cy="-22" r="30" fill="{PAP}"/><circle cx="-95" cy="22" r="30" fill="{PAP}"/><circle cx="95" cy="-22" r="30" fill="{PAP}"/><circle cx="95" cy="22" r="30" fill="{PAP}"/></g>','translate(0 0)'),
 # 4a nap -> nose dries; 4b sun/heater -> warm
 bg4=bg('#8e7dbe','#6c5a9e',444,'l',1340),bd=bed(540,900),cu=curl(540,850,1.05),
 nap=strip(60,1190,960,150,'NAP = NO LICKING = DRY',100,PAP,INK,9,-2),
 sn=sun(250,420,.9),ht=heater(830,520),wm=label(150,640,'WARM NOSE',PAP,RED,66,35,-3),ok=label(560,1040,'DOG: FINE',INK,GRN,66,36,4),
 # 5 vet clipboard
 bg5=bg('#f28482','#d65f5d',445,'u',1340),cl5=clip(540,700,-2),
 bub=strip(120,1010,840,130,'"NOT A RELIABLE SIGN"',84,INK,PAP,11,2),
 stamp=g(f'<g transform="rotate(-14)"><rect x="-260" y="-70" width="520" height="140" rx="16" fill="none" stroke="{RED}" stroke-width="14"/>'+tx(0,38,96,'UNRELIABLE',RED,'Anton',0,'middle')+'</g>','translate(540 790)'),
 src1=strip(70,1570,560,70,'WEBMD / TEXAS A&amp;M VET SCHOOL',32,INK,PAP,16,.6,AB),
 # 6 sick dog, wet nose
 bg6=bg('#a8dadc','#7fbfc2',446,'l',1340),f6=face(540,820,1.1,'calm',False,'sad',True),n6=nose(540,897,1.1,True),
 sk=strip(60,1190,960,150,'WET NOSE, STILL SICK',116,PAP,INK,13,-2),
 # 7 real signs checklist
 bg7=bg('#f4a259','#d9822b',447,'u',1360),r1=checkrow(150,300,'NOT EATING',21),r2=checkrow(150,470,'VOMITING',22),r3=checkrow(150,640,'VERY TIRED',23),
 t1=tick(150,300),t2=tick(150,470),t3=tick(150,640),bw=bowl(780,1000),
 cv=strip(60,1190,960,150,'CALL THE VET',130,YEL,INK,15,2),src2=strip(70,1570,470,70,'AMERICAN KENNEL CLUB',32,INK,PAP,18,.6,AB),
 # 8 loop: back to mustard, boop
 bg8=bg(MU,MUD,441,'u',1280),f8=face(540,830,1.25,'calm',True,'happy'),n8=nose(0,0,1.25,True),hd8=hand(0,0,-8),
 myth=strip(50,190,980,150,'DRY NOSE = SICK DOG',104,PAP,INK,19,2),k8=mark('M90,330 L990,210',26,RED),
 boop=big(0,0,170,'BOOP!',RED,0),fb=label(90,1150,'FREE BOOP',PAP,INK,74,46,-5))
render(S)
