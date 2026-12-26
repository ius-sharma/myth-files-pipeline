import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random,math
WE='#fbf7ee';BR='#c68a55';BRD='#9c6233';SK='#f0b48a';SKD='#c98258'
EGG='M0,-130 C80,-130 110,20 110,50 C110,120 60,150 0,150 C-60,150 -110,120 -110,50 C-110,20 -80,-130 0,-130Z'
def egg(x,y,s,c=WE,rot=0,speck=False,face=False,shade=True):
    o=f'<path d="{EGG}" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
    if shade:o+=f'<path d="M60,-60 C95,0 100,90 40,135 C80,80 85,10 60,-60Z" fill="#000" opacity=".1"/><ellipse cx="-45" cy="-50" rx="16" ry="34" fill="#fff" opacity=".55" transform="rotate(20 -45 -50)"/>'
    if speck:r=random.Random(5);o+=''.join(f'<circle cx="{r.randint(-80,80)}" cy="{r.randint(-90,120)}" r="{r.randint(3,6)}" fill="{BRD}" opacity=".6"/>' for _ in range(18))
    if face:o+=f'<circle cx="-35" cy="-10" r="11" fill="{INK}"/><circle cx="35" cy="-10" r="11" fill="{INK}"/><path d="M-30,30 Q0,55 30,30" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({rot}) scale({s})">{o}</g>'
def carton(x,y,s=1):
    o=f'<path d="M-420,-180 L420,-180 L440,-420 L-440,-420Z" fill="#b9b2a3" stroke="{PAP}" stroke-width="10"/>'
    for i,a in enumerate((-280,0,280)):o+=f'<g transform="translate({a} -110) scale(.95)"><path d="{EGG}" fill="{BR if i!=1 else WE}" stroke="{PAP}" stroke-width="10"/></g>'
    o+=f'<path d="M-440,-60 H440 L410,140 H-410Z" fill="#cfc8b8" stroke="{PAP}" stroke-width="10"/>'
    for i,a in enumerate((-280,0,280)):o+=f'<g transform="translate({a} -40) scale(1.05)"><path d="{EGG}" fill="{WE if i!=1 else BR}" stroke="{PAP}" stroke-width="10"/><path d="M60,-60 C95,0 100,90 40,135 C80,80 85,10 60,-60Z" fill="#000" opacity=".1"/></g>'
    o+=f'<path d="M-450,20 C-380,90 -300,90 -230,20 C-160,90 -80,90 0,20 C80,90 160,90 230,20 C300,90 380,90 450,20 L420,200 H-420Z" fill="#b9b2a3" stroke="{PAP}" stroke-width="10"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def hand(x,y,s=1,r=0):
    o=(f'<rect x="120" y="-75" width="520" height="150" rx="20" fill="{BLU}" stroke="{PAP}" stroke-width="10"/><rect x="100" y="-85" width="60" height="170" rx="14" fill="#1b3fa0"/>'
       f'<ellipse cx="40" cy="0" rx="110" ry="90" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       +''.join(f'<rect x="-150" y="{b}" width="170" height="44" rx="22" fill="{SK}" stroke="{PAP}" stroke-width="8"/>' for b in (-80,-32,16))+
       f'<rect x="-60" y="50" width="120" height="46" rx="23" fill="{SK}" stroke="{PAP}" stroke-width="8" transform="rotate(-25 0 70)"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def roller(x,y,s=1,r=0):
    o=(f'<rect x="-170" y="-60" width="340" height="120" rx="30" fill="{BR}" stroke="{PAP}" stroke-width="10"/><path d="M170,0 H230 V180 H40 V300" stroke="#c9d1d6" stroke-width="22" fill="none" stroke-linejoin="round"/>'
       f'<rect x="10" y="290" width="60" height="220" rx="24" fill="{RED}" stroke="{PAP}" stroke-width="8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def hen(x,y,s=1,body='#fbf7ee',lobe='#fbf7ee',flip=False):
    o=(f'<path d="M-40,-150 C-60,-230 0,-240 10,-180 C20,-250 80,-240 70,-170 C110,-210 150,-170 100,-130Z" fill="{RED}" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M-170,250 C-200,60 -150,-150 20,-150 C170,-150 200,0 150,120 C120,200 60,250 -170,250Z" fill="{body}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M150,-60 L250,-20 L150,10Z" fill="{YEL}" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M140,10 C170,60 150,110 115,100 C100,70 110,30 140,10Z" fill="{RED}" stroke="{PAP}" stroke-width="7"/>'
       f'<circle cx="70" cy="-60" r="26" fill="#fff" stroke="{INK}" stroke-width="5"/><circle cx="78" cy="-58" r="12" fill="{INK}"/>'
       f'<ellipse cx="-5" cy="10" rx="34" ry="44" fill="{lobe}" stroke="{INK}" stroke-width="6"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({-s if flip else s} {s})">{o}</g>'
def halves(x,y,s=1):
    zz='L-110,30 L-80,0 L-50,30 L-20,0 L10,30 L40,0 L70,30 L110,0'
    o=(f'<g transform="translate(-180 40) rotate(-18)"><path d="M-110,0 C-110,120 -60,170 0,170 C60,170 110,120 110,0 L70,30 L40,0 L10,30 L-20,0 L-50,30 L-80,0Z" fill="{BR}" stroke="{PAP}" stroke-width="10"/><path d="M-85,12 C-85,110 -45,145 0,145 C45,145 85,110 85,12 L60,35 L40,15 L10,40 L-20,15 L-50,40 L-75,15Z" fill="{WE}"/></g>'
       f'<g transform="translate(180 -20) rotate(160)"><path d="M-110,0 C-110,140 -60,200 0,200 C60,200 110,140 110,0 L70,30 L40,0 L10,30 L-20,0 L-50,30 L-80,0Z" fill="{BR}" stroke="{PAP}" stroke-width="10"/><path d="M-85,12 C-85,130 -45,175 0,175 C45,175 85,130 85,12 L60,35 L40,15 L10,40 L-20,15 L-50,40 L-75,15Z" fill="{WE}"/></g>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def fried(x,y,s=1):
    o=f'<path d="M-150,-30 C-170,-120 -60,-150 0,-120 C70,-160 170,-110 150,-20 C190,50 120,130 30,110 C-40,150 -170,110 -150,-30Z" fill="#fff" stroke="{PAP}" stroke-width="8"/><circle cx="0" cy="-10" r="62" fill="#ffb81c" stroke="#f08c00" stroke-width="6"/><ellipse cx="-20" cy="-30" rx="16" ry="10" fill="#fff" opacity=".6"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def jacket(x,y,s=1):
    o=(f'<path d="{EGG}" fill="{WE}" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-108,40 C-110,120 -60,152 0,152 C60,152 110,120 108,40 L60,0 L0,70 L-60,0Z" fill="{BR}" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M-60,0 L-20,70 L-55,60Z M60,0 L20,70 L55,60Z" fill="{BRD}"/><path d="M-26,62 L0,74 L26,62 L26,90 L0,78 L-26,90Z" fill="{RED}"/>'
       f'<circle cx="0" cy="110" r="7" fill="{INK}"/><circle cx="0" cy="135" r="7" fill="{INK}"/>'
       f'<circle cx="-35" cy="-40" r="11" fill="{INK}"/><circle cx="35" cy="-40" r="11" fill="{INK}"/><path d="M-30,-5 Q0,20 30,-5" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/>'
       f'<path d="M-104,60 L-190,120 M104,60 L190,0" stroke="{BR}" stroke-width="30" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def halo(x,y,r):return f'<g>'+''.join(f'<path d="M{x+math.cos(a)*r*.8:.0f},{y+math.sin(a)*r*.8:.0f} L{x+math.cos(a)*r:.0f},{y+math.sin(a)*r:.0f}" stroke="{YEL}" stroke-width="16" stroke-linecap="round"/>' for a in [i*math.pi/6 for i in range(12)])+'</g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
def lensr(x,y,r):return f'<g filter="url(#sh2)"><path d="M{x+r*.7},{y+r*.7} L{x+r*1.4},{y+r*1.4}" stroke="{INK}" stroke-width="40" stroke-linecap="round"/><circle cx="{x}" cy="{y}" r="{r}" fill="#fff" fill-opacity=".18" stroke="{INK}" stroke-width="24"/></g>'
S=dict(
 bg1=bg('#9ee6c9','#5cbf98',81,'u',1300),car1=carton(500,1080),hand1=hand(0,0,1),halo1=halo(780,640,150),be1=egg(780,640,1,BR,8,True),
 h1=strip(60,190,900,150,'BROWN = HEALTHIER?',118,PAP,INK,3,-2),
 bg2=bg('#ff6b4a','#d9452a',82,'l',1300),we2=egg(540,780,2.3,WE,0),be2=egg(540,780,2.3,BR,0,True),rol=roller(0,0,1),
 pt=strip(80,1180,900,150,'JUST A COAT OF PAINT',108,INK,YEL,5,-2),
 bg3=bg('#c9b8f5','#9d86e0',83,'u',1300),we3=egg(540,800,2.4,WE,-6),st=strip(80,190,900,150,'EVERY SHELL STARTS WHITE',92,PAP,INK,7,-2),
 bg4=bg('#ffd166','#e9a623',84,'l',1300),hen4=hen(360,760,1.5,'#b5652d','#e0261c'),eg4w=egg(780,880,1.15,WE,0),eg4b=egg(780,880,1.15,BR,0,True),
 gl=label(590,1030,'SHELL GLAND',PAP,INK,58,41,4),pg=strip(80,1180,900,150,'BROWN PIGMENT',130,INK,PAP,9,-2),src1=strip(70,1570,560,70,'TEXAS A&amp;M AGRILIFE',32,INK,PAP,10,.6,AB),
 bg5=bg('#1f6f78','#145259',85,'u',1300),hv=halves(540,780,1.6),wi=strip(80,190,900,150,'STILL WHITE INSIDE',118,INK,PAP,11,-2),
 bg6=bg('#ffb3c7','#f07fa0',86,'l',1300),fw=fried(300,560,1.05),fb=fried(780,560,1.05),ew=egg(300,330,.55,WE,-10),eb=egg(780,330,.55,BR,10,True),
 bw=label(80,800,'WHITE',INK,PAP,52,43),bb=label(80,920,'BROWN',PAP,BRD,52,44),same=strip(80,1180,900,150,'NO REAL DIFFERENCE',118,PAP,RED,13,-2),src2=strip(70,1570,560,70,'USDA FSIS',32,INK,PAP,14,.6,AB),
 bg7=bg('#2457d6','#173c9e',87,'u',1300),jk=jacket(540,760,2.1),jt=strip(80,190,900,150,'SAME EGG, NEW JACKET',108,YEL,INK,15,-2),myth=strip(90,1180,880,140,'BROWN = HEALTHIER',112,PAP,INK,19,2),k1=mark('M100,1310 L960,1190',28,RED),k2=mark('M100,1190 L960,1315',28,RED),
 bg8=bg('#9ee6c9','#5cbf98',88,'u',1300),car8=carton(500,1230,.9),hw=hen(280,520,.95,'#fbf7ee','#fbf7ee'),hb=hen(800,520,.95,'#b5652d','#e0261c',True),
 lens8=lensr(275,530,85),ears=strip(60,190,700,150,'CHECK THE EARS',118,PAP,INK,17,-2),src3=strip(70,1570,700,70,'MICHIGAN STATE UNIVERSITY',32,INK,PAP,18,.6,AB),
 
 wl=label(110,800,'WHITE LOBE',INK,PAP,44,46,-3),ww=label(110,880,'= WHITE EGG',INK,YEL,44,47,-3))
render(S)
