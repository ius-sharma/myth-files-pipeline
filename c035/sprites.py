import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random,math
SK='#f0b48a';SKD='#c98258';HAIR='#3a2418';NAV='#26245e'
def spider(x,y,s,c=INK,rot=0,happy=False):
    o=''
    for sd in (-1,1):
        for i,a in enumerate((-50,-18,14,46)):
            kx,ky=sd*130,a-40-abs(i-1.5)*6;fx,fy=sd*190,a*1.9+60
            o+=f'<path d="M{sd*30},{a*.6-30} L{kx},{ky} L{fx},{fy}" fill="none" stroke="{PAP}" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M{sd*30},{a*.6-30} L{kx},{ky} L{fx},{fy}" fill="none" stroke="{c}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>'
    o+=f'<ellipse cx="0" cy="55" rx="72" ry="88" fill="{c}" stroke="{PAP}" stroke-width="9"/><path d="M-30,30 L30,30 M-22,70 L22,70" stroke="{RED}" stroke-width="10" stroke-linecap="round"/>'
    o+=f'<circle cx="0" cy="-45" r="52" fill="{c}" stroke="{PAP}" stroke-width="9"/>'
    o+=f'<circle cx="-20" cy="-55" r="17" fill="#fff"/><circle cx="20" cy="-55" r="17" fill="#fff"/><circle cx="-17" cy="-52" r="8" fill="{INK}"/><circle cx="23" cy="-52" r="8" fill="{INK}"/>'
    if happy:o+=f'<path d="M-18,-22 Q0,-6 18,-22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({rot}) scale({s})">{o}</g>'
def sleeper(x,y,s,mouth=True):
    o=(f'<ellipse cx="-20" cy="230" rx="420" ry="110" fill="#fbf7ee" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-60,150 C-80,260 40,300 120,250 L100,140Z" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       f'<circle cx="0" cy="0" r="200" fill="{SK}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-200,10 C-220,-170 -60,-250 90,-200 C40,-150 -20,-140 -60,-60 C-90,0 -110,60 -150,120 C-190,90 -200,50 -200,10Z" fill="{HAIR}"/>'
       f'<circle cx="-50" cy="40" r="42" fill="{SK}" stroke="{SKD}" stroke-width="7"/>'
       f'<path d="M190,-20 C250,-10 250,50 195,55" fill="{SK}" stroke="{SKD}" stroke-width="7"/>'
       f'<path d="M70,-50 Q105,-25 140,-50" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>'
       f'<path d="M60,-90 Q100,-105 140,-88" stroke="{HAIR}" stroke-width="10" fill="none" stroke-linecap="round"/>')
    o+=(f'<ellipse cx="150" cy="105" rx="42" ry="52" fill="#5a1620" stroke="#a8423f" stroke-width="8"/><ellipse cx="150" cy="128" rx="24" ry="16" fill="#e0727a"/>' if mouth else f'<path d="M115,105 Q150,120 185,100" stroke="#a8423f" stroke-width="9" fill="none" stroke-linecap="round"/>')
    o+=f'<path d="M-480,190 C-200,150 150,170 470,200 L480,420 L-480,420Z" fill="#e85d75" stroke="{PAP}" stroke-width="12"/>'+''.join(f'<circle cx="{a}" cy="{b}" r="16" fill="#fff" opacity=".7"/>' for a,b in [(-380,280),(-240,330),(-100,270),(40,340),(180,280),(320,330),(-320,380),(100,390)])
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def moon(x,y,r):return f'<g filter="url(#sh)"><circle cx="{x}" cy="{y}" r="{r}" fill="{YEL}" stroke="{PAP}" stroke-width="10"/><circle cx="{x-30}" cy="{y-15}" r="{r*.18}" fill="#e8b41c"/><circle cx="{x+25}" cy="{y+30}" r="{r*.12}" fill="#e8b41c"/></g>'
def stars(seed):
    r=random.Random(seed);o=''
    for _ in range(9):
        cx,cy,k=r.randint(60,1020),r.randint(380,760),r.randint(10,20)
        o+=f'<path transform="translate({cx} {cy})" d="M0,-{k*2} L{k*.5},-{k*.5} L{k*2},0 L{k*.5},{k*.5} L0,{k*2} L-{k*.5},{k*.5} L-{k*2},0 L-{k*.5},-{k*.5}Z" fill="#fff6c0"/>'
    return f'<g>{o}</g>'
def heart(x,y,s):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M0,90 C-160,-10 -150,-150 -60,-150 C-20,-150 0,-110 0,-90 C0,-110 20,-150 60,-150 C150,-150 160,-10 0,90Z" fill="{RED}" stroke="{PAP}" stroke-width="12"/><path d="M-90,-100 Q-110,-60 -90,-30" stroke="#ff8a80" stroke-width="14" fill="none" stroke-linecap="round"/></g>'
def lungs(x,y,s):
    o=f'<path d="M-30,-160 V-60 M30,-160 V-60" stroke="{PAP}" stroke-width="30"/><path d="M-30,-60 C-80,-90 -190,-60 -200,60 C-210,160 -120,190 -40,150 C-20,80 -20,0 -30,-60Z" fill="#ff9fb0" stroke="{PAP}" stroke-width="12"/><path d="M30,-60 C80,-90 190,-60 200,60 C210,160 120,190 40,150 C20,80 20,0 30,-60Z" fill="#ff9fb0" stroke="{PAP}" stroke-width="12"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def web(x,y,R):
    o=''.join(f'<line x1="{x}" y1="{y}" x2="{x+R*math.cos(a*math.pi/6)}" y2="{y+R*math.sin(a*math.pi/6)}" stroke="#fff" stroke-width="6"/>' for a in range(12))
    for k in range(1,6):
        rr=R*k/5.6;o+='<polygon points="'+' '.join(f'{x+rr*math.cos(a*math.pi/6):.0f},{y+rr*math.sin(a*math.pi/6):.0f}' for a in range(12))+'" fill="none" stroke="#fff" stroke-width="5"/>'
    return f'<g opacity=".85">{o}</g>'
def bed(x,y):
    o=(f'<rect x="-420" y="-260" width="70" height="420" rx="18" fill="#8a5a36" stroke="{PAP}" stroke-width="10"/><rect x="350" y="-140" width="70" height="300" rx="18" fill="#8a5a36" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-370" y="-60" width="740" height="140" rx="30" fill="#fbf7ee" stroke="{PAP}" stroke-width="10"/><ellipse cx="-230" cy="-80" rx="120" ry="55" fill="#fff" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-120,-90 C0,-120 250,-110 370,-80 L370,90 L-120,90Z" fill="#3f9a78" stroke="{PAP}" stroke-width="10"/><path d="M-60,-60 L330,-50 M-60,0 L330,10 M-60,50 L330,60" stroke="#fff" stroke-width="10" opacity=".5"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def plate(x,y):
    o=(f'<ellipse cx="0" cy="0" rx="230" ry="90" fill="#fff" stroke="{PAP}" stroke-width="10"/><ellipse cx="0" cy="-5" rx="160" ry="58" fill="none" stroke="#c9d1d6" stroke-width="8"/>'
       f'<g transform="translate(-300 -30) rotate(-8)"><rect x="-10" y="-20" width="20" height="200" rx="10" fill="#c9d1d6"/><path d="M-26,-110 V-20 H26 V-110 M-9,-110 V-30 M9,-110 V-30" stroke="#c9d1d6" stroke-width="11" fill="none"/></g>'
       f'<g transform="translate(300 -30) rotate(8)"><rect x="-10" y="-20" width="20" height="200" rx="10" fill="#c9d1d6"/><path d="M-12,-130 C30,-120 30,-40 12,-20 L-12,-20Z" fill="#c9d1d6"/></g>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def face(x,y,s,awake=False):
    o=(f'<rect x="-120" y="210" width="240" height="200" fill="{SK}" stroke="{PAP}" stroke-width="12"/><ellipse cx="0" cy="0" rx="300" ry="340" fill="{SK}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-300,-40 C-320,-300 -120,-380 40,-360 C200,-350 330,-240 300,-40 C250,-180 120,-230 -20,-230 C-160,-230 -260,-170 -300,-40Z" fill="{HAIR}"/>'
       f'<path d="M0,-20 C-20,60 -40,90 -5,110" stroke="{SKD}" stroke-width="10" fill="none" stroke-linecap="round"/>')
    if awake:o+=(''.join(f'<circle cx="{a}" cy="-60" r="58" fill="#fff" stroke="{INK}" stroke-width="7"/><circle cx="{a}" cy="-55" r="20" fill="{INK}"/>' for a in (-120,120))+
                 f'<path d="M-185,-150 L-60,-135 M60,-135 L185,-150" stroke="{HAIR}" stroke-width="16" stroke-linecap="round"/><ellipse cx="0" cy="190" rx="55" ry="65" fill="#5a1620" stroke="#a8423f" stroke-width="8"/>')
    else:o+=(''.join(f'<path d="M{a-55},-55 Q{a},-25 {a+55},-55" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>' for a in (-120,120))+
             f'<path d="M-180,-120 L-60,-115 M60,-115 L180,-120" stroke="{HAIR}" stroke-width="16" stroke-linecap="round"/><ellipse cx="0" cy="185" rx="50" ry="42" fill="#5a1620" stroke="#a8423f" stroke-width="8"/>')
    o+=f'<ellipse cx="-190" cy="90" rx="50" ry="28" fill="#ff8a80" opacity=".5"/><ellipse cx="190" cy="90" rx="50" ry="28" fill="#ff8a80" opacity=".5"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def folder(x,y):
    o=(f'<path d="M-360,-260 H-120 L-80,-310 H120 L160,-260 H360 V300 H-360Z" fill="#c8a165" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-320" y="-220" width="640" height="480" fill="#fbf7ee" transform="rotate(-2)"/>'
       +''.join(f'<line x1="-280" y1="{a}" x2="280" y2="{a}" stroke="#9fc7e8" stroke-width="5"/>' for a in range(-120,240,48))+
       f'<text x="-280" y="-150" font-family="Archivo Black" font-size="44" fill="{INK}">RECORDED CASES</text>'
       f'<line x1="-280" y1="-128" x2="280" y2="-128" stroke="{RED}" stroke-width="6"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-3)">{o}</g>'
def bubble(x,y,t,s=90):
    return f'<g filter="url(#sh)"><path d="M{x-150},{y-80} H{x+150} Q{x+190},{y-80} {x+190},{y-40} V{y+30} Q{x+190},{y+70} {x+150},{y+70} H{x-40} L{x-110},{y+130} L{x-90},{y+70} H{x-150} Q{x-190},{y+70} {x-190},{y+30} V{y-40} Q{x-190},{y-80} {x-150},{y-80}Z" fill="#fff" stroke="{INK}" stroke-width="8"/><text x="{x}" y="{y+28}" font-family="Anton" font-size="{s}" text-anchor="middle" fill="{INK}">{t}</text></g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
S=dict(
 bg1=bg(NAV,'#18173f',71,'u',1290),st1=stars(3),moon1=moon(890,560,95),slp1=sleeper(440,1020,1),
 h1=strip(60,190,860,150,'8 SPIDERS A YEAR?',118,INK,YEL,3,-2),sp1=spider(0,0,.55),zz=tx(150,700,110,'Z z z',PAP,'Anton',-12),
 bg2=bg('#ffcf24','#e9a623',72,'l',1300),sp2=spider(540,800,1.6),quake=mark('M110,1170 L250,1110 L330,1190 L470,1100 L560,1200 L700,1110 L800,1190 L960,1120',22,INK),
 eq=strip(110,190,860,150,'YOUR BED = EARTHQUAKE',100,PAP,INK,5,-2),
 bg3=bg('#ff8fa3','#e05a78',73,'u',1260),hrt=heart(300,620,1.25),lng=lungs(760,700,1.05),
 l1=label(110,900,'THUMP THUMP',RED,PAP,64,21,-4),l2=label(560,980,'RISE & FALL',INK,PAP,64,22,3),snore=strip(160,1150,760,150,'SNOOORE',130,YEL,INK,23,-2),
 bg4=bg('#3f9a78','#2c7a5c',74,'l',1290),web=web(540,760,470),sp4=spider(0,0,.9),
 vib=strip(80,190,700,150,'VIBRATIONS',130,INK,PAP,25,-2),dng=strip(170,1150,740,150,'DANGER! KEEP AWAY',100,PAP,RED,26,2),
 bg5=bg('#bfe3f5','#7cbde0',75,'u',1270),bed=bed(540,640),nob=strip(80,190,900,150,'NO PREY IN BEDS',118,PAP,BLU,27,-2),
 plate=plate(540,1110),sp5=spider(540,1010,.55),notc=strip(560,880,460,120,'NOTHING TO CATCH',62,INK,YEL,28,4),
 bg6=bg('#ff9f43','#e07b1c',76,'l',1290),fc0=face(540,820,1.15),fc1=face(540,820,1.15,True),sp6=spider(0,0,.42),
 tic=strip(80,190,760,150,'TICKLE TICKLE',120,INK,PAP,29,-2),awk=strip(600,1150,420,140,'AWAKE!',120,PAP,RED,30,4),
 src1=strip(70,1570,560,70,'SCIENTIFIC AMERICAN',32,INK,PAP,31,.6,AB),
 bg7=bg('#2457d6','#173c9e',77,'u',1290),fld=folder(540,800),zero=big(540,1000,380,'0',RED,-4),
 cs=strip(80,190,760,150,'NO RECORDED CASE',110,YEL,INK,33,-2),src2=strip(70,1570,820,70,'ROD CRAWFORD, BURKE MUSEUM',32,INK,PAP,34,.6,AB),
 bg8=bg(NAV,'#18173f',78,'u',1290),st8=stars(3),moon8=moon(890,560,95),slp8=sleeper(440,1020,1,False),sp8=spider(0,0,.55,happy=True),
 myth=strip(60,190,860,150,'8 SPIDERS A YEAR',118,INK,YEL,35,-2),k1=mark('M80,330 L900,205',30,RED),k2=mark('M80,205 L900,335',30,RED),
 rm=label(80,1150,'MYTH',PAP,INK,50,36),rr=label(80,1260,'REAL',PAP,RED,50,37),glad=bubble(760,740,'PHEW!',100))
render(S)
