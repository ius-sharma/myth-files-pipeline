import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random
TD='#8a7a3a';TL='#b5a352';TB='#6b5a26';SK='#e9b48c';SKD='#c98e66'
def toad(x,y,s,c=TD,l=TL,b=TB,glow=False,ooze=False):
    r=random.Random(4)
    o=(f'<path d="M-250,60 C-300,-60 -180,-170 0,-170 C180,-170 300,-60 250,60 C200,140 -200,140 -250,60Z" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-280,90 C-340,60 -360,140 -300,150 L-180,150 C-170,120 -220,100 -280,90Z" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M280,90 C340,60 360,140 300,150 L180,150 C170,120 220,100 280,90Z" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-120,120 l-40,40 M-120,120 l0,50 M-120,120 l40,40 M120,120 l-40,40 M120,120 l0,50 M120,120 l40,40" stroke="{c}" stroke-width="24" stroke-linecap="round"/>'
       f'<path d="M-170,40 C-100,110 100,110 170,40" fill="{l}" opacity=".7"/>')
    for _ in range(24):
        a,bb=r.randint(-210,210),r.randint(-140,30)
        if a*a/220**2+(bb+60)**2/120**2<1:o+=f'<circle cx="{a}" cy="{bb}" r="{r.randint(9,17)}" fill="{"#ffcf24" if glow else b}" stroke="{"#e0261c" if glow else l}" stroke-width="{6 if glow else 4}"/>'
    o+=(f'<ellipse cx="-95" cy="-110" rx="60" ry="26" fill="{"#ffcf24" if glow else b}" stroke="{"#e0261c" if glow else l}" stroke-width="{7 if glow else 4}" transform="rotate(-20 -95 -110)"/>'
        f'<ellipse cx="95" cy="-110" rx="60" ry="26" fill="{"#ffcf24" if glow else b}" stroke="{"#e0261c" if glow else l}" stroke-width="{7 if glow else 4}" transform="rotate(20 95 -110)"/>'
        f'<circle cx="-110" cy="-160" r="48" fill="{c}" stroke="{PAP}" stroke-width="10"/><circle cx="110" cy="-160" r="48" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
        f'<circle cx="-110" cy="-162" r="30" fill="#e8b41c"/><circle cx="110" cy="-162" r="30" fill="#e8b41c"/><rect x="-136" y="-170" width="52" height="16" rx="8" fill="{INK}"/><rect x="84" y="-170" width="52" height="16" rx="8" fill="{INK}"/>'
        f'<path d="M-160,-70 C-60,-40 60,-40 160,-70" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/>')
    if ooze:o+=''.join(f'<path transform="translate({a} {bb}) scale(.8)" d="M0,-30 C14,-8 22,6 22,16 A22,22 0 0 1 -22,16 C-22,6 -14,-8 0,-30Z" fill="#f6f3d0" stroke="{PAP}" stroke-width="4"/>' for a,bb in [(-150,-60),(150,-60),(-60,0),(70,-10)])
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def palm(x,y,s,r=0):
    o=(f'<path d="M-330,120 C-360,40 -320,-40 -240,-50 L240,-60 C300,-60 330,-20 320,30 L300,110 C280,170 200,200 120,200 L-200,210 C-270,210 -310,180 -330,120Z" fill="{SK}" stroke="{PAP}" stroke-width="12"/>'
       +''.join(f'<rect x="{a}" y="-120" width="80" height="120" rx="40" fill="{SK}" stroke="{PAP}" stroke-width="10"/>' for a in (-220,-120,-20,80))+
       f'<path d="M-180,110 C-60,150 80,140 200,90" fill="none" stroke="{SKD}" stroke-width="8" stroke-linecap="round"/>'
       f'<rect x="-600" y="40" width="300" height="160" fill="{SK}" stroke="{PAP}" stroke-width="12"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def grass(y,c='#3f9a78',seed=1):
    r=random.Random(seed);o=''.join(f'<path d="M{a},{y+40} q{r.randint(-20,20)},-{r.randint(60,130)} {r.randint(-40,40)},-{r.randint(110,170)} q10,60 30,{r.randint(110,170)}Z" fill="{c}" stroke="{PAP}" stroke-width="4"/>' for a in range(-20,1100,46))
    return f'<g filter="url(#sh)">{o}</g>'
def sign(x,y,t,r=-6):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})"><polygon points="0,-150 170,140 -170,140" fill="{YEL}" stroke="{INK}" stroke-width="16" stroke-linejoin="round"/><text y="110" font-family="Anton" font-size="200" text-anchor="middle" fill="{INK}">!</text></g>'
def lens(x,y,r=300):
    return (f'<g filter="url(#sh2)"><path d="M{x+r*.7},{y+r*.7} L{x+r*1.35},{y+r*1.35}" stroke="{INK}" stroke-width="70" stroke-linecap="round"/>'
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{INK}" stroke-width="40"/><circle cx="{x}" cy="{y}" r="{r-20}" fill="none" stroke="{PAP}" stroke-width="8"/></g>')
def skin_patch(x,y):
    r=random.Random(7);o=f'<circle cx="{x}" cy="{y}" r="270" fill="{TD}"/>'
    o+=''.join(f'<circle cx="{x+r.randint(-220,220)}" cy="{y+r.randint(-220,220)}" r="{r.randint(30,55)}" fill="{TB}" stroke="{TL}" stroke-width="7"/>' for _ in range(16))
    return f'<g><clipPath id="cp"><circle cx="{x}" cy="{y}" r="275"/></clipPath><g clip-path="url(#cp)">{o}</g></g>'
def virus(x,y,k=1,c='#e0261c'):
    sp=''.join(f'<g transform="rotate({i*30})"><path d="M0,-60 V-92" stroke="{c}" stroke-width="10"/><circle cy="-96" r="12" fill="{c}"/></g>' for i in range(12))
    return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({k})">{sp}<circle r="62" fill="{c}" stroke="{PAP}" stroke-width="6"/><circle cx="-18" cy="-14" r="12" fill="#ff8a80"/><circle cx="20" cy="16" r="9" fill="#ff8a80"/></g>'
def finger(x,y,s):
    o=(f'<path d="M-420,-90 H180 C260,-90 300,-40 300,0 C300,40 260,90 180,90 H-420Z" fill="{SK}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M130,-70 C210,-70 250,-40 250,0 C250,40 210,70 130,70 C150,30 150,-30 130,-70Z" fill="#f6d3bd"/>'
       f'<path d="M-140,-30 l60,40 M-110,-40 l60,40 M-80,-34 l50,34" stroke="#c0392b" stroke-width="9" stroke-linecap="round"/>'
       f'<path d="M-40,-90 q10,30 0,60 M-60,90 q10,-30 0,-60" stroke="{SKD}" stroke-width="7" fill="none"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def towel(x,y):
    o=f'<rect x="-170" y="-210" width="340" height="420" rx="20" fill="#5ec2b7" stroke="{PAP}" stroke-width="12"/>'+''.join(f'<rect x="-170" y="{a}" width="340" height="28" fill="#fff" opacity=".6"/>' for a in (-150,150))+f'<rect x="-210" y="-240" width="420" height="40" rx="20" fill="{CHR}"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(4)">{o}</g>'
CHR='#c9d1d6'
def lips(x,y,s):
    o=(f'<path d="M-200,0 C-140,-90 -60,-100 0,-50 C60,-100 140,-90 200,0 C120,40 -120,40 -200,0Z" fill="{RED}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-200,0 C-120,40 120,40 200,0 C140,120 -140,120 -200,0Z" fill="#b71c1c" stroke="{PAP}" stroke-width="12"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def nocross(x,y,r=150): return f'<g filter="url(#sh)"><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{RED}" stroke-width="26"/><path d="M{x-r*.7},{y-r*.7} L{x+r*.7},{y+r*.7}" stroke="{RED}" stroke-width="26" stroke-linecap="round"/></g>'
def soap(x,y):
    r=random.Random(2);o=f'<rect x="{x-140}" y="{y-70}" width="280" height="140" rx="50" fill="#ff9fd0" stroke="{PAP}" stroke-width="12"/>'
    o+=''.join(f'<circle cx="{x+r.randint(-260,260)}" cy="{y-r.randint(90,330)}" r="{r.randint(20,55)}" fill="#fff" fill-opacity=".55" stroke="#9fd6ff" stroke-width="6"/>' for _ in range(13))
    return f'<g filter="url(#sh2)">{o}</g>'
def crown(x,y,s,r=0):
    o=f'<path d="M-160,60 L-180,-90 L-90,-10 L0,-130 L90,-10 L180,-90 L160,60Z" fill="{YEL}" stroke="{PAP}" stroke-width="12" stroke-linejoin="round"/>'+''.join(f'<circle cx="{a}" cy="20" r="18" fill="{c}"/>' for a,c in [(-90,RED),(0,BLU),(90,GRN)])
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
S=dict(
 bg1=bg('#cdebb0','#5c8a3a',61,'u',1240),gr1=grass(1240,'#3f7a2a',1),palm1=palm(600,1080,1.0,-4),toad1=toad(560,860,.95),
 h1=strip(70,190,700,150,'TOADS = WARTS?',120,INK,YEL,3,-2),sg=sign(880,560,'!',8),
 bg2=bg('#f2dfb8','#d9b97a',62,'l',1280),patch=skin_patch(500,820),lens=lens(500,820),notw=strip(260,1250,760,150,'NOT WARTS',140,RED,PAP,5,-2),
 bg3=bg('#ffd166','#e9a623',63,'u',1250),gl=strip(70,190,600,150,'GLANDS',140,INK,PAP,7,-2),toad3=toad(540,860,1.1,glow=True),
 dang=strip(600,420,420,120,'DANGER?',100,RED,PAP,8,4),toad3b=toad(540,860,1.1,glow=True,ooze=True),irr=strip(150,1200,780,130,'CAN IRRITATE SKIN',100,PAP,INK,9,-1.5),
 bg4=bg('#2b2d42','#1b1c2b',64,'l',1300),real=strip(70,190,720,150,'REAL WARTS',140,YEL,INK,11,-2),
 hv=strip(330,400,690,130,'HUMAN VIRUS',112,RED,PAP,12,3),v1=virus(250,620,1.1),v2=virus(560,700,.8),v3=virus(830,600,1),
 fing=finger(560,1020,1),v4=virus(470,880,.55),tow=towel(820,980),src1=strip(70,1570,400,70,'MAYO CLINIC',32,INK,PAP,13,.6,AB),
 bg5=bg('#ff7b9c','#e04a70',65,'u',1250),toad5=toad(330,700,.6),none=strip(560,560,460,130,'NO VIRUS',110,INK,PAP,14,3),
 cant=strip(70,190,900,150,'CAN\'T CATCH ONE',130,YEL,INK,15,-2),src2=strip(70,1570,820,70,'AMERICAN ACADEMY OF DERMATOLOGY',30,INK,PAP,16,.6,AB),
 lips=lips(560,1080,1),kiss=strip(160,1250,760,130,'NOT EVEN A KISS',110,PAP,INK,17,-2),
 bg6=bg('#bfe3f5','#7cbde0',66,'l',1250),toad6=toad(540,560,.6),palm6=palm(600,770,.8,-2),gr6=grass(1240,'#3f7a2a',3),soap=soap(540,1160),wash=strip(70,190,780,150,'WASH YOUR HANDS',112,BLU,PAP,18,-2),
 bg7=bg('#cdebb0','#5c8a3a',67,'u',1240),gr7=grass(1240,'#3f7a2a',1),palm7=palm(600,1080,1.0,-4),toad7=toad(560,860,.95),
 myth=strip(70,190,700,150,'TOADS = WARTS',120,INK,YEL,19,-2),k1=mark('M90,330 L760,210',30,RED),k2=mark('M90,210 L760,335',30,RED),
 crown=crown(560,615,.8),prince=strip(560,370,460,110,'NO PRINCE',96,RED,PAP,20,4))
render(S)
